// 0x412f00 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 842c00=2tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_412f00(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x412f00;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x412f00:
        R.push((R.ebx >>> 0)); // 412f00: push ebx
        R.push((R.ebp >>> 0)); // 412f01: push ebp
        R.ecx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 412f02: mov ecx, dword ptr [esp + 0x1c]
        R.push((R.esi >>> 0)); // 412f06: push esi
        R.esi = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 412f07: mov esi, dword ptr [esp + 0x10]
        R.push((R.edi >>> 0)); // 412f0b: push edi
        R.edi = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 412f0c: mov edi, dword ptr [esi + 0x61]
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 412f0f: test edi, edi
        if (R.zf) { pc = 0x413073; continue; } // 412f11: je 0x413073
        pc = 0x412f17; continue;
      case 0x412f17:
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 412f17: test ecx, ecx
        if (R.zf) { pc = 0x413073; continue; } // 412f19: je 0x413073
        pc = 0x412f1f; continue;
      case 0x412f1f:
        R.ebp = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 412f1f: mov ebp, dword ptr [esp + 0x20]
        R.eax = (((((R.ebp >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 412f23: movsx eax, bp
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.eax >>> 0)); // 412f26: mov dword ptr [esp + 0x20], eax
        R.fpush(R.m.s32(((R.esp + 0x20) | 0) >>> 0)); // 412f2a: fild dword ptr [esp + 0x20]
        R.st[0] = R.st[0] * 0.05; // 412f2e: fmul qword ptr [0x967888]
        R.ftol(); // 412f34: call 0x945640
        R.m.w16(((R.edi + 0xd) | 0) >>> 0, R.add(R.m.u16(((R.edi + 0xd) | 0) >>> 0), ((R.eax >>> 0) & 0xffff), 16)); // 412f39: add word ptr [edi + 0xd], ax
        R.eax = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 412f3d: mov eax, dword ptr [esi + 0x61]
        R.ebx = (0x2710) | 0; // 412f40: mov ebx, 0x2710
        R.sub(R.m.u16(((R.eax + 0xd) | 0) >>> 0), ((R.ebx >>> 0) & 0xffff), 16); // 412f45: cmp word ptr [eax + 0xd], bx
        if (R.cLE) { pc = 0x412f4f; continue; } // 412f49: jle 0x412f4f
        pc = 0x412f4b; continue;
      case 0x412f4b:
        R.m.w16(((R.eax + 0xd) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 412f4b: mov word ptr [eax + 0xd], bx
        pc = 0x412f4f; continue;
      case 0x412f4f:
        R.eax = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 412f4f: mov eax, dword ptr [esi + 0x61]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.eax + 0xd) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 412f52: mov cx, word ptr [eax + 0xd]
        R.sub(((R.ecx >>> 0) & 0xffff), ((R.ebp >>> 0) & 0xffff), 16); // 412f56: cmp cx, bp
        if (R.cLE) { pc = 0x412f5d; continue; } // 412f59: jle 0x412f5d
        pc = 0x412f5b; continue;
      case 0x412f5b:
        R.ebp = ((R.ecx >>> 0)) | 0; // 412f5b: mov ebp, ecx
        pc = 0x412f5d; continue;
      case 0x412f5d:
        R.m.w16(((R.eax + 0xd) | 0) >>> 0, ((R.ebp >>> 0) & 0xffff)); // 412f5d: mov word ptr [eax + 0xd], bp
        R.eax = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 412f61: mov eax, dword ptr [esp + 0x18]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 412f65: test eax, eax
        if (R.zf) { pc = 0x412fb5; continue; } // 412f67: je 0x412fb5
        pc = 0x412f69; continue;
      case 0x412f69:
        R.ecx = (R.m.u32(((R.eax + 0x53) | 0) >>> 0)) | 0; // 412f69: mov ecx, dword ptr [eax + 0x53]
        R.eax = (R.m.u32(((R.esi + 0x1a) | 0) >>> 0)) | 0; // 412f6c: mov eax, dword ptr [esi + 0x1a]
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 412f6f: cmp ecx, eax
        if (!R.zf) { pc = 0x412fb5; continue; } // 412f71: jne 0x412fb5
        pc = 0x412f73; continue;
      case 0x412f73:
        R.ebp = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 412f73: mov ebp, dword ptr [esp + 0x1c]
        R.edi = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 412f77: mov edi, dword ptr [esi + 0x61]
        R.edx = (((((R.ebp >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 412f7a: movsx edx, bp
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.edx >>> 0)); // 412f7d: mov dword ptr [esp + 0x1c], edx
        R.fpush(R.m.s32(((R.esp + 0x1c) | 0) >>> 0)); // 412f81: fild dword ptr [esp + 0x1c]
        R.st[0] = R.st[0] * 0.1; // 412f85: fmul qword ptr [0x967880]
        R.ftol(); // 412f8b: call 0x945640
        R.m.w16(((R.edi + 0x9) | 0) >>> 0, R.add(R.m.u16(((R.edi + 0x9) | 0) >>> 0), ((R.eax >>> 0) & 0xffff), 16)); // 412f90: add word ptr [edi + 9], ax
        R.eax = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 412f94: mov eax, dword ptr [esi + 0x61]
        R.sub(R.m.u16(((R.eax + 0x9) | 0) >>> 0), ((R.ebx >>> 0) & 0xffff), 16); // 412f97: cmp word ptr [eax + 9], bx
        if (R.cLE) { pc = 0x412fa1; continue; } // 412f9b: jle 0x412fa1
        pc = 0x412f9d; continue;
      case 0x412f9d:
        R.m.w16(((R.eax + 0x9) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 412f9d: mov word ptr [eax + 9], bx
        pc = 0x412fa1; continue;
      case 0x412fa1:
        R.ecx = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 412fa1: mov ecx, dword ptr [esi + 0x61]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.ecx + 0x9) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 412fa4: mov ax, word ptr [ecx + 9]
        R.sub(((R.eax >>> 0) & 0xffff), ((R.ebp >>> 0) & 0xffff), 16); // 412fa8: cmp ax, bp
        if (!R.cLE) { pc = 0x412faf; continue; } // 412fab: jg 0x412faf
        pc = 0x412fad; continue;
      case 0x412fad:
        R.eax = ((R.ebp >>> 0)) | 0; // 412fad: mov eax, ebp
        pc = 0x412faf; continue;
      case 0x412faf:
        R.m.w16(((R.ecx + 0x9) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 412faf: mov word ptr [ecx + 9], ax
        pc = 0x41301d; continue; // 412fb3: jmp 0x41301d
      case 0x412fb5:
        R.ebp = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 412fb5: mov ebp, dword ptr [esp + 0x1c]
        R.eax = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 412fb9: mov eax, dword ptr [esp + 0x20]
        R.ebx = (((((R.ebp >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 412fbd: movsx ebx, bp
        R.edi = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 412fc0: mov edi, dword ptr [esi + 0x61]
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.ebx >>> 0)); // 412fc3: mov dword ptr [esp + 0x1c], ebx
        R.ecx = (((R.ebx + R.eax) | 0)) | 0; // 412fc7: lea ecx, [ebx + eax]
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.ecx >>> 0)); // 412fca: mov dword ptr [esp + 0x18], ecx
        R.fpush(R.m.s32(((R.esp + 0x18) | 0) >>> 0)); // 412fce: fild dword ptr [esp + 0x18]
        R.st[0] = R.st[0] * 0.025; // 412fd2: fmul qword ptr [0x967878]
        R.ftol(); // 412fd8: call 0x945640
        R.m.w16(((R.edi + 0x9) | 0) >>> 0, R.add(R.m.u16(((R.edi + 0x9) | 0) >>> 0), ((R.eax >>> 0) & 0xffff), 16)); // 412fdd: add word ptr [edi + 9], ax
        R.eax = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 412fe1: mov eax, dword ptr [esi + 0x61]
        R.ecx = (0x2710) | 0; // 412fe4: mov ecx, 0x2710
        R.sub(R.m.u16(((R.eax + 0x9) | 0) >>> 0), ((R.ecx >>> 0) & 0xffff), 16); // 412fe9: cmp word ptr [eax + 9], cx
        if (R.cLE) { pc = 0x412ff3; continue; } // 412fed: jle 0x412ff3
        pc = 0x412fef; continue;
      case 0x412fef:
        R.m.w16(((R.eax + 0x9) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 412fef: mov word ptr [eax + 9], cx
        pc = 0x412ff3; continue;
      case 0x412ff3:
        R.eax = ((R.ebx >>> 0)) | 0; // 412ff3: mov eax, ebx
        R.edx = R.eax < 0 ? -1 : 0; // 412ff5: cdq 
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 412ff6: sub eax, edx
        R.ecx = ((R.eax >>> 0)) | 0; // 412ff8: mov ecx, eax
        R.eax = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 412ffa: mov eax, dword ptr [esp + 0x20]
        R.edx = R.eax < 0 ? -1 : 0; // 412ffe: cdq 
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 412fff: sub eax, edx
        R.edx = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 413001: mov edx, dword ptr [esi + 0x61]
        R.ecx = (R.sar((R.ecx >>> 0), 0x1, 32)) | 0; // 413004: sar ecx, 1
        R.eax = (R.sar((R.eax >>> 0), 0x1, 32)) | 0; // 413006: sar eax, 1
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 413008: add eax, ecx
        R.ecx = (((R.m.u16(((R.edx + 0x9) | 0) >>> 0)) << 16 >> 16)) | 0; // 41300a: movsx ecx, word ptr [edx + 9]
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 41300e: cmp ecx, eax
        if (R.cLE) { pc = 0x413014; continue; } // 413010: jle 0x413014
        pc = 0x413012; continue;
      case 0x413012:
        R.eax = ((R.ecx >>> 0)) | 0; // 413012: mov eax, ecx
        pc = 0x413014; continue;
      case 0x413014:
        R.m.w16(((R.edx + 0x9) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 413014: mov word ptr [edx + 9], ax
        R.ebx = (0x2710) | 0; // 413018: mov ebx, 0x2710
        pc = 0x41301d; continue;
      case 0x41301d:
        R.fpush(R.m.s32(((R.esp + 0x1c) | 0) >>> 0)); // 41301d: fild dword ptr [esp + 0x1c]
        R.edi = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 413021: mov edi, dword ptr [esi + 0x61]
        R.st[0] = R.st[0] * 0.1; // 413024: fmul qword ptr [0x967880]
        R.ftol(); // 41302a: call 0x945640
        R.m.w16(((R.edi + 0xb) | 0) >>> 0, R.add(R.m.u16(((R.edi + 0xb) | 0) >>> 0), ((R.eax >>> 0) & 0xffff), 16)); // 41302f: add word ptr [edi + 0xb], ax
        R.eax = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 413033: mov eax, dword ptr [esi + 0x61]
        R.sub(R.m.u16(((R.eax + 0xb) | 0) >>> 0), ((R.ebx >>> 0) & 0xffff), 16); // 413036: cmp word ptr [eax + 0xb], bx
        if (R.cLE) { pc = 0x413040; continue; } // 41303a: jle 0x413040
        pc = 0x41303c; continue;
      case 0x41303c:
        R.m.w16(((R.eax + 0xb) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 41303c: mov word ptr [eax + 0xb], bx
        pc = 0x413040; continue;
      case 0x413040:
        R.eax = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 413040: mov eax, dword ptr [esi + 0x61]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.eax + 0xb) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 413043: mov cx, word ptr [eax + 0xb]
        R.sub(((R.ecx >>> 0) & 0xffff), ((R.ebp >>> 0) & 0xffff), 16); // 413047: cmp cx, bp
        if (!R.cLE) { pc = 0x41304e; continue; } // 41304a: jg 0x41304e
        pc = 0x41304c; continue;
      case 0x41304c:
        R.ecx = ((R.ebp >>> 0)) | 0; // 41304c: mov ecx, ebp
        pc = 0x41304e; continue;
      case 0x41304e:
        R.m.w16(((R.eax + 0xb) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 41304e: mov word ptr [eax + 0xb], cx
        R.edx = (R.m.u32(((0xde1f54) | 0) >>> 0)) | 0; // 413052: mov edx, dword ptr [0xde1f54]
        R.ecx = (R.m.u32(((R.edx + 0x856) | 0) >>> 0)) | 0; // 413058: mov ecx, dword ptr [edx + 0x856]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 41305e: test ecx, ecx
        if (R.zf) { pc = 0x413173; continue; } // 413060: je 0x413173
        pc = 0x413066; continue;
      case 0x413066:
        R.push(0x1); // 413066: push 1
        R.push((R.esi >>> 0)); // 413068: push esi
        R.call(0x842c00, { n: 2, thisEcx: true, calleeClean: true }); // 413069: call 0x842c00
        R.edi = (R.pop()) | 0; // 41306e: pop edi
        R.esi = (R.pop()) | 0; // 41306f: pop esi
        R.ebp = (R.pop()) | 0; // 413070: pop ebp
        R.ebx = (R.pop()) | 0; // 413071: pop ebx
        return R.ret(0); // 413072: ret 
      case 0x413073:
        R.eax = (R.m.u32(((R.esi + 0x69) | 0) >>> 0)) | 0; // 413073: mov eax, dword ptr [esi + 0x69]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 413076: test eax, eax
        if (R.zf) { pc = 0x413173; continue; } // 413078: je 0x413173
        pc = 0x41307e; continue;
      case 0x41307e:
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 41307e: test ecx, ecx
        if (!R.zf) { pc = 0x413173; continue; } // 413080: jne 0x413173
        pc = 0x413086; continue;
      case 0x413086:
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.eax + 0xc) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 413086: mov cx, word ptr [eax + 0xc]
        R.ebp = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 41308a: mov ebp, dword ptr [esp + 0x20]
        R.sub(((R.ecx >>> 0) & 0xffff), ((R.ebp >>> 0) & 0xffff), 16); // 41308e: cmp cx, bp
        if (!R.cLE) { pc = 0x413095; continue; } // 413091: jg 0x413095
        pc = 0x413093; continue;
      case 0x413093:
        R.ecx = ((R.ebp >>> 0)) | 0; // 413093: mov ecx, ebp
        pc = 0x413095; continue;
      case 0x413095:
        R.edi = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 413095: mov edi, dword ptr [esp + 0x18]
        R.m.w16(((R.eax + 0xc) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 413099: mov word ptr [eax + 0xc], cx
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 41309d: test edi, edi
        if (R.zf) { pc = 0x4130c3; continue; } // 41309f: je 0x4130c3
        pc = 0x4130a1; continue;
      case 0x4130a1:
        R.eax = (R.m.u32(((R.edi + 0x53) | 0) >>> 0)) | 0; // 4130a1: mov eax, dword ptr [edi + 0x53]
        R.ecx = (R.m.u32(((R.esi + 0x1a) | 0) >>> 0)) | 0; // 4130a4: mov ecx, dword ptr [esi + 0x1a]
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 4130a7: cmp eax, ecx
        if (!R.zf) { pc = 0x4130c3; continue; } // 4130a9: jne 0x4130c3
        pc = 0x4130ab; continue;
      case 0x4130ab:
        R.ecx = (R.m.u32(((R.esi + 0x69) | 0) >>> 0)) | 0; // 4130ab: mov ecx, dword ptr [esi + 0x69]
        R.ebx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 4130ae: mov ebx, dword ptr [esp + 0x1c]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.ecx + 0x8) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 4130b2: mov ax, word ptr [ecx + 8]
        R.sub(((R.eax >>> 0) & 0xffff), ((R.ebx >>> 0) & 0xffff), 16); // 4130b6: cmp ax, bx
        if (!R.cLE) { pc = 0x4130bd; continue; } // 4130b9: jg 0x4130bd
        pc = 0x4130bb; continue;
      case 0x4130bb:
        R.eax = ((R.ebx >>> 0)) | 0; // 4130bb: mov eax, ebx
        pc = 0x4130bd; continue;
      case 0x4130bd:
        R.m.w16(((R.ecx + 0x8) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 4130bd: mov word ptr [ecx + 8], ax
        pc = 0x4130ec; continue; // 4130c1: jmp 0x4130ec
      case 0x4130c3:
        R.ebx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 4130c3: mov ebx, dword ptr [esp + 0x1c]
        R.eax = (((((R.ebx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 4130c7: movsx eax, bx
        R.edx = R.eax < 0 ? -1 : 0; // 4130ca: cdq 
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 4130cb: sub eax, edx
        R.ecx = ((R.eax >>> 0)) | 0; // 4130cd: mov ecx, eax
        R.eax = (((((R.ebp >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 4130cf: movsx eax, bp
        R.edx = R.eax < 0 ? -1 : 0; // 4130d2: cdq 
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 4130d3: sub eax, edx
        R.edx = (R.m.u32(((R.esi + 0x69) | 0) >>> 0)) | 0; // 4130d5: mov edx, dword ptr [esi + 0x69]
        R.ecx = (R.sar((R.ecx >>> 0), 0x1, 32)) | 0; // 4130d8: sar ecx, 1
        R.eax = (R.sar((R.eax >>> 0), 0x1, 32)) | 0; // 4130da: sar eax, 1
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 4130dc: add eax, ecx
        R.ecx = (((R.m.u16(((R.edx + 0x8) | 0) >>> 0)) << 16 >> 16)) | 0; // 4130de: movsx ecx, word ptr [edx + 8]
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 4130e2: cmp ecx, eax
        if (R.cLE) { pc = 0x4130e8; continue; } // 4130e4: jle 0x4130e8
        pc = 0x4130e6; continue;
      case 0x4130e6:
        R.eax = ((R.ecx >>> 0)) | 0; // 4130e6: mov eax, ecx
        pc = 0x4130e8; continue;
      case 0x4130e8:
        R.m.w16(((R.edx + 0x8) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 4130e8: mov word ptr [edx + 8], ax
        pc = 0x4130ec; continue;
      case 0x4130ec:
        R.esi = (R.m.u32(((R.esi + 0x69) | 0) >>> 0)) | 0; // 4130ec: mov esi, dword ptr [esi + 0x69]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esi + 0xa) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 4130ef: mov ax, word ptr [esi + 0xa]
        R.sub(((R.eax >>> 0) & 0xffff), ((R.ebx >>> 0) & 0xffff), 16); // 4130f3: cmp ax, bx
        if (R.cLE) { pc = 0x4130fa; continue; } // 4130f6: jle 0x4130fa
        pc = 0x4130f8; continue;
      case 0x4130f8:
        R.ebx = ((R.eax >>> 0)) | 0; // 4130f8: mov ebx, eax
        pc = 0x4130fa; continue;
      case 0x4130fa:
        R.m.w16(((R.esi + 0xa) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 4130fa: mov word ptr [esi + 0xa], bx
        R.ecx = (R.m.u32(((0xb67a44) | 0) >>> 0)) | 0; // 4130fe: mov ecx, dword ptr [0xb67a44]
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 413104: test edi, edi
        if (R.zf) { pc = 0x413173; continue; } // 413106: je 0x413173
        pc = 0x413108; continue;
      case 0x413108:
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 413108: mov eax, dword ptr [edi]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 41310a: lea edx, [eax + eax*8]
        R.eax = (((R.eax + R.edx * 8) | 0)) | 0; // 41310d: lea eax, [eax + edx*8]
        R.edx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 413110: mov edx, dword ptr [ecx]
        R.m.w16(((R.eax + R.edx + 0x6) | 0) >>> 0, R.add(R.m.u16(((R.eax + R.edx + 0x6) | 0) >>> 0), 0x3e8, 16)); // 413112: add word ptr [eax + edx + 6], 0x3e8
        R.eax = (((R.eax + R.edx + 0x6) | 0)) | 0; // 413119: lea eax, [eax + edx + 6]
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 41311d: mov eax, dword ptr [edi]
        R.ecx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 41311f: mov ecx, dword ptr [ecx]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 413121: lea edx, [eax + eax*8]
        R.eax = (((R.eax + R.edx * 8) | 0)) | 0; // 413124: lea eax, [eax + edx*8]
        R.ecx = (((R.eax + R.ecx + 0x6) | 0)) | 0; // 413127: lea ecx, [eax + ecx + 6]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.ecx) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 41312b: mov ax, word ptr [ecx]
        R.sub(((R.eax >>> 0) & 0xffff), 0x1, 16); // 41312e: cmp ax, 1
        if (!R.cL) { pc = 0x41313b; continue; } // 413132: jge 0x41313b
        pc = 0x413134; continue;
      case 0x413134:
        R.eax = (0x1) | 0; // 413134: mov eax, 1
        pc = 0x41314b; continue; // 413139: jmp 0x41314b
      case 0x41313b:
        R.sub(((R.eax >>> 0) & 0xffff), 0x2710, 16); // 41313b: cmp ax, 0x2710
        if (R.cLE) { pc = 0x413148; continue; } // 41313f: jle 0x413148
        pc = 0x413141; continue;
      case 0x413141:
        R.eax = (0x2710) | 0; // 413141: mov eax, 0x2710
        pc = 0x41314b; continue; // 413146: jmp 0x41314b
      case 0x413148:
        R.eax = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 413148: movsx eax, ax
        pc = 0x41314b; continue;
      case 0x41314b:
        R.m.w16(((R.ecx) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 41314b: mov word ptr [ecx], ax
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 41314e: mov eax, dword ptr [edi]
        R.ecx = (R.m.u32(((0xb67a44) | 0) >>> 0)) | 0; // 413150: mov ecx, dword ptr [0xb67a44]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 413156: lea edx, [eax + eax*8]
        R.eax = (((R.eax + R.edx * 8) | 0)) | 0; // 413159: lea eax, [eax + edx*8]
        R.edx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 41315c: mov edx, dword ptr [ecx]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.eax + R.edx + 0x6) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 41315e: mov cx, word ptr [eax + edx + 6]
        R.eax = (((R.eax + R.edx + 0x6) | 0)) | 0; // 413163: lea eax, [eax + edx + 6]
        R.sub(((R.ecx >>> 0) & 0xffff), 0x1964, 16); // 413167: cmp cx, 0x1964
        if (!R.cL) { pc = 0x413173; continue; } // 41316c: jge 0x413173
        pc = 0x41316e; continue;
      case 0x41316e:
        R.m.w16(((R.eax) | 0) >>> 0, 0x1964); // 41316e: mov word ptr [eax], 0x1964
        pc = 0x413173; continue;
      case 0x413173:
        R.edi = (R.pop()) | 0; // 413173: pop edi
        R.esi = (R.pop()) | 0; // 413174: pop esi
        R.ebp = (R.pop()) | 0; // 413175: pop ebp
        R.ebx = (R.pop()) | 0; // 413176: pop ebx
        return R.ret(0); // 413177: ret 
      default: throw new Error(`f_412f00: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
