// 0x7e4fa0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 417c10=2tc, 549ef0=2tc, 5e8290=9, 785830=1tc, 90d130=0, 944c9f=0, 944cff=5t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_7e4fa0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x7e4fa0;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x7e4fa0:
        R.esp = (R.sub((R.esp >>> 0), 0x210, 32)) | 0; // 7e4fa0: sub esp, 0x210
        R.push((R.ebx >>> 0)); // 7e4fa6: push ebx
        R.push((R.esi >>> 0)); // 7e4fa7: push esi
        R.push((R.edi >>> 0)); // 7e4fa8: push edi
        R.edi = (R.m.u32(((R.esp + 0x220) | 0) >>> 0)) | 0; // 7e4fa9: mov edi, dword ptr [esp + 0x220]
        R.esi = (R.logic((R.esi >>> 0) ^ (R.esi >>> 0), 32)) | 0; // 7e4fb0: xor esi, esi
        R.sub((R.edi >>> 0), (R.esi >>> 0), 32); // 7e4fb2: cmp edi, esi
        if (!R.zf) { pc = 0x7e4fe6; continue; } // 7e4fb4: jne 0x7e4fe6
        pc = 0x7e4fb6; continue;
      case 0x7e4fb6:
        R.eax = (((R.esp + 0x1c) | 0)) | 0; // 7e4fb6: lea eax, [esp + 0x1c]
        R.ecx = (((R.esp + 0x11c) | 0)) | 0; // 7e4fba: lea ecx, [esp + 0x11c]
        R.push((R.eax >>> 0)); // 7e4fc1: push eax
        R.push((R.ecx >>> 0)); // 7e4fc2: push ecx
        R.push((R.esi >>> 0)); // 7e4fc3: push esi
        R.push((R.esi >>> 0)); // 7e4fc4: push esi
        R.push(0xa7a088); // 7e4fc5: push 0xa7a088
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 7e4fca: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 7e4fcf: add esp, 0x14
        R.edx = (((R.esp + 0x1c) | 0)) | 0; // 7e4fd2: lea edx, [esp + 0x1c]
        R.eax = (((R.esp + 0x11c) | 0)) | 0; // 7e4fd6: lea eax, [esp + 0x11c]
        R.push(0x18e); // 7e4fdd: push 0x18e
        R.push((R.edx >>> 0)); // 7e4fe2: push edx
        R.push((R.eax >>> 0)); // 7e4fe3: push eax
        pc = 0x7e501f; continue; // 7e4fe4: jmp 0x7e501f
      case 0x7e4fe6:
        R.ebx = (R.m.u32(((R.esp + 0x228) | 0) >>> 0)) | 0; // 7e4fe6: mov ebx, dword ptr [esp + 0x228]
        R.sub((R.ebx >>> 0), (R.esi >>> 0), 32); // 7e4fed: cmp ebx, esi
        if (!R.zf) { pc = 0x7e5059; continue; } // 7e4fef: jne 0x7e5059
        pc = 0x7e4ff1; continue;
      case 0x7e4ff1:
        R.ecx = (((R.esp + 0x11c) | 0)) | 0; // 7e4ff1: lea ecx, [esp + 0x11c]
        R.edx = (((R.esp + 0x1c) | 0)) | 0; // 7e4ff8: lea edx, [esp + 0x1c]
        R.push((R.ecx >>> 0)); // 7e4ffc: push ecx
        R.push((R.edx >>> 0)); // 7e4ffd: push edx
        R.push((R.esi >>> 0)); // 7e4ffe: push esi
        R.push((R.esi >>> 0)); // 7e4fff: push esi
        R.push(0xa7a088); // 7e5000: push 0xa7a088
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 7e5005: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 7e500a: add esp, 0x14
        R.eax = (((R.esp + 0x11c) | 0)) | 0; // 7e500d: lea eax, [esp + 0x11c]
        R.ecx = (((R.esp + 0x1c) | 0)) | 0; // 7e5014: lea ecx, [esp + 0x1c]
        R.push(0x196); // 7e5018: push 0x196
        R.push((R.eax >>> 0)); // 7e501d: push eax
        R.push((R.ecx >>> 0)); // 7e501e: push ecx
        pc = 0x7e501f; continue;
      case 0x7e501f:
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 7e501f: call 0x90d130
        R.push((R.eax >>> 0)); // 7e5024: push eax
        R.push(0x9870e8); // 7e5025: push 0x9870e8
        R.push(0xae24d0); // 7e502a: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 7e502f: call 0x944c9f
        R.push((R.esi >>> 0)); // 7e5034: push esi
        R.push(0xae24d0); // 7e5035: push 0xae24d0
        R.push(0x9870e0); // 7e503a: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 7e503f: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 7e5044: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.esi >>> 0)); // 7e5047: mov dword ptr [0xb67a34], esi
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 7e504d: xor eax, eax
        R.edi = (R.pop()) | 0; // 7e504f: pop edi
        R.esi = (R.pop()) | 0; // 7e5050: pop esi
        R.ebx = (R.pop()) | 0; // 7e5051: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x210, 32)) | 0; // 7e5052: add esp, 0x210
        return R.ret(0); // 7e5058: ret 
      case 0x7e5059:
        R.esi = (R.m.u32(((R.esp + 0x224) | 0) >>> 0)) | 0; // 7e5059: mov esi, dword ptr [esp + 0x224]
        R.push((R.ebp >>> 0)); // 7e5060: push ebp
        R.ecx = ((R.edi >>> 0)) | 0; // 7e5061: mov ecx, edi
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7e5063: mov al, byte ptr [esi]
        R.edx = ((R.edx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 7e5065: mov dl, al
        R.push((R.eax >>> 0)); // 7e5067: push eax
        R.edx = ((R.edx & 0xffffff00) | (((R.incdec(((R.edx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 7e5068: inc dl
        R.m.w8(((R.esi) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 7e506a: mov byte ptr [esi], dl
        R.call(0x785830, { n: 1, thisEcx: true, calleeClean: true }); // 7e506c: call 0x785830
        R.ebp = ((R.eax >>> 0)) | 0; // 7e5071: mov ebp, eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7e5073: mov al, byte ptr [esi]
        R.ecx = ((R.ecx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 7e5075: mov cl, al
        R.push((R.eax >>> 0)); // 7e5077: push eax
        R.ecx = ((R.ecx & 0xffffff00) | (((R.incdec(((R.ecx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 7e5078: inc cl
        R.m.w8(((R.esi) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 7e507a: mov byte ptr [esi], cl
        R.ecx = ((R.edi >>> 0)) | 0; // 7e507c: mov ecx, edi
        R.call(0x785830, { n: 1, thisEcx: true, calleeClean: true }); // 7e507e: call 0x785830
        R.push((R.eax >>> 0)); // 7e5083: push eax
        R.push((R.ebp >>> 0)); // 7e5084: push ebp
        R.ecx = (((R.esp + 0x20) | 0)) | 0; // 7e5085: lea ecx, [esp + 0x20]
        R.call(0x549ef0, { n: 2, thisEcx: true, calleeClean: true }); // 7e5089: call 0x549ef0
        R.edx = (((R.esp + 0x10) | 0)) | 0; // 7e508e: lea edx, [esp + 0x10]
        R.push((R.eax >>> 0)); // 7e5092: push eax
        R.push((R.edx >>> 0)); // 7e5093: push edx
        R.ecx = ((R.ebx >>> 0)) | 0; // 7e5094: mov ecx, ebx
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 7e5096: call 0x417c10
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7e509b: mov al, byte ptr [esi]
        R.ecx = ((R.ecx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 7e509d: mov cl, al
        R.push((R.eax >>> 0)); // 7e509f: push eax
        R.ecx = ((R.ecx & 0xffffff00) | (((R.incdec(((R.ecx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 7e50a0: inc cl
        R.m.w8(((R.esi) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 7e50a2: mov byte ptr [esi], cl
        R.ecx = ((R.edi >>> 0)) | 0; // 7e50a4: mov ecx, edi
        R.call(0x785830, { n: 1, thisEcx: true, calleeClean: true }); // 7e50a6: call 0x785830
        R.m.w32(((R.ebx + 0x8) | 0) >>> 0, (R.eax >>> 0)); // 7e50ab: mov dword ptr [ebx + 8], eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7e50ae: mov al, byte ptr [esi]
        R.edx = ((R.edx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 7e50b0: mov dl, al
        R.push((R.eax >>> 0)); // 7e50b2: push eax
        R.edx = ((R.edx & 0xffffff00) | (((R.incdec(((R.edx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 7e50b3: inc dl
        R.ecx = ((R.edi >>> 0)) | 0; // 7e50b5: mov ecx, edi
        R.m.w8(((R.esi) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 7e50b7: mov byte ptr [esi], dl
        R.call(0x785830, { n: 1, thisEcx: true, calleeClean: true }); // 7e50b9: call 0x785830
        R.m.w16(((R.ebx + 0xc) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 7e50be: mov word ptr [ebx + 0xc], ax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7e50c2: mov al, byte ptr [esi]
        R.ecx = ((R.ecx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 7e50c4: mov cl, al
        R.push((R.eax >>> 0)); // 7e50c6: push eax
        R.ecx = ((R.ecx & 0xffffff00) | (((R.incdec(((R.ecx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 7e50c7: inc cl
        R.m.w8(((R.esi) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 7e50c9: mov byte ptr [esi], cl
        R.ecx = ((R.edi >>> 0)) | 0; // 7e50cb: mov ecx, edi
        R.call(0x785830, { n: 1, thisEcx: true, calleeClean: true }); // 7e50cd: call 0x785830
        R.m.w16(((R.ebx + 0xe) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 7e50d2: mov word ptr [ebx + 0xe], ax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7e50d6: mov al, byte ptr [esi]
        R.edx = ((R.edx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 7e50d8: mov dl, al
        R.push((R.eax >>> 0)); // 7e50da: push eax
        R.edx = ((R.edx & 0xffffff00) | (((R.incdec(((R.edx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 7e50db: inc dl
        R.ecx = ((R.edi >>> 0)) | 0; // 7e50dd: mov ecx, edi
        R.m.w8(((R.esi) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 7e50df: mov byte ptr [esi], dl
        R.call(0x785830, { n: 1, thisEcx: true, calleeClean: true }); // 7e50e1: call 0x785830
        R.m.w8(((R.ebx + 0x10) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 7e50e6: mov byte ptr [ebx + 0x10], al
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7e50e9: mov al, byte ptr [esi]
        R.ecx = ((R.ecx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 7e50eb: mov cl, al
        R.push((R.eax >>> 0)); // 7e50ed: push eax
        R.ecx = ((R.ecx & 0xffffff00) | (((R.incdec(((R.ecx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 7e50ee: inc cl
        R.m.w8(((R.esi) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 7e50f0: mov byte ptr [esi], cl
        R.ecx = ((R.edi >>> 0)) | 0; // 7e50f2: mov ecx, edi
        R.call(0x785830, { n: 1, thisEcx: true, calleeClean: true }); // 7e50f4: call 0x785830
        R.m.w32(((R.ebx + 0x11) | 0) >>> 0, (R.eax >>> 0)); // 7e50f9: mov dword ptr [ebx + 0x11], eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7e50fc: mov al, byte ptr [esi]
        R.edx = ((R.edx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 7e50fe: mov dl, al
        R.push((R.eax >>> 0)); // 7e5100: push eax
        R.edx = ((R.edx & 0xffffff00) | (((R.incdec(((R.edx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 7e5101: inc dl
        R.ecx = ((R.edi >>> 0)) | 0; // 7e5103: mov ecx, edi
        R.m.w8(((R.esi) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 7e5105: mov byte ptr [esi], dl
        R.call(0x785830, { n: 1, thisEcx: true, calleeClean: true }); // 7e5107: call 0x785830
        R.m.w32(((R.ebx + 0x15) | 0) >>> 0, (R.eax >>> 0)); // 7e510c: mov dword ptr [ebx + 0x15], eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7e510f: mov al, byte ptr [esi]
        R.ecx = ((R.ecx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 7e5111: mov cl, al
        R.push((R.eax >>> 0)); // 7e5113: push eax
        R.ecx = ((R.ecx & 0xffffff00) | (((R.incdec(((R.ecx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 7e5114: inc cl
        R.m.w8(((R.esi) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 7e5116: mov byte ptr [esi], cl
        R.ecx = ((R.edi >>> 0)) | 0; // 7e5118: mov ecx, edi
        R.call(0x785830, { n: 1, thisEcx: true, calleeClean: true }); // 7e511a: call 0x785830
        R.m.w8(((R.ebx + 0x19) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 7e511f: mov byte ptr [ebx + 0x19], al
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7e5122: mov al, byte ptr [esi]
        R.edx = ((R.edx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 7e5124: mov dl, al
        R.push((R.eax >>> 0)); // 7e5126: push eax
        R.edx = ((R.edx & 0xffffff00) | (((R.incdec(((R.edx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 7e5127: inc dl
        R.ecx = ((R.edi >>> 0)) | 0; // 7e5129: mov ecx, edi
        R.m.w8(((R.esi) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 7e512b: mov byte ptr [esi], dl
        R.call(0x785830, { n: 1, thisEcx: true, calleeClean: true }); // 7e512d: call 0x785830
        R.m.w8(((R.ebx + 0x1a) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 7e5132: mov byte ptr [ebx + 0x1a], al
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7e5135: mov al, byte ptr [esi]
        R.ecx = ((R.ecx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 7e5137: mov cl, al
        R.push((R.eax >>> 0)); // 7e5139: push eax
        R.ecx = ((R.ecx & 0xffffff00) | (((R.incdec(((R.ecx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 7e513a: inc cl
        R.m.w8(((R.esi) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 7e513c: mov byte ptr [esi], cl
        R.ecx = ((R.edi >>> 0)) | 0; // 7e513e: mov ecx, edi
        R.call(0x785830, { n: 1, thisEcx: true, calleeClean: true }); // 7e5140: call 0x785830
        R.ebp = (R.pop()) | 0; // 7e5145: pop ebp
        R.edi = (R.pop()) | 0; // 7e5146: pop edi
        R.m.w32(((R.ebx + 0x1b) | 0) >>> 0, (R.eax >>> 0)); // 7e5147: mov dword ptr [ebx + 0x1b], eax
        R.esi = (R.pop()) | 0; // 7e514a: pop esi
        R.eax = (0x1) | 0; // 7e514b: mov eax, 1
        R.ebx = (R.pop()) | 0; // 7e5150: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x210, 32)) | 0; // 7e5151: add esp, 0x210
        return R.ret(0); // 7e5157: ret 
      default: throw new Error(`f_7e4fa0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
