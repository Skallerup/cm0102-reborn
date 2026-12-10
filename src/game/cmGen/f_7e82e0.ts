// 0x7e82e0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 55cae0=3tc, 55cb20=4tc, 55cb60=2tc, 5e8290=9, 90d130=0, 944c9f=0, 944cff=5t, 944e46=1, 945667=2t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_7e82e0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x7e82e0;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x7e82e0:
        R.esp = (R.sub((R.esp >>> 0), 0x200, 32)) | 0; // 7e82e0: sub esp, 0x200
        R.push((R.ebx >>> 0)); // 7e82e6: push ebx
        R.ebx = (R.m.u32(((R.esp + 0x208) | 0) >>> 0)) | 0; // 7e82e7: mov ebx, dword ptr [esp + 0x208]
        R.push((R.esi >>> 0)); // 7e82ee: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 7e82ef: mov esi, ecx
        R.push((R.edi >>> 0)); // 7e82f1: push edi
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x5) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7e82f2: mov al, byte ptr [esi + 5]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x4) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7e82f5: mov cl, byte ptr [esi + 4]
        R.push((R.eax >>> 0)); // 7e82f8: push eax
        R.push((R.ecx >>> 0)); // 7e82f9: push ecx
        R.ecx = (R.m.u32(((0xae28f0) | 0) >>> 0)) | 0; // 7e82fa: mov ecx, dword ptr [0xae28f0]
        R.push((R.ebx >>> 0)); // 7e8300: push ebx
        R.call(0x55cae0, { n: 3, thisEcx: true, calleeClean: true }); // 7e8301: call 0x55cae0
        R.edi = ((R.eax >>> 0)) | 0; // 7e8306: mov edi, eax
        R.sub((R.edi >>> 0), 0xffffffff, 32); // 7e8308: cmp edi, -1
        if (!R.zf) { pc = 0x7e84c5; continue; } // 7e830b: jne 0x7e84c5
        pc = 0x7e8311; continue;
      case 0x7e8311:
        R.eax = (R.m.u32(((R.esp + 0x214) | 0) >>> 0)) | 0; // 7e8311: mov eax, dword ptr [esp + 0x214]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7e8318: test eax, eax
        if (R.zf) { pc = 0x7e84ff; continue; } // 7e831a: je 0x7e84ff
        pc = 0x7e8320; continue;
      case 0x7e8320:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x4) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7e8320: mov dl, byte ptr [esi + 4]
        R.ecx = (R.m.u32(((0xae28f0) | 0) >>> 0)) | 0; // 7e8323: mov ecx, dword ptr [0xae28f0]
        R.push((R.edx >>> 0)); // 7e8329: push edx
        R.push((R.ebx >>> 0)); // 7e832a: push ebx
        R.call(0x55cb60, { n: 2, thisEcx: true, calleeClean: true }); // 7e832b: call 0x55cb60
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7e8330: test eax, eax
        if (R.zf) { pc = 0x7e83a1; continue; } // 7e8332: je 0x7e83a1
        pc = 0x7e8334; continue;
      case 0x7e8334:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.eax + 0x5) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7e8334: mov al, byte ptr [eax + 5]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x5) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7e8337: mov cl, byte ptr [esi + 5]
        R.sub(((R.eax >>> 0) & 0xff), ((R.ecx >>> 0) & 0xff), 8); // 7e833a: cmp al, cl
        if (!R.zf) { pc = 0x7e83a1; continue; } // 7e833c: jne 0x7e83a1
        pc = 0x7e833e; continue;
      case 0x7e833e:
        R.ecx = (((R.esp + 0xc) | 0)) | 0; // 7e833e: lea ecx, [esp + 0xc]
        R.edx = (((R.esp + 0x10c) | 0)) | 0; // 7e8342: lea edx, [esp + 0x10c]
        R.push((R.ecx >>> 0)); // 7e8349: push ecx
        R.push((R.edx >>> 0)); // 7e834a: push edx
        R.push(0x0); // 7e834b: push 0
        R.push(0x0); // 7e834d: push 0
        R.push(0xa7a858); // 7e834f: push 0xa7a858
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 7e8354: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 7e8359: add esp, 0x14
        R.eax = (((R.esp + 0xc) | 0)) | 0; // 7e835c: lea eax, [esp + 0xc]
        R.ecx = (((R.esp + 0x10c) | 0)) | 0; // 7e8360: lea ecx, [esp + 0x10c]
        R.push(0x295); // 7e8367: push 0x295
        R.push((R.eax >>> 0)); // 7e836c: push eax
        R.push((R.ecx >>> 0)); // 7e836d: push ecx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 7e836e: call 0x90d130
        R.push((R.eax >>> 0)); // 7e8373: push eax
        R.push(0x9870e8); // 7e8374: push 0x9870e8
        R.push(0xae24d0); // 7e8379: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 7e837e: call 0x944c9f
        R.push(0x0); // 7e8383: push 0
        R.push(0xae24d0); // 7e8385: push 0xae24d0
        R.push(0x9870e0); // 7e838a: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 7e838f: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 7e8394: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 7e8397: mov dword ptr [0xb67a34], 0
        pc = 0x7e83a1; continue;
      case 0x7e83a1:
        R.eax = (R.m.u32(((R.esi + 0xf) | 0) >>> 0)) | 0; // 7e83a1: mov eax, dword ptr [esi + 0xf]
        R.ecx = (R.m.u32(((R.esi + 0x13) | 0) >>> 0)) | 0; // 7e83a4: mov ecx, dword ptr [esi + 0x13]
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 7e83a7: cmp ecx, eax
        if (!R.zf) { pc = 0x7e845f; continue; } // 7e83a9: jne 0x7e845f
        pc = 0x7e83af; continue;
      case 0x7e83af:
        R.ecx = (R.m.u32(((R.esi + 0xb) | 0) >>> 0)) | 0; // 7e83af: mov ecx, dword ptr [esi + 0xb]
        R.eax = (R.add((R.eax >>> 0), 0x64, 32)) | 0; // 7e83b2: add eax, 0x64
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 7e83b5: test ecx, ecx
        R.m.w32(((R.esi + 0xf) | 0) >>> 0, (R.eax >>> 0)); // 7e83b7: mov dword ptr [esi + 0xf], eax
        if (R.zf) { pc = 0x7e83d3; continue; } // 7e83ba: je 0x7e83d3
        pc = 0x7e83bc; continue;
      case 0x7e83bc:
        R.edx = (((R.eax * 8) | 0)) | 0; // 7e83bc: lea edx, [eax*8]
        R.edx = (R.sub((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 7e83c3: sub edx, eax
        R.edx = (R.shl((R.edx >>> 0), 0x1, 32)) | 0; // 7e83c5: shl edx, 1
        R.push((R.edx >>> 0)); // 7e83c7: push edx
        R.push((R.ecx >>> 0)); // 7e83c8: push ecx
        R.call(0x945667, { n: 2, thisEcx: true, calleeClean: false }); // 7e83c9: call 0x945667
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 7e83ce: add esp, 8
        pc = 0x7e83e7; continue; // 7e83d1: jmp 0x7e83e7
      case 0x7e83d3:
        R.ecx = (((R.eax * 8) | 0)) | 0; // 7e83d3: lea ecx, [eax*8]
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 7e83da: sub ecx, eax
        R.ecx = (R.shl((R.ecx >>> 0), 0x1, 32)) | 0; // 7e83dc: shl ecx, 1
        R.push((R.ecx >>> 0)); // 7e83de: push ecx
        R.call(0x944e46, { n: 1, thisEcx: false, calleeClean: false }); // 7e83df: call 0x944e46
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 7e83e4: add esp, 4
        pc = 0x7e83e7; continue;
      case 0x7e83e7:
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7e83e7: test eax, eax
        R.m.w32(((R.esi + 0xb) | 0) >>> 0, (R.eax >>> 0)); // 7e83e9: mov dword ptr [esi + 0xb], eax
        if (!R.zf) { pc = 0x7e845f; continue; } // 7e83ec: jne 0x7e845f
        pc = 0x7e83ee; continue;
      case 0x7e83ee:
        R.edx = (((R.esp + 0x10c) | 0)) | 0; // 7e83ee: lea edx, [esp + 0x10c]
        R.eax = (((R.esp + 0xc) | 0)) | 0; // 7e83f5: lea eax, [esp + 0xc]
        R.push((R.edx >>> 0)); // 7e83f9: push edx
        R.push((R.eax >>> 0)); // 7e83fa: push eax
        R.push(0x0); // 7e83fb: push 0
        R.push(0x0); // 7e83fd: push 0
        R.push(0xa7a858); // 7e83ff: push 0xa7a858
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 7e8404: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 7e8409: add esp, 0x14
        R.ecx = (((R.esp + 0x10c) | 0)) | 0; // 7e840c: lea ecx, [esp + 0x10c]
        R.edx = (((R.esp + 0xc) | 0)) | 0; // 7e8413: lea edx, [esp + 0xc]
        R.push(0x2b0); // 7e8417: push 0x2b0
        R.push((R.ecx >>> 0)); // 7e841c: push ecx
        R.push((R.edx >>> 0)); // 7e841d: push edx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 7e841e: call 0x90d130
        R.push((R.eax >>> 0)); // 7e8423: push eax
        R.push(0x9870e8); // 7e8424: push 0x9870e8
        R.push(0xae24d0); // 7e8429: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 7e842e: call 0x944c9f
        R.push(0x0); // 7e8433: push 0
        R.push(0xae24d0); // 7e8435: push 0xae24d0
        R.push(0x9870e0); // 7e843a: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 7e843f: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 7e8444: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 7e8447: mov dword ptr [0xb67a34], 0
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 7e8451: xor eax, eax
        R.edi = (R.pop()) | 0; // 7e8453: pop edi
        R.esi = (R.pop()) | 0; // 7e8454: pop esi
        R.ebx = (R.pop()) | 0; // 7e8455: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 7e8456: add esp, 0x200
        return R.ret(2); // 7e845c: ret 8
      case 0x7e845f:
        R.eax = (R.m.u32(((R.esi + 0x13) | 0) >>> 0)) | 0; // 7e845f: mov eax, dword ptr [esi + 0x13]
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 7e8462: xor ecx, ecx
        R.edx = (((R.eax * 8) | 0)) | 0; // 7e8464: lea edx, [eax*8]
        R.edx = (R.sub((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 7e846b: sub edx, eax
        R.eax = (R.m.u32(((R.esi + 0xb) | 0) >>> 0)) | 0; // 7e846d: mov eax, dword ptr [esi + 0xb]
        R.edx = (((R.eax + R.edx * 2) | 0)) | 0; // 7e8470: lea edx, [eax + edx*2]
        R.m.w32(((R.edx) | 0) >>> 0, (R.ecx >>> 0)); // 7e8473: mov dword ptr [edx], ecx
        R.m.w32(((R.edx + 0x4) | 0) >>> 0, (R.ecx >>> 0)); // 7e8475: mov dword ptr [edx + 4], ecx
        R.m.w32(((R.edx + 0x8) | 0) >>> 0, (R.ecx >>> 0)); // 7e8478: mov dword ptr [edx + 8], ecx
        R.m.w16(((R.edx + 0xc) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 7e847b: mov word ptr [edx + 0xc], cx
        R.eax = (R.m.u32(((R.esi + 0x13) | 0) >>> 0)) | 0; // 7e847f: mov eax, dword ptr [esi + 0x13]
        R.edx = (R.m.u32(((R.esi + 0xb) | 0) >>> 0)) | 0; // 7e8482: mov edx, dword ptr [esi + 0xb]
        R.ecx = (((R.eax * 8) | 0)) | 0; // 7e8485: lea ecx, [eax*8]
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 7e848c: sub ecx, eax
        R.m.w16(((R.edx + R.ecx * 2 + 0x6) | 0) >>> 0, 0xffff); // 7e848e: mov word ptr [edx + ecx*2 + 6], 0xffff
        R.eax = (R.m.u32(((R.esi + 0x13) | 0) >>> 0)) | 0; // 7e8495: mov eax, dword ptr [esi + 0x13]
        R.edx = (R.m.u32(((R.esi + 0xb) | 0) >>> 0)) | 0; // 7e8498: mov edx, dword ptr [esi + 0xb]
        R.ecx = (((R.eax * 8) | 0)) | 0; // 7e849b: lea ecx, [eax*8]
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 7e84a2: sub ecx, eax
        R.m.w32(((R.edx + R.ecx * 2) | 0) >>> 0, (R.ebx >>> 0)); // 7e84a4: mov dword ptr [edx + ecx*2], ebx
        R.edi = (R.m.u32(((R.esi + 0x13) | 0) >>> 0)) | 0; // 7e84a7: mov edi, dword ptr [esi + 0x13]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x5) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7e84aa: mov cl, byte ptr [esi + 5]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x4) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7e84ad: mov dl, byte ptr [esi + 4]
        R.eax = (((R.edi + 0x1) | 0)) | 0; // 7e84b0: lea eax, [edi + 1]
        R.push((R.edi >>> 0)); // 7e84b3: push edi
        R.push((R.ecx >>> 0)); // 7e84b4: push ecx
        R.m.w32(((R.esi + 0x13) | 0) >>> 0, (R.eax >>> 0)); // 7e84b5: mov dword ptr [esi + 0x13], eax
        R.ecx = (R.m.u32(((0xae28f0) | 0) >>> 0)) | 0; // 7e84b8: mov ecx, dword ptr [0xae28f0]
        R.push((R.edx >>> 0)); // 7e84be: push edx
        R.push((R.ebx >>> 0)); // 7e84bf: push ebx
        R.call(0x55cb20, { n: 4, thisEcx: true, calleeClean: true }); // 7e84c0: call 0x55cb20
        pc = 0x7e84c5; continue;
      case 0x7e84c5:
        R.sub((R.edi >>> 0), R.m.u32(((R.esi + 0xf) | 0) >>> 0), 32); // 7e84c5: cmp edi, dword ptr [esi + 0xf]
        if (!R.cL) { pc = 0x7e84e9; continue; } // 7e84c8: jge 0x7e84e9
        pc = 0x7e84ca; continue;
      case 0x7e84ca:
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 7e84ca: test edi, edi
        if (R.cL) { pc = 0x7e84e9; continue; } // 7e84cc: jl 0x7e84e9
        pc = 0x7e84ce; continue;
      case 0x7e84ce:
        R.ecx = (R.m.u32(((R.esi + 0xb) | 0) >>> 0)) | 0; // 7e84ce: mov ecx, dword ptr [esi + 0xb]
        R.eax = (((R.edi * 8) | 0)) | 0; // 7e84d1: lea eax, [edi*8]
        R.eax = (R.sub((R.eax >>> 0), (R.edi >>> 0), 32)) | 0; // 7e84d8: sub eax, edi
        R.edi = (R.pop()) | 0; // 7e84da: pop edi
        R.esi = (R.pop()) | 0; // 7e84db: pop esi
        R.ebx = (R.pop()) | 0; // 7e84dc: pop ebx
        R.eax = (((R.ecx + R.eax * 2) | 0)) | 0; // 7e84dd: lea eax, [ecx + eax*2]
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 7e84e0: add esp, 0x200
        return R.ret(2); // 7e84e6: ret 8
      case 0x7e84e9:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x5) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7e84e9: mov dl, byte ptr [esi + 5]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x4) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7e84ec: mov al, byte ptr [esi + 4]
        R.ecx = (R.m.u32(((0xae28f0) | 0) >>> 0)) | 0; // 7e84ef: mov ecx, dword ptr [0xae28f0]
        R.push(0xffffffff); // 7e84f5: push -1
        R.push((R.edx >>> 0)); // 7e84f7: push edx
        R.push((R.eax >>> 0)); // 7e84f8: push eax
        R.push((R.ebx >>> 0)); // 7e84f9: push ebx
        R.call(0x55cb20, { n: 4, thisEcx: true, calleeClean: true }); // 7e84fa: call 0x55cb20
        pc = 0x7e84ff; continue;
      case 0x7e84ff:
        R.edi = (R.pop()) | 0; // 7e84ff: pop edi
        R.esi = (R.pop()) | 0; // 7e8500: pop esi
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 7e8501: xor eax, eax
        R.ebx = (R.pop()) | 0; // 7e8503: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 7e8504: add esp, 0x200
        return R.ret(2); // 7e850a: ret 8
      default: throw new Error(`f_7e82e0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
