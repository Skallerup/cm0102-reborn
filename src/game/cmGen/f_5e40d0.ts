// 0x5e40d0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 9452ca=1t, 945501=2, 945a09=1, 945b00=2, 945bfe=4t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_5e40d0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x5e40d0;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x5e40d0:
        R.eax = (R.m.u32(((0xaebe0c) | 0) >>> 0)) | 0; // 5e40d0: mov eax, dword ptr [0xaebe0c]
        R.esp = (R.sub((R.esp >>> 0), 0x30, 32)) | 0; // 5e40d5: sub esp, 0x30
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5e40d8: test eax, eax
        R.push((R.ebx >>> 0)); // 5e40da: push ebx
        R.push((R.ebp >>> 0)); // 5e40db: push ebp
        R.push((R.esi >>> 0)); // 5e40dc: push esi
        R.push((R.edi >>> 0)); // 5e40dd: push edi
        if (R.zf) { pc = 0x5e40ea; continue; } // 5e40de: je 0x5e40ea
        pc = 0x5e40e0; continue;
      case 0x5e40e0:
        R.edi = (R.pop()) | 0; // 5e40e0: pop edi
        R.esi = (R.pop()) | 0; // 5e40e1: pop esi
        R.ebp = (R.pop()) | 0; // 5e40e2: pop ebp
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 5e40e3: xor eax, eax
        R.ebx = (R.pop()) | 0; // 5e40e5: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x30, 32)) | 0; // 5e40e6: add esp, 0x30
        return R.ret(0); // 5e40e9: ret 
      case 0x5e40ea:
        R.eax = (R.m.u32(((R.esp + 0x44) | 0) >>> 0)) | 0; // 5e40ea: mov eax, dword ptr [esp + 0x44]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5e40ee: test eax, eax
        if (!R.zf) { pc = 0x5e40fa; continue; } // 5e40f0: jne 0x5e40fa
        pc = 0x5e40f2; continue;
      case 0x5e40f2:
        R.edi = (R.pop()) | 0; // 5e40f2: pop edi
        R.esi = (R.pop()) | 0; // 5e40f3: pop esi
        R.ebp = (R.pop()) | 0; // 5e40f4: pop ebp
        R.ebx = (R.pop()) | 0; // 5e40f5: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x30, 32)) | 0; // 5e40f6: add esp, 0x30
        return R.ret(0); // 5e40f9: ret 
      case 0x5e40fa:
        R.push(0x98f928); // 5e40fa: push 0x98f928
        R.push((R.eax >>> 0)); // 5e40ff: push eax
        R.call(0x945b00, { n: 2, thisEcx: false, calleeClean: false }); // 5e4100: call 0x945b00
        R.esi = ((R.eax >>> 0)) | 0; // 5e4105: mov esi, eax
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 5e4107: add esp, 8
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 5e410a: test esi, esi
        R.m.w32(((R.esp + 0x44) | 0) >>> 0, (R.esi >>> 0)); // 5e410c: mov dword ptr [esp + 0x44], esi
        if (!R.zf) { pc = 0x5e411a; continue; } // 5e4110: jne 0x5e411a
        pc = 0x5e4112; continue;
      case 0x5e4112:
        R.edi = (R.pop()) | 0; // 5e4112: pop edi
        R.esi = (R.pop()) | 0; // 5e4113: pop esi
        R.ebp = (R.pop()) | 0; // 5e4114: pop ebp
        R.ebx = (R.pop()) | 0; // 5e4115: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x30, 32)) | 0; // 5e4116: add esp, 0x30
        return R.ret(0); // 5e4119: ret 
      case 0x5e411a:
        R.push((R.esi >>> 0)); // 5e411a: push esi
        R.push(0x1); // 5e411b: push 1
        R.eax = (((R.esp + 0x18) | 0)) | 0; // 5e411d: lea eax, [esp + 0x18]
        R.push(0x30); // 5e4121: push 0x30
        R.push((R.eax >>> 0)); // 5e4123: push eax
        R.call(0x945bfe, { n: 4, thisEcx: true, calleeClean: false }); // 5e4124: call 0x945bfe
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 5e4129: add esp, 0x10
        R.sub((R.eax >>> 0), 0x1, 32); // 5e412c: cmp eax, 1
        if (R.zf) { pc = 0x5e4144; continue; } // 5e412f: je 0x5e4144
        pc = 0x5e4131; continue;
      case 0x5e4131:
        R.push((R.esi >>> 0)); // 5e4131: push esi
        R.call(0x945a09, { n: 1, thisEcx: false, calleeClean: false }); // 5e4132: call 0x945a09
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5e4137: add esp, 4
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 5e413a: xor eax, eax
        R.edi = (R.pop()) | 0; // 5e413c: pop edi
        R.esi = (R.pop()) | 0; // 5e413d: pop esi
        R.ebp = (R.pop()) | 0; // 5e413e: pop ebp
        R.ebx = (R.pop()) | 0; // 5e413f: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x30, 32)) | 0; // 5e4140: add esp, 0x30
        return R.ret(0); // 5e4143: ret 
      case 0x5e4144:
        R.ebp = (R.m.u32(((R.esp + 0x48) | 0) >>> 0)) | 0; // 5e4144: mov ebp, dword ptr [esp + 0x48]
        R.logic((R.ebp >>> 0) & (R.ebp >>> 0), 32); // 5e4148: test ebp, ebp
        if (R.zf) { pc = 0x5e4166; continue; } // 5e414a: je 0x5e4166
        pc = 0x5e414c; continue;
      case 0x5e414c:
        R.ecx = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 5e414c: mov ecx, dword ptr [ebp]
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 5e414f: mov eax, dword ptr [esp + 0x10]
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 5e4153: cmp ecx, eax
        if (!R.zf) { pc = 0x5e4166; continue; } // 5e4155: jne 0x5e4166
        pc = 0x5e4157; continue;
      case 0x5e4157:
        R.edx = (R.m.u32(((R.ebp + 0x4) | 0) >>> 0)) | 0; // 5e4157: mov edx, dword ptr [ebp + 4]
        R.eax = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 5e415a: mov eax, dword ptr [esp + 0x14]
        R.sub((R.edx >>> 0), (R.eax >>> 0), 32); // 5e415e: cmp edx, eax
        if (!R.zf) { pc = 0x5e4166; continue; } // 5e4160: jne 0x5e4166
        pc = 0x5e4162; continue;
      case 0x5e4162:
        R.ebx = ((R.ebp >>> 0)) | 0; // 5e4162: mov ebx, ebp
        pc = 0x5e41ce; continue; // 5e4164: jmp 0x5e41ce
      case 0x5e4166:
        R.push(0x30); // 5e4166: push 0x30
        R.push(0x1); // 5e4168: push 1
        R.call(0x945501, { n: 2, thisEcx: false, calleeClean: false }); // 5e416a: call 0x945501
        R.ebx = ((R.eax >>> 0)) | 0; // 5e416f: mov ebx, eax
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 5e4171: add esp, 8
        R.logic((R.ebx >>> 0) & (R.ebx >>> 0), 32); // 5e4174: test ebx, ebx
        if (!R.zf) { pc = 0x5e418b; continue; } // 5e4176: jne 0x5e418b
        pc = 0x5e4178; continue;
      case 0x5e4178:
        R.push((R.esi >>> 0)); // 5e4178: push esi
        R.call(0x945a09, { n: 1, thisEcx: false, calleeClean: false }); // 5e4179: call 0x945a09
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5e417e: add esp, 4
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 5e4181: xor eax, eax
        R.edi = (R.pop()) | 0; // 5e4183: pop edi
        R.esi = (R.pop()) | 0; // 5e4184: pop esi
        R.ebp = (R.pop()) | 0; // 5e4185: pop ebp
        R.ebx = (R.pop()) | 0; // 5e4186: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x30, 32)) | 0; // 5e4187: add esp, 0x30
        return R.ret(0); // 5e418a: ret 
      case 0x5e418b:
        R.ecx = (0xc) | 0; // 5e418b: mov ecx, 0xc
        R.esi = (((R.esp + 0x10) | 0)) | 0; // 5e4190: lea esi, [esp + 0x10]
        R.edi = ((R.ebx >>> 0)) | 0; // 5e4194: mov edi, ebx
        R.str('rep movsd'); // 5e4196: rep movsd dword ptr es:[edi], dword ptr [esi]
        R.eax = (R.m.u32(((R.ebx + 0x8) | 0) >>> 0)) | 0; // 5e4198: mov eax, dword ptr [ebx + 8]
        R.push((R.eax >>> 0)); // 5e419b: push eax
        R.push(0x1); // 5e419c: push 1
        R.call(0x945501, { n: 2, thisEcx: false, calleeClean: false }); // 5e419e: call 0x945501
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 5e41a3: add esp, 8
        R.m.w32(((R.ebx + 0xc) | 0) >>> 0, (R.eax >>> 0)); // 5e41a6: mov dword ptr [ebx + 0xc], eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5e41a9: test eax, eax
        if (!R.zf) { pc = 0x5e41ca; continue; } // 5e41ab: jne 0x5e41ca
        pc = 0x5e41ad; continue;
      case 0x5e41ad:
        R.push((R.ebx >>> 0)); // 5e41ad: push ebx
        R.call(0x9452ca, { n: 0, thisEcx: true, calleeClean: false }); // 5e41ae: call 0x9452ca
        R.ecx = (R.m.u32(((R.esp + 0x48) | 0) >>> 0)) | 0; // 5e41b3: mov ecx, dword ptr [esp + 0x48]
        R.push((R.ecx >>> 0)); // 5e41b7: push ecx
        R.call(0x945a09, { n: 2, thisEcx: false, calleeClean: false }); // 5e41b8: call 0x945a09
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 5e41bd: add esp, 8
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 5e41c0: xor eax, eax
        R.edi = (R.pop()) | 0; // 5e41c2: pop edi
        R.esi = (R.pop()) | 0; // 5e41c3: pop esi
        R.ebp = (R.pop()) | 0; // 5e41c4: pop ebp
        R.ebx = (R.pop()) | 0; // 5e41c5: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x30, 32)) | 0; // 5e41c6: add esp, 0x30
        return R.ret(0); // 5e41c9: ret 
      case 0x5e41ca:
        R.esi = (R.m.u32(((R.esp + 0x44) | 0) >>> 0)) | 0; // 5e41ca: mov esi, dword ptr [esp + 0x44]
        pc = 0x5e41ce; continue;
      case 0x5e41ce:
        R.edx = (R.m.u32(((R.ebx + 0x8) | 0) >>> 0)) | 0; // 5e41ce: mov edx, dword ptr [ebx + 8]
        R.eax = (R.m.u32(((R.ebx + 0xc) | 0) >>> 0)) | 0; // 5e41d1: mov eax, dword ptr [ebx + 0xc]
        R.push((R.esi >>> 0)); // 5e41d4: push esi
        R.push(0x1); // 5e41d5: push 1
        R.push((R.edx >>> 0)); // 5e41d7: push edx
        R.push((R.eax >>> 0)); // 5e41d8: push eax
        R.call(0x945bfe, { n: 4, thisEcx: true, calleeClean: false }); // 5e41d9: call 0x945bfe
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 5e41de: add esp, 0x10
        R.sub((R.eax >>> 0), 0x1, 32); // 5e41e1: cmp eax, 1
        if (R.zf) { pc = 0x5e4221; continue; } // 5e41e4: je 0x5e4221
        pc = 0x5e41e6; continue;
      case 0x5e41e6:
        R.sub((R.ebx >>> 0), (R.ebp >>> 0), 32); // 5e41e6: cmp ebx, ebp
        if (R.zf) { pc = 0x5e420e; continue; } // 5e41e8: je 0x5e420e
        pc = 0x5e41ea; continue;
      case 0x5e41ea:
        R.logic((R.ebx >>> 0) & (R.ebx >>> 0), 32); // 5e41ea: test ebx, ebx
        if (R.zf) { pc = 0x5e420e; continue; } // 5e41ec: je 0x5e420e
        pc = 0x5e41ee; continue;
      case 0x5e41ee:
        R.eax = (R.m.u32(((R.ebx + 0xc) | 0) >>> 0)) | 0; // 5e41ee: mov eax, dword ptr [ebx + 0xc]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5e41f1: test eax, eax
        if (R.zf) { pc = 0x5e4205; continue; } // 5e41f3: je 0x5e4205
        pc = 0x5e41f5; continue;
      case 0x5e41f5:
        R.push((R.eax >>> 0)); // 5e41f5: push eax
        R.call(0x9452ca, { n: 1, thisEcx: true, calleeClean: false }); // 5e41f6: call 0x9452ca
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5e41fb: add esp, 4
        R.m.w32(((R.ebx + 0xc) | 0) >>> 0, 0x0); // 5e41fe: mov dword ptr [ebx + 0xc], 0
        pc = 0x5e4205; continue;
      case 0x5e4205:
        R.push((R.ebx >>> 0)); // 5e4205: push ebx
        R.call(0x9452ca, { n: 1, thisEcx: true, calleeClean: false }); // 5e4206: call 0x9452ca
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5e420b: add esp, 4
        pc = 0x5e420e; continue;
      case 0x5e420e:
        R.push((R.esi >>> 0)); // 5e420e: push esi
        R.call(0x945a09, { n: 1, thisEcx: false, calleeClean: false }); // 5e420f: call 0x945a09
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5e4214: add esp, 4
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 5e4217: xor eax, eax
        R.edi = (R.pop()) | 0; // 5e4219: pop edi
        R.esi = (R.pop()) | 0; // 5e421a: pop esi
        R.ebp = (R.pop()) | 0; // 5e421b: pop ebp
        R.ebx = (R.pop()) | 0; // 5e421c: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x30, 32)) | 0; // 5e421d: add esp, 0x30
        return R.ret(0); // 5e4220: ret 
      case 0x5e4221:
        R.edx = (R.m.u32(((0xae316c) | 0) >>> 0)) | 0; // 5e4221: mov edx, dword ptr [0xae316c]
        R.eax = (R.m.u32(((R.esp + 0x34) | 0) >>> 0)) | 0; // 5e4227: mov eax, dword ptr [esp + 0x34]
        R.sub((R.eax >>> 0), (R.edx >>> 0), 32); // 5e422b: cmp eax, edx
        if (R.zf) { pc = 0x5e4297; continue; } // 5e422d: je 0x5e4297
        pc = 0x5e422f; continue;
      case 0x5e422f:
        R.ecx = (R.m.u32(((R.ebx + 0x4) | 0) >>> 0)) | 0; // 5e422f: mov ecx, dword ptr [ebx + 4]
        R.eax = (R.m.u32(((R.ebx + 0xc) | 0) >>> 0)) | 0; // 5e4232: mov eax, dword ptr [ebx + 0xc]
        { const p = BigInt(((R.m.u32(((R.ebx) | 0) >>> 0)) | 0)) * BigInt((((R.ecx >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.ecx = (Number(BigInt.asIntN(32, p))) | 0; } // 5e4235: imul ecx, dword ptr [ebx]
        R.sub((R.edx >>> 0), 0x7e0, 32); // 5e4238: cmp edx, 0x7e0
        if (!R.zf) { pc = 0x5e4275; continue; } // 5e423e: jne 0x5e4275
        pc = 0x5e4240; continue;
      case 0x5e4240:
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 5e4240: test ecx, ecx
        if (R.cLE) { pc = 0x5e4297; continue; } // 5e4242: jle 0x5e4297
        pc = 0x5e4244; continue;
      case 0x5e4244:
        R.edx = ((R.ecx >>> 0)) | 0; // 5e4244: mov edx, ecx
        pc = 0x5e4246; continue;
      case 0x5e4246:
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.eax) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5e4246: mov cx, word ptr [eax]
        R.eax = (R.add((R.eax >>> 0), 0x2, 32)) | 0; // 5e4249: add eax, 2
        R.edi = ((R.ecx >>> 0)) | 0; // 5e424c: mov edi, ecx
        R.ecx = (R.logic((R.ecx >>> 0) & 0x1f, 32)) | 0; // 5e424e: and ecx, 0x1f
        R.edi = (R.logic((R.edi >>> 0) & 0xffe0, 32)) | 0; // 5e4251: and edi, 0xffe0
        R.edi = (R.shl((R.edi >>> 0), 0x1, 32)) | 0; // 5e4257: shl edi, 1
        R.edi = (R.logic((R.edi >>> 0) | (R.ecx >>> 0), 32)) | 0; // 5e4259: or edi, ecx
        R.edx = (R.incdec((R.edx >>> 0), -1, 32)) | 0; // 5e425b: dec edx
        R.m.w16(((R.eax + -0x2) | 0) >>> 0, ((R.edi >>> 0) & 0xffff)); // 5e425c: mov word ptr [eax - 2], di
        if (!R.zf) { pc = 0x5e4246; continue; } // 5e4260: jne 0x5e4246
        pc = 0x5e4262; continue;
      case 0x5e4262:
        R.push((R.esi >>> 0)); // 5e4262: push esi
        R.call(0x945a09, { n: 1, thisEcx: false, calleeClean: false }); // 5e4263: call 0x945a09
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5e4268: add esp, 4
        R.eax = ((R.ebx >>> 0)) | 0; // 5e426b: mov eax, ebx
        R.edi = (R.pop()) | 0; // 5e426d: pop edi
        R.esi = (R.pop()) | 0; // 5e426e: pop esi
        R.ebp = (R.pop()) | 0; // 5e426f: pop ebp
        R.ebx = (R.pop()) | 0; // 5e4270: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x30, 32)) | 0; // 5e4271: add esp, 0x30
        return R.ret(0); // 5e4274: ret 
      case 0x5e4275:
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 5e4275: test ecx, ecx
        if (R.cLE) { pc = 0x5e4297; continue; } // 5e4277: jle 0x5e4297
        pc = 0x5e4279; continue;
      case 0x5e4279:
        R.edx = ((R.ecx >>> 0)) | 0; // 5e4279: mov edx, ecx
        pc = 0x5e427b; continue;
      case 0x5e427b:
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.eax) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5e427b: mov cx, word ptr [eax]
        R.eax = (R.add((R.eax >>> 0), 0x2, 32)) | 0; // 5e427e: add eax, 2
        R.edi = ((R.ecx >>> 0)) | 0; // 5e4281: mov edi, ecx
        R.ecx = (R.logic((R.ecx >>> 0) & 0x1f, 32)) | 0; // 5e4283: and ecx, 0x1f
        R.edi = (R.shr((R.edi >>> 0), 0x1, 32)) | 0; // 5e4286: shr edi, 1
        R.edi = (R.logic((R.edi >>> 0) & 0x7fe0, 32)) | 0; // 5e4288: and edi, 0x7fe0
        R.edi = (R.logic((R.edi >>> 0) | (R.ecx >>> 0), 32)) | 0; // 5e428e: or edi, ecx
        R.edx = (R.incdec((R.edx >>> 0), -1, 32)) | 0; // 5e4290: dec edx
        R.m.w16(((R.eax + -0x2) | 0) >>> 0, ((R.edi >>> 0) & 0xffff)); // 5e4291: mov word ptr [eax - 2], di
        if (!R.zf) { pc = 0x5e427b; continue; } // 5e4295: jne 0x5e427b
        pc = 0x5e4297; continue;
      case 0x5e4297:
        R.push((R.esi >>> 0)); // 5e4297: push esi
        R.call(0x945a09, { n: 1, thisEcx: false, calleeClean: false }); // 5e4298: call 0x945a09
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5e429d: add esp, 4
        R.eax = ((R.ebx >>> 0)) | 0; // 5e42a0: mov eax, ebx
        R.edi = (R.pop()) | 0; // 5e42a2: pop edi
        R.esi = (R.pop()) | 0; // 5e42a3: pop esi
        R.ebp = (R.pop()) | 0; // 5e42a4: pop ebp
        R.ebx = (R.pop()) | 0; // 5e42a5: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x30, 32)) | 0; // 5e42a6: add esp, 0x30
        return R.ret(0); // 5e42a9: ret 
      default: throw new Error(`f_5e40d0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
