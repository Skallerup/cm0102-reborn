// 0x62be00 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 68d020=0t, 68d0d0=2tc, 68d1b0=0t, 944cf1=1
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_62be00(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x62be00;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x62be00:
        R.eax = (0) | 0; // 62be00: mov eax, dword ptr fs:[0]
        R.push(0xffffffff); // 62be06: push -1
        R.push(0x95b0db); // 62be08: push 0x95b0db
        R.push((R.eax >>> 0)); // 62be0d: push eax
        /* fs */ // 62be0e: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0xc, 32)) | 0; // 62be15: sub esp, 0xc
        R.push((R.esi >>> 0)); // 62be18: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 62be19: mov esi, ecx
        R.push((R.edi >>> 0)); // 62be1b: push edi
        R.eax = (R.m.u32(((R.esi + 0x28) | 0) >>> 0)) | 0; // 62be1c: mov eax, dword ptr [esi + 0x28]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 62be1f: test eax, eax
        if (!R.zf) { pc = 0x62be53; continue; } // 62be21: jne 0x62be53
        pc = 0x62be23; continue;
      case 0x62be23:
        R.push(0xe); // 62be23: push 0xe
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 62be25: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 62be2a: add esp, 4
        R.m.w32(((R.esp + 0x8) | 0) >>> 0, (R.eax >>> 0)); // 62be2d: mov dword ptr [esp + 8], eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 62be31: test eax, eax
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, 0x0); // 62be33: mov dword ptr [esp + 0x1c], 0
        if (R.zf) { pc = 0x62be46; continue; } // 62be3b: je 0x62be46
        pc = 0x62be3d; continue;
      case 0x62be3d:
        R.ecx = ((R.eax >>> 0)) | 0; // 62be3d: mov ecx, eax
        R.call(0x68d020, { n: 0, thisEcx: true, calleeClean: false }); // 62be3f: call 0x68d020
        pc = 0x62be48; continue; // 62be44: jmp 0x62be48
      case 0x62be46:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 62be46: xor eax, eax
        pc = 0x62be48; continue;
      case 0x62be48:
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, 0xffffffff); // 62be48: mov dword ptr [esp + 0x1c], 0xffffffff
        R.m.w32(((R.esi + 0x28) | 0) >>> 0, (R.eax >>> 0)); // 62be50: mov dword ptr [esi + 0x28], eax
        pc = 0x62be53; continue;
      case 0x62be53:
        R.eax = (R.m.u32(((R.esi + 0x28) | 0) >>> 0)) | 0; // 62be53: mov eax, dword ptr [esi + 0x28]
        R.ecx = (R.m.u32(((R.eax + 0x2) | 0) >>> 0)) | 0; // 62be56: mov ecx, dword ptr [eax + 2]
        R.m.w32(((R.eax + 0xa) | 0) >>> 0, (R.ecx >>> 0)); // 62be59: mov dword ptr [eax + 0xa], ecx
        R.ecx = (R.m.u32(((R.esi + 0x28) | 0) >>> 0)) | 0; // 62be5c: mov ecx, dword ptr [esi + 0x28]
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 62be5f: call 0x68d1b0
        R.edi = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 62be64: mov edi, dword ptr [esp + 0x24]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 62be68: test eax, eax
        if (R.zf) { pc = 0x62be80; continue; } // 62be6a: je 0x62be80
        pc = 0x62be6c; continue;
      case 0x62be6c:
        R.edx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 62be6c: mov edx, dword ptr [eax]
        R.ecx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 62be6e: mov ecx, dword ptr [edi]
        R.sub((R.edx >>> 0), (R.ecx >>> 0), 32); // 62be70: cmp edx, ecx
        if (R.zf) { pc = 0x62bebc; continue; } // 62be72: je 0x62bebc
        pc = 0x62be74; continue;
      case 0x62be74:
        R.ecx = (R.m.u32(((R.esi + 0x28) | 0) >>> 0)) | 0; // 62be74: mov ecx, dword ptr [esi + 0x28]
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 62be77: call 0x68d1b0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 62be7c: test eax, eax
        if (!R.zf) { pc = 0x62be6c; continue; } // 62be7e: jne 0x62be6c
        pc = 0x62be80; continue;
      case 0x62be80:
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 62be80: mov eax, dword ptr [edi]
        R.ecx = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 62be82: mov ecx, dword ptr [esp + 0x2c]
        R.m.w32(((R.esp + 0xc) | 0) >>> 0, (R.eax >>> 0)); // 62be86: mov dword ptr [esp + 0xc], eax
        R.eax = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 62be8a: mov eax, dword ptr [esp + 0x28]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ecx) | 0) >>> 0)) & 0xff) << 0)) | 0; // 62be8e: mov dl, byte ptr [ecx]
        R.push(0x6); // 62be90: push 6
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax) | 0) >>> 0)) & 0xff) << 0)) | 0; // 62be92: mov cl, byte ptr [eax]
        R.m.w8(((R.esp + 0x15) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 62be94: mov byte ptr [esp + 0x15], dl
        R.edx = (((R.esp + 0x10) | 0)) | 0; // 62be98: lea edx, [esp + 0x10]
        R.m.w8(((R.esp + 0x14) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 62be9c: mov byte ptr [esp + 0x14], cl
        R.ecx = (R.m.u32(((R.esi + 0x28) | 0) >>> 0)) | 0; // 62bea0: mov ecx, dword ptr [esi + 0x28]
        R.push((R.edx >>> 0)); // 62bea3: push edx
        R.call(0x68d0d0, { n: 2, thisEcx: true, calleeClean: true }); // 62bea4: call 0x68d0d0
        R.edi = (R.pop()) | 0; // 62bea9: pop edi
        R.esi = (R.pop()) | 0; // 62beaa: pop esi
        R.ecx = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 62beab: mov ecx, dword ptr [esp + 0xc]
        /* fs */ // 62beaf: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x18, 32)) | 0; // 62beb6: add esp, 0x18
        return R.ret(3); // 62beb9: ret 0xc
      case 0x62bebc:
        R.edi = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 62bebc: mov edi, dword ptr [esp + 0x28]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x4) | 0) >>> 0)) & 0xff) << 0)) | 0; // 62bec0: mov cl, byte ptr [eax + 4]
        R.sub(((R.ecx >>> 0) & 0xff), R.m.u8(((R.edi) | 0) >>> 0), 8); // 62bec3: cmp cl, byte ptr [edi]
        if (!R.zf) { pc = 0x62bf24; continue; } // 62bec5: jne 0x62bf24
        pc = 0x62bec7; continue;
      case 0x62bec7:
        R.esi = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 62bec7: mov esi, dword ptr [esp + 0x2c]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + 0x5) | 0) >>> 0)) & 0xff) << 0)) | 0; // 62becb: mov dl, byte ptr [eax + 5]
        R.push((R.ebx >>> 0)); // 62bece: push ebx
        R.push((R.ebp >>> 0)); // 62becf: push ebp
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi) | 0) >>> 0)) & 0xff) << 0)) | 0; // 62bed0: mov cl, byte ptr [esi]
        R.ebx = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 62bed2: movsx ebx, cl
        R.ebp = (((((R.edx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 62bed5: movsx ebp, dl
        R.ebx = (R.add((R.ebx >>> 0), (R.ebp >>> 0), 32)) | 0; // 62bed8: add ebx, ebp
        R.ebp = (R.pop()) | 0; // 62beda: pop ebp
        R.sub((R.ebx >>> 0), 0x64, 32); // 62bedb: cmp ebx, 0x64
        R.ebx = (R.pop()) | 0; // 62bede: pop ebx
        if (R.cLE) { pc = 0x62bf02; continue; } // 62bedf: jle 0x62bf02
        pc = 0x62bee1; continue;
      case 0x62bee1:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x4) | 0) >>> 0)) & 0xff) << 0)) | 0; // 62bee1: mov cl, byte ptr [eax + 4]
        R.m.w8(((R.eax + 0x5) | 0) >>> 0, 0x64); // 62bee4: mov byte ptr [eax + 5], 0x64
        R.m.w8(((R.edi) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 62bee8: mov byte ptr [edi], cl
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + 0x5) | 0) >>> 0)) & 0xff) << 0)) | 0; // 62beea: mov dl, byte ptr [eax + 5]
        R.m.w8(((R.esi) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 62beed: mov byte ptr [esi], dl
        R.edi = (R.pop()) | 0; // 62beef: pop edi
        R.esi = (R.pop()) | 0; // 62bef0: pop esi
        R.ecx = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 62bef1: mov ecx, dword ptr [esp + 0xc]
        /* fs */ // 62bef5: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x18, 32)) | 0; // 62befc: add esp, 0x18
        return R.ret(3); // 62beff: ret 0xc
      case 0x62bf02:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.add(((R.ecx >>> 0) & 0xff), ((R.edx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 62bf02: add cl, dl
        R.m.w8(((R.eax + 0x5) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 62bf04: mov byte ptr [eax + 5], cl
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x4) | 0) >>> 0)) & 0xff) << 0)) | 0; // 62bf07: mov cl, byte ptr [eax + 4]
        R.m.w8(((R.edi) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 62bf0a: mov byte ptr [edi], cl
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + 0x5) | 0) >>> 0)) & 0xff) << 0)) | 0; // 62bf0c: mov dl, byte ptr [eax + 5]
        R.m.w8(((R.esi) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 62bf0f: mov byte ptr [esi], dl
        R.edi = (R.pop()) | 0; // 62bf11: pop edi
        R.esi = (R.pop()) | 0; // 62bf12: pop esi
        R.ecx = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 62bf13: mov ecx, dword ptr [esp + 0xc]
        /* fs */ // 62bf17: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x18, 32)) | 0; // 62bf1e: add esp, 0x18
        return R.ret(3); // 62bf21: ret 0xc
      case 0x62bf24:
        R.esi = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 62bf24: mov esi, dword ptr [esp + 0x2c]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + 0x5) | 0) >>> 0)) & 0xff) << 0)) | 0; // 62bf28: mov dl, byte ptr [eax + 5]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi) | 0) >>> 0)) & 0xff) << 0)) | 0; // 62bf2b: mov cl, byte ptr [esi]
        R.sub(((R.ecx >>> 0) & 0xff), ((R.edx >>> 0) & 0xff), 8); // 62bf2d: cmp cl, dl
        if (R.cLE) { pc = 0x62bf39; continue; } // 62bf2f: jle 0x62bf39
        pc = 0x62bf31; continue;
      case 0x62bf31:
        R.m.w8(((R.eax + 0x5) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 62bf31: mov byte ptr [eax + 5], cl
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi) | 0) >>> 0)) & 0xff) << 0)) | 0; // 62bf34: mov dl, byte ptr [edi]
        R.m.w8(((R.eax + 0x4) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 62bf36: mov byte ptr [eax + 4], dl
        pc = 0x62bf39; continue;
      case 0x62bf39:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x4) | 0) >>> 0)) & 0xff) << 0)) | 0; // 62bf39: mov cl, byte ptr [eax + 4]
        R.m.w8(((R.edi) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 62bf3c: mov byte ptr [edi], cl
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + 0x5) | 0) >>> 0)) & 0xff) << 0)) | 0; // 62bf3e: mov dl, byte ptr [eax + 5]
        R.ecx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 62bf41: mov ecx, dword ptr [esp + 0x14]
        R.m.w8(((R.esi) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 62bf45: mov byte ptr [esi], dl
        R.edi = (R.pop()) | 0; // 62bf47: pop edi
        R.esi = (R.pop()) | 0; // 62bf48: pop esi
        /* fs */ // 62bf49: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x18, 32)) | 0; // 62bf50: add esp, 0x18
        return R.ret(3); // 62bf53: ret 0xc
      default: throw new Error(`f_62be00: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
