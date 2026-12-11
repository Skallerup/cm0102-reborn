// 0x57dab0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 53b3d0=1, 57d9d0=1tc, 5e8290=9, 90d130=0, 944c9f=0, 944cff=5t, 944e46=1
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_57dab0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x57dab0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x57dab0:
        R.esp = (R.sub((R.esp >>> 0), 0x220, 32)) | 0; // 57dab0: sub esp, 0x220
        R.push((R.ebx >>> 0)); // 57dab6: push ebx
        R.push((R.ebp >>> 0)); // 57dab7: push ebp
        R.push((R.esi >>> 0)); // 57dab8: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 57dab9: mov esi, ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((0x6) & 0xff) << 0)) | 0; // 57dabb: mov cl, 6
        R.push((R.edi >>> 0)); // 57dabd: push edi
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esi + 0xff) | 0) >>> 0)) & 0xff) << 0)) | 0; // 57dabe: mov bl, byte ptr [esi + 0xff]
        R.m.w8(((R.esp + 0x20) | 0) >>> 0, 0x0); // 57dac4: mov byte ptr [esp + 0x20], 0
        R.ebx = ((R.ebx & 0xffffff00) | (((R.add(((R.ebx >>> 0) & 0xff), 0x2, 8)) & 0xff) << 0)) | 0; // 57dac9: add bl, 2
        R.m.w8(((R.esp + 0x21) | 0) >>> 0, 0x0); // 57dacc: mov byte ptr [esp + 0x21], 0
        R.eax = ((R.eax & 0xffffff00) | (((((R.ebx >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 57dad1: mov al, bl
        R.m.w8(((R.esp + 0x11) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 57dad3: mov byte ptr [esp + 0x11], bl
        { const p = ((R.eax << 24) >> 24) * ((((R.ecx >>> 0) & 0xff)) << 24 >> 24); R.eax = ((R.eax & 0xffff0000) | (p & 0xffff)) | 0; R.cf = R.of = ((p << 24) >> 24) !== p; } // 57dad7: imul cl
        R.edx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 57dad9: movsx edx, al
        R.edx = (R.shl((R.edx >>> 0), 0x2, 32)) | 0; // 57dadc: shl edx, 2
        R.push((R.edx >>> 0)); // 57dadf: push edx
        R.m.w8(((R.esp + 0x26) | 0) >>> 0, 0x0); // 57dae0: mov byte ptr [esp + 0x26], 0
        R.m.w8(((R.esp + 0x27) | 0) >>> 0, 0x0); // 57dae5: mov byte ptr [esp + 0x27], 0
        R.m.w8(((R.esp + 0x28) | 0) >>> 0, 0x0); // 57daea: mov byte ptr [esp + 0x28], 0
        R.m.w8(((R.esp + 0x29) | 0) >>> 0, 0x0); // 57daef: mov byte ptr [esp + 0x29], 0
        R.m.w8(((R.esp + 0x2a) | 0) >>> 0, 0x0); // 57daf4: mov byte ptr [esp + 0x2a], 0
        R.m.w8(((R.esp + 0x2b) | 0) >>> 0, 0x0); // 57daf9: mov byte ptr [esp + 0x2b], 0
        R.m.w8(((R.esp + 0x2c) | 0) >>> 0, 0x0); // 57dafe: mov byte ptr [esp + 0x2c], 0
        R.m.w8(((R.esp + 0x18) | 0) >>> 0, 0x0); // 57db03: mov byte ptr [esp + 0x18], 0
        R.m.w8(((R.esp + 0x19) | 0) >>> 0, 0x1); // 57db08: mov byte ptr [esp + 0x19], 1
        R.m.w8(((R.esp + 0x1a) | 0) >>> 0, 0x2); // 57db0d: mov byte ptr [esp + 0x1a], 2
        R.m.w8(((R.esp + 0x1b) | 0) >>> 0, 0x3); // 57db12: mov byte ptr [esp + 0x1b], 3
        R.m.w8(((R.esp + 0x1c) | 0) >>> 0, 0x4); // 57db17: mov byte ptr [esp + 0x1c], 4
        R.m.w8(((R.esp + 0x1d) | 0) >>> 0, 0x5); // 57db1c: mov byte ptr [esp + 0x1d], 5
        R.m.w8(((R.esp + 0x1e) | 0) >>> 0, 0x6); // 57db21: mov byte ptr [esp + 0x1e], 6
        R.m.w8(((R.esp + 0x1f) | 0) >>> 0, 0x7); // 57db26: mov byte ptr [esp + 0x1f], 7
        R.m.w8(((R.esp + 0x20) | 0) >>> 0, 0x8); // 57db2b: mov byte ptr [esp + 0x20], 8
        R.m.w8(((R.esp + 0x14) | 0) >>> 0, 0x0); // 57db30: mov byte ptr [esp + 0x14], 0
        R.call(0x944e46, { n: 1, thisEcx: false, calleeClean: false }); // 57db35: call 0x944e46
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 57db3a: add esp, 4
        R.m.w32(((R.esi + 0xf7) | 0) >>> 0, (R.eax >>> 0)); // 57db3d: mov dword ptr [esi + 0xf7], eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 57db43: test eax, eax
        if (!R.zf) { pc = 0x57dbb5; continue; } // 57db45: jne 0x57dbb5
        pc = 0x57db47; continue;
      case 0x57db47:
        R.eax = (((R.esp + 0x30) | 0)) | 0; // 57db47: lea eax, [esp + 0x30]
        R.ecx = (((R.esp + 0x130) | 0)) | 0; // 57db4b: lea ecx, [esp + 0x130]
        R.push((R.eax >>> 0)); // 57db52: push eax
        R.push((R.ecx >>> 0)); // 57db53: push ecx
        R.push(0x0); // 57db54: push 0
        R.push(0x0); // 57db56: push 0
        R.push(0x9c4674); // 57db58: push 0x9c4674
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 57db5d: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 57db62: add esp, 0x14
        R.edx = (((R.esp + 0x30) | 0)) | 0; // 57db65: lea edx, [esp + 0x30]
        R.eax = (((R.esp + 0x130) | 0)) | 0; // 57db69: lea eax, [esp + 0x130]
        R.push(0x262); // 57db70: push 0x262
        R.push((R.edx >>> 0)); // 57db75: push edx
        R.push((R.eax >>> 0)); // 57db76: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 57db77: call 0x90d130
        R.push((R.eax >>> 0)); // 57db7c: push eax
        R.push(0x9870e8); // 57db7d: push 0x9870e8
        R.push(0xae24d0); // 57db82: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 57db87: call 0x944c9f
        R.push(0x0); // 57db8c: push 0
        R.push(0xae24d0); // 57db8e: push 0xae24d0
        R.push(0x9870e0); // 57db93: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 57db98: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 57db9d: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 57dba0: mov dword ptr [0xb67a34], 0
        R.edi = (R.pop()) | 0; // 57dbaa: pop edi
        R.esi = (R.pop()) | 0; // 57dbab: pop esi
        R.ebp = (R.pop()) | 0; // 57dbac: pop ebp
        R.ebx = (R.pop()) | 0; // 57dbad: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x220, 32)) | 0; // 57dbae: add esp, 0x220
        return R.ret(0); // 57dbb4: ret 
      case 0x57dbb5:
        R.sub(R.m.u16(((R.esi + 0x40) | 0) >>> 0), 0x7ce, 16); // 57dbb5: cmp word ptr [esi + 0x40], 0x7ce
        if (!R.zf) { pc = 0x57e6e6; continue; } // 57dbbb: jne 0x57e6e6
        pc = 0x57dbc1; continue;
      case 0x57dbc1:
        R.eax = (R.m.u32(((0x9cf240) | 0) >>> 0)) | 0; // 57dbc1: mov eax, dword ptr [0x9cf240]
        R.edx = (R.m.u32(((0xae23a8) | 0) >>> 0)) | 0; // 57dbc6: mov edx, dword ptr [0xae23a8]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 57dbcc: lea ecx, [eax + eax*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 57dbcf: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 57dbd2: add ecx, eax
        R.eax = (((R.edx + R.ecx * 2) | 0)) | 0; // 57dbd4: lea eax, [edx + ecx*2]
        R.push((R.eax >>> 0)); // 57dbd7: push eax
        R.call(0x53b3d0, { n: 0, thisEcx: false, calleeClean: false }); // 57dbd8: call 0x53b3d0
        R.ecx = (R.m.u32(((R.esi + 0xee) | 0) >>> 0)) | 0; // 57dbdd: mov ecx, dword ptr [esi + 0xee]
        R.m.w32(((R.ecx) | 0) >>> 0, (R.eax >>> 0)); // 57dbe3: mov dword ptr [ecx], eax
        R.edx = (R.m.u32(((R.esi + 0xee) | 0) >>> 0)) | 0; // 57dbe5: mov edx, dword ptr [esi + 0xee]
        R.eax = (R.m.u32(((R.esi + 0xf7) | 0) >>> 0)) | 0; // 57dbeb: mov eax, dword ptr [esi + 0xf7]
        R.ecx = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 57dbf1: mov ecx, dword ptr [edx]
        R.m.w32(((R.eax) | 0) >>> 0, (R.ecx >>> 0)); // 57dbf3: mov dword ptr [eax], ecx
        R.eax = (R.m.u32(((0x9cf510) | 0) >>> 0)) | 0; // 57dbf5: mov eax, dword ptr [0x9cf510]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 57dbfa: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 57dbfd: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 57dc00: add edx, eax
        R.eax = (R.m.u32(((0xae23a8) | 0) >>> 0)) | 0; // 57dc02: mov eax, dword ptr [0xae23a8]
        R.ecx = (((R.eax + R.edx * 2) | 0)) | 0; // 57dc07: lea ecx, [eax + edx*2]
        R.push((R.ecx >>> 0)); // 57dc0a: push ecx
        R.call(0x53b3d0, { n: 0, thisEcx: false, calleeClean: false }); // 57dc0b: call 0x53b3d0
        R.edx = (R.m.u32(((R.esi + 0xee) | 0) >>> 0)) | 0; // 57dc10: mov edx, dword ptr [esi + 0xee]
        R.m.w32(((R.edx + 0x4) | 0) >>> 0, (R.eax >>> 0)); // 57dc16: mov dword ptr [edx + 4], eax
        R.eax = (R.m.u32(((R.esi + 0xee) | 0) >>> 0)) | 0; // 57dc19: mov eax, dword ptr [esi + 0xee]
        R.ecx = (R.m.u32(((R.esi + 0xf7) | 0) >>> 0)) | 0; // 57dc1f: mov ecx, dword ptr [esi + 0xf7]
        R.edx = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 57dc25: mov edx, dword ptr [eax + 4]
        R.m.w32(((R.ecx + 0x4) | 0) >>> 0, (R.edx >>> 0)); // 57dc28: mov dword ptr [ecx + 4], edx
        R.eax = (R.m.u32(((0x9cf4ac) | 0) >>> 0)) | 0; // 57dc2b: mov eax, dword ptr [0x9cf4ac]
        R.edx = (R.m.u32(((0xae23a8) | 0) >>> 0)) | 0; // 57dc30: mov edx, dword ptr [0xae23a8]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 57dc36: lea ecx, [eax + eax*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 57dc39: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 57dc3c: add ecx, eax
        R.eax = (((R.edx + R.ecx * 2) | 0)) | 0; // 57dc3e: lea eax, [edx + ecx*2]
        R.push((R.eax >>> 0)); // 57dc41: push eax
        R.call(0x53b3d0, { n: 0, thisEcx: false, calleeClean: false }); // 57dc42: call 0x53b3d0
        R.ecx = (R.m.u32(((R.esi + 0xee) | 0) >>> 0)) | 0; // 57dc47: mov ecx, dword ptr [esi + 0xee]
        R.m.w32(((R.ecx + 0x8) | 0) >>> 0, (R.eax >>> 0)); // 57dc4d: mov dword ptr [ecx + 8], eax
        R.edx = (R.m.u32(((R.esi + 0xee) | 0) >>> 0)) | 0; // 57dc50: mov edx, dword ptr [esi + 0xee]
        R.eax = (R.m.u32(((R.esi + 0xf7) | 0) >>> 0)) | 0; // 57dc56: mov eax, dword ptr [esi + 0xf7]
        R.ecx = (R.m.u32(((R.edx + 0x8) | 0) >>> 0)) | 0; // 57dc5c: mov ecx, dword ptr [edx + 8]
        R.m.w32(((R.eax + 0x8) | 0) >>> 0, (R.ecx >>> 0)); // 57dc5f: mov dword ptr [eax + 8], ecx
        R.eax = (R.m.u32(((0x9cf2c0) | 0) >>> 0)) | 0; // 57dc62: mov eax, dword ptr [0x9cf2c0]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 57dc67: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 57dc6a: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 57dc6d: add edx, eax
        R.eax = (R.m.u32(((0xae23a8) | 0) >>> 0)) | 0; // 57dc6f: mov eax, dword ptr [0xae23a8]
        R.ecx = (((R.eax + R.edx * 2) | 0)) | 0; // 57dc74: lea ecx, [eax + edx*2]
        R.push((R.ecx >>> 0)); // 57dc77: push ecx
        R.call(0x53b3d0, { n: 0, thisEcx: false, calleeClean: false }); // 57dc78: call 0x53b3d0
        R.edx = (R.m.u32(((R.esi + 0xee) | 0) >>> 0)) | 0; // 57dc7d: mov edx, dword ptr [esi + 0xee]
        R.m.w32(((R.edx + 0xc) | 0) >>> 0, (R.eax >>> 0)); // 57dc83: mov dword ptr [edx + 0xc], eax
        R.eax = (R.m.u32(((R.esi + 0xee) | 0) >>> 0)) | 0; // 57dc86: mov eax, dword ptr [esi + 0xee]
        R.ecx = (R.m.u32(((R.esi + 0xf7) | 0) >>> 0)) | 0; // 57dc8c: mov ecx, dword ptr [esi + 0xf7]
        R.edx = (R.m.u32(((R.eax + 0xc) | 0) >>> 0)) | 0; // 57dc92: mov edx, dword ptr [eax + 0xc]
        R.m.w32(((R.ecx + 0xc) | 0) >>> 0, (R.edx >>> 0)); // 57dc95: mov dword ptr [ecx + 0xc], edx
        R.eax = (R.m.u32(((0x9cf360) | 0) >>> 0)) | 0; // 57dc98: mov eax, dword ptr [0x9cf360]
        R.edx = (R.m.u32(((0xae23a8) | 0) >>> 0)) | 0; // 57dc9d: mov edx, dword ptr [0xae23a8]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 57dca3: lea ecx, [eax + eax*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 57dca6: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 57dca9: add ecx, eax
        R.eax = (((R.edx + R.ecx * 2) | 0)) | 0; // 57dcab: lea eax, [edx + ecx*2]
        R.push((R.eax >>> 0)); // 57dcae: push eax
        R.call(0x53b3d0, { n: 0, thisEcx: false, calleeClean: false }); // 57dcaf: call 0x53b3d0
        R.ecx = (R.m.u32(((R.esi + 0xee) | 0) >>> 0)) | 0; // 57dcb4: mov ecx, dword ptr [esi + 0xee]
        R.m.w32(((R.ecx + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 57dcba: mov dword ptr [ecx + 0x10], eax
        R.edx = (R.m.u32(((R.esi + 0xee) | 0) >>> 0)) | 0; // 57dcbd: mov edx, dword ptr [esi + 0xee]
        R.eax = (R.m.u32(((R.esi + 0xf7) | 0) >>> 0)) | 0; // 57dcc3: mov eax, dword ptr [esi + 0xf7]
        R.ecx = (R.m.u32(((R.edx + 0x10) | 0) >>> 0)) | 0; // 57dcc9: mov ecx, dword ptr [edx + 0x10]
        R.m.w32(((R.eax + 0x10) | 0) >>> 0, (R.ecx >>> 0)); // 57dccc: mov dword ptr [eax + 0x10], ecx
        R.eax = (R.m.u32(((0x9cf474) | 0) >>> 0)) | 0; // 57dccf: mov eax, dword ptr [0x9cf474]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 57dcd4: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 57dcd7: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 57dcda: add edx, eax
        R.eax = (R.m.u32(((0xae23a8) | 0) >>> 0)) | 0; // 57dcdc: mov eax, dword ptr [0xae23a8]
        R.ecx = (((R.eax + R.edx * 2) | 0)) | 0; // 57dce1: lea ecx, [eax + edx*2]
        R.push((R.ecx >>> 0)); // 57dce4: push ecx
        R.call(0x53b3d0, { n: 0, thisEcx: false, calleeClean: false }); // 57dce5: call 0x53b3d0
        R.edx = (R.m.u32(((R.esi + 0xee) | 0) >>> 0)) | 0; // 57dcea: mov edx, dword ptr [esi + 0xee]
        R.m.w32(((R.edx + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 57dcf0: mov dword ptr [edx + 0x14], eax
        R.eax = (R.m.u32(((R.esi + 0xee) | 0) >>> 0)) | 0; // 57dcf3: mov eax, dword ptr [esi + 0xee]
        R.ecx = (R.m.u32(((R.esi + 0xf7) | 0) >>> 0)) | 0; // 57dcf9: mov ecx, dword ptr [esi + 0xf7]
        R.edx = (R.m.u32(((R.eax + 0x14) | 0) >>> 0)) | 0; // 57dcff: mov edx, dword ptr [eax + 0x14]
        R.m.w32(((R.ecx + 0x18) | 0) >>> 0, (R.edx >>> 0)); // 57dd02: mov dword ptr [ecx + 0x18], edx
        R.eax = (R.m.u32(((0x9cf38c) | 0) >>> 0)) | 0; // 57dd05: mov eax, dword ptr [0x9cf38c]
        R.edx = (R.m.u32(((0xae23a8) | 0) >>> 0)) | 0; // 57dd0a: mov edx, dword ptr [0xae23a8]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 57dd10: lea ecx, [eax + eax*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 57dd13: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 57dd16: add ecx, eax
        R.eax = (((R.edx + R.ecx * 2) | 0)) | 0; // 57dd18: lea eax, [edx + ecx*2]
        R.push((R.eax >>> 0)); // 57dd1b: push eax
        R.call(0x53b3d0, { n: 0, thisEcx: false, calleeClean: false }); // 57dd1c: call 0x53b3d0
        R.ecx = (R.m.u32(((R.esi + 0xee) | 0) >>> 0)) | 0; // 57dd21: mov ecx, dword ptr [esi + 0xee]
        R.m.w32(((R.ecx + 0x18) | 0) >>> 0, (R.eax >>> 0)); // 57dd27: mov dword ptr [ecx + 0x18], eax
        R.edx = (R.m.u32(((R.esi + 0xee) | 0) >>> 0)) | 0; // 57dd2a: mov edx, dword ptr [esi + 0xee]
        R.eax = (R.m.u32(((R.esi + 0xf7) | 0) >>> 0)) | 0; // 57dd30: mov eax, dword ptr [esi + 0xf7]
        R.ecx = (R.m.u32(((R.edx + 0x18) | 0) >>> 0)) | 0; // 57dd36: mov ecx, dword ptr [edx + 0x18]
        R.m.w32(((R.eax + 0x1c) | 0) >>> 0, (R.ecx >>> 0)); // 57dd39: mov dword ptr [eax + 0x1c], ecx
        R.eax = (R.m.u32(((0x9cf310) | 0) >>> 0)) | 0; // 57dd3c: mov eax, dword ptr [0x9cf310]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 57dd41: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 57dd44: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 57dd47: add edx, eax
        R.eax = (R.m.u32(((0xae23a8) | 0) >>> 0)) | 0; // 57dd49: mov eax, dword ptr [0xae23a8]
        R.ecx = (((R.eax + R.edx * 2) | 0)) | 0; // 57dd4e: lea ecx, [eax + edx*2]
        R.push((R.ecx >>> 0)); // 57dd51: push ecx
        R.call(0x53b3d0, { n: 0, thisEcx: false, calleeClean: false }); // 57dd52: call 0x53b3d0
        R.edx = (R.m.u32(((R.esi + 0xee) | 0) >>> 0)) | 0; // 57dd57: mov edx, dword ptr [esi + 0xee]
        R.m.w32(((R.edx + 0x1c) | 0) >>> 0, (R.eax >>> 0)); // 57dd5d: mov dword ptr [edx + 0x1c], eax
        R.eax = (R.m.u32(((R.esi + 0xee) | 0) >>> 0)) | 0; // 57dd60: mov eax, dword ptr [esi + 0xee]
        R.ecx = (R.m.u32(((R.esi + 0xf7) | 0) >>> 0)) | 0; // 57dd66: mov ecx, dword ptr [esi + 0xf7]
        R.edx = (R.m.u32(((R.eax + 0x1c) | 0) >>> 0)) | 0; // 57dd6c: mov edx, dword ptr [eax + 0x1c]
        R.m.w32(((R.ecx + 0x20) | 0) >>> 0, (R.edx >>> 0)); // 57dd6f: mov dword ptr [ecx + 0x20], edx
        R.eax = (R.m.u32(((0x9cf31c) | 0) >>> 0)) | 0; // 57dd72: mov eax, dword ptr [0x9cf31c]
        R.edx = (R.m.u32(((0xae23a8) | 0) >>> 0)) | 0; // 57dd77: mov edx, dword ptr [0xae23a8]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 57dd7d: lea ecx, [eax + eax*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 57dd80: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 57dd83: add ecx, eax
        R.eax = (((R.edx + R.ecx * 2) | 0)) | 0; // 57dd85: lea eax, [edx + ecx*2]
        R.push((R.eax >>> 0)); // 57dd88: push eax
        R.call(0x53b3d0, { n: 0, thisEcx: false, calleeClean: false }); // 57dd89: call 0x53b3d0
        R.ecx = (R.m.u32(((R.esi + 0xee) | 0) >>> 0)) | 0; // 57dd8e: mov ecx, dword ptr [esi + 0xee]
        R.m.w32(((R.ecx + 0x20) | 0) >>> 0, (R.eax >>> 0)); // 57dd94: mov dword ptr [ecx + 0x20], eax
        R.edx = (R.m.u32(((R.esi + 0xee) | 0) >>> 0)) | 0; // 57dd97: mov edx, dword ptr [esi + 0xee]
        R.eax = (R.m.u32(((R.esi + 0xf7) | 0) >>> 0)) | 0; // 57dd9d: mov eax, dword ptr [esi + 0xf7]
        R.ecx = (R.m.u32(((R.edx + 0x20) | 0) >>> 0)) | 0; // 57dda3: mov ecx, dword ptr [edx + 0x20]
        R.m.w32(((R.eax + 0x24) | 0) >>> 0, (R.ecx >>> 0)); // 57dda6: mov dword ptr [eax + 0x24], ecx
        R.eax = (R.m.u32(((0x9cf408) | 0) >>> 0)) | 0; // 57dda9: mov eax, dword ptr [0x9cf408]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 57ddae: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 57ddb1: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 57ddb4: add edx, eax
        R.eax = (R.m.u32(((0xae23a8) | 0) >>> 0)) | 0; // 57ddb6: mov eax, dword ptr [0xae23a8]
        R.ecx = (((R.eax + R.edx * 2) | 0)) | 0; // 57ddbb: lea ecx, [eax + edx*2]
        R.push((R.ecx >>> 0)); // 57ddbe: push ecx
        R.call(0x53b3d0, { n: 0, thisEcx: false, calleeClean: false }); // 57ddbf: call 0x53b3d0
        R.edx = (R.m.u32(((R.esi + 0xee) | 0) >>> 0)) | 0; // 57ddc4: mov edx, dword ptr [esi + 0xee]
        R.m.w32(((R.edx + 0x24) | 0) >>> 0, (R.eax >>> 0)); // 57ddca: mov dword ptr [edx + 0x24], eax
        R.eax = (R.m.u32(((R.esi + 0xee) | 0) >>> 0)) | 0; // 57ddcd: mov eax, dword ptr [esi + 0xee]
        R.ecx = (R.m.u32(((R.esi + 0xf7) | 0) >>> 0)) | 0; // 57ddd3: mov ecx, dword ptr [esi + 0xf7]
        R.edx = (R.m.u32(((R.eax + 0x24) | 0) >>> 0)) | 0; // 57ddd9: mov edx, dword ptr [eax + 0x24]
        R.m.w32(((R.ecx + 0x28) | 0) >>> 0, (R.edx >>> 0)); // 57dddc: mov dword ptr [ecx + 0x28], edx
        R.eax = (R.m.u32(((0x9cf204) | 0) >>> 0)) | 0; // 57dddf: mov eax, dword ptr [0x9cf204]
        R.edx = (R.m.u32(((0xae23a8) | 0) >>> 0)) | 0; // 57dde4: mov edx, dword ptr [0xae23a8]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 57ddea: lea ecx, [eax + eax*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 57dded: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 57ddf0: add ecx, eax
        R.eax = (((R.edx + R.ecx * 2) | 0)) | 0; // 57ddf2: lea eax, [edx + ecx*2]
        R.push((R.eax >>> 0)); // 57ddf5: push eax
        R.call(0x53b3d0, { n: 0, thisEcx: false, calleeClean: false }); // 57ddf6: call 0x53b3d0
        R.ecx = (R.m.u32(((R.esi + 0xee) | 0) >>> 0)) | 0; // 57ddfb: mov ecx, dword ptr [esi + 0xee]
        R.m.w32(((R.ecx + 0x28) | 0) >>> 0, (R.eax >>> 0)); // 57de01: mov dword ptr [ecx + 0x28], eax
        R.edx = (R.m.u32(((R.esi + 0xee) | 0) >>> 0)) | 0; // 57de04: mov edx, dword ptr [esi + 0xee]
        R.eax = (R.m.u32(((R.esi + 0xf7) | 0) >>> 0)) | 0; // 57de0a: mov eax, dword ptr [esi + 0xf7]
        R.ecx = (R.m.u32(((R.edx + 0x28) | 0) >>> 0)) | 0; // 57de10: mov ecx, dword ptr [edx + 0x28]
        R.m.w32(((R.eax + 0x2c) | 0) >>> 0, (R.ecx >>> 0)); // 57de13: mov dword ptr [eax + 0x2c], ecx
        R.eax = (R.m.u32(((0x9cf3d4) | 0) >>> 0)) | 0; // 57de16: mov eax, dword ptr [0x9cf3d4]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 57de1b: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 57de1e: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 57de21: add edx, eax
        R.eax = (R.m.u32(((0xae23a8) | 0) >>> 0)) | 0; // 57de23: mov eax, dword ptr [0xae23a8]
        R.ecx = (((R.eax + R.edx * 2) | 0)) | 0; // 57de28: lea ecx, [eax + edx*2]
        R.push((R.ecx >>> 0)); // 57de2b: push ecx
        R.call(0x53b3d0, { n: 0, thisEcx: false, calleeClean: false }); // 57de2c: call 0x53b3d0
        R.edx = (R.m.u32(((R.esi + 0xee) | 0) >>> 0)) | 0; // 57de31: mov edx, dword ptr [esi + 0xee]
        R.m.w32(((R.edx + 0x2c) | 0) >>> 0, (R.eax >>> 0)); // 57de37: mov dword ptr [edx + 0x2c], eax
        R.eax = (R.m.u32(((R.esi + 0xee) | 0) >>> 0)) | 0; // 57de3a: mov eax, dword ptr [esi + 0xee]
        R.ecx = (R.m.u32(((R.esi + 0xf7) | 0) >>> 0)) | 0; // 57de40: mov ecx, dword ptr [esi + 0xf7]
        R.edx = (R.m.u32(((R.eax + 0x2c) | 0) >>> 0)) | 0; // 57de46: mov edx, dword ptr [eax + 0x2c]
        R.m.w32(((R.ecx + 0x30) | 0) >>> 0, (R.edx >>> 0)); // 57de49: mov dword ptr [ecx + 0x30], edx
        R.eax = (R.m.u32(((0x9cf3e4) | 0) >>> 0)) | 0; // 57de4c: mov eax, dword ptr [0x9cf3e4]
        R.edx = (R.m.u32(((0xae23a8) | 0) >>> 0)) | 0; // 57de51: mov edx, dword ptr [0xae23a8]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 57de57: lea ecx, [eax + eax*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 57de5a: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 57de5d: add ecx, eax
        R.eax = (((R.edx + R.ecx * 2) | 0)) | 0; // 57de5f: lea eax, [edx + ecx*2]
        R.push((R.eax >>> 0)); // 57de62: push eax
        R.call(0x53b3d0, { n: 0, thisEcx: false, calleeClean: false }); // 57de63: call 0x53b3d0
        R.ecx = (R.m.u32(((R.esi + 0xee) | 0) >>> 0)) | 0; // 57de68: mov ecx, dword ptr [esi + 0xee]
        R.m.w32(((R.ecx + 0x30) | 0) >>> 0, (R.eax >>> 0)); // 57de6e: mov dword ptr [ecx + 0x30], eax
        R.edx = (R.m.u32(((R.esi + 0xee) | 0) >>> 0)) | 0; // 57de71: mov edx, dword ptr [esi + 0xee]
        R.eax = (R.m.u32(((R.esi + 0xf7) | 0) >>> 0)) | 0; // 57de77: mov eax, dword ptr [esi + 0xf7]
        R.ecx = (R.m.u32(((R.edx + 0x30) | 0) >>> 0)) | 0; // 57de7d: mov ecx, dword ptr [edx + 0x30]
        R.m.w32(((R.eax + 0x34) | 0) >>> 0, (R.ecx >>> 0)); // 57de80: mov dword ptr [eax + 0x34], ecx
        R.eax = (R.m.u32(((0x9cf2fc) | 0) >>> 0)) | 0; // 57de83: mov eax, dword ptr [0x9cf2fc]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 57de88: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 57de8b: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 57de8e: add edx, eax
        R.eax = (R.m.u32(((0xae23a8) | 0) >>> 0)) | 0; // 57de90: mov eax, dword ptr [0xae23a8]
        R.ecx = (((R.eax + R.edx * 2) | 0)) | 0; // 57de95: lea ecx, [eax + edx*2]
        R.push((R.ecx >>> 0)); // 57de98: push ecx
        R.call(0x53b3d0, { n: 0, thisEcx: false, calleeClean: false }); // 57de99: call 0x53b3d0
        R.edx = (R.m.u32(((R.esi + 0xee) | 0) >>> 0)) | 0; // 57de9e: mov edx, dword ptr [esi + 0xee]
        R.m.w32(((R.edx + 0x34) | 0) >>> 0, (R.eax >>> 0)); // 57dea4: mov dword ptr [edx + 0x34], eax
        R.eax = (R.m.u32(((R.esi + 0xee) | 0) >>> 0)) | 0; // 57dea7: mov eax, dword ptr [esi + 0xee]
        R.ecx = (R.m.u32(((R.esi + 0xf7) | 0) >>> 0)) | 0; // 57dead: mov ecx, dword ptr [esi + 0xf7]
        R.edx = (R.m.u32(((R.eax + 0x34) | 0) >>> 0)) | 0; // 57deb3: mov edx, dword ptr [eax + 0x34]
        R.m.w32(((R.ecx + 0x38) | 0) >>> 0, (R.edx >>> 0)); // 57deb6: mov dword ptr [ecx + 0x38], edx
        R.eax = (R.m.u32(((0x9cf4dc) | 0) >>> 0)) | 0; // 57deb9: mov eax, dword ptr [0x9cf4dc]
        R.edx = (R.m.u32(((0xae23a8) | 0) >>> 0)) | 0; // 57debe: mov edx, dword ptr [0xae23a8]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 57dec4: lea ecx, [eax + eax*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 57dec7: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 57deca: add ecx, eax
        R.eax = (((R.edx + R.ecx * 2) | 0)) | 0; // 57decc: lea eax, [edx + ecx*2]
        R.push((R.eax >>> 0)); // 57decf: push eax
        R.call(0x53b3d0, { n: 0, thisEcx: false, calleeClean: false }); // 57ded0: call 0x53b3d0
        R.ecx = (R.m.u32(((R.esi + 0xee) | 0) >>> 0)) | 0; // 57ded5: mov ecx, dword ptr [esi + 0xee]
        R.m.w32(((R.ecx + 0x38) | 0) >>> 0, (R.eax >>> 0)); // 57dedb: mov dword ptr [ecx + 0x38], eax
        R.edx = (R.m.u32(((R.esi + 0xee) | 0) >>> 0)) | 0; // 57dede: mov edx, dword ptr [esi + 0xee]
        R.eax = (R.m.u32(((R.esi + 0xf7) | 0) >>> 0)) | 0; // 57dee4: mov eax, dword ptr [esi + 0xf7]
        R.ecx = (R.m.u32(((R.edx + 0x38) | 0) >>> 0)) | 0; // 57deea: mov ecx, dword ptr [edx + 0x38]
        R.m.w32(((R.eax + 0x3c) | 0) >>> 0, (R.ecx >>> 0)); // 57deed: mov dword ptr [eax + 0x3c], ecx
        R.eax = (R.m.u32(((0x9cf314) | 0) >>> 0)) | 0; // 57def0: mov eax, dword ptr [0x9cf314]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 57def5: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 57def8: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 57defb: add edx, eax
        R.eax = (R.m.u32(((0xae23a8) | 0) >>> 0)) | 0; // 57defd: mov eax, dword ptr [0xae23a8]
        R.ecx = (((R.eax + R.edx * 2) | 0)) | 0; // 57df02: lea ecx, [eax + edx*2]
        R.push((R.ecx >>> 0)); // 57df05: push ecx
        R.call(0x53b3d0, { n: 16, thisEcx: false, calleeClean: false }); // 57df06: call 0x53b3d0
        R.edx = (R.m.u32(((R.esi + 0xee) | 0) >>> 0)) | 0; // 57df0b: mov edx, dword ptr [esi + 0xee]
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 57df11: add esp, 0x40
        R.m.w32(((R.edx + 0x3c) | 0) >>> 0, (R.eax >>> 0)); // 57df14: mov dword ptr [edx + 0x3c], eax
        R.eax = (R.m.u32(((R.esi + 0xee) | 0) >>> 0)) | 0; // 57df17: mov eax, dword ptr [esi + 0xee]
        R.ecx = (R.m.u32(((R.esi + 0xf7) | 0) >>> 0)) | 0; // 57df1d: mov ecx, dword ptr [esi + 0xf7]
        R.edx = (R.m.u32(((R.eax + 0x3c) | 0) >>> 0)) | 0; // 57df23: mov edx, dword ptr [eax + 0x3c]
        R.m.w32(((R.ecx + 0x40) | 0) >>> 0, (R.edx >>> 0)); // 57df26: mov dword ptr [ecx + 0x40], edx
        R.eax = (R.m.u32(((0x9cf21c) | 0) >>> 0)) | 0; // 57df29: mov eax, dword ptr [0x9cf21c]
        R.edx = (R.m.u32(((0xae23a8) | 0) >>> 0)) | 0; // 57df2e: mov edx, dword ptr [0xae23a8]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 57df34: lea ecx, [eax + eax*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 57df37: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 57df3a: add ecx, eax
        R.eax = (((R.edx + R.ecx * 2) | 0)) | 0; // 57df3c: lea eax, [edx + ecx*2]
        R.push((R.eax >>> 0)); // 57df3f: push eax
        R.call(0x53b3d0, { n: 0, thisEcx: false, calleeClean: false }); // 57df40: call 0x53b3d0
        R.ecx = (R.m.u32(((R.esi + 0xee) | 0) >>> 0)) | 0; // 57df45: mov ecx, dword ptr [esi + 0xee]
        R.m.w32(((R.ecx + 0x40) | 0) >>> 0, (R.eax >>> 0)); // 57df4b: mov dword ptr [ecx + 0x40], eax
        R.edx = (R.m.u32(((R.esi + 0xee) | 0) >>> 0)) | 0; // 57df4e: mov edx, dword ptr [esi + 0xee]
        R.eax = (R.m.u32(((R.esi + 0xf7) | 0) >>> 0)) | 0; // 57df54: mov eax, dword ptr [esi + 0xf7]
        R.ecx = (R.m.u32(((R.edx + 0x40) | 0) >>> 0)) | 0; // 57df5a: mov ecx, dword ptr [edx + 0x40]
        R.m.w32(((R.eax + 0x48) | 0) >>> 0, (R.ecx >>> 0)); // 57df5d: mov dword ptr [eax + 0x48], ecx
        R.eax = (R.m.u32(((0x9cf348) | 0) >>> 0)) | 0; // 57df60: mov eax, dword ptr [0x9cf348]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 57df65: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 57df68: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 57df6b: add edx, eax
        R.eax = (R.m.u32(((0xae23a8) | 0) >>> 0)) | 0; // 57df6d: mov eax, dword ptr [0xae23a8]
        R.ecx = (((R.eax + R.edx * 2) | 0)) | 0; // 57df72: lea ecx, [eax + edx*2]
        R.push((R.ecx >>> 0)); // 57df75: push ecx
        R.call(0x53b3d0, { n: 0, thisEcx: false, calleeClean: false }); // 57df76: call 0x53b3d0
        R.edx = (R.m.u32(((R.esi + 0xee) | 0) >>> 0)) | 0; // 57df7b: mov edx, dword ptr [esi + 0xee]
        R.m.w32(((R.edx + 0x44) | 0) >>> 0, (R.eax >>> 0)); // 57df81: mov dword ptr [edx + 0x44], eax
        R.eax = (R.m.u32(((R.esi + 0xee) | 0) >>> 0)) | 0; // 57df84: mov eax, dword ptr [esi + 0xee]
        R.ecx = (R.m.u32(((R.esi + 0xf7) | 0) >>> 0)) | 0; // 57df8a: mov ecx, dword ptr [esi + 0xf7]
        R.edx = (R.m.u32(((R.eax + 0x44) | 0) >>> 0)) | 0; // 57df90: mov edx, dword ptr [eax + 0x44]
        R.m.w32(((R.ecx + 0x4c) | 0) >>> 0, (R.edx >>> 0)); // 57df93: mov dword ptr [ecx + 0x4c], edx
        R.eax = (R.m.u32(((0x9cf4f0) | 0) >>> 0)) | 0; // 57df96: mov eax, dword ptr [0x9cf4f0]
        R.edx = (R.m.u32(((0xae23a8) | 0) >>> 0)) | 0; // 57df9b: mov edx, dword ptr [0xae23a8]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 57dfa1: lea ecx, [eax + eax*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 57dfa4: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 57dfa7: add ecx, eax
        R.eax = (((R.edx + R.ecx * 2) | 0)) | 0; // 57dfa9: lea eax, [edx + ecx*2]
        R.push((R.eax >>> 0)); // 57dfac: push eax
        R.call(0x53b3d0, { n: 0, thisEcx: false, calleeClean: false }); // 57dfad: call 0x53b3d0
        R.ecx = (R.m.u32(((R.esi + 0xee) | 0) >>> 0)) | 0; // 57dfb2: mov ecx, dword ptr [esi + 0xee]
        R.m.w32(((R.ecx + 0x48) | 0) >>> 0, (R.eax >>> 0)); // 57dfb8: mov dword ptr [ecx + 0x48], eax
        R.edx = (R.m.u32(((R.esi + 0xee) | 0) >>> 0)) | 0; // 57dfbb: mov edx, dword ptr [esi + 0xee]
        R.eax = (R.m.u32(((R.esi + 0xf7) | 0) >>> 0)) | 0; // 57dfc1: mov eax, dword ptr [esi + 0xf7]
        R.ecx = (R.m.u32(((R.edx + 0x48) | 0) >>> 0)) | 0; // 57dfc7: mov ecx, dword ptr [edx + 0x48]
        R.m.w32(((R.eax + 0x50) | 0) >>> 0, (R.ecx >>> 0)); // 57dfca: mov dword ptr [eax + 0x50], ecx
        R.eax = (R.m.u32(((0x9cf300) | 0) >>> 0)) | 0; // 57dfcd: mov eax, dword ptr [0x9cf300]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 57dfd2: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 57dfd5: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 57dfd8: add edx, eax
        R.eax = (R.m.u32(((0xae23a8) | 0) >>> 0)) | 0; // 57dfda: mov eax, dword ptr [0xae23a8]
        R.ecx = (((R.eax + R.edx * 2) | 0)) | 0; // 57dfdf: lea ecx, [eax + edx*2]
        R.push((R.ecx >>> 0)); // 57dfe2: push ecx
        R.call(0x53b3d0, { n: 0, thisEcx: false, calleeClean: false }); // 57dfe3: call 0x53b3d0
        R.edx = (R.m.u32(((R.esi + 0xee) | 0) >>> 0)) | 0; // 57dfe8: mov edx, dword ptr [esi + 0xee]
        R.m.w32(((R.edx + 0x4c) | 0) >>> 0, (R.eax >>> 0)); // 57dfee: mov dword ptr [edx + 0x4c], eax
        R.eax = (R.m.u32(((R.esi + 0xee) | 0) >>> 0)) | 0; // 57dff1: mov eax, dword ptr [esi + 0xee]
        R.ecx = (R.m.u32(((R.esi + 0xf7) | 0) >>> 0)) | 0; // 57dff7: mov ecx, dword ptr [esi + 0xf7]
        R.edx = (R.m.u32(((R.eax + 0x4c) | 0) >>> 0)) | 0; // 57dffd: mov edx, dword ptr [eax + 0x4c]
        R.m.w32(((R.ecx + 0x54) | 0) >>> 0, (R.edx >>> 0)); // 57e000: mov dword ptr [ecx + 0x54], edx
        R.eax = (R.m.u32(((0x9cf448) | 0) >>> 0)) | 0; // 57e003: mov eax, dword ptr [0x9cf448]
        R.edx = (R.m.u32(((0xae23a8) | 0) >>> 0)) | 0; // 57e008: mov edx, dword ptr [0xae23a8]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 57e00e: lea ecx, [eax + eax*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 57e011: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 57e014: add ecx, eax
        R.eax = (((R.edx + R.ecx * 2) | 0)) | 0; // 57e016: lea eax, [edx + ecx*2]
        R.push((R.eax >>> 0)); // 57e019: push eax
        R.call(0x53b3d0, { n: 0, thisEcx: false, calleeClean: false }); // 57e01a: call 0x53b3d0
        R.ecx = (R.m.u32(((R.esi + 0xee) | 0) >>> 0)) | 0; // 57e01f: mov ecx, dword ptr [esi + 0xee]
        R.m.w32(((R.ecx + 0x50) | 0) >>> 0, (R.eax >>> 0)); // 57e025: mov dword ptr [ecx + 0x50], eax
        R.edx = (R.m.u32(((R.esi + 0xee) | 0) >>> 0)) | 0; // 57e028: mov edx, dword ptr [esi + 0xee]
        R.eax = (R.m.u32(((R.esi + 0xf7) | 0) >>> 0)) | 0; // 57e02e: mov eax, dword ptr [esi + 0xf7]
        R.ecx = (R.m.u32(((R.edx + 0x50) | 0) >>> 0)) | 0; // 57e034: mov ecx, dword ptr [edx + 0x50]
        R.m.w32(((R.eax + 0x58) | 0) >>> 0, (R.ecx >>> 0)); // 57e037: mov dword ptr [eax + 0x58], ecx
        R.eax = (R.m.u32(((0x9cf20c) | 0) >>> 0)) | 0; // 57e03a: mov eax, dword ptr [0x9cf20c]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 57e03f: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 57e042: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 57e045: add edx, eax
        R.eax = (R.m.u32(((0xae23a8) | 0) >>> 0)) | 0; // 57e047: mov eax, dword ptr [0xae23a8]
        R.ecx = (((R.eax + R.edx * 2) | 0)) | 0; // 57e04c: lea ecx, [eax + edx*2]
        R.push((R.ecx >>> 0)); // 57e04f: push ecx
        R.call(0x53b3d0, { n: 0, thisEcx: false, calleeClean: false }); // 57e050: call 0x53b3d0
        R.edx = (R.m.u32(((R.esi + 0xee) | 0) >>> 0)) | 0; // 57e055: mov edx, dword ptr [esi + 0xee]
        R.m.w32(((R.edx + 0x54) | 0) >>> 0, (R.eax >>> 0)); // 57e05b: mov dword ptr [edx + 0x54], eax
        R.eax = (R.m.u32(((R.esi + 0xee) | 0) >>> 0)) | 0; // 57e05e: mov eax, dword ptr [esi + 0xee]
        R.ecx = (R.m.u32(((R.esi + 0xf7) | 0) >>> 0)) | 0; // 57e064: mov ecx, dword ptr [esi + 0xf7]
        R.edx = (R.m.u32(((R.eax + 0x54) | 0) >>> 0)) | 0; // 57e06a: mov edx, dword ptr [eax + 0x54]
        R.m.w32(((R.ecx + 0x5c) | 0) >>> 0, (R.edx >>> 0)); // 57e06d: mov dword ptr [ecx + 0x5c], edx
        R.eax = (R.m.u32(((0x9cf3a8) | 0) >>> 0)) | 0; // 57e070: mov eax, dword ptr [0x9cf3a8]
        R.edx = (R.m.u32(((0xae23a8) | 0) >>> 0)) | 0; // 57e075: mov edx, dword ptr [0xae23a8]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 57e07b: lea ecx, [eax + eax*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 57e07e: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 57e081: add ecx, eax
        R.eax = (((R.edx + R.ecx * 2) | 0)) | 0; // 57e083: lea eax, [edx + ecx*2]
        R.push((R.eax >>> 0)); // 57e086: push eax
        R.call(0x53b3d0, { n: 0, thisEcx: false, calleeClean: false }); // 57e087: call 0x53b3d0
        R.ecx = (R.m.u32(((R.esi + 0xee) | 0) >>> 0)) | 0; // 57e08c: mov ecx, dword ptr [esi + 0xee]
        R.m.w32(((R.ecx + 0x58) | 0) >>> 0, (R.eax >>> 0)); // 57e092: mov dword ptr [ecx + 0x58], eax
        R.edx = (R.m.u32(((R.esi + 0xee) | 0) >>> 0)) | 0; // 57e095: mov edx, dword ptr [esi + 0xee]
        R.eax = (R.m.u32(((R.esi + 0xf7) | 0) >>> 0)) | 0; // 57e09b: mov eax, dword ptr [esi + 0xf7]
        R.ecx = (R.m.u32(((R.edx + 0x58) | 0) >>> 0)) | 0; // 57e0a1: mov ecx, dword ptr [edx + 0x58]
        R.m.w32(((R.eax + 0x60) | 0) >>> 0, (R.ecx >>> 0)); // 57e0a4: mov dword ptr [eax + 0x60], ecx
        R.eax = (R.m.u32(((0x9cf430) | 0) >>> 0)) | 0; // 57e0a7: mov eax, dword ptr [0x9cf430]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 57e0ac: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 57e0af: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 57e0b2: add edx, eax
        R.eax = (R.m.u32(((0xae23a8) | 0) >>> 0)) | 0; // 57e0b4: mov eax, dword ptr [0xae23a8]
        R.ecx = (((R.eax + R.edx * 2) | 0)) | 0; // 57e0b9: lea ecx, [eax + edx*2]
        R.push((R.ecx >>> 0)); // 57e0bc: push ecx
        R.call(0x53b3d0, { n: 0, thisEcx: false, calleeClean: false }); // 57e0bd: call 0x53b3d0
        R.edx = (R.m.u32(((R.esi + 0xee) | 0) >>> 0)) | 0; // 57e0c2: mov edx, dword ptr [esi + 0xee]
        R.m.w32(((R.edx + 0x5c) | 0) >>> 0, (R.eax >>> 0)); // 57e0c8: mov dword ptr [edx + 0x5c], eax
        R.eax = (R.m.u32(((R.esi + 0xee) | 0) >>> 0)) | 0; // 57e0cb: mov eax, dword ptr [esi + 0xee]
        R.ecx = (R.m.u32(((R.esi + 0xf7) | 0) >>> 0)) | 0; // 57e0d1: mov ecx, dword ptr [esi + 0xf7]
        R.edx = (R.m.u32(((R.eax + 0x5c) | 0) >>> 0)) | 0; // 57e0d7: mov edx, dword ptr [eax + 0x5c]
        R.m.w32(((R.ecx + 0x64) | 0) >>> 0, (R.edx >>> 0)); // 57e0da: mov dword ptr [ecx + 0x64], edx
        R.eax = (R.m.u32(((0x9cf4a8) | 0) >>> 0)) | 0; // 57e0dd: mov eax, dword ptr [0x9cf4a8]
        R.edx = (R.m.u32(((0xae23a8) | 0) >>> 0)) | 0; // 57e0e2: mov edx, dword ptr [0xae23a8]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 57e0e8: lea ecx, [eax + eax*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 57e0eb: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 57e0ee: add ecx, eax
        R.eax = (((R.edx + R.ecx * 2) | 0)) | 0; // 57e0f0: lea eax, [edx + ecx*2]
        R.push((R.eax >>> 0)); // 57e0f3: push eax
        R.call(0x53b3d0, { n: 0, thisEcx: false, calleeClean: false }); // 57e0f4: call 0x53b3d0
        R.ecx = (R.m.u32(((R.esi + 0xee) | 0) >>> 0)) | 0; // 57e0f9: mov ecx, dword ptr [esi + 0xee]
        R.m.w32(((R.ecx + 0x60) | 0) >>> 0, (R.eax >>> 0)); // 57e0ff: mov dword ptr [ecx + 0x60], eax
        R.edx = (R.m.u32(((R.esi + 0xee) | 0) >>> 0)) | 0; // 57e102: mov edx, dword ptr [esi + 0xee]
        R.eax = (R.m.u32(((R.esi + 0xf7) | 0) >>> 0)) | 0; // 57e108: mov eax, dword ptr [esi + 0xf7]
        R.ecx = (R.m.u32(((R.edx + 0x60) | 0) >>> 0)) | 0; // 57e10e: mov ecx, dword ptr [edx + 0x60]
        R.m.w32(((R.eax + 0x68) | 0) >>> 0, (R.ecx >>> 0)); // 57e111: mov dword ptr [eax + 0x68], ecx
        R.eax = (R.m.u32(((0x9cf268) | 0) >>> 0)) | 0; // 57e114: mov eax, dword ptr [0x9cf268]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 57e119: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 57e11c: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 57e11f: add edx, eax
        R.eax = (R.m.u32(((0xae23a8) | 0) >>> 0)) | 0; // 57e121: mov eax, dword ptr [0xae23a8]
        R.ecx = (((R.eax + R.edx * 2) | 0)) | 0; // 57e126: lea ecx, [eax + edx*2]
        R.push((R.ecx >>> 0)); // 57e129: push ecx
        R.call(0x53b3d0, { n: 0, thisEcx: false, calleeClean: false }); // 57e12a: call 0x53b3d0
        R.edx = (R.m.u32(((R.esi + 0xee) | 0) >>> 0)) | 0; // 57e12f: mov edx, dword ptr [esi + 0xee]
        R.m.w32(((R.edx + 0x64) | 0) >>> 0, (R.eax >>> 0)); // 57e135: mov dword ptr [edx + 0x64], eax
        R.eax = (R.m.u32(((R.esi + 0xee) | 0) >>> 0)) | 0; // 57e138: mov eax, dword ptr [esi + 0xee]
        R.ecx = (R.m.u32(((R.esi + 0xf7) | 0) >>> 0)) | 0; // 57e13e: mov ecx, dword ptr [esi + 0xf7]
        R.edx = (R.m.u32(((R.eax + 0x64) | 0) >>> 0)) | 0; // 57e144: mov edx, dword ptr [eax + 0x64]
        R.m.w32(((R.ecx + 0x6c) | 0) >>> 0, (R.edx >>> 0)); // 57e147: mov dword ptr [ecx + 0x6c], edx
        R.eax = (R.m.u32(((0x9cf2e4) | 0) >>> 0)) | 0; // 57e14a: mov eax, dword ptr [0x9cf2e4]
        R.edx = (R.m.u32(((0xae23a8) | 0) >>> 0)) | 0; // 57e14f: mov edx, dword ptr [0xae23a8]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 57e155: lea ecx, [eax + eax*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 57e158: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 57e15b: add ecx, eax
        R.eax = (((R.edx + R.ecx * 2) | 0)) | 0; // 57e15d: lea eax, [edx + ecx*2]
        R.push((R.eax >>> 0)); // 57e160: push eax
        R.call(0x53b3d0, { n: 0, thisEcx: false, calleeClean: false }); // 57e161: call 0x53b3d0
        R.ecx = (R.m.u32(((R.esi + 0xee) | 0) >>> 0)) | 0; // 57e166: mov ecx, dword ptr [esi + 0xee]
        R.m.w32(((R.ecx + 0x68) | 0) >>> 0, (R.eax >>> 0)); // 57e16c: mov dword ptr [ecx + 0x68], eax
        R.edx = (R.m.u32(((R.esi + 0xee) | 0) >>> 0)) | 0; // 57e16f: mov edx, dword ptr [esi + 0xee]
        R.eax = (R.m.u32(((R.esi + 0xf7) | 0) >>> 0)) | 0; // 57e175: mov eax, dword ptr [esi + 0xf7]
        R.ecx = (R.m.u32(((R.edx + 0x68) | 0) >>> 0)) | 0; // 57e17b: mov ecx, dword ptr [edx + 0x68]
        R.m.w32(((R.eax + 0x70) | 0) >>> 0, (R.ecx >>> 0)); // 57e17e: mov dword ptr [eax + 0x70], ecx
        R.eax = (R.m.u32(((0x9cf450) | 0) >>> 0)) | 0; // 57e181: mov eax, dword ptr [0x9cf450]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 57e186: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 57e189: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 57e18c: add edx, eax
        R.eax = (R.m.u32(((0xae23a8) | 0) >>> 0)) | 0; // 57e18e: mov eax, dword ptr [0xae23a8]
        R.ecx = (((R.eax + R.edx * 2) | 0)) | 0; // 57e193: lea ecx, [eax + edx*2]
        R.push((R.ecx >>> 0)); // 57e196: push ecx
        R.call(0x53b3d0, { n: 0, thisEcx: false, calleeClean: false }); // 57e197: call 0x53b3d0
        R.edx = (R.m.u32(((R.esi + 0xee) | 0) >>> 0)) | 0; // 57e19c: mov edx, dword ptr [esi + 0xee]
        R.m.w32(((R.edx + 0x6c) | 0) >>> 0, (R.eax >>> 0)); // 57e1a2: mov dword ptr [edx + 0x6c], eax
        R.eax = (R.m.u32(((R.esi + 0xee) | 0) >>> 0)) | 0; // 57e1a5: mov eax, dword ptr [esi + 0xee]
        R.ecx = (R.m.u32(((R.esi + 0xf7) | 0) >>> 0)) | 0; // 57e1ab: mov ecx, dword ptr [esi + 0xf7]
        R.edx = (R.m.u32(((R.eax + 0x6c) | 0) >>> 0)) | 0; // 57e1b1: mov edx, dword ptr [eax + 0x6c]
        R.m.w32(((R.ecx + 0x78) | 0) >>> 0, (R.edx >>> 0)); // 57e1b4: mov dword ptr [ecx + 0x78], edx
        R.eax = (R.m.u32(((0x9cf2b4) | 0) >>> 0)) | 0; // 57e1b7: mov eax, dword ptr [0x9cf2b4]
        R.edx = (R.m.u32(((0xae23a8) | 0) >>> 0)) | 0; // 57e1bc: mov edx, dword ptr [0xae23a8]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 57e1c2: lea ecx, [eax + eax*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 57e1c5: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 57e1c8: add ecx, eax
        R.eax = (((R.edx + R.ecx * 2) | 0)) | 0; // 57e1ca: lea eax, [edx + ecx*2]
        R.push((R.eax >>> 0)); // 57e1cd: push eax
        R.call(0x53b3d0, { n: 0, thisEcx: false, calleeClean: false }); // 57e1ce: call 0x53b3d0
        R.ecx = (R.m.u32(((R.esi + 0xee) | 0) >>> 0)) | 0; // 57e1d3: mov ecx, dword ptr [esi + 0xee]
        R.m.w32(((R.ecx + 0x70) | 0) >>> 0, (R.eax >>> 0)); // 57e1d9: mov dword ptr [ecx + 0x70], eax
        R.edx = (R.m.u32(((R.esi + 0xee) | 0) >>> 0)) | 0; // 57e1dc: mov edx, dword ptr [esi + 0xee]
        R.eax = (R.m.u32(((R.esi + 0xf7) | 0) >>> 0)) | 0; // 57e1e2: mov eax, dword ptr [esi + 0xf7]
        R.ecx = (R.m.u32(((R.edx + 0x70) | 0) >>> 0)) | 0; // 57e1e8: mov ecx, dword ptr [edx + 0x70]
        R.m.w32(((R.eax + 0x7c) | 0) >>> 0, (R.ecx >>> 0)); // 57e1eb: mov dword ptr [eax + 0x7c], ecx
        R.eax = (R.m.u32(((0x9cf35c) | 0) >>> 0)) | 0; // 57e1ee: mov eax, dword ptr [0x9cf35c]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 57e1f3: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 57e1f6: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 57e1f9: add edx, eax
        R.eax = (R.m.u32(((0xae23a8) | 0) >>> 0)) | 0; // 57e1fb: mov eax, dword ptr [0xae23a8]
        R.ecx = (((R.eax + R.edx * 2) | 0)) | 0; // 57e200: lea ecx, [eax + edx*2]
        R.push((R.ecx >>> 0)); // 57e203: push ecx
        R.call(0x53b3d0, { n: 0, thisEcx: false, calleeClean: false }); // 57e204: call 0x53b3d0
        R.edx = (R.m.u32(((R.esi + 0xee) | 0) >>> 0)) | 0; // 57e209: mov edx, dword ptr [esi + 0xee]
        R.m.w32(((R.edx + 0x74) | 0) >>> 0, (R.eax >>> 0)); // 57e20f: mov dword ptr [edx + 0x74], eax
        R.eax = (R.m.u32(((R.esi + 0xee) | 0) >>> 0)) | 0; // 57e212: mov eax, dword ptr [esi + 0xee]
        R.ecx = (R.m.u32(((R.esi + 0xf7) | 0) >>> 0)) | 0; // 57e218: mov ecx, dword ptr [esi + 0xf7]
        R.edx = (R.m.u32(((R.eax + 0x74) | 0) >>> 0)) | 0; // 57e21e: mov edx, dword ptr [eax + 0x74]
        R.m.w32(((R.ecx + 0x80) | 0) >>> 0, (R.edx >>> 0)); // 57e221: mov dword ptr [ecx + 0x80], edx
        R.eax = (R.m.u32(((0x9cf228) | 0) >>> 0)) | 0; // 57e227: mov eax, dword ptr [0x9cf228]
        R.edx = (R.m.u32(((0xae23a8) | 0) >>> 0)) | 0; // 57e22c: mov edx, dword ptr [0xae23a8]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 57e232: lea ecx, [eax + eax*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 57e235: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 57e238: add ecx, eax
        R.eax = (((R.edx + R.ecx * 2) | 0)) | 0; // 57e23a: lea eax, [edx + ecx*2]
        R.push((R.eax >>> 0)); // 57e23d: push eax
        R.call(0x53b3d0, { n: 0, thisEcx: false, calleeClean: false }); // 57e23e: call 0x53b3d0
        R.ecx = (R.m.u32(((R.esi + 0xee) | 0) >>> 0)) | 0; // 57e243: mov ecx, dword ptr [esi + 0xee]
        R.m.w32(((R.ecx + 0x78) | 0) >>> 0, (R.eax >>> 0)); // 57e249: mov dword ptr [ecx + 0x78], eax
        R.edx = (R.m.u32(((R.esi + 0xee) | 0) >>> 0)) | 0; // 57e24c: mov edx, dword ptr [esi + 0xee]
        R.eax = (R.m.u32(((R.esi + 0xf7) | 0) >>> 0)) | 0; // 57e252: mov eax, dword ptr [esi + 0xf7]
        R.ecx = (R.m.u32(((R.edx + 0x78) | 0) >>> 0)) | 0; // 57e258: mov ecx, dword ptr [edx + 0x78]
        R.m.w32(((R.eax + 0x84) | 0) >>> 0, (R.ecx >>> 0)); // 57e25b: mov dword ptr [eax + 0x84], ecx
        R.eax = (R.m.u32(((0x9cf488) | 0) >>> 0)) | 0; // 57e261: mov eax, dword ptr [0x9cf488]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 57e266: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 57e269: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 57e26c: add edx, eax
        R.eax = (R.m.u32(((0xae23a8) | 0) >>> 0)) | 0; // 57e26e: mov eax, dword ptr [0xae23a8]
        R.ecx = (((R.eax + R.edx * 2) | 0)) | 0; // 57e273: lea ecx, [eax + edx*2]
        R.push((R.ecx >>> 0)); // 57e276: push ecx
        R.call(0x53b3d0, { n: 16, thisEcx: false, calleeClean: false }); // 57e277: call 0x53b3d0
        R.edx = (R.m.u32(((R.esi + 0xee) | 0) >>> 0)) | 0; // 57e27c: mov edx, dword ptr [esi + 0xee]
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 57e282: add esp, 0x40
        R.m.w32(((R.edx + 0x7c) | 0) >>> 0, (R.eax >>> 0)); // 57e285: mov dword ptr [edx + 0x7c], eax
        R.eax = (R.m.u32(((R.esi + 0xee) | 0) >>> 0)) | 0; // 57e288: mov eax, dword ptr [esi + 0xee]
        R.ecx = (R.m.u32(((R.esi + 0xf7) | 0) >>> 0)) | 0; // 57e28e: mov ecx, dword ptr [esi + 0xf7]
        R.edx = (R.m.u32(((R.eax + 0x7c) | 0) >>> 0)) | 0; // 57e294: mov edx, dword ptr [eax + 0x7c]
        R.m.w32(((R.ecx + 0x88) | 0) >>> 0, (R.edx >>> 0)); // 57e297: mov dword ptr [ecx + 0x88], edx
        R.eax = (R.m.u32(((0x9cf3a0) | 0) >>> 0)) | 0; // 57e29d: mov eax, dword ptr [0x9cf3a0]
        R.edx = (R.m.u32(((0xae23a8) | 0) >>> 0)) | 0; // 57e2a2: mov edx, dword ptr [0xae23a8]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 57e2a8: lea ecx, [eax + eax*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 57e2ab: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 57e2ae: add ecx, eax
        R.eax = (((R.edx + R.ecx * 2) | 0)) | 0; // 57e2b0: lea eax, [edx + ecx*2]
        R.push((R.eax >>> 0)); // 57e2b3: push eax
        R.call(0x53b3d0, { n: 0, thisEcx: false, calleeClean: false }); // 57e2b4: call 0x53b3d0
        R.ecx = (R.m.u32(((R.esi + 0xee) | 0) >>> 0)) | 0; // 57e2b9: mov ecx, dword ptr [esi + 0xee]
        R.m.w32(((R.ecx + 0x80) | 0) >>> 0, (R.eax >>> 0)); // 57e2bf: mov dword ptr [ecx + 0x80], eax
        R.edx = (R.m.u32(((R.esi + 0xee) | 0) >>> 0)) | 0; // 57e2c5: mov edx, dword ptr [esi + 0xee]
        R.eax = (R.m.u32(((R.esi + 0xf7) | 0) >>> 0)) | 0; // 57e2cb: mov eax, dword ptr [esi + 0xf7]
        R.ecx = (R.m.u32(((R.edx + 0x80) | 0) >>> 0)) | 0; // 57e2d1: mov ecx, dword ptr [edx + 0x80]
        R.m.w32(((R.eax + 0x90) | 0) >>> 0, (R.ecx >>> 0)); // 57e2d7: mov dword ptr [eax + 0x90], ecx
        R.eax = (R.m.u32(((0x9cf344) | 0) >>> 0)) | 0; // 57e2dd: mov eax, dword ptr [0x9cf344]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 57e2e2: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 57e2e5: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 57e2e8: add edx, eax
        R.eax = (R.m.u32(((0xae23a8) | 0) >>> 0)) | 0; // 57e2ea: mov eax, dword ptr [0xae23a8]
        R.ecx = (((R.eax + R.edx * 2) | 0)) | 0; // 57e2ef: lea ecx, [eax + edx*2]
        R.push((R.ecx >>> 0)); // 57e2f2: push ecx
        R.call(0x53b3d0, { n: 0, thisEcx: false, calleeClean: false }); // 57e2f3: call 0x53b3d0
        R.edx = (R.m.u32(((R.esi + 0xee) | 0) >>> 0)) | 0; // 57e2f8: mov edx, dword ptr [esi + 0xee]
        R.m.w32(((R.edx + 0x84) | 0) >>> 0, (R.eax >>> 0)); // 57e2fe: mov dword ptr [edx + 0x84], eax
        R.eax = (R.m.u32(((R.esi + 0xee) | 0) >>> 0)) | 0; // 57e304: mov eax, dword ptr [esi + 0xee]
        R.ecx = (R.m.u32(((R.esi + 0xf7) | 0) >>> 0)) | 0; // 57e30a: mov ecx, dword ptr [esi + 0xf7]
        R.edx = (R.m.u32(((R.eax + 0x84) | 0) >>> 0)) | 0; // 57e310: mov edx, dword ptr [eax + 0x84]
        R.m.w32(((R.ecx + 0x94) | 0) >>> 0, (R.edx >>> 0)); // 57e316: mov dword ptr [ecx + 0x94], edx
        R.eax = (R.m.u32(((0x9cf470) | 0) >>> 0)) | 0; // 57e31c: mov eax, dword ptr [0x9cf470]
        R.edx = (R.m.u32(((0xae23a8) | 0) >>> 0)) | 0; // 57e321: mov edx, dword ptr [0xae23a8]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 57e327: lea ecx, [eax + eax*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 57e32a: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 57e32d: add ecx, eax
        R.eax = (((R.edx + R.ecx * 2) | 0)) | 0; // 57e32f: lea eax, [edx + ecx*2]
        R.push((R.eax >>> 0)); // 57e332: push eax
        R.call(0x53b3d0, { n: 0, thisEcx: false, calleeClean: false }); // 57e333: call 0x53b3d0
        R.ecx = (R.m.u32(((R.esi + 0xee) | 0) >>> 0)) | 0; // 57e338: mov ecx, dword ptr [esi + 0xee]
        R.m.w32(((R.ecx + 0x88) | 0) >>> 0, (R.eax >>> 0)); // 57e33e: mov dword ptr [ecx + 0x88], eax
        R.edx = (R.m.u32(((R.esi + 0xee) | 0) >>> 0)) | 0; // 57e344: mov edx, dword ptr [esi + 0xee]
        R.eax = (R.m.u32(((R.esi + 0xf7) | 0) >>> 0)) | 0; // 57e34a: mov eax, dword ptr [esi + 0xf7]
        R.ecx = (R.m.u32(((R.edx + 0x88) | 0) >>> 0)) | 0; // 57e350: mov ecx, dword ptr [edx + 0x88]
        R.m.w32(((R.eax + 0x98) | 0) >>> 0, (R.ecx >>> 0)); // 57e356: mov dword ptr [eax + 0x98], ecx
        R.eax = (R.m.u32(((0x9cf434) | 0) >>> 0)) | 0; // 57e35c: mov eax, dword ptr [0x9cf434]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 57e361: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 57e364: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 57e367: add edx, eax
        R.eax = (R.m.u32(((0xae23a8) | 0) >>> 0)) | 0; // 57e369: mov eax, dword ptr [0xae23a8]
        R.ecx = (((R.eax + R.edx * 2) | 0)) | 0; // 57e36e: lea ecx, [eax + edx*2]
        R.push((R.ecx >>> 0)); // 57e371: push ecx
        R.call(0x53b3d0, { n: 0, thisEcx: false, calleeClean: false }); // 57e372: call 0x53b3d0
        R.edx = (R.m.u32(((R.esi + 0xee) | 0) >>> 0)) | 0; // 57e377: mov edx, dword ptr [esi + 0xee]
        R.m.w32(((R.edx + 0x8c) | 0) >>> 0, (R.eax >>> 0)); // 57e37d: mov dword ptr [edx + 0x8c], eax
        R.eax = (R.m.u32(((R.esi + 0xee) | 0) >>> 0)) | 0; // 57e383: mov eax, dword ptr [esi + 0xee]
        R.ecx = (R.m.u32(((R.esi + 0xf7) | 0) >>> 0)) | 0; // 57e389: mov ecx, dword ptr [esi + 0xf7]
        R.edx = (R.m.u32(((R.eax + 0x8c) | 0) >>> 0)) | 0; // 57e38f: mov edx, dword ptr [eax + 0x8c]
        R.m.w32(((R.ecx + 0x9c) | 0) >>> 0, (R.edx >>> 0)); // 57e395: mov dword ptr [ecx + 0x9c], edx
        R.eax = (R.m.u32(((0x9cf444) | 0) >>> 0)) | 0; // 57e39b: mov eax, dword ptr [0x9cf444]
        R.edx = (R.m.u32(((0xae23a8) | 0) >>> 0)) | 0; // 57e3a0: mov edx, dword ptr [0xae23a8]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 57e3a6: lea ecx, [eax + eax*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 57e3a9: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 57e3ac: add ecx, eax
        R.eax = (((R.edx + R.ecx * 2) | 0)) | 0; // 57e3ae: lea eax, [edx + ecx*2]
        R.push((R.eax >>> 0)); // 57e3b1: push eax
        R.call(0x53b3d0, { n: 0, thisEcx: false, calleeClean: false }); // 57e3b2: call 0x53b3d0
        R.ecx = (R.m.u32(((R.esi + 0xee) | 0) >>> 0)) | 0; // 57e3b7: mov ecx, dword ptr [esi + 0xee]
        R.m.w32(((R.ecx + 0x90) | 0) >>> 0, (R.eax >>> 0)); // 57e3bd: mov dword ptr [ecx + 0x90], eax
        R.edx = (R.m.u32(((R.esi + 0xee) | 0) >>> 0)) | 0; // 57e3c3: mov edx, dword ptr [esi + 0xee]
        R.eax = (R.m.u32(((R.esi + 0xf7) | 0) >>> 0)) | 0; // 57e3c9: mov eax, dword ptr [esi + 0xf7]
        R.ecx = (R.m.u32(((R.edx + 0x90) | 0) >>> 0)) | 0; // 57e3cf: mov ecx, dword ptr [edx + 0x90]
        R.m.w32(((R.eax + 0xa0) | 0) >>> 0, (R.ecx >>> 0)); // 57e3d5: mov dword ptr [eax + 0xa0], ecx
        R.eax = (R.m.u32(((0x9cf22c) | 0) >>> 0)) | 0; // 57e3db: mov eax, dword ptr [0x9cf22c]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 57e3e0: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 57e3e3: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 57e3e6: add edx, eax
        R.eax = (R.m.u32(((0xae23a8) | 0) >>> 0)) | 0; // 57e3e8: mov eax, dword ptr [0xae23a8]
        R.ecx = (((R.eax + R.edx * 2) | 0)) | 0; // 57e3ed: lea ecx, [eax + edx*2]
        R.push((R.ecx >>> 0)); // 57e3f0: push ecx
        R.call(0x53b3d0, { n: 0, thisEcx: false, calleeClean: false }); // 57e3f1: call 0x53b3d0
        R.edx = (R.m.u32(((R.esi + 0xee) | 0) >>> 0)) | 0; // 57e3f6: mov edx, dword ptr [esi + 0xee]
        R.m.w32(((R.edx + 0x94) | 0) >>> 0, (R.eax >>> 0)); // 57e3fc: mov dword ptr [edx + 0x94], eax
        R.eax = (R.m.u32(((R.esi + 0xee) | 0) >>> 0)) | 0; // 57e402: mov eax, dword ptr [esi + 0xee]
        R.ecx = (R.m.u32(((R.esi + 0xf7) | 0) >>> 0)) | 0; // 57e408: mov ecx, dword ptr [esi + 0xf7]
        R.edx = (R.m.u32(((R.eax + 0x94) | 0) >>> 0)) | 0; // 57e40e: mov edx, dword ptr [eax + 0x94]
        R.m.w32(((R.ecx + 0xa4) | 0) >>> 0, (R.edx >>> 0)); // 57e414: mov dword ptr [ecx + 0xa4], edx
        R.eax = (R.m.u32(((0x9cf3c4) | 0) >>> 0)) | 0; // 57e41a: mov eax, dword ptr [0x9cf3c4]
        R.edx = (R.m.u32(((0xae23a8) | 0) >>> 0)) | 0; // 57e41f: mov edx, dword ptr [0xae23a8]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 57e425: lea ecx, [eax + eax*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 57e428: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 57e42b: add ecx, eax
        R.eax = (((R.edx + R.ecx * 2) | 0)) | 0; // 57e42d: lea eax, [edx + ecx*2]
        R.push((R.eax >>> 0)); // 57e430: push eax
        R.call(0x53b3d0, { n: 0, thisEcx: false, calleeClean: false }); // 57e431: call 0x53b3d0
        R.ecx = (R.m.u32(((R.esi + 0xee) | 0) >>> 0)) | 0; // 57e436: mov ecx, dword ptr [esi + 0xee]
        R.m.w32(((R.ecx + 0x98) | 0) >>> 0, (R.eax >>> 0)); // 57e43c: mov dword ptr [ecx + 0x98], eax
        R.edx = (R.m.u32(((R.esi + 0xee) | 0) >>> 0)) | 0; // 57e442: mov edx, dword ptr [esi + 0xee]
        R.eax = (R.m.u32(((R.esi + 0xf7) | 0) >>> 0)) | 0; // 57e448: mov eax, dword ptr [esi + 0xf7]
        R.ecx = (R.m.u32(((R.edx + 0x98) | 0) >>> 0)) | 0; // 57e44e: mov ecx, dword ptr [edx + 0x98]
        R.m.w32(((R.eax + 0xa8) | 0) >>> 0, (R.ecx >>> 0)); // 57e454: mov dword ptr [eax + 0xa8], ecx
        R.eax = (R.m.u32(((0x9cf304) | 0) >>> 0)) | 0; // 57e45a: mov eax, dword ptr [0x9cf304]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 57e45f: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 57e462: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 57e465: add edx, eax
        R.eax = (R.m.u32(((0xae23a8) | 0) >>> 0)) | 0; // 57e467: mov eax, dword ptr [0xae23a8]
        R.ecx = (((R.eax + R.edx * 2) | 0)) | 0; // 57e46c: lea ecx, [eax + edx*2]
        R.push((R.ecx >>> 0)); // 57e46f: push ecx
        R.call(0x53b3d0, { n: 0, thisEcx: false, calleeClean: false }); // 57e470: call 0x53b3d0
        R.edx = (R.m.u32(((R.esi + 0xee) | 0) >>> 0)) | 0; // 57e475: mov edx, dword ptr [esi + 0xee]
        R.m.w32(((R.edx + 0x9c) | 0) >>> 0, (R.eax >>> 0)); // 57e47b: mov dword ptr [edx + 0x9c], eax
        R.eax = (R.m.u32(((R.esi + 0xee) | 0) >>> 0)) | 0; // 57e481: mov eax, dword ptr [esi + 0xee]
        R.ecx = (R.m.u32(((R.esi + 0xf7) | 0) >>> 0)) | 0; // 57e487: mov ecx, dword ptr [esi + 0xf7]
        R.edx = (R.m.u32(((R.eax + 0x9c) | 0) >>> 0)) | 0; // 57e48d: mov edx, dword ptr [eax + 0x9c]
        R.m.w32(((R.ecx + 0xac) | 0) >>> 0, (R.edx >>> 0)); // 57e493: mov dword ptr [ecx + 0xac], edx
        R.eax = (R.m.u32(((0x9cf2dc) | 0) >>> 0)) | 0; // 57e499: mov eax, dword ptr [0x9cf2dc]
        R.edx = (R.m.u32(((0xae23a8) | 0) >>> 0)) | 0; // 57e49e: mov edx, dword ptr [0xae23a8]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 57e4a4: lea ecx, [eax + eax*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 57e4a7: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 57e4aa: add ecx, eax
        R.eax = (((R.edx + R.ecx * 2) | 0)) | 0; // 57e4ac: lea eax, [edx + ecx*2]
        R.push((R.eax >>> 0)); // 57e4af: push eax
        R.call(0x53b3d0, { n: 0, thisEcx: false, calleeClean: false }); // 57e4b0: call 0x53b3d0
        R.ecx = (R.m.u32(((R.esi + 0xee) | 0) >>> 0)) | 0; // 57e4b5: mov ecx, dword ptr [esi + 0xee]
        R.m.w32(((R.ecx + 0xa0) | 0) >>> 0, (R.eax >>> 0)); // 57e4bb: mov dword ptr [ecx + 0xa0], eax
        R.edx = (R.m.u32(((R.esi + 0xee) | 0) >>> 0)) | 0; // 57e4c1: mov edx, dword ptr [esi + 0xee]
        R.eax = (R.m.u32(((R.esi + 0xf7) | 0) >>> 0)) | 0; // 57e4c7: mov eax, dword ptr [esi + 0xf7]
        R.ecx = (R.m.u32(((R.edx + 0xa0) | 0) >>> 0)) | 0; // 57e4cd: mov ecx, dword ptr [edx + 0xa0]
        R.m.w32(((R.eax + 0xb0) | 0) >>> 0, (R.ecx >>> 0)); // 57e4d3: mov dword ptr [eax + 0xb0], ecx
        R.eax = (R.m.u32(((0x9cf2ac) | 0) >>> 0)) | 0; // 57e4d9: mov eax, dword ptr [0x9cf2ac]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 57e4de: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 57e4e1: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 57e4e4: add edx, eax
        R.eax = (R.m.u32(((0xae23a8) | 0) >>> 0)) | 0; // 57e4e6: mov eax, dword ptr [0xae23a8]
        R.ecx = (((R.eax + R.edx * 2) | 0)) | 0; // 57e4eb: lea ecx, [eax + edx*2]
        R.push((R.ecx >>> 0)); // 57e4ee: push ecx
        R.call(0x53b3d0, { n: 0, thisEcx: false, calleeClean: false }); // 57e4ef: call 0x53b3d0
        R.edx = (R.m.u32(((R.esi + 0xee) | 0) >>> 0)) | 0; // 57e4f4: mov edx, dword ptr [esi + 0xee]
        R.m.w32(((R.edx + 0xa4) | 0) >>> 0, (R.eax >>> 0)); // 57e4fa: mov dword ptr [edx + 0xa4], eax
        R.eax = (R.m.u32(((R.esi + 0xee) | 0) >>> 0)) | 0; // 57e500: mov eax, dword ptr [esi + 0xee]
        R.ecx = (R.m.u32(((R.esi + 0xf7) | 0) >>> 0)) | 0; // 57e506: mov ecx, dword ptr [esi + 0xf7]
        R.edx = (R.m.u32(((R.eax + 0xa4) | 0) >>> 0)) | 0; // 57e50c: mov edx, dword ptr [eax + 0xa4]
        R.m.w32(((R.ecx + 0xb4) | 0) >>> 0, (R.edx >>> 0)); // 57e512: mov dword ptr [ecx + 0xb4], edx
        R.eax = (R.m.u32(((0x9cf51c) | 0) >>> 0)) | 0; // 57e518: mov eax, dword ptr [0x9cf51c]
        R.edx = (R.m.u32(((0xae23a8) | 0) >>> 0)) | 0; // 57e51d: mov edx, dword ptr [0xae23a8]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 57e523: lea ecx, [eax + eax*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 57e526: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 57e529: add ecx, eax
        R.eax = (((R.edx + R.ecx * 2) | 0)) | 0; // 57e52b: lea eax, [edx + ecx*2]
        R.push((R.eax >>> 0)); // 57e52e: push eax
        R.call(0x53b3d0, { n: 0, thisEcx: false, calleeClean: false }); // 57e52f: call 0x53b3d0
        R.ecx = (R.m.u32(((R.esi + 0xee) | 0) >>> 0)) | 0; // 57e534: mov ecx, dword ptr [esi + 0xee]
        R.m.w32(((R.ecx + 0xa8) | 0) >>> 0, (R.eax >>> 0)); // 57e53a: mov dword ptr [ecx + 0xa8], eax
        R.edx = (R.m.u32(((R.esi + 0xee) | 0) >>> 0)) | 0; // 57e540: mov edx, dword ptr [esi + 0xee]
        R.eax = (R.m.u32(((R.esi + 0xf7) | 0) >>> 0)) | 0; // 57e546: mov eax, dword ptr [esi + 0xf7]
        R.ecx = (R.m.u32(((R.edx + 0xa8) | 0) >>> 0)) | 0; // 57e54c: mov ecx, dword ptr [edx + 0xa8]
        R.m.w32(((R.eax + 0xb8) | 0) >>> 0, (R.ecx >>> 0)); // 57e552: mov dword ptr [eax + 0xb8], ecx
        R.eax = (R.m.u32(((0x9cf45c) | 0) >>> 0)) | 0; // 57e558: mov eax, dword ptr [0x9cf45c]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 57e55d: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 57e560: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 57e563: add edx, eax
        R.eax = (R.m.u32(((0xae23a8) | 0) >>> 0)) | 0; // 57e565: mov eax, dword ptr [0xae23a8]
        R.ecx = (((R.eax + R.edx * 2) | 0)) | 0; // 57e56a: lea ecx, [eax + edx*2]
        R.push((R.ecx >>> 0)); // 57e56d: push ecx
        R.call(0x53b3d0, { n: 0, thisEcx: false, calleeClean: false }); // 57e56e: call 0x53b3d0
        R.edx = (R.m.u32(((R.esi + 0xee) | 0) >>> 0)) | 0; // 57e573: mov edx, dword ptr [esi + 0xee]
        R.m.w32(((R.edx + 0xac) | 0) >>> 0, (R.eax >>> 0)); // 57e579: mov dword ptr [edx + 0xac], eax
        R.eax = (R.m.u32(((R.esi + 0xee) | 0) >>> 0)) | 0; // 57e57f: mov eax, dword ptr [esi + 0xee]
        R.ecx = (R.m.u32(((R.esi + 0xf7) | 0) >>> 0)) | 0; // 57e585: mov ecx, dword ptr [esi + 0xf7]
        R.edx = (R.m.u32(((R.eax + 0xac) | 0) >>> 0)) | 0; // 57e58b: mov edx, dword ptr [eax + 0xac]
        R.m.w32(((R.ecx + 0xc0) | 0) >>> 0, (R.edx >>> 0)); // 57e591: mov dword ptr [ecx + 0xc0], edx
        R.eax = (R.m.u32(((0x9cf2f4) | 0) >>> 0)) | 0; // 57e597: mov eax, dword ptr [0x9cf2f4]
        R.edx = (R.m.u32(((0xae23a8) | 0) >>> 0)) | 0; // 57e59c: mov edx, dword ptr [0xae23a8]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 57e5a2: lea ecx, [eax + eax*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 57e5a5: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 57e5a8: add ecx, eax
        R.eax = (((R.edx + R.ecx * 2) | 0)) | 0; // 57e5aa: lea eax, [edx + ecx*2]
        R.push((R.eax >>> 0)); // 57e5ad: push eax
        R.call(0x53b3d0, { n: 0, thisEcx: false, calleeClean: false }); // 57e5ae: call 0x53b3d0
        R.ecx = (R.m.u32(((R.esi + 0xee) | 0) >>> 0)) | 0; // 57e5b3: mov ecx, dword ptr [esi + 0xee]
        R.m.w32(((R.ecx + 0xb0) | 0) >>> 0, (R.eax >>> 0)); // 57e5b9: mov dword ptr [ecx + 0xb0], eax
        R.edx = (R.m.u32(((R.esi + 0xee) | 0) >>> 0)) | 0; // 57e5bf: mov edx, dword ptr [esi + 0xee]
        R.eax = (R.m.u32(((R.esi + 0xf7) | 0) >>> 0)) | 0; // 57e5c5: mov eax, dword ptr [esi + 0xf7]
        R.ecx = (R.m.u32(((R.edx + 0xb0) | 0) >>> 0)) | 0; // 57e5cb: mov ecx, dword ptr [edx + 0xb0]
        R.m.w32(((R.eax + 0xc4) | 0) >>> 0, (R.ecx >>> 0)); // 57e5d1: mov dword ptr [eax + 0xc4], ecx
        R.eax = (R.m.u32(((0x9cf258) | 0) >>> 0)) | 0; // 57e5d7: mov eax, dword ptr [0x9cf258]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 57e5dc: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 57e5df: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 57e5e2: add edx, eax
        R.eax = (R.m.u32(((0xae23a8) | 0) >>> 0)) | 0; // 57e5e4: mov eax, dword ptr [0xae23a8]
        R.ecx = (((R.eax + R.edx * 2) | 0)) | 0; // 57e5e9: lea ecx, [eax + edx*2]
        R.push((R.ecx >>> 0)); // 57e5ec: push ecx
        R.call(0x53b3d0, { n: 0, thisEcx: false, calleeClean: false }); // 57e5ed: call 0x53b3d0
        R.edx = (R.m.u32(((R.esi + 0xee) | 0) >>> 0)) | 0; // 57e5f2: mov edx, dword ptr [esi + 0xee]
        R.m.w32(((R.edx + 0xb4) | 0) >>> 0, (R.eax >>> 0)); // 57e5f8: mov dword ptr [edx + 0xb4], eax
        R.eax = (R.m.u32(((R.esi + 0xee) | 0) >>> 0)) | 0; // 57e5fe: mov eax, dword ptr [esi + 0xee]
        R.ecx = (R.m.u32(((R.esi + 0xf7) | 0) >>> 0)) | 0; // 57e604: mov ecx, dword ptr [esi + 0xf7]
        R.edx = (R.m.u32(((R.eax + 0xb4) | 0) >>> 0)) | 0; // 57e60a: mov edx, dword ptr [eax + 0xb4]
        R.m.w32(((R.ecx + 0xc8) | 0) >>> 0, (R.edx >>> 0)); // 57e610: mov dword ptr [ecx + 0xc8], edx
        R.eax = (R.m.u32(((0x9cf3a4) | 0) >>> 0)) | 0; // 57e616: mov eax, dword ptr [0x9cf3a4]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 57e61b: lea ecx, [eax + eax*8]
        R.edx = (R.m.u32(((0xae23a8) | 0) >>> 0)) | 0; // 57e61e: mov edx, dword ptr [0xae23a8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 57e624: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 57e627: add ecx, eax
        R.eax = (((R.edx + R.ecx * 2) | 0)) | 0; // 57e629: lea eax, [edx + ecx*2]
        R.push((R.eax >>> 0)); // 57e62c: push eax
        R.call(0x53b3d0, { n: 0, thisEcx: false, calleeClean: false }); // 57e62d: call 0x53b3d0
        R.ecx = (R.m.u32(((R.esi + 0xee) | 0) >>> 0)) | 0; // 57e632: mov ecx, dword ptr [esi + 0xee]
        R.m.w32(((R.ecx + 0xb8) | 0) >>> 0, (R.eax >>> 0)); // 57e638: mov dword ptr [ecx + 0xb8], eax
        R.edx = (R.m.u32(((R.esi + 0xee) | 0) >>> 0)) | 0; // 57e63e: mov edx, dword ptr [esi + 0xee]
        R.eax = (R.m.u32(((R.esi + 0xf7) | 0) >>> 0)) | 0; // 57e644: mov eax, dword ptr [esi + 0xf7]
        R.ecx = (R.m.u32(((R.edx + 0xb8) | 0) >>> 0)) | 0; // 57e64a: mov ecx, dword ptr [edx + 0xb8]
        R.m.w32(((R.eax + 0xcc) | 0) >>> 0, (R.ecx >>> 0)); // 57e650: mov dword ptr [eax + 0xcc], ecx
        R.eax = (R.m.u32(((0x9cf2ec) | 0) >>> 0)) | 0; // 57e656: mov eax, dword ptr [0x9cf2ec]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 57e65b: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 57e65e: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 57e661: add edx, eax
        R.eax = (R.m.u32(((0xae23a8) | 0) >>> 0)) | 0; // 57e663: mov eax, dword ptr [0xae23a8]
        R.ecx = (((R.eax + R.edx * 2) | 0)) | 0; // 57e668: lea ecx, [eax + edx*2]
        R.push((R.ecx >>> 0)); // 57e66b: push ecx
        R.call(0x53b3d0, { n: 16, thisEcx: false, calleeClean: false }); // 57e66c: call 0x53b3d0
        R.edx = (R.m.u32(((R.esi + 0xee) | 0) >>> 0)) | 0; // 57e671: mov edx, dword ptr [esi + 0xee]
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 57e677: add esp, 0x40
        R.m.w32(((R.edx + 0xbc) | 0) >>> 0, (R.eax >>> 0)); // 57e67a: mov dword ptr [edx + 0xbc], eax
        R.eax = (R.m.u32(((R.esi + 0xee) | 0) >>> 0)) | 0; // 57e680: mov eax, dword ptr [esi + 0xee]
        R.ecx = (R.m.u32(((R.esi + 0xf7) | 0) >>> 0)) | 0; // 57e686: mov ecx, dword ptr [esi + 0xf7]
        R.edx = (R.m.u32(((R.eax + 0xbc) | 0) >>> 0)) | 0; // 57e68c: mov edx, dword ptr [eax + 0xbc]
        R.m.w32(((R.ecx + 0xd0) | 0) >>> 0, (R.edx >>> 0)); // 57e692: mov dword ptr [ecx + 0xd0], edx
        R.eax = (R.m.u32(((0x9cf2b8) | 0) >>> 0)) | 0; // 57e698: mov eax, dword ptr [0x9cf2b8]
        R.edx = (R.m.u32(((0xae23a8) | 0) >>> 0)) | 0; // 57e69d: mov edx, dword ptr [0xae23a8]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 57e6a3: lea ecx, [eax + eax*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 57e6a6: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 57e6a9: add ecx, eax
        R.eax = (((R.edx + R.ecx * 2) | 0)) | 0; // 57e6ab: lea eax, [edx + ecx*2]
        R.push((R.eax >>> 0)); // 57e6ae: push eax
        R.call(0x53b3d0, { n: 1, thisEcx: false, calleeClean: false }); // 57e6af: call 0x53b3d0
        R.ecx = (R.m.u32(((R.esi + 0xee) | 0) >>> 0)) | 0; // 57e6b4: mov ecx, dword ptr [esi + 0xee]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 57e6ba: add esp, 4
        R.m.w32(((R.ecx + 0xc0) | 0) >>> 0, (R.eax >>> 0)); // 57e6bd: mov dword ptr [ecx + 0xc0], eax
        R.edx = (R.m.u32(((R.esi + 0xee) | 0) >>> 0)) | 0; // 57e6c3: mov edx, dword ptr [esi + 0xee]
        R.eax = (R.m.u32(((R.esi + 0xf7) | 0) >>> 0)) | 0; // 57e6c9: mov eax, dword ptr [esi + 0xf7]
        R.edi = (R.pop()) | 0; // 57e6cf: pop edi
        R.ecx = (R.m.u32(((R.edx + 0xc0) | 0) >>> 0)) | 0; // 57e6d0: mov ecx, dword ptr [edx + 0xc0]
        R.esi = (R.pop()) | 0; // 57e6d6: pop esi
        R.ebp = (R.pop()) | 0; // 57e6d7: pop ebp
        R.m.w32(((R.eax + 0xd4) | 0) >>> 0, (R.ecx >>> 0)); // 57e6d8: mov dword ptr [eax + 0xd4], ecx
        R.ebx = (R.pop()) | 0; // 57e6de: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x220, 32)) | 0; // 57e6df: add esp, 0x220
        return R.ret(0); // 57e6e5: ret 
      case 0x57e6e6:
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, 0x0); // 57e6e6: mov byte ptr [esp + 0x13], 0
        pc = 0x57e6f1; continue; // 57e6eb: jmp 0x57e6f1
      case 0x57e6ed:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esp + 0x11) | 0) >>> 0)) & 0xff) << 0)) | 0; // 57e6ed: mov bl, byte ptr [esp + 0x11]
        pc = 0x57e6f1; continue;
      case 0x57e6f1:
        R.edx = (((R.m.u8(((R.esp + 0x10) | 0) >>> 0)) << 24 >> 24)) | 0; // 57e6f1: movsx edx, byte ptr [esp + 0x10]
        R.sub((R.edx >>> 0), R.m.u32(((R.esi + 0xf2) | 0) >>> 0), 32); // 57e6f6: cmp edx, dword ptr [esi + 0xf2]
        if (!R.cL) { pc = 0x57e7d4; continue; } // 57e6fc: jge 0x57e7d4
        pc = 0x57e702; continue;
      case 0x57e702:
        R.edi = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 57e702: movsx edi, bl
        R.ebp = (0x14) | 0; // 57e705: mov ebp, 0x14
        pc = 0x57e70a; continue;
      case 0x57e70a:
        R.push((R.edi >>> 0)); // 57e70a: push edi
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 57e70b: call 0x90cfc0
        R.push((R.edi >>> 0)); // 57e710: push edi
        R.ebx = ((R.ebx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 57e711: mov bl, al
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 57e713: call 0x90cfc0
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 57e718: movsx eax, al
        R.ecx = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 57e71b: movsx ecx, bl
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esp + R.eax + 0x1c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 57e71e: mov bl, byte ptr [esp + eax + 0x1c]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + R.ecx + 0x1c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 57e722: mov dl, byte ptr [esp + ecx + 0x1c]
        R.eax = (((R.esp + R.eax + 0x1c) | 0)) | 0; // 57e726: lea eax, [esp + eax + 0x1c]
        R.ecx = (((R.esp + R.ecx + 0x1c) | 0)) | 0; // 57e72a: lea ecx, [esp + ecx + 0x1c]
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 57e72e: add esp, 8
        R.ebp = (R.incdec((R.ebp >>> 0), -1, 32)) | 0; // 57e731: dec ebp
        R.m.w8(((R.ecx) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 57e732: mov byte ptr [ecx], bl
        R.m.w8(((R.eax) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 57e734: mov byte ptr [eax], dl
        if (!R.zf) { pc = 0x57e70a; continue; } // 57e736: jne 0x57e70a
        pc = 0x57e738; continue;
      case 0x57e738:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x11) | 0) >>> 0)) & 0xff) << 0)) | 0; // 57e738: mov dl, byte ptr [esp + 0x11]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.logic(((R.ecx >>> 0) & 0xff) ^ ((R.ecx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 57e73c: xor cl, cl
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 57e73e: test dl, dl
        R.m.w8(((R.esp + 0x12) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 57e740: mov byte ptr [esp + 0x12], cl
        if (R.cLE) { pc = 0x57e7c2; continue; } // 57e744: jle 0x57e7c2
        pc = 0x57e746; continue;
      case 0x57e746:
        R.eax = (((R.m.u8(((R.esp + 0x10) | 0) >>> 0)) << 24 >> 24)) | 0; // 57e746: movsx eax, byte ptr [esp + 0x10]
        R.edi = (R.m.u32(((R.esi + 0xf2) | 0) >>> 0)) | 0; // 57e74b: mov edi, dword ptr [esi + 0xf2]
        R.m.w32(((R.esp + 0x2c) | 0) >>> 0, (R.eax >>> 0)); // 57e751: mov dword ptr [esp + 0x2c], eax
        R.sub((R.eax >>> 0), (R.edi >>> 0), 32); // 57e755: cmp eax, edi
        if (!R.cL) { pc = 0x57e7c2; continue; } // 57e757: jge 0x57e7c2
        pc = 0x57e759; continue;
      case 0x57e759:
        R.ecx = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 57e759: movsx ecx, cl
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + R.ecx + 0x14) | 0) >>> 0)) & 0xff) << 0)) | 0; // 57e75c: mov al, byte ptr [esp + ecx + 0x14]
        R.sub(((R.eax >>> 0) & 0xff), ((R.edx >>> 0) & 0xff), 8); // 57e760: cmp al, dl
        if (!R.cL) { pc = 0x57e7b0; continue; } // 57e762: jge 0x57e7b0
        pc = 0x57e764; continue;
      case 0x57e764:
        R.edi = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 57e764: movsx edi, al
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esp + R.edi + 0x20) | 0) >>> 0)) & 0xff) << 0)) | 0; // 57e767: mov bl, byte ptr [esp + edi + 0x20]
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), -1, 8)) & 0xff) << 0)) | 0; // 57e76b: dec al
        R.ebp = (((R.esp + R.edi + 0x20) | 0)) | 0; // 57e76d: lea ebp, [esp + edi + 0x20]
        R.push((R.eax >>> 0)); // 57e771: push eax
        R.ecx = ((R.esi >>> 0)) | 0; // 57e772: mov ecx, esi
        R.call(0x57d9d0, { n: 1, thisEcx: true, calleeClean: true }); // 57e774: call 0x57d9d0
        R.edx = ((R.edx & 0xffff0000) | (((((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 57e779: movsx dx, bl
        R.sub(((R.edx >>> 0) & 0xffff), ((R.eax >>> 0) & 0xffff), 16); // 57e77d: cmp dx, ax
        if (!R.cL) { pc = 0x57e7b0; continue; } // 57e780: jge 0x57e7b0
        pc = 0x57e782; continue;
      case 0x57e782:
        R.eax = (R.m.u32(((R.esi + 0xee) | 0) >>> 0)) | 0; // 57e782: mov eax, dword ptr [esi + 0xee]
        R.ecx = (((R.edi + R.edi * 2) | 0)) | 0; // 57e788: lea ecx, [edi + edi*2]
        R.edi = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 57e78b: mov edi, dword ptr [esp + 0x2c]
        R.edx = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 57e78f: movsx edx, bl
        R.eax = (R.m.u32(((R.eax + R.edi * 4) | 0) >>> 0)) | 0; // 57e792: mov eax, dword ptr [eax + edi*4]
        R.ecx = (((R.edx + R.ecx * 2) | 0)) | 0; // 57e795: lea ecx, [edx + ecx*2]
        R.edx = (R.m.u32(((R.esi + 0xf7) | 0) >>> 0)) | 0; // 57e798: mov edx, dword ptr [esi + 0xf7]
        R.m.w32(((R.edx + R.ecx * 4) | 0) >>> 0, (R.eax >>> 0)); // 57e79e: mov dword ptr [edx + ecx*4], eax
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x10) | 0) >>> 0)) & 0xff) << 0)) | 0; // 57e7a1: mov cl, byte ptr [esp + 0x10]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.incdec(((R.ecx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 57e7a5: inc cl
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 57e7a7: inc bl
        R.m.w8(((R.esp + 0x10) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 57e7a9: mov byte ptr [esp + 0x10], cl
        R.m.w8(((R.ebp) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 57e7ad: mov byte ptr [ebp], bl
        pc = 0x57e7b0; continue;
      case 0x57e7b0:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) & 0xff) << 0)) | 0; // 57e7b0: mov cl, byte ptr [esp + 0x12]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x11) | 0) >>> 0)) & 0xff) << 0)) | 0; // 57e7b4: mov dl, byte ptr [esp + 0x11]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.incdec(((R.ecx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 57e7b8: inc cl
        R.sub(((R.ecx >>> 0) & 0xff), ((R.edx >>> 0) & 0xff), 8); // 57e7ba: cmp cl, dl
        R.m.w8(((R.esp + 0x12) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 57e7bc: mov byte ptr [esp + 0x12], cl
        if (R.cL) { pc = 0x57e746; continue; } // 57e7c0: jl 0x57e746
        pc = 0x57e7c2; continue;
      case 0x57e7c2:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 57e7c2: mov al, byte ptr [esp + 0x13]
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 57e7c6: inc al
        R.sub(((R.eax >>> 0) & 0xff), 0x6, 8); // 57e7c8: cmp al, 6
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 57e7ca: mov byte ptr [esp + 0x13], al
        if (R.cL) { pc = 0x57e6ed; continue; } // 57e7ce: jl 0x57e6ed
        pc = 0x57e7d4; continue;
      case 0x57e7d4:
        R.edi = (R.pop()) | 0; // 57e7d4: pop edi
        R.esi = (R.pop()) | 0; // 57e7d5: pop esi
        R.ebp = (R.pop()) | 0; // 57e7d6: pop ebp
        R.ebx = (R.pop()) | 0; // 57e7d7: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x220, 32)) | 0; // 57e7d8: add esp, 0x220
        return R.ret(0); // 57e7de: ret 
      default: throw new Error(`f_57dab0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
