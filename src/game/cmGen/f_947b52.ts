// 0x947b52 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 94b5d6=3, 94c552=3, 94ec37=0, 94ec7b=0
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_947b52(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x947b52;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x947b52:
        R.push((R.ebp >>> 0)); // 947b52: push ebp
        R.ebp = ((R.esp >>> 0)) | 0; // 947b53: mov ebp, esp
        R.push((R.ebx >>> 0)); // 947b55: push ebx
        R.push((R.esi >>> 0)); // 947b56: push esi
        R.esi = (R.m.u32(((R.ebp + 0xc) | 0) >>> 0)) | 0; // 947b57: mov esi, dword ptr [ebp + 0xc]
        R.eax = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 947b5a: mov eax, dword ptr [esi + 0xc]
        R.ebx = (R.m.u32(((R.esi + 0x10) | 0) >>> 0)) | 0; // 947b5d: mov ebx, dword ptr [esi + 0x10]
        R.logic(((R.eax >>> 0) & 0xff) & 0x82, 8); // 947b60: test al, 0x82
        if (R.zf) { pc = 0x947c5b; continue; } // 947b62: je 0x947c5b
        pc = 0x947b68; continue;
      case 0x947b68:
        R.logic(((R.eax >>> 0) & 0xff) & 0x40, 8); // 947b68: test al, 0x40
        if (!R.zf) { pc = 0x947c5b; continue; } // 947b6a: jne 0x947c5b
        pc = 0x947b70; continue;
      case 0x947b70:
        R.logic(((R.eax >>> 0) & 0xff) & 0x1, 8); // 947b70: test al, 1
        if (R.zf) { pc = 0x947b8a; continue; } // 947b72: je 0x947b8a
        pc = 0x947b74; continue;
      case 0x947b74:
        R.m.w32(((R.esi + 0x4) | 0) >>> 0, R.logic(R.m.u32(((R.esi + 0x4) | 0) >>> 0) & 0x0, 32)); // 947b74: and dword ptr [esi + 4], 0
        R.logic(((R.eax >>> 0) & 0xff) & 0x10, 8); // 947b78: test al, 0x10
        if (R.zf) { pc = 0x947c5b; continue; } // 947b7a: je 0x947c5b
        pc = 0x947b80; continue;
      case 0x947b80:
        R.ecx = (R.m.u32(((R.esi + 0x8) | 0) >>> 0)) | 0; // 947b80: mov ecx, dword ptr [esi + 8]
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) & 0xfe, 8)) & 0xff) << 0)) | 0; // 947b83: and al, 0xfe
        R.m.w32(((R.esi) | 0) >>> 0, (R.ecx >>> 0)); // 947b85: mov dword ptr [esi], ecx
        R.m.w32(((R.esi + 0xc) | 0) >>> 0, (R.eax >>> 0)); // 947b87: mov dword ptr [esi + 0xc], eax
        pc = 0x947b8a; continue;
      case 0x947b8a:
        R.eax = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 947b8a: mov eax, dword ptr [esi + 0xc]
        R.m.w32(((R.esi + 0x4) | 0) >>> 0, R.logic(R.m.u32(((R.esi + 0x4) | 0) >>> 0) & 0x0, 32)); // 947b8d: and dword ptr [esi + 4], 0
        R.m.w32(((R.ebp + 0xc) | 0) >>> 0, R.logic(R.m.u32(((R.ebp + 0xc) | 0) >>> 0) & 0x0, 32)); // 947b91: and dword ptr [ebp + 0xc], 0
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) & 0xef, 8)) & 0xff) << 0)) | 0; // 947b95: and al, 0xef
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) | 0x2, 8)) & 0xff) << 0)) | 0; // 947b97: or al, 2
        R.logic(((R.eax >>> 0) & 0xffff) & 0x10c, 16); // 947b99: test ax, 0x10c
        R.m.w32(((R.esi + 0xc) | 0) >>> 0, (R.eax >>> 0)); // 947b9d: mov dword ptr [esi + 0xc], eax
        if (!R.zf) { pc = 0x947bc4; continue; } // 947ba0: jne 0x947bc4
        pc = 0x947ba2; continue;
      case 0x947ba2:
        R.sub((R.esi >>> 0), 0xad92e0, 32); // 947ba2: cmp esi, 0xad92e0
        if (R.zf) { pc = 0x947bb2; continue; } // 947ba8: je 0x947bb2
        pc = 0x947baa; continue;
      case 0x947baa:
        R.sub((R.esi >>> 0), 0xad9300, 32); // 947baa: cmp esi, 0xad9300
        if (!R.zf) { pc = 0x947bbd; continue; } // 947bb0: jne 0x947bbd
        pc = 0x947bb2; continue;
      case 0x947bb2:
        R.push((R.ebx >>> 0)); // 947bb2: push ebx
        R.call(0x94ec7b, { n: 0, thisEcx: false, calleeClean: false }); // 947bb3: call 0x94ec7b
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 947bb8: test eax, eax
        R.ecx = (R.pop()) | 0; // 947bba: pop ecx
        if (!R.zf) { pc = 0x947bc4; continue; } // 947bbb: jne 0x947bc4
        pc = 0x947bbd; continue;
      case 0x947bbd:
        R.push((R.esi >>> 0)); // 947bbd: push esi
        R.call(0x94ec37, { n: 0, thisEcx: false, calleeClean: false }); // 947bbe: call 0x94ec37
        R.ecx = (R.pop()) | 0; // 947bc3: pop ecx
        pc = 0x947bc4; continue;
      case 0x947bc4:
        R.logic(R.m.u16(((R.esi + 0xc) | 0) >>> 0) & 0x108, 16); // 947bc4: test word ptr [esi + 0xc], 0x108
        R.push((R.edi >>> 0)); // 947bca: push edi
        if (R.zf) { pc = 0x947c31; continue; } // 947bcb: je 0x947c31
        pc = 0x947bcd; continue;
      case 0x947bcd:
        R.eax = (R.m.u32(((R.esi + 0x8) | 0) >>> 0)) | 0; // 947bcd: mov eax, dword ptr [esi + 8]
        R.edi = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 947bd0: mov edi, dword ptr [esi]
        R.edi = (R.sub((R.edi >>> 0), (R.eax >>> 0), 32)) | 0; // 947bd2: sub edi, eax
        R.ecx = (((R.eax + 0x1) | 0)) | 0; // 947bd4: lea ecx, [eax + 1]
        R.m.w32(((R.esi) | 0) >>> 0, (R.ecx >>> 0)); // 947bd7: mov dword ptr [esi], ecx
        R.ecx = (R.m.u32(((R.esi + 0x18) | 0) >>> 0)) | 0; // 947bd9: mov ecx, dword ptr [esi + 0x18]
        R.ecx = (R.incdec((R.ecx >>> 0), -1, 32)) | 0; // 947bdc: dec ecx
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 947bdd: test edi, edi
        R.m.w32(((R.esi + 0x4) | 0) >>> 0, (R.ecx >>> 0)); // 947bdf: mov dword ptr [esi + 4], ecx
        if (R.cLE) { pc = 0x947bf4; continue; } // 947be2: jle 0x947bf4
        pc = 0x947be4; continue;
      case 0x947be4:
        R.push((R.edi >>> 0)); // 947be4: push edi
        R.push((R.eax >>> 0)); // 947be5: push eax
        R.push((R.ebx >>> 0)); // 947be6: push ebx
        R.call(0x94b5d6, { n: 3, thisEcx: false, calleeClean: false }); // 947be7: call 0x94b5d6
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 947bec: add esp, 0xc
        R.m.w32(((R.ebp + 0xc) | 0) >>> 0, (R.eax >>> 0)); // 947bef: mov dword ptr [ebp + 0xc], eax
        pc = 0x947c27; continue; // 947bf2: jmp 0x947c27
      case 0x947bf4:
        R.sub((R.ebx >>> 0), 0xffffffff, 32); // 947bf4: cmp ebx, -1
        if (R.zf) { pc = 0x947c0f; continue; } // 947bf7: je 0x947c0f
        pc = 0x947bf9; continue;
      case 0x947bf9:
        R.eax = ((R.ebx >>> 0)) | 0; // 947bf9: mov eax, ebx
        R.ecx = ((R.ebx >>> 0)) | 0; // 947bfb: mov ecx, ebx
        R.eax = (R.sar((R.eax >>> 0), 0x5, 32)) | 0; // 947bfd: sar eax, 5
        R.ecx = (R.logic((R.ecx >>> 0) & 0x1f, 32)) | 0; // 947c00: and ecx, 0x1f
        R.eax = (R.m.u32(((R.eax * 4 + 0xde42e0) | 0) >>> 0)) | 0; // 947c03: mov eax, dword ptr [eax*4 + 0xde42e0]
        R.eax = (((R.eax + R.ecx * 8) | 0)) | 0; // 947c0a: lea eax, [eax + ecx*8]
        pc = 0x947c14; continue; // 947c0d: jmp 0x947c14
      case 0x947c0f:
        R.eax = (0xad91f0) | 0; // 947c0f: mov eax, 0xad91f0
        pc = 0x947c14; continue;
      case 0x947c14:
        R.logic(R.m.u8(((R.eax + 0x4) | 0) >>> 0) & 0x20, 8); // 947c14: test byte ptr [eax + 4], 0x20
        if (R.zf) { pc = 0x947c27; continue; } // 947c18: je 0x947c27
        pc = 0x947c1a; continue;
      case 0x947c1a:
        R.push(0x2); // 947c1a: push 2
        R.push(0x0); // 947c1c: push 0
        R.push((R.ebx >>> 0)); // 947c1e: push ebx
        R.call(0x94c552, { n: 3, thisEcx: false, calleeClean: false }); // 947c1f: call 0x94c552
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 947c24: add esp, 0xc
        pc = 0x947c27; continue;
      case 0x947c27:
        R.eax = (R.m.u32(((R.esi + 0x8) | 0) >>> 0)) | 0; // 947c27: mov eax, dword ptr [esi + 8]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ebp + 0x8) | 0) >>> 0)) & 0xff) << 0)) | 0; // 947c2a: mov cl, byte ptr [ebp + 8]
        R.m.w8(((R.eax) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 947c2d: mov byte ptr [eax], cl
        pc = 0x947c45; continue; // 947c2f: jmp 0x947c45
      case 0x947c31:
        R.push(0x1); // 947c31: push 1
        R.eax = (((R.ebp + 0x8) | 0)) | 0; // 947c33: lea eax, [ebp + 8]
        R.edi = (R.pop()) | 0; // 947c36: pop edi
        R.push((R.edi >>> 0)); // 947c37: push edi
        R.push((R.eax >>> 0)); // 947c38: push eax
        R.push((R.ebx >>> 0)); // 947c39: push ebx
        R.call(0x94b5d6, { n: 3, thisEcx: false, calleeClean: false }); // 947c3a: call 0x94b5d6
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 947c3f: add esp, 0xc
        R.m.w32(((R.ebp + 0xc) | 0) >>> 0, (R.eax >>> 0)); // 947c42: mov dword ptr [ebp + 0xc], eax
        pc = 0x947c45; continue;
      case 0x947c45:
        R.sub(R.m.u32(((R.ebp + 0xc) | 0) >>> 0), (R.edi >>> 0), 32); // 947c45: cmp dword ptr [ebp + 0xc], edi
        R.edi = (R.pop()) | 0; // 947c48: pop edi
        if (R.zf) { pc = 0x947c51; continue; } // 947c49: je 0x947c51
        pc = 0x947c4b; continue;
      case 0x947c4b:
        R.m.w32(((R.esi + 0xc) | 0) >>> 0, R.logic(R.m.u32(((R.esi + 0xc) | 0) >>> 0) | 0x20, 32)); // 947c4b: or dword ptr [esi + 0xc], 0x20
        pc = 0x947c60; continue; // 947c4f: jmp 0x947c60
      case 0x947c51:
        R.eax = (R.m.u32(((R.ebp + 0x8) | 0) >>> 0)) | 0; // 947c51: mov eax, dword ptr [ebp + 8]
        R.eax = (R.logic((R.eax >>> 0) & 0xff, 32)) | 0; // 947c54: and eax, 0xff
        pc = 0x947c63; continue; // 947c59: jmp 0x947c63
      case 0x947c5b:
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) | 0x20, 8)) & 0xff) << 0)) | 0; // 947c5b: or al, 0x20
        R.m.w32(((R.esi + 0xc) | 0) >>> 0, (R.eax >>> 0)); // 947c5d: mov dword ptr [esi + 0xc], eax
        pc = 0x947c60; continue;
      case 0x947c60:
        R.eax = (R.logic((R.eax >>> 0) | 0xffffffff, 32)) | 0; // 947c60: or eax, 0xffffffff
        pc = 0x947c63; continue;
      case 0x947c63:
        R.esi = (R.pop()) | 0; // 947c63: pop esi
        R.ebx = (R.pop()) | 0; // 947c64: pop ebx
        R.ebp = (R.pop()) | 0; // 947c65: pop ebp
        return R.ret(0); // 947c66: ret 
      default: throw new Error(`f_947b52: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
