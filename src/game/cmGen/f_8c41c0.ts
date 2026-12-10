// 0x8c41c0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 4cf5a0=1tc, 600a50=5, 68d020=0t, 68d040=8t, 68d1b0=0t, 68d1f0=1tc, 8c2f50=1tc, 8c5e40=2tc, 8c8090=2tc, 8de150=4c, 944c94=1
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_8c41c0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x8c41c0;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x8c41c0:
        R.push(0xffffffff); // 8c41c0: push -1
        R.push(0x963c68); // 8c41c2: push 0x963c68
        R.eax = (0) | 0; // 8c41c7: mov eax, dword ptr fs:[0]
        R.push((R.eax >>> 0)); // 8c41cd: push eax
        /* fs */ // 8c41ce: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0x14, 32)) | 0; // 8c41d5: sub esp, 0x14
        R.push((R.ebx >>> 0)); // 8c41d8: push ebx
        R.push((R.ebp >>> 0)); // 8c41d9: push ebp
        R.ebp = ((R.ecx >>> 0)) | 0; // 8c41da: mov ebp, ecx
        R.push((R.esi >>> 0)); // 8c41dc: push esi
        R.push((R.edi >>> 0)); // 8c41dd: push edi
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 8c41de: lea ecx, [esp + 0x14]
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, 0x0); // 8c41e2: mov byte ptr [esp + 0x13], 0
        R.call(0x68d020, { n: 0, thisEcx: true, calleeClean: false }); // 8c41e7: call 0x68d020
        R.eax = (R.m.u32(((R.esp + 0x3c) | 0) >>> 0)) | 0; // 8c41ec: mov eax, dword ptr [esp + 0x3c]
        R.m.w32(((R.esp + 0x2c) | 0) >>> 0, 0x0); // 8c41f0: mov dword ptr [esp + 0x2c], 0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8c41f8: test eax, eax
        if (R.zf) { pc = 0x8c43a1; continue; } // 8c41fa: je 0x8c43a1
        pc = 0x8c4200; continue;
      case 0x8c4200:
        R.eax = (R.m.u32(((R.esp + 0x38) | 0) >>> 0)) | 0; // 8c4200: mov eax, dword ptr [esp + 0x38]
        R.eax = (R.m.u32(((R.eax + 0xc) | 0) >>> 0)) | 0; // 8c4204: mov eax, dword ptr [eax + 0xc]
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 8c4207: lea ecx, [eax + eax*4]
        R.eax = (((R.eax + R.ecx * 2) | 0)) | 0; // 8c420a: lea eax, [eax + ecx*2]
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 8c420d: mov ecx, dword ptr [0xae1050]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 8c4213: lea edx, [eax + eax*4]
        R.eax = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 8c4216: mov eax, dword ptr [0xae23bc]
        R.eax = (((R.eax + R.edx * 2) | 0)) | 0; // 8c421b: lea eax, [eax + edx*2]
        R.push((R.eax >>> 0)); // 8c421e: push eax
        R.call(0x4cf5a0, { n: 1, thisEcx: true, calleeClean: true }); // 8c421f: call 0x4cf5a0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8c4224: test eax, eax
        R.m.w32(((0xae1080) | 0) >>> 0, (R.eax >>> 0)); // 8c4226: mov dword ptr [0xae1080], eax
        if (R.zf) { pc = 0x8c4250; continue; } // 8c422b: je 0x8c4250
        pc = 0x8c422d; continue;
      case 0x8c422d:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x35) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8c422d: mov cl, byte ptr [eax + 0x35]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.logic(((R.ecx >>> 0) & 0xff) & 0x3f, 8)) & 0xff) << 0)) | 0; // 8c4230: and cl, 0x3f
        R.sub(((R.ecx >>> 0) & 0xff), 0x5, 8); // 8c4233: cmp cl, 5
        if (R.zf) { pc = 0x8c4250; continue; } // 8c4236: je 0x8c4250
        pc = 0x8c4238; continue;
      case 0x8c4238:
        R.eax = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 8c4238: mov eax, dword ptr [eax + 4]
        R.ecx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 8c423b: mov ecx, dword ptr [0xae23b4]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 8c4241: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 8c4244: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 8c4247: add edx, eax
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 8c4249: add ecx, eax
        R.ebx = (((R.ecx + R.edx * 4) | 0)) | 0; // 8c424b: lea ebx, [ecx + edx*4]
        pc = 0x8c4252; continue; // 8c424e: jmp 0x8c4252
      case 0x8c4250:
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 8c4250: xor ebx, ebx
        pc = 0x8c4252; continue;
      case 0x8c4252:
        R.edx = (R.m.u32(((R.esp + 0x38) | 0) >>> 0)) | 0; // 8c4252: mov edx, dword ptr [esp + 0x38]
        R.eax = (R.m.u32(((R.edx + 0x4) | 0) >>> 0)) | 0; // 8c4256: mov eax, dword ptr [edx + 4]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8c4259: test eax, eax
        if (R.zf) { pc = 0x8c44b8; continue; } // 8c425b: je 0x8c44b8
        pc = 0x8c4261; continue;
      case 0x8c4261:
        R.ecx = (R.m.u32(((R.eax + 0x2) | 0) >>> 0)) | 0; // 8c4261: mov ecx, dword ptr [eax + 2]
        R.m.w32(((R.eax + 0xa) | 0) >>> 0, (R.ecx >>> 0)); // 8c4264: mov dword ptr [eax + 0xa], ecx
        R.edx = (R.m.u32(((R.esp + 0x38) | 0) >>> 0)) | 0; // 8c4267: mov edx, dword ptr [esp + 0x38]
        R.ecx = (R.m.u32(((R.edx + 0x4) | 0) >>> 0)) | 0; // 8c426b: mov ecx, dword ptr [edx + 4]
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 8c426e: call 0x68d1b0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8c4273: test eax, eax
        if (R.zf) { pc = 0x8c436c; continue; } // 8c4275: je 0x8c436c
        pc = 0x8c427b; continue;
      case 0x8c427b:
        R.esi = (R.m.u32(((R.esp + 0x34) | 0) >>> 0)) | 0; // 8c427b: mov esi, dword ptr [esp + 0x34]
        pc = 0x8c427f; continue;
      case 0x8c427f:
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 8c427f: mov ecx, dword ptr [esi]
        R.edx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 8c4281: mov edx, dword ptr [eax]
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 8c4283: cmp ecx, edx
        if (R.zf) { pc = 0x8c429c; continue; } // 8c4285: je 0x8c429c
        pc = 0x8c4287; continue;
      case 0x8c4287:
        R.edx = (R.m.u32(((R.esp + 0x38) | 0) >>> 0)) | 0; // 8c4287: mov edx, dword ptr [esp + 0x38]
        R.ecx = (R.m.u32(((R.edx + 0x4) | 0) >>> 0)) | 0; // 8c428b: mov ecx, dword ptr [edx + 4]
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 8c428e: call 0x68d1b0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8c4293: test eax, eax
        if (!R.zf) { pc = 0x8c427f; continue; } // 8c4295: jne 0x8c427f
        pc = 0x8c4297; continue;
      case 0x8c4297:
        pc = 0x8c436c; continue; // 8c4297: jmp 0x8c436c
      case 0x8c429c:
        R.push((R.eax >>> 0)); // 8c429c: push eax
        R.eax = (R.m.u32(((R.esp + 0x3c) | 0) >>> 0)) | 0; // 8c429d: mov eax, dword ptr [esp + 0x3c]
        R.ecx = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 8c42a1: mov ecx, dword ptr [eax + 4]
        R.call(0x68d1f0, { n: 1, thisEcx: true, calleeClean: true }); // 8c42a4: call 0x68d1f0
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 8c42a9: mov ecx, dword ptr [esi]
        R.edx = (R.m.u32(((R.ebp + 0x86e) | 0) >>> 0)) | 0; // 8c42ab: mov edx, dword ptr [ebp + 0x86e]
        R.eax = (((R.edx + R.ecx * 8 + 0x2) | 0)) | 0; // 8c42b1: lea eax, [edx + ecx*8 + 2]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edx + R.ecx * 8 + 0x2) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8c42b5: mov dl, byte ptr [edx + ecx*8 + 2]
        R.edx = ((R.edx & 0xffffff00) | (((R.incdec(((R.edx >>> 0) & 0xff), -1, 8)) & 0xff) << 0)) | 0; // 8c42b9: dec dl
        R.m.w8(((R.eax) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 8c42bb: mov byte ptr [eax], dl
        R.eax = (R.m.u32(((R.esp + 0x38) | 0) >>> 0)) | 0; // 8c42bd: mov eax, dword ptr [esp + 0x38]
        R.edi = (R.m.u32(((R.esi + 0x52) | 0) >>> 0)) | 0; // 8c42c1: mov edi, dword ptr [esi + 0x52]
        R.ecx = (R.m.u32(((R.eax + 0x1b) | 0) >>> 0)) | 0; // 8c42c4: mov ecx, dword ptr [eax + 0x1b]
        R.edi = (R.add((R.edi >>> 0), (R.ecx >>> 0), 32)) | 0; // 8c42c7: add edi, ecx
        R.ecx = (R.m.u32(((R.esp + 0x40) | 0) >>> 0)) | 0; // 8c42c9: mov ecx, dword ptr [esp + 0x40]
        R.push((R.ecx >>> 0)); // 8c42cd: push ecx
        R.push((R.edi >>> 0)); // 8c42ce: push edi
        R.push((R.esi >>> 0)); // 8c42cf: push esi
        R.push((R.eax >>> 0)); // 8c42d0: push eax
        R.ecx = ((R.ebp >>> 0)) | 0; // 8c42d1: mov ecx, ebp
        R.call(0x8de150, { n: 4, thisEcx: false, calleeClean: true }); // 8c42d3: call 0x8de150
        R.logic((R.ebx >>> 0) & (R.ebx >>> 0), 32); // 8c42d8: test ebx, ebx
        if (R.zf) { pc = 0x8c4359; continue; } // 8c42da: je 0x8c4359
        pc = 0x8c42dc; continue;
      case 0x8c42dc:
        R.push(0x0); // 8c42dc: push 0
        R.push(0x0); // 8c42de: push 0
        R.push(0x1); // 8c42e0: push 1
        R.push(0x0); // 8c42e2: push 0
        R.push((R.ebx >>> 0)); // 8c42e4: push ebx
        R.call(0x600a50, { n: 5, thisEcx: false, calleeClean: false }); // 8c42e5: call 0x600a50
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 8c42ea: add esp, 0x14
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8c42ed: test eax, eax
        if (!R.zf) { pc = 0x8c4359; continue; } // 8c42ef: jne 0x8c4359
        pc = 0x8c42f1; continue;
      case 0x8c42f1:
        R.edx = (((R.esp + 0x38) | 0)) | 0; // 8c42f1: lea edx, [esp + 0x38]
        R.push(0x1); // 8c42f5: push 1
        R.push((R.edx >>> 0)); // 8c42f7: push edx
        R.ecx = ((R.ebp >>> 0)) | 0; // 8c42f8: mov ecx, ebp
        R.call(0x8c8090, { n: 2, thisEcx: true, calleeClean: true }); // 8c42fa: call 0x8c8090
        R.ecx = (R.m.u32(((R.esp + 0x38) | 0) >>> 0)) | 0; // 8c42ff: mov ecx, dword ptr [esp + 0x38]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ecx + 0x2c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8c4303: mov al, byte ptr [ecx + 0x2c]
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 8c4306: cmp al, 2
        if (R.zf) { pc = 0x8c431e; continue; } // 8c4308: je 0x8c431e
        pc = 0x8c430a; continue;
      case 0x8c430a:
        R.sub(((R.eax >>> 0) & 0xff), 0x3, 8); // 8c430a: cmp al, 3
        if (R.zf) { pc = 0x8c431e; continue; } // 8c430c: je 0x8c431e
        pc = 0x8c430e; continue;
      case 0x8c430e:
        R.sub(((R.eax >>> 0) & 0xff), 0x14, 8); // 8c430e: cmp al, 0x14
        if (R.zf) { pc = 0x8c431e; continue; } // 8c4310: je 0x8c431e
        pc = 0x8c4312; continue;
      case 0x8c4312:
        R.sub(((R.eax >>> 0) & 0xff), 0xf, 8); // 8c4312: cmp al, 0xf
        if (R.zf) { pc = 0x8c4322; continue; } // 8c4314: je 0x8c4322
        pc = 0x8c4316; continue;
      case 0x8c4316:
        R.sub(((R.eax >>> 0) & 0xff), 0x10, 8); // 8c4316: cmp al, 0x10
        if (R.zf) { pc = 0x8c431e; continue; } // 8c4318: je 0x8c431e
        pc = 0x8c431a; continue;
      case 0x8c431a:
        R.sub(((R.eax >>> 0) & 0xff), 0x4, 8); // 8c431a: cmp al, 4
        if (!R.zf) { pc = 0x8c435d; continue; } // 8c431c: jne 0x8c435d
        pc = 0x8c431e; continue;
      case 0x8c431e:
        R.sub(((R.eax >>> 0) & 0xff), 0xf, 8); // 8c431e: cmp al, 0xf
        if (!R.zf) { pc = 0x8c4328; continue; } // 8c4320: jne 0x8c4328
        pc = 0x8c4322; continue;
      case 0x8c4322:
        R.sub(R.m.u8(((R.ecx + 0x2e) | 0) >>> 0), 0x3, 8); // 8c4322: cmp byte ptr [ecx + 0x2e], 3
        if (R.cf) { pc = 0x8c435d; continue; } // 8c4326: jb 0x8c435d
        pc = 0x8c4328; continue;
      case 0x8c4328:
        R.esi = (R.m.u32(((R.ecx + 0x4) | 0) >>> 0)) | 0; // 8c4328: mov esi, dword ptr [ecx + 4]
        R.sub(R.m.u16(((R.esi) | 0) >>> 0), 0x0, 16); // 8c432b: cmp word ptr [esi], 0
        if (!R.zf) { pc = 0x8c44b8; continue; } // 8c432f: jne 0x8c44b8
        pc = 0x8c4335; continue;
      case 0x8c4335:
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 8c4335: test esi, esi
        if (R.zf) { pc = 0x8c434d; continue; } // 8c4337: je 0x8c434d
        pc = 0x8c4339; continue;
      case 0x8c4339:
        R.ecx = ((R.esi >>> 0)) | 0; // 8c4339: mov ecx, esi
        R.call(0x68d040, { n: 0, thisEcx: true, calleeClean: false }); // 8c433b: call 0x68d040
        R.push((R.esi >>> 0)); // 8c4340: push esi
        R.call(0x944c94, { n: 1, thisEcx: false, calleeClean: false }); // 8c4341: call 0x944c94
        R.ecx = (R.m.u32(((R.esp + 0x3c) | 0) >>> 0)) | 0; // 8c4346: mov ecx, dword ptr [esp + 0x3c]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 8c434a: add esp, 4
        pc = 0x8c434d; continue;
      case 0x8c434d:
        R.m.w32(((R.ecx + 0x4) | 0) >>> 0, 0x0); // 8c434d: mov dword ptr [ecx + 4], 0
        pc = 0x8c44b8; continue; // 8c4354: jmp 0x8c44b8
      case 0x8c4359:
        R.ecx = (R.m.u32(((R.esp + 0x38) | 0) >>> 0)) | 0; // 8c4359: mov ecx, dword ptr [esp + 0x38]
        pc = 0x8c435d; continue;
      case 0x8c435d:
        R.m.w32(((R.ecx + 0x1b) | 0) >>> 0, (R.edi >>> 0)); // 8c435d: mov dword ptr [ecx + 0x1b], edi
        R.eax = (R.m.u32(((R.esp + 0x38) | 0) >>> 0)) | 0; // 8c4360: mov eax, dword ptr [esp + 0x38]
        R.push((R.eax >>> 0)); // 8c4364: push eax
        R.ecx = ((R.ebp >>> 0)) | 0; // 8c4365: mov ecx, ebp
        R.call(0x8c2f50, { n: 1, thisEcx: true, calleeClean: true }); // 8c4367: call 0x8c2f50
        pc = 0x8c436c; continue;
      case 0x8c436c:
        R.ecx = (R.m.u32(((R.esp + 0x38) | 0) >>> 0)) | 0; // 8c436c: mov ecx, dword ptr [esp + 0x38]
        R.esi = (R.m.u32(((R.ecx + 0x4) | 0) >>> 0)) | 0; // 8c4370: mov esi, dword ptr [ecx + 4]
        R.sub(R.m.u16(((R.esi) | 0) >>> 0), 0x0, 16); // 8c4373: cmp word ptr [esi], 0
        if (!R.zf) { pc = 0x8c44b8; continue; } // 8c4377: jne 0x8c44b8
        pc = 0x8c437d; continue;
      case 0x8c437d:
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 8c437d: test esi, esi
        if (R.zf) { pc = 0x8c4391; continue; } // 8c437f: je 0x8c4391
        pc = 0x8c4381; continue;
      case 0x8c4381:
        R.ecx = ((R.esi >>> 0)) | 0; // 8c4381: mov ecx, esi
        R.call(0x68d040, { n: 0, thisEcx: true, calleeClean: false }); // 8c4383: call 0x68d040
        R.push((R.esi >>> 0)); // 8c4388: push esi
        R.call(0x944c94, { n: 1, thisEcx: false, calleeClean: false }); // 8c4389: call 0x944c94
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 8c438e: add esp, 4
        pc = 0x8c4391; continue;
      case 0x8c4391:
        R.edx = (R.m.u32(((R.esp + 0x38) | 0) >>> 0)) | 0; // 8c4391: mov edx, dword ptr [esp + 0x38]
        R.m.w32(((R.edx + 0x4) | 0) >>> 0, 0x0); // 8c4395: mov dword ptr [edx + 4], 0
        pc = 0x8c44b8; continue; // 8c439c: jmp 0x8c44b8
      case 0x8c43a1:
        R.ebx = (R.m.u32(((R.esp + 0x34) | 0) >>> 0)) | 0; // 8c43a1: mov ebx, dword ptr [esp + 0x34]
        R.ecx = (R.m.u32(((R.ebp + 0x86e) | 0) >>> 0)) | 0; // 8c43a5: mov ecx, dword ptr [ebp + 0x86e]
        R.eax = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 8c43ab: mov eax, dword ptr [ebx]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ecx + R.eax * 8 + 0x2) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8c43ad: mov dl, byte ptr [ecx + eax*8 + 2]
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 8c43b1: test dl, dl
        if (R.zf) { pc = 0x8c44b8; continue; } // 8c43b3: je 0x8c44b8
        pc = 0x8c43b9; continue;
      case 0x8c43b9:
        R.eax = (R.m.u32(((R.esp + 0x38) | 0) >>> 0)) | 0; // 8c43b9: mov eax, dword ptr [esp + 0x38]
        R.edx = (((R.esp + 0x14) | 0)) | 0; // 8c43bd: lea edx, [esp + 0x14]
        R.push((R.edx >>> 0)); // 8c43c1: push edx
        R.eax = (R.m.u32(((R.eax + 0xc) | 0) >>> 0)) | 0; // 8c43c2: mov eax, dword ptr [eax + 0xc]
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 8c43c5: lea ecx, [eax + eax*4]
        R.eax = (((R.eax + R.ecx * 2) | 0)) | 0; // 8c43c8: lea eax, [eax + ecx*2]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 8c43cb: lea edx, [eax + eax*4]
        R.eax = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 8c43ce: mov eax, dword ptr [0xae23bc]
        R.ecx = (((R.eax + R.edx * 2) | 0)) | 0; // 8c43d3: lea ecx, [eax + edx*2]
        R.push((R.ecx >>> 0)); // 8c43d6: push ecx
        R.ecx = ((R.ebp >>> 0)) | 0; // 8c43d7: mov ecx, ebp
        R.call(0x8c5e40, { n: 2, thisEcx: true, calleeClean: true }); // 8c43d9: call 0x8c5e40
        R.edx = (R.m.u32(((R.esp + 0x16) | 0) >>> 0)) | 0; // 8c43de: mov edx, dword ptr [esp + 0x16]
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 8c43e2: lea ecx, [esp + 0x14]
        R.m.w32(((R.esp + 0x1e) | 0) >>> 0, (R.edx >>> 0)); // 8c43e6: mov dword ptr [esp + 0x1e], edx
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 8c43ea: call 0x68d1b0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8c43ef: test eax, eax
        if (R.zf) { pc = 0x8c44b8; continue; } // 8c43f1: je 0x8c44b8
        pc = 0x8c43f7; continue;
      case 0x8c43f7:
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 8c43f7: mov eax, dword ptr [eax]
        R.ecx = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 8c43f9: mov ecx, dword ptr [ebp]
        R.esi = (R.m.u32(((R.ecx + R.eax * 4) | 0) >>> 0)) | 0; // 8c43fc: mov esi, dword ptr [ecx + eax*4]
        R.eax = (R.m.u32(((R.esp + 0x38) | 0) >>> 0)) | 0; // 8c43ff: mov eax, dword ptr [esp + 0x38]
        R.sub((R.esi >>> 0), (R.eax >>> 0), 32); // 8c4403: cmp esi, eax
        if (R.zf) { pc = 0x8c44a7; continue; } // 8c4405: je 0x8c44a7
        pc = 0x8c440b; continue;
      case 0x8c440b:
        R.eax = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 8c440b: mov eax, dword ptr [esi + 4]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8c440e: test eax, eax
        if (R.zf) { pc = 0x8c4480; continue; } // 8c4410: je 0x8c4480
        pc = 0x8c4412; continue;
      case 0x8c4412:
        R.edx = (R.m.u32(((R.eax + 0x2) | 0) >>> 0)) | 0; // 8c4412: mov edx, dword ptr [eax + 2]
        R.m.w32(((R.eax + 0xa) | 0) >>> 0, (R.edx >>> 0)); // 8c4415: mov dword ptr [eax + 0xa], edx
        R.ecx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 8c4418: mov ecx, dword ptr [esi + 4]
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 8c441b: call 0x68d1b0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8c4420: test eax, eax
        if (R.zf) { pc = 0x8c445c; continue; } // 8c4422: je 0x8c445c
        pc = 0x8c4424; continue;
      case 0x8c4424:
        R.ecx = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 8c4424: mov ecx, dword ptr [ebx]
        R.edx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 8c4426: mov edx, dword ptr [eax]
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 8c4428: cmp ecx, edx
        if (R.zf) { pc = 0x8c443a; continue; } // 8c442a: je 0x8c443a
        pc = 0x8c442c; continue;
      case 0x8c442c:
        R.ecx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 8c442c: mov ecx, dword ptr [esi + 4]
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 8c442f: call 0x68d1b0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8c4434: test eax, eax
        if (!R.zf) { pc = 0x8c4424; continue; } // 8c4436: jne 0x8c4424
        pc = 0x8c4438; continue;
      case 0x8c4438:
        pc = 0x8c445c; continue; // 8c4438: jmp 0x8c445c
      case 0x8c443a:
        R.ecx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 8c443a: mov ecx, dword ptr [esi + 4]
        R.push((R.eax >>> 0)); // 8c443d: push eax
        R.m.w8(((R.esp + 0x17) | 0) >>> 0, 0x1); // 8c443e: mov byte ptr [esp + 0x17], 1
        R.call(0x68d1f0, { n: 1, thisEcx: true, calleeClean: true }); // 8c4443: call 0x68d1f0
        R.edx = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 8c4448: mov edx, dword ptr [ebx]
        R.eax = (R.m.u32(((R.ebp + 0x86e) | 0) >>> 0)) | 0; // 8c444a: mov eax, dword ptr [ebp + 0x86e]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + R.edx * 8 + 0x2) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8c4450: mov cl, byte ptr [eax + edx*8 + 2]
        R.eax = (((R.eax + R.edx * 8 + 0x2) | 0)) | 0; // 8c4454: lea eax, [eax + edx*8 + 2]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.incdec(((R.ecx >>> 0) & 0xff), -1, 8)) & 0xff) << 0)) | 0; // 8c4458: dec cl
        R.m.w8(((R.eax) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 8c445a: mov byte ptr [eax], cl
        pc = 0x8c445c; continue;
      case 0x8c445c:
        R.edi = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 8c445c: mov edi, dword ptr [esi + 4]
        R.sub(R.m.u16(((R.edi) | 0) >>> 0), 0x0, 16); // 8c445f: cmp word ptr [edi], 0
        if (!R.zf) { pc = 0x8c4480; continue; } // 8c4463: jne 0x8c4480
        pc = 0x8c4465; continue;
      case 0x8c4465:
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 8c4465: test edi, edi
        if (R.zf) { pc = 0x8c4479; continue; } // 8c4467: je 0x8c4479
        pc = 0x8c4469; continue;
      case 0x8c4469:
        R.ecx = ((R.edi >>> 0)) | 0; // 8c4469: mov ecx, edi
        R.call(0x68d040, { n: 0, thisEcx: true, calleeClean: false }); // 8c446b: call 0x68d040
        R.push((R.edi >>> 0)); // 8c4470: push edi
        R.call(0x944c94, { n: 1, thisEcx: false, calleeClean: false }); // 8c4471: call 0x944c94
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 8c4476: add esp, 4
        pc = 0x8c4479; continue;
      case 0x8c4479:
        R.m.w32(((R.esi + 0x4) | 0) >>> 0, 0x0); // 8c4479: mov dword ptr [esi + 4], 0
        pc = 0x8c4480; continue;
      case 0x8c4480:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8c4480: mov al, byte ptr [esp + 0x13]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 8c4484: test al, al
        if (R.zf) { pc = 0x8c44a7; continue; } // 8c4486: je 0x8c44a7
        pc = 0x8c4488; continue;
      case 0x8c4488:
        R.edi = (R.m.u32(((R.ebx + 0x52) | 0) >>> 0)) | 0; // 8c4488: mov edi, dword ptr [ebx + 0x52]
        R.edx = (R.m.u32(((R.esi + 0x1b) | 0) >>> 0)) | 0; // 8c448b: mov edx, dword ptr [esi + 0x1b]
        R.edi = (R.add((R.edi >>> 0), (R.edx >>> 0), 32)) | 0; // 8c448e: add edi, edx
        R.push(0x0); // 8c4490: push 0
        R.push((R.edi >>> 0)); // 8c4492: push edi
        R.push((R.ebx >>> 0)); // 8c4493: push ebx
        R.push((R.esi >>> 0)); // 8c4494: push esi
        R.ecx = ((R.ebp >>> 0)) | 0; // 8c4495: mov ecx, ebp
        R.call(0x8de150, { n: 4, thisEcx: false, calleeClean: true }); // 8c4497: call 0x8de150
        R.push((R.esi >>> 0)); // 8c449c: push esi
        R.ecx = ((R.ebp >>> 0)) | 0; // 8c449d: mov ecx, ebp
        R.m.w32(((R.esi + 0x1b) | 0) >>> 0, (R.edi >>> 0)); // 8c449f: mov dword ptr [esi + 0x1b], edi
        R.call(0x8c2f50, { n: 1, thisEcx: true, calleeClean: true }); // 8c44a2: call 0x8c2f50
        pc = 0x8c44a7; continue;
      case 0x8c44a7:
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 8c44a7: lea ecx, [esp + 0x14]
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 8c44ab: call 0x68d1b0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8c44b0: test eax, eax
        if (!R.zf) { pc = 0x8c43f7; continue; } // 8c44b2: jne 0x8c43f7
        pc = 0x8c44b8; continue;
      case 0x8c44b8:
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 8c44b8: lea ecx, [esp + 0x14]
        R.m.w32(((R.esp + 0x2c) | 0) >>> 0, 0xffffffff); // 8c44bc: mov dword ptr [esp + 0x2c], 0xffffffff
        R.call(0x68d040, { n: 8, thisEcx: true, calleeClean: false }); // 8c44c4: call 0x68d040
        R.ecx = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 8c44c9: mov ecx, dword ptr [esp + 0x24]
        R.edi = (R.pop()) | 0; // 8c44cd: pop edi
        R.esi = (R.pop()) | 0; // 8c44ce: pop esi
        R.ebp = (R.pop()) | 0; // 8c44cf: pop ebp
        R.ebx = (R.pop()) | 0; // 8c44d0: pop ebx
        /* fs */ // 8c44d1: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x20, 32)) | 0; // 8c44d8: add esp, 0x20
        return R.ret(4); // 8c44db: ret 0x10
      default: throw new Error(`f_8c41c0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
