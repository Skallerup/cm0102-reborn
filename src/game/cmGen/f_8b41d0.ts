// 0x8b41d0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 8b4cd0=1c
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_8b41d0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x8b41d0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x8b41d0:
        R.esp = (R.sub((R.esp >>> 0), 0x18, 32)) | 0; // 8b41d0: sub esp, 0x18
        R.eax = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 8b41d3: mov eax, dword ptr [esp + 0x1c]
        R.push((R.ebx >>> 0)); // 8b41d7: push ebx
        R.push((R.ebp >>> 0)); // 8b41d8: push ebp
        R.ebp = (R.logic((R.ebp >>> 0) ^ (R.ebp >>> 0), 32)) | 0; // 8b41d9: xor ebp, ebp
        R.ebx = ((R.ebx & 0xffffff00) | (((R.logic(((R.ebx >>> 0) & 0xff) ^ ((R.ebx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 8b41db: xor bl, bl
        R.push((R.esi >>> 0)); // 8b41dd: push esi
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8b41de: test eax, eax
        R.m.w32(((R.esp + 0xc) | 0) >>> 0, 0x3f800000); // 8b41e0: mov dword ptr [esp + 0xc], 0x3f800000
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, 0x3fb9999a); // 8b41e8: mov dword ptr [esp + 0x10], 0x3fb9999a
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, 0x3fd9999a); // 8b41f0: mov dword ptr [esp + 0x14], 0x3fd9999a
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, 0x3ff33333); // 8b41f8: mov dword ptr [esp + 0x18], 0x3ff33333
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, 0x40033333); // 8b4200: mov dword ptr [esp + 0x1c], 0x40033333
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, 0x400ccccd); // 8b4208: mov dword ptr [esp + 0x20], 0x400ccccd
        if (!R.zf) { pc = 0x8b421e; continue; } // 8b4210: jne 0x8b421e
        pc = 0x8b4212; continue;
      case 0x8b4212:
        R.esi = (R.pop()) | 0; // 8b4212: pop esi
        R.ebp = (R.pop()) | 0; // 8b4213: pop ebp
        R.eax = ((R.eax & 0xffff0000) | (((R.logic(((R.eax >>> 0) & 0xffff) ^ ((R.eax >>> 0) & 0xffff), 16)) & 0xffff) << 0)) | 0; // 8b4214: xor ax, ax
        R.ebx = (R.pop()) | 0; // 8b4217: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x18, 32)) | 0; // 8b4218: add esp, 0x18
        return R.ret(2); // 8b421b: ret 8
      case 0x8b421e:
        R.eax = (R.m.u32(((R.eax + 0xcf) | 0) >>> 0)) | 0; // 8b421e: mov eax, dword ptr [eax + 0xcf]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8b4224: test eax, eax
        if (R.zf) { pc = 0x8b42b8; continue; } // 8b4226: je 0x8b42b8
        pc = 0x8b422c; continue;
      case 0x8b422c:
        R.edx = (R.m.u32(((0xae2364) | 0) >>> 0)) | 0; // 8b422c: mov edx, dword ptr [0xae2364]
        R.esi = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 8b4232: mov esi, dword ptr [eax]
        R.edx = (R.add((R.edx >>> 0), 0xfffffff0, 32)) | 0; // 8b4234: add edx, -0x10
        R.sub((R.esi >>> 0), (R.edx >>> 0), 32); // 8b4237: cmp esi, edx
        if (R.cL) { pc = 0x8b42b8; continue; } // 8b4239: jl 0x8b42b8
        pc = 0x8b423b; continue;
      case 0x8b423b:
        R.push((R.edi >>> 0)); // 8b423b: push edi
        R.push((R.eax >>> 0)); // 8b423c: push eax
        R.call(0x8b4cd0, { n: 1, thisEcx: false, calleeClean: true }); // 8b423d: call 0x8b4cd0
        R.esi = ((R.eax >>> 0)) | 0; // 8b4242: mov esi, eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x30) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8b4244: mov al, byte ptr [esp + 0x30]
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 8b4248: xor edx, edx
        R.edi = (0x6) | 0; // 8b424a: mov edi, 6
        pc = 0x8b424f; continue;
      case 0x8b424f:
        R.sub(R.m.u32(((R.edx + R.esi) | 0) >>> 0), 0xffffffff, 32); // 8b424f: cmp dword ptr [edx + esi], -1
        if (R.zf) { pc = 0x8b426a; continue; } // 8b4253: je 0x8b426a
        pc = 0x8b4255; continue;
      case 0x8b4255:
        R.ecx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 8b4255: movsx ecx, al
        R.ecx = (R.add((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 8b4258: add ecx, edx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ecx + R.esi + 0x4) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8b425a: mov cl, byte ptr [ecx + esi + 4]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 8b425e: test cl, cl
        if (R.zf) { pc = 0x8b426a; continue; } // 8b4260: je 0x8b426a
        pc = 0x8b4262; continue;
      case 0x8b4262:
        R.ecx = ((R.ecx & 0xffff0000) | (((((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 8b4262: movsx cx, cl
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 8b4266: inc bl
        R.ebp = (R.add((R.ebp >>> 0), (R.ecx >>> 0), 32)) | 0; // 8b4268: add ebp, ecx
        pc = 0x8b426a; continue;
      case 0x8b426a:
        R.edx = (R.add((R.edx >>> 0), 0x9, 32)) | 0; // 8b426a: add edx, 9
        R.edi = (R.incdec((R.edi >>> 0), -1, 32)) | 0; // 8b426d: dec edi
        if (!R.zf) { pc = 0x8b424f; continue; } // 8b426e: jne 0x8b424f
        pc = 0x8b4270; continue;
      case 0x8b4270:
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 8b4270: test bl, bl
        R.edi = (R.pop()) | 0; // 8b4272: pop edi
        if (R.zf) { pc = 0x8b428e; continue; } // 8b4273: je 0x8b428e
        pc = 0x8b4275; continue;
      case 0x8b4275:
        R.edx = (((((R.ebp >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 8b4275: movsx edx, bp
        R.m.w32(((R.esp + 0x2c) | 0) >>> 0, (R.edx >>> 0)); // 8b4278: mov dword ptr [esp + 0x2c], edx
        R.fpush(R.m.s32(((R.esp + 0x2c) | 0) >>> 0)); // 8b427c: fild dword ptr [esp + 0x2c]
        R.eax = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 8b4280: movsx eax, bl
        R.st[0] = R.st[0] / R.f32(((R.esp + R.eax * 4 + 0x8) | 0)); // 8b4283: fdiv dword ptr [esp + eax*4 + 8]
        R.ftol(); // 8b4287: call 0x945640
        R.ebp = ((R.eax >>> 0)) | 0; // 8b428c: mov ebp, eax
        pc = 0x8b428e; continue;
      case 0x8b428e:
        R.ecx = (((((R.ebp >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 8b428e: movsx ecx, bp
        R.m.w32(((R.esp + 0x2c) | 0) >>> 0, (R.ecx >>> 0)); // 8b4291: mov dword ptr [esp + 0x2c], ecx
        R.fpush(R.m.s32(((R.esp + 0x2c) | 0) >>> 0)); // 8b4295: fild dword ptr [esp + 0x2c]
        R.st[0] = R.st[0] * 5.714285714285714; // 8b4299: fmul qword ptr [0x970400]
        R.ftol(); // 8b429f: call 0x945640
        R.sub(((R.eax >>> 0) & 0xffff), 0x32, 16); // 8b42a4: cmp ax, 0x32
        if (!R.cL) { pc = 0x8b42bc; continue; } // 8b42a8: jge 0x8b42bc
        pc = 0x8b42aa; continue;
      case 0x8b42aa:
        R.esi = (R.pop()) | 0; // 8b42aa: pop esi
        R.ebp = (R.pop()) | 0; // 8b42ab: pop ebp
        R.eax = (0x32) | 0; // 8b42ac: mov eax, 0x32
        R.ebx = (R.pop()) | 0; // 8b42b1: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x18, 32)) | 0; // 8b42b2: add esp, 0x18
        return R.ret(2); // 8b42b5: ret 8
      case 0x8b42b8:
        R.eax = ((R.eax & 0xffff0000) | (((0x64) & 0xffff) << 0)) | 0; // 8b42b8: mov ax, 0x64
        pc = 0x8b42bc; continue;
      case 0x8b42bc:
        R.esi = (R.pop()) | 0; // 8b42bc: pop esi
        R.ebp = (R.pop()) | 0; // 8b42bd: pop ebp
        R.ebx = (R.pop()) | 0; // 8b42be: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x18, 32)) | 0; // 8b42bf: add esp, 0x18
        return R.ret(2); // 8b42c2: ret 8
      default: throw new Error(`f_8b41d0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
