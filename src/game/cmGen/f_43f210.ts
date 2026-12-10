// 0x43f210 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 4a4a30=1tc, 5c6710=1tc, 8e8a60=2tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_43f210(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x43f210;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x43f210:
        R.push((R.ebx >>> 0)); // 43f210: push ebx
        R.push((R.esi >>> 0)); // 43f211: push esi
        R.push((R.edi >>> 0)); // 43f212: push edi
        R.edi = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 43f213: mov edi, dword ptr [esp + 0x14]
        R.ebx = ((R.ecx >>> 0)) | 0; // 43f217: mov ebx, ecx
        R.eax = (R.m.u32(((R.edi + 0x14) | 0) >>> 0)) | 0; // 43f219: mov eax, dword ptr [edi + 0x14]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 43f21c: test eax, eax
        if (R.zf) { pc = 0x43f28c; continue; } // 43f21e: je 0x43f28c
        pc = 0x43f220; continue;
      case 0x43f220:
        R.esi = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 43f220: mov esi, dword ptr [esp + 0x10]
        R.ecx = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 43f224: mov ecx, dword ptr [esi + 0x61]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 43f227: test ecx, ecx
        if (R.zf) { pc = 0x43f28c; continue; } // 43f229: je 0x43f28c
        pc = 0x43f22b; continue;
      case 0x43f22b:
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 43f22b: mov ecx, dword ptr [eax]
        R.edx = (R.m.u32(((0x9cf684) | 0) >>> 0)) | 0; // 43f22d: mov edx, dword ptr [0x9cf684]
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 43f233: cmp ecx, edx
        if (R.zf) { pc = 0x43f28c; continue; } // 43f235: je 0x43f28c
        pc = 0x43f237; continue;
      case 0x43f237:
        R.ecx = (R.m.u32(((0xae2c74) | 0) >>> 0)) | 0; // 43f237: mov ecx, dword ptr [0xae2c74]
        R.push((R.eax >>> 0)); // 43f23d: push eax
        R.call(0x5c6710, { n: 1, thisEcx: true, calleeClean: true }); // 43f23e: call 0x5c6710
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 43f243: test eax, eax
        if (!R.zf) { pc = 0x43f28c; continue; } // 43f245: jne 0x43f28c
        pc = 0x43f247; continue;
      case 0x43f247:
        R.edx = (R.m.u32(((R.edi + 0x14) | 0) >>> 0)) | 0; // 43f247: mov edx, dword ptr [edi + 0x14]
        R.ecx = (R.m.u32(((0xadadfc) | 0) >>> 0)) | 0; // 43f24a: mov ecx, dword ptr [0xadadfc]
        R.eax = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 43f250: mov eax, dword ptr [edx]
        R.edx = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 43f252: mov edx, dword ptr [esi + 0x61]
        R.push((R.edx >>> 0)); // 43f255: push edx
        R.eax = (R.m.u32(((R.ecx + R.eax * 4) | 0) >>> 0)) | 0; // 43f256: mov eax, dword ptr [ecx + eax*4]
        R.ecx = (R.m.u32(((R.eax + 0x8) | 0) >>> 0)) | 0; // 43f259: mov ecx, dword ptr [eax + 8]
        R.call(0x4a4a30, { n: 1, thisEcx: true, calleeClean: true }); // 43f25c: call 0x4a4a30
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 43f261: test eax, eax
        if (R.zf) { pc = 0x43f27d; continue; } // 43f263: je 0x43f27d
        pc = 0x43f265; continue;
      case 0x43f265:
        R.ecx = (R.m.u32(((R.esi + 0x39) | 0) >>> 0)) | 0; // 43f265: mov ecx, dword ptr [esi + 0x39]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 43f268: test ecx, ecx
        if (R.zf) { pc = 0x43f27d; continue; } // 43f26a: je 0x43f27d
        pc = 0x43f26c; continue;
      case 0x43f26c:
        R.eax = (R.m.u32(((R.eax + 0x8) | 0) >>> 0)) | 0; // 43f26c: mov eax, dword ptr [eax + 8]
        R.edx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 43f26f: mov edx, dword ptr [ecx]
        R.sub((R.eax >>> 0), (R.edx >>> 0), 32); // 43f271: cmp eax, edx
        if (R.zf) { pc = 0x43f27d; continue; } // 43f273: je 0x43f27d
        pc = 0x43f275; continue;
      case 0x43f275:
        R.edi = (R.pop()) | 0; // 43f275: pop edi
        R.esi = (R.pop()) | 0; // 43f276: pop esi
        R.eax = ((R.eax & 0xffffff00) | (((0x4) & 0xff) << 0)) | 0; // 43f277: mov al, 4
        R.ebx = (R.pop()) | 0; // 43f279: pop ebx
        return R.ret(2); // 43f27a: ret 8
      case 0x43f27d:
        R.push((R.edi >>> 0)); // 43f27d: push edi
        R.push((R.esi >>> 0)); // 43f27e: push esi
        R.ecx = ((R.ebx >>> 0)) | 0; // 43f27f: mov ecx, ebx
        R.call(0x8e8a60, { n: 2, thisEcx: true, calleeClean: true }); // 43f281: call 0x8e8a60
        R.edi = (R.pop()) | 0; // 43f286: pop edi
        R.esi = (R.pop()) | 0; // 43f287: pop esi
        R.ebx = (R.pop()) | 0; // 43f288: pop ebx
        return R.ret(2); // 43f289: ret 8
      case 0x43f28c:
        R.edi = (R.pop()) | 0; // 43f28c: pop edi
        R.esi = (R.pop()) | 0; // 43f28d: pop esi
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 43f28e: xor al, al
        R.ebx = (R.pop()) | 0; // 43f290: pop ebx
        return R.ret(2); // 43f291: ret 8
      default: throw new Error(`f_43f210: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
