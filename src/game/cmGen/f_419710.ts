// 0x419710 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 419ad0=4c, 4cf5a0=1tc, 68d1f0=1tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_419710(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x419710;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x419710:
        R.push((R.esi >>> 0)); // 419710: push esi
        R.push((R.edi >>> 0)); // 419711: push edi
        R.edi = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 419712: mov edi, dword ptr [esp + 0xc]
        R.esi = ((R.ecx >>> 0)) | 0; // 419716: mov esi, ecx
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 419718: test edi, edi
        if (R.zf) { pc = 0x4197b2; continue; } // 41971a: je 0x4197b2
        pc = 0x419720; continue;
      case 0x419720:
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 419720: mov eax, dword ptr [edi]
        R.ecx = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 419722: mov ecx, dword ptr [esi + 0xc]
        R.sub(R.m.u8(((R.ecx + R.eax) | 0) >>> 0), 0x0, 8); // 419725: cmp byte ptr [ecx + eax], 0
        if (R.zf) { pc = 0x4197b2; continue; } // 419729: je 0x4197b2
        pc = 0x41972f; continue;
      case 0x41972f:
        R.ecx = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 41972f: mov ecx, dword ptr [0xae23bc]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 419735: lea edx, [eax + eax*4]
        R.eax = (((R.eax + R.edx * 2) | 0)) | 0; // 419738: lea eax, [eax + edx*2]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 41973b: lea eax, [eax + eax*4]
        R.edx = (((R.ecx + R.eax * 2) | 0)) | 0; // 41973e: lea edx, [ecx + eax*2]
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 419741: mov ecx, dword ptr [0xae1050]
        R.push((R.edx >>> 0)); // 419747: push edx
        R.call(0x4cf5a0, { n: 1, thisEcx: true, calleeClean: true }); // 419748: call 0x4cf5a0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 41974d: test eax, eax
        R.m.w32(((0xae1080) | 0) >>> 0, (R.eax >>> 0)); // 41974f: mov dword ptr [0xae1080], eax
        if (R.zf) { pc = 0x419794; continue; } // 419754: je 0x419794
        pc = 0x419756; continue;
      case 0x419756:
        R.eax = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 419756: mov eax, dword ptr [eax + 4]
        R.edx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 419759: mov edx, dword ptr [0xae23b4]
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 41975f: add edx, eax
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 419761: lea ecx, [eax + eax*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 419764: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 419767: add ecx, eax
        R.eax = (((R.edx + R.ecx * 4) | 0)) | 0; // 419769: lea eax, [edx + ecx*4]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 41976c: test eax, eax
        if (R.zf) { pc = 0x419794; continue; } // 41976e: je 0x419794
        pc = 0x419770; continue;
      case 0x419770:
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 419770: mov eax, dword ptr [edi]
        R.push(0xffffffff); // 419772: push -1
        R.push(0x0); // 419774: push 0
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 419776: lea ecx, [eax + eax*4]
        R.eax = (((R.eax + R.ecx * 2) | 0)) | 0; // 419779: lea eax, [eax + ecx*2]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 41977c: lea edx, [eax + eax*4]
        R.eax = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 41977f: mov eax, dword ptr [0xae23bc]
        R.ecx = (R.m.u32(((R.eax + R.edx * 2 + 0x39) | 0) >>> 0)) | 0; // 419784: mov ecx, dword ptr [eax + edx*2 + 0x39]
        R.eax = (((R.eax + R.edx * 2) | 0)) | 0; // 419788: lea eax, [eax + edx*2]
        R.push((R.ecx >>> 0)); // 41978b: push ecx
        R.push((R.eax >>> 0)); // 41978c: push eax
        R.ecx = ((R.esi >>> 0)) | 0; // 41978d: mov ecx, esi
        R.call(0x419ad0, { n: 4, thisEcx: false, calleeClean: true }); // 41978f: call 0x419ad0
        pc = 0x419794; continue;
      case 0x419794:
        R.edx = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 419794: mov edx, dword ptr [esi + 0xc]
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 419797: mov eax, dword ptr [edi]
        R.ecx = (((R.edx + R.eax) | 0)) | 0; // 419799: lea ecx, [edx + eax]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edx + R.eax) | 0) >>> 0)) & 0xff) << 0)) | 0; // 41979c: mov al, byte ptr [edx + eax]
        R.edx = ((R.edx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 41979f: mov dl, al
        R.edx = ((R.edx & 0xffffff00) | (((R.logic(((R.edx >>> 0) & 0xff) | 0x1, 8)) & 0xff) << 0)) | 0; // 4197a1: or dl, 1
        if (R.zf) { pc = 0x4197aa; continue; } // 4197a4: je 0x4197aa
        pc = 0x4197a6; continue;
      case 0x4197a6:
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ 0x1, 8)) & 0xff) << 0)) | 0; // 4197a6: xor al, 1
        R.m.w8(((R.ecx) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 4197a8: mov byte ptr [ecx], al
        pc = 0x4197aa; continue;
      case 0x4197aa:
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 4197aa: mov ecx, dword ptr [esi]
        R.push((R.edi >>> 0)); // 4197ac: push edi
        R.call(0x68d1f0, { n: 1, thisEcx: true, calleeClean: true }); // 4197ad: call 0x68d1f0
        pc = 0x4197b2; continue;
      case 0x4197b2:
        R.edi = (R.pop()) | 0; // 4197b2: pop edi
        R.esi = (R.pop()) | 0; // 4197b3: pop esi
        return R.ret(1); // 4197b4: ret 4
      default: throw new Error(`f_419710: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
