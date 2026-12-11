// 0x55ca00 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5c6710=1tc, 7e7ff0=5tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_55ca00(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x55ca00;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x55ca00:
        R.push((R.ebx >>> 0)); // 55ca00: push ebx
        R.push((R.esi >>> 0)); // 55ca01: push esi
        R.esi = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 55ca02: mov esi, dword ptr [esp + 0xc]
        R.push((R.edi >>> 0)); // 55ca06: push edi
        R.edi = ((R.ecx >>> 0)) | 0; // 55ca07: mov edi, ecx
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 55ca09: mov eax, dword ptr [esi]
        R.sub((R.eax >>> 0), 0xffffffff, 32); // 55ca0b: cmp eax, -1
        if (R.cLE) { pc = 0x55ca47; continue; } // 55ca0e: jle 0x55ca47
        pc = 0x55ca10; continue;
      case 0x55ca10:
        R.ecx = (R.m.u32(((0xadadfc) | 0) >>> 0)) | 0; // 55ca10: mov ecx, dword ptr [0xadadfc]
        R.eax = (R.m.u32(((R.ecx + R.eax * 4) | 0) >>> 0)) | 0; // 55ca16: mov eax, dword ptr [ecx + eax*4]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 55ca19: test eax, eax
        if (R.zf) { pc = 0x55ca47; continue; } // 55ca1b: je 0x55ca47
        pc = 0x55ca1d; continue;
      case 0x55ca1d:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.eax + 0x50) | 0) >>> 0)) & 0xff) << 0)) | 0; // 55ca1d: mov al, byte ptr [eax + 0x50]
        R.sub(((R.eax >>> 0) & 0xff), 0xff, 8); // 55ca20: cmp al, 0xff
        if (R.zf) { pc = 0x55ca47; continue; } // 55ca22: je 0x55ca47
        pc = 0x55ca24; continue;
      case 0x55ca24:
        R.edx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 55ca24: movsx edx, al
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 55ca27: mov eax, dword ptr [edi]
        R.ecx = (R.m.u32(((R.eax + R.edx * 4) | 0) >>> 0)) | 0; // 55ca29: mov ecx, dword ptr [eax + edx*4]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 55ca2c: test ecx, ecx
        if (R.zf) { pc = 0x55ca47; continue; } // 55ca2e: je 0x55ca47
        pc = 0x55ca30; continue;
      case 0x55ca30:
        R.edx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 55ca30: mov edx, dword ptr [esp + 0x14]
        R.push(0x1); // 55ca34: push 1
        R.push(0x1); // 55ca36: push 1
        R.push(0x1); // 55ca38: push 1
        R.push((R.edx >>> 0)); // 55ca3a: push edx
        R.push((R.esi >>> 0)); // 55ca3b: push esi
        R.call(0x7e7ff0, { n: 5, thisEcx: true, calleeClean: true }); // 55ca3c: call 0x7e7ff0
        R.edi = (R.pop()) | 0; // 55ca41: pop edi
        R.esi = (R.pop()) | 0; // 55ca42: pop esi
        R.ebx = (R.pop()) | 0; // 55ca43: pop ebx
        return R.ret(2); // 55ca44: ret 8
      case 0x55ca47:
        R.eax = (R.m.u32(((R.esi + 0x14) | 0) >>> 0)) | 0; // 55ca47: mov eax, dword ptr [esi + 0x14]
        R.ecx = (R.m.u32(((0xae2c74) | 0) >>> 0)) | 0; // 55ca4a: mov ecx, dword ptr [0xae2c74]
        R.push((R.eax >>> 0)); // 55ca50: push eax
        R.call(0x5c6710, { n: 1, thisEcx: true, calleeClean: true }); // 55ca51: call 0x5c6710
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 55ca56: test eax, eax
        if (!R.zf) { pc = 0x55ca65; continue; } // 55ca58: jne 0x55ca65
        pc = 0x55ca5a; continue;
      case 0x55ca5a:
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 55ca5a: mov ecx, dword ptr [esi]
        R.eax = (R.m.u32(((0x9cf684) | 0) >>> 0)) | 0; // 55ca5c: mov eax, dword ptr [0x9cf684]
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 55ca61: cmp ecx, eax
        if (!R.zf) { pc = 0x55cada; continue; } // 55ca63: jne 0x55cada
        pc = 0x55ca65; continue;
      case 0x55ca65:
        R.edx = (R.m.u32(((R.esi + 0x1c) | 0) >>> 0)) | 0; // 55ca65: mov edx, dword ptr [esi + 0x1c]
        R.ebx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 55ca68: mov ebx, dword ptr [esp + 0x14]
        R.eax = (R.m.u32(((R.edx + 0x57) | 0) >>> 0)) | 0; // 55ca6c: mov eax, dword ptr [edx + 0x57]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 55ca6f: test eax, eax
        if (R.zf) { pc = 0x55caa2; continue; } // 55ca71: je 0x55caa2
        pc = 0x55ca73; continue;
      case 0x55ca73:
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 55ca73: mov eax, dword ptr [eax]
        R.ecx = (R.m.u32(((0xadadfc) | 0) >>> 0)) | 0; // 55ca75: mov ecx, dword ptr [0xadadfc]
        R.eax = (R.m.u32(((R.ecx + R.eax * 4) | 0) >>> 0)) | 0; // 55ca7b: mov eax, dword ptr [ecx + eax*4]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 55ca7e: test eax, eax
        if (R.zf) { pc = 0x55caa2; continue; } // 55ca80: je 0x55caa2
        pc = 0x55ca82; continue;
      case 0x55ca82:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.eax + 0x50) | 0) >>> 0)) & 0xff) << 0)) | 0; // 55ca82: mov al, byte ptr [eax + 0x50]
        R.sub(((R.eax >>> 0) & 0xff), 0xff, 8); // 55ca85: cmp al, 0xff
        if (R.zf) { pc = 0x55caa2; continue; } // 55ca87: je 0x55caa2
        pc = 0x55ca89; continue;
      case 0x55ca89:
        R.edx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 55ca89: movsx edx, al
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 55ca8c: mov eax, dword ptr [edi]
        R.ecx = (R.m.u32(((R.eax + R.edx * 4) | 0) >>> 0)) | 0; // 55ca8e: mov ecx, dword ptr [eax + edx*4]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 55ca91: test ecx, ecx
        if (R.zf) { pc = 0x55caa2; continue; } // 55ca93: je 0x55caa2
        pc = 0x55ca95; continue;
      case 0x55ca95:
        R.push(0x0); // 55ca95: push 0
        R.push(0x0); // 55ca97: push 0
        R.push(0x1); // 55ca99: push 1
        R.push((R.ebx >>> 0)); // 55ca9b: push ebx
        R.push((R.esi >>> 0)); // 55ca9c: push esi
        R.call(0x7e7ff0, { n: 5, thisEcx: true, calleeClean: true }); // 55ca9d: call 0x7e7ff0
        pc = 0x55caa2; continue;
      case 0x55caa2:
        R.ecx = (R.m.u32(((R.esi + 0x20) | 0) >>> 0)) | 0; // 55caa2: mov ecx, dword ptr [esi + 0x20]
        R.eax = (R.m.u32(((R.ecx + 0x57) | 0) >>> 0)) | 0; // 55caa5: mov eax, dword ptr [ecx + 0x57]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 55caa8: test eax, eax
        if (R.zf) { pc = 0x55cada; continue; } // 55caaa: je 0x55cada
        pc = 0x55caac; continue;
      case 0x55caac:
        R.edx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 55caac: mov edx, dword ptr [eax]
        R.eax = (R.m.u32(((0xadadfc) | 0) >>> 0)) | 0; // 55caae: mov eax, dword ptr [0xadadfc]
        R.eax = (R.m.u32(((R.eax + R.edx * 4) | 0) >>> 0)) | 0; // 55cab3: mov eax, dword ptr [eax + edx*4]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 55cab6: test eax, eax
        if (R.zf) { pc = 0x55cada; continue; } // 55cab8: je 0x55cada
        pc = 0x55caba; continue;
      case 0x55caba:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.eax + 0x50) | 0) >>> 0)) & 0xff) << 0)) | 0; // 55caba: mov al, byte ptr [eax + 0x50]
        R.sub(((R.eax >>> 0) & 0xff), 0xff, 8); // 55cabd: cmp al, 0xff
        if (R.zf) { pc = 0x55cada; continue; } // 55cabf: je 0x55cada
        pc = 0x55cac1; continue;
      case 0x55cac1:
        R.edx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 55cac1: mov edx, dword ptr [edi]
        R.ecx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 55cac3: movsx ecx, al
        R.ecx = (R.m.u32(((R.edx + R.ecx * 4) | 0) >>> 0)) | 0; // 55cac6: mov ecx, dword ptr [edx + ecx*4]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 55cac9: test ecx, ecx
        if (R.zf) { pc = 0x55cada; continue; } // 55cacb: je 0x55cada
        pc = 0x55cacd; continue;
      case 0x55cacd:
        R.push(0x0); // 55cacd: push 0
        R.push(0x1); // 55cacf: push 1
        R.push(0x0); // 55cad1: push 0
        R.push((R.ebx >>> 0)); // 55cad3: push ebx
        R.push((R.esi >>> 0)); // 55cad4: push esi
        R.call(0x7e7ff0, { n: 5, thisEcx: true, calleeClean: true }); // 55cad5: call 0x7e7ff0
        pc = 0x55cada; continue;
      case 0x55cada:
        R.edi = (R.pop()) | 0; // 55cada: pop edi
        R.esi = (R.pop()) | 0; // 55cadb: pop esi
        R.ebx = (R.pop()) | 0; // 55cadc: pop ebx
        return R.ret(2); // 55cadd: ret 8
      default: throw new Error(`f_55ca00: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
