// 0x6b4190 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 453bc0=0t, 68d040=0t, 6b97a0=0t, 90d6b0=1tc, 944c94=1, 9452ca=1t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_6b4190(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x6b4190;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x6b4190:
        R.esp = (R.sub((R.esp >>> 0), 0x8, 32)) | 0; // 6b4190: sub esp, 8
        R.push((R.ebp >>> 0)); // 6b4193: push ebp
        R.push((R.esi >>> 0)); // 6b4194: push esi
        R.esi = (R.m.u32(((0xb67dc8) | 0) >>> 0)) | 0; // 6b4195: mov esi, dword ptr [0xb67dc8]
        R.ebp = (R.logic((R.ebp >>> 0) ^ (R.ebp >>> 0), 32)) | 0; // 6b419b: xor ebp, ebp
        R.push((R.edi >>> 0)); // 6b419d: push edi
        R.sub((R.esi >>> 0), (R.ebp >>> 0), 32); // 6b419e: cmp esi, ebp
        R.edi = ((R.ecx >>> 0)) | 0; // 6b41a0: mov edi, ecx
        if (R.zf) { pc = 0x6b41ba; continue; } // 6b41a2: je 0x6b41ba
        pc = 0x6b41a4; continue;
      case 0x6b41a4:
        R.ecx = ((R.esi >>> 0)) | 0; // 6b41a4: mov ecx, esi
        R.call(0x68d040, { n: 0, thisEcx: true, calleeClean: false }); // 6b41a6: call 0x68d040
        R.push((R.esi >>> 0)); // 6b41ab: push esi
        R.call(0x944c94, { n: 1, thisEcx: false, calleeClean: false }); // 6b41ac: call 0x944c94
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6b41b1: add esp, 4
        R.m.w32(((0xb67dc8) | 0) >>> 0, (R.ebp >>> 0)); // 6b41b4: mov dword ptr [0xb67dc8], ebp
        pc = 0x6b41ba; continue;
      case 0x6b41ba:
        R.eax = (R.m.u32(((R.edi + 0x1) | 0) >>> 0)) | 0; // 6b41ba: mov eax, dword ptr [edi + 1]
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 6b41bd: cmp eax, ebp
        if (R.zf) { pc = 0x6b41d3; continue; } // 6b41bf: je 0x6b41d3
        pc = 0x6b41c1; continue;
      case 0x6b41c1:
        R.push((R.eax >>> 0)); // 6b41c1: push eax
        R.call(0x9452ca, { n: 1, thisEcx: true, calleeClean: false }); // 6b41c2: call 0x9452ca
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6b41c7: add esp, 4
        R.m.w32(((R.edi + 0x1) | 0) >>> 0, (R.ebp >>> 0)); // 6b41ca: mov dword ptr [edi + 1], ebp
        R.m.w32(((R.edi + 0x5) | 0) >>> 0, (R.ebp >>> 0)); // 6b41cd: mov dword ptr [edi + 5], ebp
        R.m.w32(((R.edi + 0x9) | 0) >>> 0, (R.ebp >>> 0)); // 6b41d0: mov dword ptr [edi + 9], ebp
        pc = 0x6b41d3; continue;
      case 0x6b41d3:
        R.eax = (R.m.u32(((R.edi + 0xd) | 0) >>> 0)) | 0; // 6b41d3: mov eax, dword ptr [edi + 0xd]
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 6b41d6: cmp eax, ebp
        if (R.zf) { pc = 0x6b41ec; continue; } // 6b41d8: je 0x6b41ec
        pc = 0x6b41da; continue;
      case 0x6b41da:
        R.push((R.eax >>> 0)); // 6b41da: push eax
        R.call(0x9452ca, { n: 1, thisEcx: true, calleeClean: false }); // 6b41db: call 0x9452ca
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6b41e0: add esp, 4
        R.m.w32(((R.edi + 0xd) | 0) >>> 0, (R.ebp >>> 0)); // 6b41e3: mov dword ptr [edi + 0xd], ebp
        R.m.w32(((R.edi + 0x11) | 0) >>> 0, (R.ebp >>> 0)); // 6b41e6: mov dword ptr [edi + 0x11], ebp
        R.m.w32(((R.edi + 0x15) | 0) >>> 0, (R.ebp >>> 0)); // 6b41e9: mov dword ptr [edi + 0x15], ebp
        pc = 0x6b41ec; continue;
      case 0x6b41ec:
        R.sub(R.m.u32(((R.edi + 0x19) | 0) >>> 0), (R.ebp >>> 0), 32); // 6b41ec: cmp dword ptr [edi + 0x19], ebp
        if (R.zf) { pc = 0x6b4299; continue; } // 6b41ef: je 0x6b4299
        pc = 0x6b41f5; continue;
      case 0x6b41f5:
        R.eax = (R.m.u32(((R.edi + 0x21) | 0) >>> 0)) | 0; // 6b41f5: mov eax, dword ptr [edi + 0x21]
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.ebp >>> 0)); // 6b41f8: mov dword ptr [esp + 0x10], ebp
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 6b41fc: cmp eax, ebp
        if (R.cLE) { pc = 0x6b4284; continue; } // 6b41fe: jle 0x6b4284
        pc = 0x6b4204; continue;
      case 0x6b4204:
        R.push((R.ebx >>> 0)); // 6b4204: push ebx
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.ebp >>> 0)); // 6b4205: mov dword ptr [esp + 0x10], ebp
        pc = 0x6b4209; continue;
      case 0x6b4209:
        R.esi = (R.m.u32(((R.edi + 0x19) | 0) >>> 0)) | 0; // 6b4209: mov esi, dword ptr [edi + 0x19]
        R.ecx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 6b420c: mov ecx, dword ptr [esp + 0x10]
        R.esi = (R.add((R.esi >>> 0), (R.ecx >>> 0), 32)) | 0; // 6b4210: add esi, ecx
        R.ebx = (R.m.u32(((R.esi + 0x57) | 0) >>> 0)) | 0; // 6b4212: mov ebx, dword ptr [esi + 0x57]
        R.sub((R.ebx >>> 0), (R.ebp >>> 0), 32); // 6b4215: cmp ebx, ebp
        if (R.zf) { pc = 0x6b423b; continue; } // 6b4217: je 0x6b423b
        pc = 0x6b4219; continue;
      case 0x6b4219:
        R.ecx = ((R.ebx >>> 0)) | 0; // 6b4219: mov ecx, ebx
        R.call(0x6b97a0, { n: 0, thisEcx: true, calleeClean: false }); // 6b421b: call 0x6b97a0
        R.push((R.ebx >>> 0)); // 6b4220: push ebx
        R.call(0x944c94, { n: 1, thisEcx: false, calleeClean: false }); // 6b4221: call 0x944c94
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6b4226: add esp, 4
        R.eax = (((R.esi + 0x4) | 0)) | 0; // 6b4229: lea eax, [esi + 4]
        R.m.w32(((R.esi + 0x57) | 0) >>> 0, (R.ebp >>> 0)); // 6b422c: mov dword ptr [esi + 0x57], ebp
        R.ecx = (R.m.u32(((0xde2f70) | 0) >>> 0)) | 0; // 6b422f: mov ecx, dword ptr [0xde2f70]
        R.push((R.eax >>> 0)); // 6b4235: push eax
        R.call(0x90d6b0, { n: 1, thisEcx: true, calleeClean: true }); // 6b4236: call 0x90d6b0
        pc = 0x6b423b; continue;
      case 0x6b423b:
        R.eax = (R.m.u32(((R.esi + 0x5b) | 0) >>> 0)) | 0; // 6b423b: mov eax, dword ptr [esi + 0x5b]
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 6b423e: cmp eax, ebp
        if (R.zf) { pc = 0x6b424e; continue; } // 6b4240: je 0x6b424e
        pc = 0x6b4242; continue;
      case 0x6b4242:
        R.push((R.eax >>> 0)); // 6b4242: push eax
        R.call(0x944c94, { n: 1, thisEcx: false, calleeClean: false }); // 6b4243: call 0x944c94
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6b4248: add esp, 4
        R.m.w32(((R.esi + 0x5b) | 0) >>> 0, (R.ebp >>> 0)); // 6b424b: mov dword ptr [esi + 0x5b], ebp
        pc = 0x6b424e; continue;
      case 0x6b424e:
        R.ebx = (R.m.u32(((R.esi + 0x5f) | 0) >>> 0)) | 0; // 6b424e: mov ebx, dword ptr [esi + 0x5f]
        R.sub((R.ebx >>> 0), (R.ebp >>> 0), 32); // 6b4251: cmp ebx, ebp
        if (R.zf) { pc = 0x6b4268; continue; } // 6b4253: je 0x6b4268
        pc = 0x6b4255; continue;
      case 0x6b4255:
        R.ecx = ((R.ebx >>> 0)) | 0; // 6b4255: mov ecx, ebx
        R.call(0x453bc0, { n: 0, thisEcx: true, calleeClean: false }); // 6b4257: call 0x453bc0
        R.push((R.ebx >>> 0)); // 6b425c: push ebx
        R.call(0x944c94, { n: 1, thisEcx: false, calleeClean: false }); // 6b425d: call 0x944c94
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6b4262: add esp, 4
        R.m.w32(((R.esi + 0x5f) | 0) >>> 0, (R.ebp >>> 0)); // 6b4265: mov dword ptr [esi + 0x5f], ebp
        pc = 0x6b4268; continue;
      case 0x6b4268:
        R.eax = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 6b4268: mov eax, dword ptr [esp + 0x14]
        R.edx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 6b426c: mov edx, dword ptr [esp + 0x10]
        R.ecx = (R.m.u32(((R.edi + 0x21) | 0) >>> 0)) | 0; // 6b4270: mov ecx, dword ptr [edi + 0x21]
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 6b4273: inc eax
        R.edx = (R.add((R.edx >>> 0), 0x69, 32)) | 0; // 6b4274: add edx, 0x69
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 6b4277: cmp eax, ecx
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 6b4279: mov dword ptr [esp + 0x14], eax
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.edx >>> 0)); // 6b427d: mov dword ptr [esp + 0x10], edx
        if (R.cL) { pc = 0x6b4209; continue; } // 6b4281: jl 0x6b4209
        pc = 0x6b4283; continue;
      case 0x6b4283:
        R.ebx = (R.pop()) | 0; // 6b4283: pop ebx
        pc = 0x6b4284; continue;
      case 0x6b4284:
        R.ecx = (R.m.u32(((R.edi + 0x19) | 0) >>> 0)) | 0; // 6b4284: mov ecx, dword ptr [edi + 0x19]
        R.push((R.ecx >>> 0)); // 6b4287: push ecx
        R.call(0x9452ca, { n: 1, thisEcx: true, calleeClean: false }); // 6b4288: call 0x9452ca
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6b428d: add esp, 4
        R.m.w32(((R.edi + 0x19) | 0) >>> 0, (R.ebp >>> 0)); // 6b4290: mov dword ptr [edi + 0x19], ebp
        R.m.w32(((R.edi + 0x1d) | 0) >>> 0, (R.ebp >>> 0)); // 6b4293: mov dword ptr [edi + 0x1d], ebp
        R.m.w32(((R.edi + 0x21) | 0) >>> 0, (R.ebp >>> 0)); // 6b4296: mov dword ptr [edi + 0x21], ebp
        pc = 0x6b4299; continue;
      case 0x6b4299:
        R.edi = (R.pop()) | 0; // 6b4299: pop edi
        R.esi = (R.pop()) | 0; // 6b429a: pop esi
        R.ebp = (R.pop()) | 0; // 6b429b: pop ebp
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 6b429c: add esp, 8
        return R.ret(0); // 6b429f: ret 
      default: throw new Error(`f_6b4190: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
