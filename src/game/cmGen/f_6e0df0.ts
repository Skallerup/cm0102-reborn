// 0x6e0df0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 717410=0t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_6e0df0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x6e0df0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x6e0df0:
        R.eax = (R.m.u32(((R.esp + 0x4) | 0) >>> 0)) | 0; // 6e0df0: mov eax, dword ptr [esp + 4]
        R.ecx = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 6e0df4: mov ecx, dword ptr [esp + 8]
        R.push((R.ebx >>> 0)); // 6e0df8: push ebx
        R.push((R.esi >>> 0)); // 6e0df9: push esi
        R.esi = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 6e0dfa: mov esi, dword ptr [eax]
        R.push((R.edi >>> 0)); // 6e0dfc: push edi
        R.edi = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 6e0dfd: mov edi, dword ptr [ecx]
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 6e0dff: test esi, esi
        if (R.zf) { pc = 0x6e0fd3; continue; } // 6e0e01: je 0x6e0fd3
        pc = 0x6e0e07; continue;
      case 0x6e0e07:
        R.eax = (R.m.u32(((R.esi + 0x6d) | 0) >>> 0)) | 0; // 6e0e07: mov eax, dword ptr [esi + 0x6d]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6e0e0a: test eax, eax
        if (R.zf) { pc = 0x6e0fd3; continue; } // 6e0e0c: je 0x6e0fd3
        pc = 0x6e0e12; continue;
      case 0x6e0e12:
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 6e0e12: test edi, edi
        if (R.zf) { pc = 0x6e0e4d; continue; } // 6e0e14: je 0x6e0e4d
        pc = 0x6e0e16; continue;
      case 0x6e0e16:
        R.eax = (R.m.u32(((R.edi + 0x6d) | 0) >>> 0)) | 0; // 6e0e16: mov eax, dword ptr [edi + 0x6d]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6e0e19: test eax, eax
        if (R.zf) { pc = 0x6e0e4d; continue; } // 6e0e1b: je 0x6e0e4d
        pc = 0x6e0e1d; continue;
      case 0x6e0e1d:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x19) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6e0e1d: mov cl, byte ptr [esi + 0x19]
        R.eax = ((R.eax & 0xffffff00) | (((0xfe) & 0xff) << 0)) | 0; // 6e0e20: mov al, 0xfe
        R.sub(((R.ecx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8); // 6e0e22: cmp cl, al
        if (!R.zf) { pc = 0x6e0e2d; continue; } // 6e0e24: jne 0x6e0e2d
        pc = 0x6e0e26; continue;
      case 0x6e0e26:
        R.edi = (R.pop()) | 0; // 6e0e26: pop edi
        R.esi = (R.pop()) | 0; // 6e0e27: pop esi
        R.eax = (R.logic((R.eax >>> 0) | 0xffffffff, 32)) | 0; // 6e0e28: or eax, 0xffffffff
        R.ebx = (R.pop()) | 0; // 6e0e2b: pop ebx
        return R.ret(0); // 6e0e2c: ret 
      case 0x6e0e2d:
        R.sub(R.m.u8(((R.edi + 0x19) | 0) >>> 0), ((R.eax >>> 0) & 0xff), 8); // 6e0e2d: cmp byte ptr [edi + 0x19], al
        if (R.zf) { pc = 0x6e0fd3; continue; } // 6e0e30: je 0x6e0fd3
        pc = 0x6e0e36; continue;
      case 0x6e0e36:
        R.ecx = ((R.esi >>> 0)) | 0; // 6e0e36: mov ecx, esi
        R.call(0x717410, { n: 0, thisEcx: true, calleeClean: false }); // 6e0e38: call 0x717410
        R.sub(((R.eax >>> 0) & 0xffff), 0x1, 16); // 6e0e3d: cmp ax, 1
        R.ebx = ((R.ebx & 0xffffff00) | (((0x14) & 0xff) << 0)) | 0; // 6e0e41: mov bl, 0x14
        if (!R.zf) { pc = 0x6e0e54; continue; } // 6e0e43: jne 0x6e0e54
        pc = 0x6e0e45; continue;
      case 0x6e0e45:
        R.edx = (R.m.u32(((R.esi + 0x6d) | 0) >>> 0)) | 0; // 6e0e45: mov edx, dword ptr [esi + 0x6d]
        R.sub(R.m.u8(((R.edx + 0xf) | 0) >>> 0), ((R.ebx >>> 0) & 0xff), 8); // 6e0e48: cmp byte ptr [edx + 0xf], bl
        if (!R.cL) { pc = 0x6e0e54; continue; } // 6e0e4b: jge 0x6e0e54
        pc = 0x6e0e4d; continue;
      case 0x6e0e4d:
        R.edi = (R.pop()) | 0; // 6e0e4d: pop edi
        R.esi = (R.pop()) | 0; // 6e0e4e: pop esi
        R.eax = (R.logic((R.eax >>> 0) | 0xffffffff, 32)) | 0; // 6e0e4f: or eax, 0xffffffff
        R.ebx = (R.pop()) | 0; // 6e0e52: pop ebx
        return R.ret(0); // 6e0e53: ret 
      case 0x6e0e54:
        R.ecx = ((R.edi >>> 0)) | 0; // 6e0e54: mov ecx, edi
        R.call(0x717410, { n: 0, thisEcx: true, calleeClean: false }); // 6e0e56: call 0x717410
        R.sub(((R.eax >>> 0) & 0xffff), 0x1, 16); // 6e0e5b: cmp ax, 1
        if (!R.zf) { pc = 0x6e0e6d; continue; } // 6e0e5f: jne 0x6e0e6d
        pc = 0x6e0e61; continue;
      case 0x6e0e61:
        R.eax = (R.m.u32(((R.edi + 0x6d) | 0) >>> 0)) | 0; // 6e0e61: mov eax, dword ptr [edi + 0x6d]
        R.sub(R.m.u8(((R.eax + 0xf) | 0) >>> 0), ((R.ebx >>> 0) & 0xff), 8); // 6e0e64: cmp byte ptr [eax + 0xf], bl
        if (R.cL) { pc = 0x6e0fd3; continue; } // 6e0e67: jl 0x6e0fd3
        pc = 0x6e0e6d; continue;
      case 0x6e0e6d:
        R.ecx = (((R.m.u16(((R.esi + 0x35) | 0) >>> 0)) << 16 >> 16)) | 0; // 6e0e6d: movsx ecx, word ptr [esi + 0x35]
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.ecx >>> 0)); // 6e0e71: mov dword ptr [esp + 0x10], ecx
        R.fpush(R.m.s32(((R.esp + 0x10) | 0) >>> 0)); // 6e0e75: fild dword ptr [esp + 0x10]
        R.st[0] = R.st[0] + R.f32(((R.esi + 0x4d) | 0)); // 6e0e79: fadd dword ptr [esi + 0x4d]
        R.ftol(); // 6e0e7c: call 0x945640
        R.ebx = ((R.eax >>> 0)) | 0; // 6e0e81: mov ebx, eax
        R.ecx = ((R.esi >>> 0)) | 0; // 6e0e83: mov ecx, esi
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.ebx >>> 0)); // 6e0e85: mov dword ptr [esp + 0x10], ebx
        R.call(0x717410, { n: 0, thisEcx: true, calleeClean: false }); // 6e0e89: call 0x717410
        R.sub(((R.eax >>> 0) & 0xffff), 0x4, 16); // 6e0e8e: cmp ax, 4
        if (R.zf) { pc = 0x6e0ef8; continue; } // 6e0e92: je 0x6e0ef8
        pc = 0x6e0e94; continue;
      case 0x6e0e94:
        R.ecx = ((R.esi >>> 0)) | 0; // 6e0e94: mov ecx, esi
        R.call(0x717410, { n: 0, thisEcx: true, calleeClean: false }); // 6e0e96: call 0x717410
        R.sub(((R.eax >>> 0) & 0xffff), 0x2, 16); // 6e0e9b: cmp ax, 2
        if (R.zf) { pc = 0x6e0ef8; continue; } // 6e0e9f: je 0x6e0ef8
        pc = 0x6e0ea1; continue;
      case 0x6e0ea1:
        R.ecx = ((R.esi >>> 0)) | 0; // 6e0ea1: mov ecx, esi
        R.call(0x717410, { n: 0, thisEcx: true, calleeClean: false }); // 6e0ea3: call 0x717410
        R.sub(((R.eax >>> 0) & 0xffff), 0x8, 16); // 6e0ea8: cmp ax, 8
        if (!R.zf) { pc = 0x6e0eba; continue; } // 6e0eac: jne 0x6e0eba
        pc = 0x6e0eae; continue;
      case 0x6e0eae:
        R.fpush(R.m.s32(((R.esp + 0x10) | 0) >>> 0)); // 6e0eae: fild dword ptr [esp + 0x10]
        R.st[0] = R.st[0] * 1.2; // 6e0eb2: fmul qword ptr [0x968978]
        pc = 0x6e0f02; continue; // 6e0eb8: jmp 0x6e0f02
      case 0x6e0eba:
        R.ecx = ((R.esi >>> 0)) | 0; // 6e0eba: mov ecx, esi
        R.call(0x717410, { n: 0, thisEcx: true, calleeClean: false }); // 6e0ebc: call 0x717410
        R.sub(((R.eax >>> 0) & 0xffff), 0x10, 16); // 6e0ec1: cmp ax, 0x10
        if (!R.zf) { pc = 0x6e0ed3; continue; } // 6e0ec5: jne 0x6e0ed3
        pc = 0x6e0ec7; continue;
      case 0x6e0ec7:
        R.fpush(R.m.s32(((R.esp + 0x10) | 0) >>> 0)); // 6e0ec7: fild dword ptr [esp + 0x10]
        R.st[0] = R.st[0] * 1.1; // 6e0ecb: fmul qword ptr [0x9689c0]
        pc = 0x6e0f02; continue; // 6e0ed1: jmp 0x6e0f02
      case 0x6e0ed3:
        R.ecx = ((R.esi >>> 0)) | 0; // 6e0ed3: mov ecx, esi
        R.call(0x717410, { n: 0, thisEcx: true, calleeClean: false }); // 6e0ed5: call 0x717410
        R.sub(((R.eax >>> 0) & 0xffff), 0x20, 16); // 6e0eda: cmp ax, 0x20
        if (R.zf) { pc = 0x6e0eed; continue; } // 6e0ede: je 0x6e0eed
        pc = 0x6e0ee0; continue;
      case 0x6e0ee0:
        R.ecx = ((R.esi >>> 0)) | 0; // 6e0ee0: mov ecx, esi
        R.call(0x717410, { n: 0, thisEcx: true, calleeClean: false }); // 6e0ee2: call 0x717410
        R.sub(((R.eax >>> 0) & 0xffff), 0x40, 16); // 6e0ee7: cmp ax, 0x40
        if (!R.zf) { pc = 0x6e0f09; continue; } // 6e0eeb: jne 0x6e0f09
        pc = 0x6e0eed; continue;
      case 0x6e0eed:
        R.fpush(R.m.s32(((R.esp + 0x10) | 0) >>> 0)); // 6e0eed: fild dword ptr [esp + 0x10]
        R.ftol(); // 6e0ef1: call 0x945640
        pc = 0x6e0f07; continue; // 6e0ef6: jmp 0x6e0f07
      case 0x6e0ef8:
        R.fpush(R.m.s32(((R.esp + 0x10) | 0) >>> 0)); // 6e0ef8: fild dword ptr [esp + 0x10]
        R.st[0] = R.st[0] * 1.35; // 6e0efc: fmul qword ptr [0x969588]
        pc = 0x6e0f02; continue;
      case 0x6e0f02:
        R.ftol(); // 6e0f02: call 0x945640
        pc = 0x6e0f07; continue;
      case 0x6e0f07:
        R.ebx = ((R.eax >>> 0)) | 0; // 6e0f07: mov ebx, eax
        pc = 0x6e0f09; continue;
      case 0x6e0f09:
        R.edx = (((R.m.u16(((R.edi + 0x35) | 0) >>> 0)) << 16 >> 16)) | 0; // 6e0f09: movsx edx, word ptr [edi + 0x35]
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.edx >>> 0)); // 6e0f0d: mov dword ptr [esp + 0x10], edx
        R.fpush(R.m.s32(((R.esp + 0x10) | 0) >>> 0)); // 6e0f11: fild dword ptr [esp + 0x10]
        R.st[0] = R.st[0] + R.f32(((R.edi + 0x4d) | 0)); // 6e0f15: fadd dword ptr [edi + 0x4d]
        R.ftol(); // 6e0f18: call 0x945640
        R.edi = ((R.eax >>> 0)) | 0; // 6e0f1d: mov edi, eax
        R.ecx = ((R.esi >>> 0)) | 0; // 6e0f1f: mov ecx, esi
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.edi >>> 0)); // 6e0f21: mov dword ptr [esp + 0x10], edi
        R.call(0x717410, { n: 0, thisEcx: true, calleeClean: false }); // 6e0f25: call 0x717410
        R.sub(((R.eax >>> 0) & 0xffff), 0x4, 16); // 6e0f2a: cmp ax, 4
        if (R.zf) { pc = 0x6e0fba; continue; } // 6e0f2e: je 0x6e0fba
        pc = 0x6e0f34; continue;
      case 0x6e0f34:
        R.ecx = ((R.esi >>> 0)) | 0; // 6e0f34: mov ecx, esi
        R.call(0x717410, { n: 0, thisEcx: true, calleeClean: false }); // 6e0f36: call 0x717410
        R.sub(((R.eax >>> 0) & 0xffff), 0x2, 16); // 6e0f3b: cmp ax, 2
        if (R.zf) { pc = 0x6e0fba; continue; } // 6e0f3f: je 0x6e0fba
        pc = 0x6e0f41; continue;
      case 0x6e0f41:
        R.ecx = ((R.esi >>> 0)) | 0; // 6e0f41: mov ecx, esi
        R.call(0x717410, { n: 0, thisEcx: true, calleeClean: false }); // 6e0f43: call 0x717410
        R.sub(((R.eax >>> 0) & 0xffff), 0x8, 16); // 6e0f48: cmp ax, 8
        if (!R.zf) { pc = 0x6e0f67; continue; } // 6e0f4c: jne 0x6e0f67
        pc = 0x6e0f4e; continue;
      case 0x6e0f4e:
        R.fpush(R.m.s32(((R.esp + 0x10) | 0) >>> 0)); // 6e0f4e: fild dword ptr [esp + 0x10]
        R.st[0] = R.st[0] * 1.25; // 6e0f52: fmul qword ptr [0x968928]
        R.ftol(); // 6e0f58: call 0x945640
        R.edi = ((R.eax >>> 0)) | 0; // 6e0f5d: mov edi, eax
        R.eax = ((R.ebx >>> 0)) | 0; // 6e0f5f: mov eax, ebx
        R.eax = (R.sub((R.eax >>> 0), (R.edi >>> 0), 32)) | 0; // 6e0f61: sub eax, edi
        R.edi = (R.pop()) | 0; // 6e0f63: pop edi
        R.esi = (R.pop()) | 0; // 6e0f64: pop esi
        R.ebx = (R.pop()) | 0; // 6e0f65: pop ebx
        return R.ret(0); // 6e0f66: ret 
      case 0x6e0f67:
        R.ecx = ((R.esi >>> 0)) | 0; // 6e0f67: mov ecx, esi
        R.call(0x717410, { n: 0, thisEcx: true, calleeClean: false }); // 6e0f69: call 0x717410
        R.sub(((R.eax >>> 0) & 0xffff), 0x10, 16); // 6e0f6e: cmp ax, 0x10
        if (!R.zf) { pc = 0x6e0f8d; continue; } // 6e0f72: jne 0x6e0f8d
        pc = 0x6e0f74; continue;
      case 0x6e0f74:
        R.fpush(R.m.s32(((R.esp + 0x10) | 0) >>> 0)); // 6e0f74: fild dword ptr [esp + 0x10]
        R.st[0] = R.st[0] * 1.1; // 6e0f78: fmul qword ptr [0x9689c0]
        R.ftol(); // 6e0f7e: call 0x945640
        R.edi = ((R.eax >>> 0)) | 0; // 6e0f83: mov edi, eax
        R.eax = ((R.ebx >>> 0)) | 0; // 6e0f85: mov eax, ebx
        R.eax = (R.sub((R.eax >>> 0), (R.edi >>> 0), 32)) | 0; // 6e0f87: sub eax, edi
        R.edi = (R.pop()) | 0; // 6e0f89: pop edi
        R.esi = (R.pop()) | 0; // 6e0f8a: pop esi
        R.ebx = (R.pop()) | 0; // 6e0f8b: pop ebx
        return R.ret(0); // 6e0f8c: ret 
      case 0x6e0f8d:
        R.ecx = ((R.esi >>> 0)) | 0; // 6e0f8d: mov ecx, esi
        R.call(0x717410, { n: 0, thisEcx: true, calleeClean: false }); // 6e0f8f: call 0x717410
        R.sub(((R.eax >>> 0) & 0xffff), 0x20, 16); // 6e0f94: cmp ax, 0x20
        if (R.zf) { pc = 0x6e0fa7; continue; } // 6e0f98: je 0x6e0fa7
        pc = 0x6e0f9a; continue;
      case 0x6e0f9a:
        R.ecx = ((R.esi >>> 0)) | 0; // 6e0f9a: mov ecx, esi
        R.call(0x717410, { n: 0, thisEcx: true, calleeClean: false }); // 6e0f9c: call 0x717410
        R.sub(((R.eax >>> 0) & 0xffff), 0x40, 16); // 6e0fa1: cmp ax, 0x40
        if (!R.zf) { pc = 0x6e0fcb; continue; } // 6e0fa5: jne 0x6e0fcb
        pc = 0x6e0fa7; continue;
      case 0x6e0fa7:
        R.fpush(R.m.s32(((R.esp + 0x10) | 0) >>> 0)); // 6e0fa7: fild dword ptr [esp + 0x10]
        R.ftol(); // 6e0fab: call 0x945640
        R.edi = ((R.eax >>> 0)) | 0; // 6e0fb0: mov edi, eax
        R.eax = ((R.ebx >>> 0)) | 0; // 6e0fb2: mov eax, ebx
        R.eax = (R.sub((R.eax >>> 0), (R.edi >>> 0), 32)) | 0; // 6e0fb4: sub eax, edi
        R.edi = (R.pop()) | 0; // 6e0fb6: pop edi
        R.esi = (R.pop()) | 0; // 6e0fb7: pop esi
        R.ebx = (R.pop()) | 0; // 6e0fb8: pop ebx
        return R.ret(0); // 6e0fb9: ret 
      case 0x6e0fba:
        R.fpush(R.m.s32(((R.esp + 0x10) | 0) >>> 0)); // 6e0fba: fild dword ptr [esp + 0x10]
        R.st[0] = R.st[0] * 1.35; // 6e0fbe: fmul qword ptr [0x969588]
        R.ftol(); // 6e0fc4: call 0x945640
        R.edi = ((R.eax >>> 0)) | 0; // 6e0fc9: mov edi, eax
        pc = 0x6e0fcb; continue;
      case 0x6e0fcb:
        R.eax = ((R.ebx >>> 0)) | 0; // 6e0fcb: mov eax, ebx
        R.eax = (R.sub((R.eax >>> 0), (R.edi >>> 0), 32)) | 0; // 6e0fcd: sub eax, edi
        R.edi = (R.pop()) | 0; // 6e0fcf: pop edi
        R.esi = (R.pop()) | 0; // 6e0fd0: pop esi
        R.ebx = (R.pop()) | 0; // 6e0fd1: pop ebx
        return R.ret(0); // 6e0fd2: ret 
      case 0x6e0fd3:
        R.edi = (R.pop()) | 0; // 6e0fd3: pop edi
        R.esi = (R.pop()) | 0; // 6e0fd4: pop esi
        R.eax = (0x1) | 0; // 6e0fd5: mov eax, 1
        R.ebx = (R.pop()) | 0; // 6e0fda: pop ebx
        return R.ret(0); // 6e0fdb: ret 
      default: throw new Error(`f_6e0df0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
