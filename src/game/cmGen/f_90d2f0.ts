// 0x90d2f0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 53ca90=1, 5e8290=9, 600a50=5, 68d0d0=2tc, 68d1b0=0t, 90d130=0, 90d2f0=3tc, 90d6b0=1tc, 90dae0=5tc, 90e760=5c, 944c9f=0, 944cff=5t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_90d2f0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x90d2f0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x90d2f0:
        R.esp = (R.sub((R.esp >>> 0), 0x214, 32)) | 0; // 90d2f0: sub esp, 0x214
        R.push((R.ebx >>> 0)); // 90d2f6: push ebx
        R.ebx = ((R.ecx >>> 0)) | 0; // 90d2f7: mov ebx, ecx
        R.push((R.ebp >>> 0)); // 90d2f9: push ebp
        R.push((R.esi >>> 0)); // 90d2fa: push esi
        R.eax = (R.m.u32(((R.ebx + 0x5e) | 0) >>> 0)) | 0; // 90d2fb: mov eax, dword ptr [ebx + 0x5e]
        R.ebp = (((R.ebx + 0x5c) | 0)) | 0; // 90d2fe: lea ebp, [ebx + 0x5c]
        R.push((R.edi >>> 0)); // 90d301: push edi
        R.ecx = ((R.ebp >>> 0)) | 0; // 90d302: mov ecx, ebp
        R.m.w32(((R.ebp + 0xa) | 0) >>> 0, (R.eax >>> 0)); // 90d304: mov dword ptr [ebp + 0xa], eax
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 90d307: call 0x68d1b0
        R.esi = (R.m.u32(((R.esp + 0x228) | 0) >>> 0)) | 0; // 90d30c: mov esi, dword ptr [esp + 0x228]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 90d313: test eax, eax
        if (R.zf) { pc = 0x90d32a; continue; } // 90d315: je 0x90d32a
        pc = 0x90d317; continue;
      case 0x90d317:
        R.sub((R.esi >>> 0), R.m.u32(((R.eax) | 0) >>> 0), 32); // 90d317: cmp esi, dword ptr [eax]
        if (R.zf) { pc = 0x90d4e1; continue; } // 90d319: je 0x90d4e1
        pc = 0x90d31f; continue;
      case 0x90d31f:
        R.ecx = ((R.ebp >>> 0)) | 0; // 90d31f: mov ecx, ebp
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 90d321: call 0x68d1b0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 90d326: test eax, eax
        if (!R.zf) { pc = 0x90d317; continue; } // 90d328: jne 0x90d317
        pc = 0x90d32a; continue;
      case 0x90d32a:
        R.edi = (R.m.u32(((R.esp + 0x22c) | 0) >>> 0)) | 0; // 90d32a: mov edi, dword ptr [esp + 0x22c]
        R.sub(((R.edi >>> 0) & 0xffff), 0xffff, 16); // 90d331: cmp di, -1
        if (!R.zf) { pc = 0x90d38b; continue; } // 90d335: jne 0x90d38b
        pc = 0x90d337; continue;
      case 0x90d337:
        R.ecx = (R.m.u32(((R.esi + 0x1c) | 0) >>> 0)) | 0; // 90d337: mov ecx, dword ptr [esi + 0x1c]
        R.push(0x0); // 90d33a: push 0
        R.push(0x0); // 90d33c: push 0
        R.push(0x1); // 90d33e: push 1
        R.push(0x0); // 90d340: push 0
        R.push((R.ecx >>> 0)); // 90d342: push ecx
        R.call(0x600a50, { n: 5, thisEcx: false, calleeClean: false }); // 90d343: call 0x600a50
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 90d348: add esp, 0x14
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 90d34b: test eax, eax
        if (R.zf) { pc = 0x90d368; continue; } // 90d34d: je 0x90d368
        pc = 0x90d34f; continue;
      case 0x90d34f:
        R.edx = (R.m.u32(((R.esi + 0x1c) | 0) >>> 0)) | 0; // 90d34f: mov edx, dword ptr [esi + 0x1c]
        R.push((R.edx >>> 0)); // 90d352: push edx
        pc = 0x90d353; continue;
      case 0x90d353:
        R.call(0x53ca90, { n: 1, thisEcx: false, calleeClean: false }); // 90d353: call 0x53ca90
        R.edi = ((R.edi & 0xffff0000) | (((R.m.u16(((0xae2364) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 90d358: mov di, word ptr [0xae2364]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 90d35f: add esp, 4
        R.edi = ((R.edi & 0xffff0000) | (((R.sub(((R.edi >>> 0) & 0xffff), R.m.u16(((R.eax) | 0) >>> 0), 16)) & 0xffff) << 0)) | 0; // 90d362: sub di, word ptr [eax]
        R.edi = (R.incdec((R.edi >>> 0), -1, 32)) | 0; // 90d365: dec edi
        pc = 0x90d38b; continue; // 90d366: jmp 0x90d38b
      case 0x90d368:
        R.eax = (R.m.u32(((R.esi + 0x20) | 0) >>> 0)) | 0; // 90d368: mov eax, dword ptr [esi + 0x20]
        R.push(0x0); // 90d36b: push 0
        R.push(0x0); // 90d36d: push 0
        R.push(0x1); // 90d36f: push 1
        R.push(0x0); // 90d371: push 0
        R.push((R.eax >>> 0)); // 90d373: push eax
        R.call(0x600a50, { n: 5, thisEcx: false, calleeClean: false }); // 90d374: call 0x600a50
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 90d379: add esp, 0x14
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 90d37c: test eax, eax
        if (R.zf) { pc = 0x90d386; continue; } // 90d37e: je 0x90d386
        pc = 0x90d380; continue;
      case 0x90d380:
        R.ecx = (R.m.u32(((R.esi + 0x20) | 0) >>> 0)) | 0; // 90d380: mov ecx, dword ptr [esi + 0x20]
        R.push((R.ecx >>> 0)); // 90d383: push ecx
        pc = 0x90d353; continue; // 90d384: jmp 0x90d353
      case 0x90d386:
        R.edi = (0xfffffffe) | 0; // 90d386: mov edi, 0xfffffffe
        pc = 0x90d38b; continue;
      case 0x90d38b:
        R.edx = (((R.esp + 0x18) | 0)) | 0; // 90d38b: lea edx, [esp + 0x18]
        R.eax = (((R.esp + 0x14) | 0)) | 0; // 90d38f: lea eax, [esp + 0x14]
        R.push((R.edx >>> 0)); // 90d393: push edx
        R.push((R.eax >>> 0)); // 90d394: push eax
        R.push(0x1); // 90d395: push 1
        R.push(0x1); // 90d397: push 1
        R.push((R.edi >>> 0)); // 90d399: push edi
        R.ecx = ((R.ebx >>> 0)) | 0; // 90d39a: mov ecx, ebx
        R.call(0x90e760, { n: 5, thisEcx: false, calleeClean: true }); // 90d39c: call 0x90e760
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x40) | 0) >>> 0)) & 0xff) << 0)) | 0; // 90d3a1: mov al, byte ptr [esi + 0x40]
        R.edx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 90d3a4: mov edx, dword ptr [esp + 0x18]
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 90d3a8: xor ecx, ecx
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 90d3aa: test al, al
        R.eax = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 90d3ac: mov eax, dword ptr [esp + 0x14]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 90d3b0: sete cl
        R.push((R.ecx >>> 0)); // 90d3b3: push ecx
        R.ecx = (R.m.u32(((R.esi + 0x1c) | 0) >>> 0)) | 0; // 90d3b4: mov ecx, dword ptr [esi + 0x1c]
        R.push((R.esi >>> 0)); // 90d3b7: push esi
        R.push((R.edx >>> 0)); // 90d3b8: push edx
        R.push((R.eax >>> 0)); // 90d3b9: push eax
        R.push((R.ecx >>> 0)); // 90d3ba: push ecx
        R.ecx = ((R.ebx >>> 0)) | 0; // 90d3bb: mov ecx, ebx
        R.call(0x90dae0, { n: 5, thisEcx: true, calleeClean: true }); // 90d3bd: call 0x90dae0
        R.edx = (((R.esp + 0x18) | 0)) | 0; // 90d3c2: lea edx, [esp + 0x18]
        R.eax = (((R.esp + 0x14) | 0)) | 0; // 90d3c6: lea eax, [esp + 0x14]
        R.push((R.edx >>> 0)); // 90d3ca: push edx
        R.push((R.eax >>> 0)); // 90d3cb: push eax
        R.push(0x0); // 90d3cc: push 0
        R.push(0x1); // 90d3ce: push 1
        R.push((R.edi >>> 0)); // 90d3d0: push edi
        R.ecx = ((R.ebx >>> 0)) | 0; // 90d3d1: mov ecx, ebx
        R.call(0x90e760, { n: 5, thisEcx: false, calleeClean: true }); // 90d3d3: call 0x90e760
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x41) | 0) >>> 0)) & 0xff) << 0)) | 0; // 90d3d8: mov al, byte ptr [esi + 0x41]
        R.edx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 90d3db: mov edx, dword ptr [esp + 0x18]
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 90d3df: xor ecx, ecx
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 90d3e1: test al, al
        R.eax = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 90d3e3: mov eax, dword ptr [esp + 0x14]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 90d3e7: sete cl
        R.push((R.ecx >>> 0)); // 90d3ea: push ecx
        R.ecx = (R.m.u32(((R.esi + 0x20) | 0) >>> 0)) | 0; // 90d3eb: mov ecx, dword ptr [esi + 0x20]
        R.push((R.esi >>> 0)); // 90d3ee: push esi
        R.push((R.edx >>> 0)); // 90d3ef: push edx
        R.push((R.eax >>> 0)); // 90d3f0: push eax
        R.push((R.ecx >>> 0)); // 90d3f1: push ecx
        R.ecx = ((R.ebx >>> 0)) | 0; // 90d3f2: mov ecx, ebx
        R.call(0x90dae0, { n: 5, thisEcx: true, calleeClean: true }); // 90d3f4: call 0x90dae0
        R.edx = (((R.esp + 0x1c) | 0)) | 0; // 90d3f9: lea edx, [esp + 0x1c]
        R.push(0x6); // 90d3fd: push 6
        R.push((R.edx >>> 0)); // 90d3ff: push edx
        R.ecx = ((R.ebp >>> 0)) | 0; // 90d400: mov ecx, ebp
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.esi >>> 0)); // 90d402: mov dword ptr [esp + 0x24], esi
        R.m.w16(((R.esp + 0x28) | 0) >>> 0, ((R.edi >>> 0) & 0xffff)); // 90d406: mov word ptr [esp + 0x28], di
        R.call(0x68d0d0, { n: 2, thisEcx: true, calleeClean: true }); // 90d40b: call 0x68d0d0
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x230) | 0) >>> 0)) & 0xff) << 0)) | 0; // 90d410: mov al, byte ptr [esp + 0x230]
        R.m.w8(((R.esp + 0x12) | 0) >>> 0, 0x0); // 90d417: mov byte ptr [esp + 0x12], 0
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 90d41c: test al, al
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, 0x0); // 90d41e: mov byte ptr [esp + 0x13], 0
        if (!R.zf) { pc = 0x90d4e1; continue; } // 90d423: jne 0x90d4e1
        pc = 0x90d429; continue;
      case 0x90d429:
        R.ebp = (R.m.u32(((R.esi + 0x20) | 0) >>> 0)) | 0; // 90d429: mov ebp, dword ptr [esi + 0x20]
        R.eax = (R.m.u32(((R.esi + 0x1c) | 0) >>> 0)) | 0; // 90d42c: mov eax, dword ptr [esi + 0x1c]
        R.ebp = (R.add((R.ebp >>> 0), 0xd7, 32)) | 0; // 90d42f: add ebp, 0xd7
        R.eax = (R.add((R.eax >>> 0), 0xd7, 32)) | 0; // 90d435: add eax, 0xd7
        R.ecx = (0x32) | 0; // 90d43a: mov ecx, 0x32
        pc = 0x90d43f; continue;
      case 0x90d43f:
        R.sub(R.m.u32(((R.eax) | 0) >>> 0), 0x0, 32); // 90d43f: cmp dword ptr [eax], 0
        if (R.zf) { pc = 0x90d448; continue; } // 90d442: je 0x90d448
        pc = 0x90d444; continue;
      case 0x90d444:
        R.m.w8(((R.esp + 0x12) | 0) >>> 0, R.incdec(R.m.u8(((R.esp + 0x12) | 0) >>> 0), 1, 8)); // 90d444: inc byte ptr [esp + 0x12]
        pc = 0x90d448; continue;
      case 0x90d448:
        R.sub(R.m.u32(((R.ebp) | 0) >>> 0), 0x0, 32); // 90d448: cmp dword ptr [ebp], 0
        if (R.zf) { pc = 0x90d452; continue; } // 90d44c: je 0x90d452
        pc = 0x90d44e; continue;
      case 0x90d44e:
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, R.incdec(R.m.u8(((R.esp + 0x13) | 0) >>> 0), 1, 8)); // 90d44e: inc byte ptr [esp + 0x13]
        pc = 0x90d452; continue;
      case 0x90d452:
        R.eax = (R.add((R.eax >>> 0), 0x4, 32)) | 0; // 90d452: add eax, 4
        R.ebp = (R.add((R.ebp >>> 0), 0x4, 32)) | 0; // 90d455: add ebp, 4
        R.ecx = (R.incdec((R.ecx >>> 0), -1, 32)) | 0; // 90d458: dec ecx
        if (!R.zf) { pc = 0x90d43f; continue; } // 90d459: jne 0x90d43f
        pc = 0x90d45b; continue;
      case 0x90d45b:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) & 0xff) << 0)) | 0; // 90d45b: mov cl, byte ptr [esp + 0x12]
        R.eax = ((R.eax & 0xffffff00) | (((0xf) & 0xff) << 0)) | 0; // 90d45f: mov al, 0xf
        R.sub(((R.ecx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8); // 90d461: cmp cl, al
        if (R.cL) { pc = 0x90d46b; continue; } // 90d463: jl 0x90d46b
        pc = 0x90d465; continue;
      case 0x90d465:
        R.sub(R.m.u8(((R.esp + 0x13) | 0) >>> 0), ((R.eax >>> 0) & 0xff), 8); // 90d465: cmp byte ptr [esp + 0x13], al
        if (!R.cL) { pc = 0x90d4e1; continue; } // 90d469: jge 0x90d4e1
        pc = 0x90d46b; continue;
      case 0x90d46b:
        R.eax = (((R.esp + 0x24) | 0)) | 0; // 90d46b: lea eax, [esp + 0x24]
        R.ecx = (((R.esp + 0x124) | 0)) | 0; // 90d46f: lea ecx, [esp + 0x124]
        R.push((R.eax >>> 0)); // 90d476: push eax
        R.push((R.ecx >>> 0)); // 90d477: push ecx
        R.push(0x0); // 90d478: push 0
        R.push(0x0); // 90d47a: push 0
        R.push(0xad439c); // 90d47c: push 0xad439c
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 90d481: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 90d486: add esp, 0x14
        R.edx = (((R.esp + 0x24) | 0)) | 0; // 90d489: lea edx, [esp + 0x24]
        R.eax = (((R.esp + 0x124) | 0)) | 0; // 90d48d: lea eax, [esp + 0x124]
        R.push(0xc3); // 90d494: push 0xc3
        R.push((R.edx >>> 0)); // 90d499: push edx
        R.push((R.eax >>> 0)); // 90d49a: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 90d49b: call 0x90d130
        R.push((R.eax >>> 0)); // 90d4a0: push eax
        R.push(0x9870e8); // 90d4a1: push 0x9870e8
        R.push(0xae24d0); // 90d4a6: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 90d4ab: call 0x944c9f
        R.push(0x0); // 90d4b0: push 0
        R.push(0xae24d0); // 90d4b2: push 0xae24d0
        R.push(0x9870e0); // 90d4b7: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 90d4bc: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 90d4c1: add esp, 0x24
        R.ecx = ((R.ebx >>> 0)) | 0; // 90d4c4: mov ecx, ebx
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 90d4c6: mov dword ptr [0xb67a34], 0
        R.push((R.esi >>> 0)); // 90d4d0: push esi
        R.call(0x90d6b0, { n: 1, thisEcx: true, calleeClean: true }); // 90d4d1: call 0x90d6b0
        R.push(0x1); // 90d4d6: push 1
        R.push((R.edi >>> 0)); // 90d4d8: push edi
        R.push((R.esi >>> 0)); // 90d4d9: push esi
        R.ecx = ((R.ebx >>> 0)) | 0; // 90d4da: mov ecx, ebx
        R.call(0x90d2f0, { n: 3, thisEcx: true, calleeClean: true }); // 90d4dc: call 0x90d2f0
        pc = 0x90d4e1; continue;
      case 0x90d4e1:
        R.edi = (R.pop()) | 0; // 90d4e1: pop edi
        R.esi = (R.pop()) | 0; // 90d4e2: pop esi
        R.ebp = (R.pop()) | 0; // 90d4e3: pop ebp
        R.ebx = (R.pop()) | 0; // 90d4e4: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x214, 32)) | 0; // 90d4e5: add esp, 0x214
        return R.ret(3); // 90d4eb: ret 0xc
      default: throw new Error(`f_90d2f0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
