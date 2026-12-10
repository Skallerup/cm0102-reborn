// 0x5563f0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 4cf6d0=1tc, 5e8290=9, 68d0d0=2tc, 90d130=0, 944c9f=0, 944cff=5t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_5563f0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x5563f0;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x5563f0:
        R.esp = (R.sub((R.esp >>> 0), 0x210, 32)) | 0; // 5563f0: sub esp, 0x210
        R.push((R.ebp >>> 0)); // 5563f6: push ebp
        R.push((R.esi >>> 0)); // 5563f7: push esi
        R.esi = (R.m.u32(((R.esp + 0x21c) | 0) >>> 0)) | 0; // 5563f8: mov esi, dword ptr [esp + 0x21c]
        R.ebp = ((R.ecx >>> 0)) | 0; // 5563ff: mov ebp, ecx
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 556401: mov ecx, dword ptr [0xae1050]
        R.push((R.esi >>> 0)); // 556407: push esi
        R.call(0x4cf6d0, { n: 1, thisEcx: true, calleeClean: true }); // 556408: call 0x4cf6d0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 55640d: test eax, eax
        if (R.zf) { pc = 0x5564fb; continue; } // 55640f: je 0x5564fb
        pc = 0x556415; continue;
      case 0x556415:
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 556415: mov ecx, dword ptr [0xae1050]
        R.push((R.ebx >>> 0)); // 55641b: push ebx
        R.push((R.edi >>> 0)); // 55641c: push edi
        R.push((R.esi >>> 0)); // 55641d: push esi
        R.call(0x4cf6d0, { n: 1, thisEcx: true, calleeClean: true }); // 55641e: call 0x4cf6d0
        R.eax = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 556423: mov eax, dword ptr [eax + 4]
        R.edx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 556426: mov edx, dword ptr [0xae23b4]
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 55642c: add edx, eax
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 55642e: lea ecx, [eax + eax*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 556431: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 556434: add ecx, eax
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 556436: mov eax, dword ptr [esi]
        R.edx = (((R.edx + R.ecx * 4) | 0)) | 0; // 556438: lea edx, [edx + ecx*4]
        R.ecx = (((R.eax * 8) | 0)) | 0; // 55643b: lea ecx, [eax*8]
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 556442: sub ecx, eax
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.edx >>> 0)); // 556444: mov dword ptr [esp + 0x1c], edx
        R.esi = (((R.eax + R.ecx * 4) | 0)) | 0; // 556448: lea esi, [eax + ecx*4]
        R.eax = (R.m.u32(((R.ebp + 0x14) | 0) >>> 0)) | 0; // 55644b: mov eax, dword ptr [ebp + 0x14]
        R.esi = (R.add((R.esi >>> 0), (R.eax >>> 0), 32)) | 0; // 55644e: add esi, eax
        R.ebx = ((R.ebx & 0xffffff00) | (((R.logic(((R.ebx >>> 0) & 0xff) ^ ((R.ebx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 556450: xor bl, bl
        R.edi = ((R.esi >>> 0)) | 0; // 556452: mov edi, esi
        pc = 0x556454; continue;
      case 0x556454:
        R.sub(((R.ebx >>> 0) & 0xff), 0x3, 8); // 556454: cmp bl, 3
        if (R.zf) { pc = 0x5564e0; continue; } // 556457: je 0x5564e0
        pc = 0x55645d; continue;
      case 0x55645d:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi) | 0) >>> 0)) & 0xff) << 0)) | 0; // 55645d: mov al, byte ptr [edi]
        R.sub(((R.eax >>> 0) & 0xff), 0xff, 8); // 55645f: cmp al, 0xff
        if (R.zf) { pc = 0x5564e0; continue; } // 556461: je 0x5564e0
        pc = 0x556463; continue;
      case 0x556463:
        R.ecx = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 556463: mov ecx, dword ptr [ebp]
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 556466: movsx eax, al
        R.eax = (R.m.u32(((R.ecx + R.eax * 4) | 0) >>> 0)) | 0; // 556469: mov eax, dword ptr [ecx + eax*4]
        R.ecx = (R.m.u32(((R.eax + 0x17) | 0) >>> 0)) | 0; // 55646c: mov ecx, dword ptr [eax + 0x17]
        R.sub((R.ecx >>> 0), 0xffffffff, 32); // 55646f: cmp ecx, -1
        if (R.zf) { pc = 0x556481; continue; } // 556472: je 0x556481
        pc = 0x556474; continue;
      case 0x556474:
        R.eax = (R.m.u32(((R.edx + 0x53) | 0) >>> 0)) | 0; // 556474: mov eax, dword ptr [edx + 0x53]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 556477: test eax, eax
        if (R.zf) { pc = 0x55649b; continue; } // 556479: je 0x55649b
        pc = 0x55647b; continue;
      case 0x55647b:
        R.sub(R.m.u32(((R.eax) | 0) >>> 0), (R.ecx >>> 0), 32); // 55647b: cmp dword ptr [eax], ecx
        if (R.zf) { pc = 0x5564e0; continue; } // 55647d: je 0x5564e0
        pc = 0x55647f; continue;
      case 0x55647f:
        pc = 0x55649b; continue; // 55647f: jmp 0x55649b
      case 0x556481:
        R.eax = (R.m.u32(((R.eax + 0x1b) | 0) >>> 0)) | 0; // 556481: mov eax, dword ptr [eax + 0x1b]
        R.sub((R.eax >>> 0), 0xffffffff, 32); // 556484: cmp eax, -1
        if (R.zf) { pc = 0x5564e0; continue; } // 556487: je 0x5564e0
        pc = 0x556489; continue;
      case 0x556489:
        R.ecx = (R.m.u32(((R.edx + 0x53) | 0) >>> 0)) | 0; // 556489: mov ecx, dword ptr [edx + 0x53]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 55648c: test ecx, ecx
        if (R.zf) { pc = 0x55649b; continue; } // 55648e: je 0x55649b
        pc = 0x556490; continue;
      case 0x556490:
        R.ecx = (R.m.u32(((R.ecx + 0x71) | 0) >>> 0)) | 0; // 556490: mov ecx, dword ptr [ecx + 0x71]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 556493: test ecx, ecx
        if (R.zf) { pc = 0x55649b; continue; } // 556495: je 0x55649b
        pc = 0x556497; continue;
      case 0x556497:
        R.sub(R.m.u32(((R.ecx) | 0) >>> 0), (R.eax >>> 0), 32); // 556497: cmp dword ptr [ecx], eax
        if (R.zf) { pc = 0x5564e0; continue; } // 556499: je 0x5564e0
        pc = 0x55649b; continue;
      case 0x55649b:
        R.edx = (R.m.u32(((R.esp + 0x224) | 0) >>> 0)) | 0; // 55649b: mov edx, dword ptr [esp + 0x224]
        R.ecx = ((R.edi >>> 0)) | 0; // 5564a2: mov ecx, edi
        R.push(0xa); // 5564a4: push 0xa
        R.m.w8(((R.esp + 0x18) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 5564a6: mov byte ptr [esp + 0x18], bl
        R.eax = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 5564aa: mov eax, dword ptr [edx]
        R.edx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 5564ac: mov edx, dword ptr [ecx]
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 5564ae: mov dword ptr [esp + 0x14], eax
        R.m.w32(((R.esp + 0x19) | 0) >>> 0, (R.edx >>> 0)); // 5564b2: mov dword ptr [esp + 0x19], edx
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ecx + 0x4) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5564b6: mov al, byte ptr [ecx + 4]
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 5564b9: lea ecx, [esp + 0x14]
        R.push((R.ecx >>> 0)); // 5564bd: push ecx
        R.ecx = (((R.ebp + 0x1c) | 0)) | 0; // 5564be: lea ecx, [ebp + 0x1c]
        R.m.w8(((R.esp + 0x21) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 5564c1: mov byte ptr [esp + 0x21], al
        R.call(0x68d0d0, { n: 2, thisEcx: true, calleeClean: true }); // 5564c5: call 0x68d0d0
        R.eax = ((R.edi >>> 0)) | 0; // 5564ca: mov eax, edi
        R.edx = (R.logic((R.edx >>> 0) | 0xffffffff, 32)) | 0; // 5564cc: or edx, 0xffffffff
        R.m.w32(((R.eax) | 0) >>> 0, (R.edx >>> 0)); // 5564cf: mov dword ptr [eax], edx
        R.m.w8(((R.eax + 0x4) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 5564d1: mov byte ptr [eax + 4], dl
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x1c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5564d4: mov al, byte ptr [esi + 0x1c]
        R.edx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 5564d7: mov edx, dword ptr [esp + 0x1c]
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 5564db: inc al
        R.m.w8(((R.esi + 0x1c) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 5564dd: mov byte ptr [esi + 0x1c], al
        pc = 0x5564e0; continue;
      case 0x5564e0:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 5564e0: inc bl
        R.edi = (R.add((R.edi >>> 0), 0x5, 32)) | 0; // 5564e2: add edi, 5
        R.sub(((R.ebx >>> 0) & 0xff), 0x4, 8); // 5564e5: cmp bl, 4
        if (R.cL) { pc = 0x556454; continue; } // 5564e8: jl 0x556454
        pc = 0x5564ee; continue;
      case 0x5564ee:
        R.edi = (R.pop()) | 0; // 5564ee: pop edi
        R.ebx = (R.pop()) | 0; // 5564ef: pop ebx
        R.esi = (R.pop()) | 0; // 5564f0: pop esi
        R.ebp = (R.pop()) | 0; // 5564f1: pop ebp
        R.esp = (R.add((R.esp >>> 0), 0x210, 32)) | 0; // 5564f2: add esp, 0x210
        return R.ret(1); // 5564f8: ret 4
      case 0x5564fb:
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 5564fb: lea ecx, [esp + 0x18]
        R.edx = (((R.esp + 0x118) | 0)) | 0; // 5564ff: lea edx, [esp + 0x118]
        R.push((R.ecx >>> 0)); // 556506: push ecx
        R.push((R.edx >>> 0)); // 556507: push edx
        R.push(0x0); // 556508: push 0
        R.push(0x0); // 55650a: push 0
        R.push(0x9b8f18); // 55650c: push 0x9b8f18
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 556511: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 556516: add esp, 0x14
        R.eax = (((R.esp + 0x18) | 0)) | 0; // 556519: lea eax, [esp + 0x18]
        R.ecx = (((R.esp + 0x118) | 0)) | 0; // 55651d: lea ecx, [esp + 0x118]
        R.push(0x260); // 556524: push 0x260
        R.push((R.eax >>> 0)); // 556529: push eax
        R.push((R.ecx >>> 0)); // 55652a: push ecx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 55652b: call 0x90d130
        R.push((R.eax >>> 0)); // 556530: push eax
        R.push(0x9870e8); // 556531: push 0x9870e8
        R.push(0xae24d0); // 556536: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 55653b: call 0x944c9f
        R.push(0x0); // 556540: push 0
        R.push(0xae24d0); // 556542: push 0xae24d0
        R.push(0x9870e0); // 556547: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 55654c: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 556551: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 556554: mov dword ptr [0xb67a34], 0
        R.esi = (R.pop()) | 0; // 55655e: pop esi
        R.ebp = (R.pop()) | 0; // 55655f: pop ebp
        R.esp = (R.add((R.esp >>> 0), 0x210, 32)) | 0; // 556560: add esp, 0x210
        return R.ret(1); // 556566: ret 4
      default: throw new Error(`f_5563f0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
