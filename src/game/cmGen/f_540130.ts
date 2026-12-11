// 0x540130 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 417c10=2tc, 53dba0=4, 54a110=0t, 90c1d0=4t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_540130(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x540130;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x540130:
        R.push(0xffffffff); // 540130: push -1
        R.push(0x957946); // 540132: push 0x957946
        R.eax = (0) | 0; // 540137: mov eax, dword ptr fs:[0]
        R.push((R.eax >>> 0)); // 54013d: push eax
        /* fs */ // 54013e: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0xfb8, 32)) | 0; // 540145: sub esp, 0xfb8
        R.push((R.ebp >>> 0)); // 54014b: push ebp
        R.push((R.esi >>> 0)); // 54014c: push esi
        R.push((R.edi >>> 0)); // 54014d: push edi
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 54014e: lea ecx, [esp + 0x14]
        R.call(0x54a110, { n: 0, thisEcx: true, calleeClean: false }); // 540152: call 0x54a110
        R.ecx = (((R.esp + 0xc) | 0)) | 0; // 540157: lea ecx, [esp + 0xc]
        R.m.w32(((R.esp + 0xfcc) | 0) >>> 0, 0x0); // 54015b: mov dword ptr [esp + 0xfcc], 0
        R.call(0x54a110, { n: 0, thisEcx: true, calleeClean: false }); // 540166: call 0x54a110
        R.edi = (R.m.u32(((R.esp + 0xfd4) | 0) >>> 0)) | 0; // 54016b: mov edi, dword ptr [esp + 0xfd4]
        R.ebp = (R.m.u32(((R.esp + 0xfd8) | 0) >>> 0)) | 0; // 540172: mov ebp, dword ptr [esp + 0xfd8]
        R.m.w8(((R.esp + 0xfcc) | 0) >>> 0, 0x1); // 540179: mov byte ptr [esp + 0xfcc], 1
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 540181: mov eax, dword ptr [edi]
        R.esi = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 540183: mov esi, dword ptr [ebp]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 540186: test eax, eax
        if (R.zf) { pc = 0x54019c; continue; } // 540188: je 0x54019c
        pc = 0x54018a; continue;
      case 0x54018a:
        R.eax = (R.add((R.eax >>> 0), 0x10, 32)) | 0; // 54018a: add eax, 0x10
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 54018d: lea ecx, [esp + 0x14]
        R.push((R.eax >>> 0)); // 540191: push eax
        R.eax = (((R.esp + 0x20) | 0)) | 0; // 540192: lea eax, [esp + 0x20]
        R.push((R.eax >>> 0)); // 540196: push eax
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 540197: call 0x417c10
        pc = 0x54019c; continue;
      case 0x54019c:
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 54019c: test esi, esi
        if (R.zf) { pc = 0x5401b2; continue; } // 54019e: je 0x5401b2
        pc = 0x5401a0; continue;
      case 0x5401a0:
        R.esi = (R.add((R.esi >>> 0), 0x10, 32)) | 0; // 5401a0: add esi, 0x10
        R.ecx = (((R.esp + 0x1c) | 0)) | 0; // 5401a3: lea ecx, [esp + 0x1c]
        R.push((R.esi >>> 0)); // 5401a7: push esi
        R.push((R.ecx >>> 0)); // 5401a8: push ecx
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 5401a9: lea ecx, [esp + 0x14]
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 5401ad: call 0x417c10
        pc = 0x5401b2; continue;
      case 0x5401b2:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esp + 0xe) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5401b2: mov ax, word ptr [esp + 0xe]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esp + 0x16) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5401b7: mov cx, word ptr [esp + 0x16]
        R.sub(((R.eax >>> 0) & 0xffff), ((R.ecx >>> 0) & 0xffff), 16); // 5401bc: cmp ax, cx
        if (!R.cBE) { pc = 0x5401d7; continue; } // 5401bf: ja 0x5401d7
        pc = 0x5401c1; continue;
      case 0x5401c1:
        if (R.cf) { pc = 0x5401ea; continue; } // 5401c1: jb 0x5401ea
        pc = 0x5401c3; continue;
      case 0x5401c3:
        R.eax = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 5401c3: mov eax, dword ptr [esp + 0xc]
        R.ecx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 5401c7: mov ecx, dword ptr [esp + 0x14]
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 5401cb: xor edx, edx
        R.sub(((R.eax >>> 0) & 0xffff), ((R.ecx >>> 0) & 0xffff), 16); // 5401cd: cmp ax, cx
        R.edx = ((R.edx & 0xffffff00) | (((!R.cLE ? 1 : 0) & 0xff) << 0)) | 0; // 5401d0: setg dl
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 5401d3: test edx, edx
        if (R.zf) { pc = 0x5401dc; continue; } // 5401d5: je 0x5401dc
        pc = 0x5401d7; continue;
      case 0x5401d7:
        R.eax = (R.logic((R.eax >>> 0) | 0xffffffff, 32)) | 0; // 5401d7: or eax, 0xffffffff
        pc = 0x540251; continue; // 5401da: jmp 0x540251
      case 0x5401dc:
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 5401dc: xor edx, edx
        R.sub(((R.eax >>> 0) & 0xffff), ((R.ecx >>> 0) & 0xffff), 16); // 5401de: cmp ax, cx
        R.edx = ((R.edx & 0xffffff00) | (((R.cL ? 1 : 0) & 0xff) << 0)) | 0; // 5401e1: setl dl
        R.eax = ((R.edx >>> 0)) | 0; // 5401e4: mov eax, edx
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5401e6: test eax, eax
        if (R.zf) { pc = 0x5401f1; continue; } // 5401e8: je 0x5401f1
        pc = 0x5401ea; continue;
      case 0x5401ea:
        R.eax = (0x1) | 0; // 5401ea: mov eax, 1
        pc = 0x540251; continue; // 5401ef: jmp 0x540251
      case 0x5401f1:
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 5401f1: mov eax, dword ptr [edi]
        R.esi = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 5401f3: mov esi, dword ptr [ebp]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5401f6: test eax, eax
        R.m.w8(((R.esp + 0x7f4) | 0) >>> 0, 0x0); // 5401f8: mov byte ptr [esp + 0x7f4], 0
        if (R.zf) { pc = 0x54021a; continue; } // 540200: je 0x54021a
        pc = 0x540202; continue;
      case 0x540202:
        R.push(0x4); // 540202: push 4
        R.ecx = (((R.esp + 0x7f8) | 0)) | 0; // 540204: lea ecx, [esp + 0x7f8]
        R.push(0x7d0); // 54020b: push 0x7d0
        R.push((R.ecx >>> 0)); // 540210: push ecx
        R.push((R.eax >>> 0)); // 540211: push eax
        R.call(0x53dba0, { n: 4, thisEcx: false, calleeClean: false }); // 540212: call 0x53dba0
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 540217: add esp, 0x10
        pc = 0x54021a; continue;
      case 0x54021a:
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 54021a: test esi, esi
        R.m.w8(((R.esp + 0x24) | 0) >>> 0, 0x0); // 54021c: mov byte ptr [esp + 0x24], 0
        if (R.zf) { pc = 0x540238; continue; } // 540221: je 0x540238
        pc = 0x540223; continue;
      case 0x540223:
        R.push(0x4); // 540223: push 4
        R.edx = (((R.esp + 0x28) | 0)) | 0; // 540225: lea edx, [esp + 0x28]
        R.push(0x7d0); // 540229: push 0x7d0
        R.push((R.edx >>> 0)); // 54022e: push edx
        R.push((R.esi >>> 0)); // 54022f: push esi
        R.call(0x53dba0, { n: 4, thisEcx: false, calleeClean: false }); // 540230: call 0x53dba0
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 540235: add esp, 0x10
        pc = 0x540238; continue;
      case 0x540238:
        R.push(0x0); // 540238: push 0
        R.eax = (((R.esp + 0x28) | 0)) | 0; // 54023a: lea eax, [esp + 0x28]
        R.push(0x1); // 54023e: push 1
        R.ecx = (((R.esp + 0x7fc) | 0)) | 0; // 540240: lea ecx, [esp + 0x7fc]
        R.push((R.eax >>> 0)); // 540247: push eax
        R.push((R.ecx >>> 0)); // 540248: push ecx
        R.call(0x90c1d0, { n: 4, thisEcx: true, calleeClean: false }); // 540249: call 0x90c1d0
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 54024e: add esp, 0x10
        pc = 0x540251; continue;
      case 0x540251:
        R.ecx = (R.m.u32(((R.esp + 0xfc4) | 0) >>> 0)) | 0; // 540251: mov ecx, dword ptr [esp + 0xfc4]
        R.edi = (R.pop()) | 0; // 540258: pop edi
        R.esi = (R.pop()) | 0; // 540259: pop esi
        R.ebp = (R.pop()) | 0; // 54025a: pop ebp
        /* fs */ // 54025b: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0xfc4, 32)) | 0; // 540262: add esp, 0xfc4
        return R.ret(0); // 540268: ret 
      default: throw new Error(`f_540130: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
