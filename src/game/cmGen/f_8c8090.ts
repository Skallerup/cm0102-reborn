// 0x8c8090 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 4cf5a0=1tc, 4d1600=6tc, 53ca90=1, 54a110=0t, 5b7d20=1, 5e8290=9, 5fd210=1c, 5fea50=2c, 600a50=5, 68d1b0=0t, 840d80=6tc, 843800=4tc, 8be9d0=3tc, 8bf680=3tc, 8bfa30=3tc, 8c0080=2tc, 8c6220=3tc, 8c8740=5c, 8c8860=6tc, 8c8fd0=5c, 8cd240=3c, 8e5710=0t, 8e7a70=4tc, 8e7b50=5tc, 90d130=0, 944c94=1, 944c9f=0, 944cff=5t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_8c8090(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x8c8090;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x8c8090:
        R.push(0xffffffff); // 8c8090: push -1
        R.push(0x963dab); // 8c8092: push 0x963dab
        R.eax = (0) | 0; // 8c8097: mov eax, dword ptr fs:[0]
        R.push((R.eax >>> 0)); // 8c809d: push eax
        /* fs */ // 8c809e: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0x274, 32)) | 0; // 8c80a5: sub esp, 0x274
        R.push((R.ebx >>> 0)); // 8c80ab: push ebx
        R.push((R.ebp >>> 0)); // 8c80ac: push ebp
        R.push((R.esi >>> 0)); // 8c80ad: push esi
        R.ebx = ((R.ecx >>> 0)) | 0; // 8c80ae: mov ebx, ecx
        R.esi = (R.logic((R.esi >>> 0) ^ (R.esi >>> 0), 32)) | 0; // 8c80b0: xor esi, esi
        R.push((R.edi >>> 0)); // 8c80b2: push edi
        R.ecx = (((R.esp + 0x73) | 0)) | 0; // 8c80b3: lea ecx, [esp + 0x73]
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.ebx >>> 0)); // 8c80b7: mov dword ptr [esp + 0x1c], ebx
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, 0xff); // 8c80bb: mov byte ptr [esp + 0x13], 0xff
        R.m.w32(((R.esp + 0x40) | 0) >>> 0, (R.esi >>> 0)); // 8c80c0: mov dword ptr [esp + 0x40], esi
        R.call(0x54a110, { n: 0, thisEcx: true, calleeClean: false }); // 8c80c4: call 0x54a110
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x7c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8c80c9: mov al, byte ptr [esp + 0x7c]
        R.m.w32(((R.esp + 0x28c) | 0) >>> 0, (R.esi >>> 0)); // 8c80cd: mov dword ptr [esp + 0x28c], esi
        R.esi = (R.m.u32(((R.esp + 0x294) | 0) >>> 0)) | 0; // 8c80d4: mov esi, dword ptr [esp + 0x294]
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) & 0xe4, 8)) & 0xff) << 0)) | 0; // 8c80db: and al, 0xe4
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) | 0x4, 8)) & 0xff) << 0)) | 0; // 8c80dd: or al, 4
        R.m.w32(((R.esp + 0x63) | 0) >>> 0, 0x2710); // 8c80df: mov dword ptr [esp + 0x63], 0x2710
        R.edi = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 8c80e7: mov edi, dword ptr [esi]
        R.m.w8(((R.esp + 0x7c) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 8c80e9: mov byte ptr [esp + 0x7c], al
        R.ebp = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 8c80ed: mov ebp, dword ptr [0xae23b4]
        R.eax = (R.m.u32(((R.edi + 0xc) | 0) >>> 0)) | 0; // 8c80f3: mov eax, dword ptr [edi + 0xc]
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 8c80f6: lea ecx, [eax + eax*4]
        R.eax = (((R.eax + R.ecx * 2) | 0)) | 0; // 8c80f9: lea eax, [eax + ecx*2]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 8c80fc: lea edx, [eax + eax*4]
        R.eax = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 8c80ff: mov eax, dword ptr [0xae23bc]
        R.ecx = (((R.eax + R.edx * 2) | 0)) | 0; // 8c8104: lea ecx, [eax + edx*2]
        R.eax = (R.m.u32(((R.edi + 0x8) | 0) >>> 0)) | 0; // 8c8107: mov eax, dword ptr [edi + 8]
        R.ebp = (R.add((R.ebp >>> 0), (R.eax >>> 0), 32)) | 0; // 8c810a: add ebp, eax
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.ecx >>> 0)); // 8c810c: mov dword ptr [esp + 0x24], ecx
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 8c8110: lea edx, [eax + eax*8]
        R.push((R.ecx >>> 0)); // 8c8113: push ecx
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 8c8114: mov ecx, dword ptr [0xae1050]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 8c811a: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 8c811d: add edx, eax
        R.eax = (((R.ebp + R.edx * 4) | 0)) | 0; // 8c811f: lea eax, [ebp + edx*4]
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.eax >>> 0)); // 8c8123: mov dword ptr [esp + 0x24], eax
        R.call(0x4cf5a0, { n: 1, thisEcx: true, calleeClean: true }); // 8c8127: call 0x4cf5a0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8c812c: test eax, eax
        R.m.w32(((0xae1080) | 0) >>> 0, (R.eax >>> 0)); // 8c812e: mov dword ptr [0xae1080], eax
        if (R.zf) { pc = 0x8c8158; continue; } // 8c8133: je 0x8c8158
        pc = 0x8c8135; continue;
      case 0x8c8135:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x35) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8c8135: mov cl, byte ptr [eax + 0x35]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.logic(((R.ecx >>> 0) & 0xff) & 0x3f, 8)) & 0xff) << 0)) | 0; // 8c8138: and cl, 0x3f
        R.sub(((R.ecx >>> 0) & 0xff), 0x5, 8); // 8c813b: cmp cl, 5
        if (R.zf) { pc = 0x8c8158; continue; } // 8c813e: je 0x8c8158
        pc = 0x8c8140; continue;
      case 0x8c8140:
        R.eax = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 8c8140: mov eax, dword ptr [eax + 4]
        R.ecx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 8c8143: mov ecx, dword ptr [0xae23b4]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 8c8149: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 8c814c: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 8c814f: add edx, eax
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 8c8151: add ecx, eax
        R.ebp = (((R.ecx + R.edx * 4) | 0)) | 0; // 8c8153: lea ebp, [ecx + edx*4]
        pc = 0x8c815a; continue; // 8c8156: jmp 0x8c815a
      case 0x8c8158:
        R.ebp = (R.logic((R.ebp >>> 0) ^ (R.ebp >>> 0), 32)) | 0; // 8c8158: xor ebp, ebp
        pc = 0x8c815a; continue;
      case 0x8c815a:
        R.edx = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 8c815a: mov edx, dword ptr [esp + 0x24]
        R.m.w32(((R.esp + 0x30) | 0) >>> 0, (R.ebp >>> 0)); // 8c815e: mov dword ptr [esp + 0x30], ebp
        R.eax = (R.m.u32(((R.edx + 0x61) | 0) >>> 0)) | 0; // 8c8162: mov eax, dword ptr [edx + 0x61]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8c8165: test eax, eax
        if (!R.zf) { pc = 0x8c817e; continue; } // 8c8167: jne 0x8c817e
        pc = 0x8c8169; continue;
      case 0x8c8169:
        R.push(0x0); // 8c8169: push 0
        R.push(0x1); // 8c816b: push 1
        R.push((R.edi >>> 0)); // 8c816d: push edi
        R.ecx = ((R.ebx >>> 0)) | 0; // 8c816e: mov ecx, ebx
        R.m.w8(((R.edi + 0x2c) | 0) >>> 0, 0x10); // 8c8170: mov byte ptr [edi + 0x2c], 0x10
        R.call(0x8c6220, { n: 3, thisEcx: true, calleeClean: true }); // 8c8174: call 0x8c6220
        pc = 0x8c8724; continue; // 8c8179: jmp 0x8c8724
      case 0x8c817e:
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, 0x0); // 8c817e: mov dword ptr [esp + 0x14], 0
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x1f) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8c8186: mov al, byte ptr [edi + 0x1f]
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 8c8189: cmp al, 1
        R.m.w8(((R.esp + 0x12) | 0) >>> 0, 0x0); // 8c818b: mov byte ptr [esp + 0x12], 0
        if (!R.zf) { pc = 0x8c81b2; continue; } // 8c8190: jne 0x8c81b2
        pc = 0x8c8192; continue;
      case 0x8c8192:
        R.eax = (R.m.u32(((R.esp + 0x298) | 0) >>> 0)) | 0; // 8c8192: mov eax, dword ptr [esp + 0x298]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8c8199: test eax, eax
        if (!R.zf) { pc = 0x8c8724; continue; } // 8c819b: jne 0x8c8724
        pc = 0x8c81a1; continue;
      case 0x8c81a1:
        R.push(0x0); // 8c81a1: push 0
        R.push(0x0); // 8c81a3: push 0
        R.push((R.esi >>> 0)); // 8c81a5: push esi
        R.ecx = ((R.ebx >>> 0)) | 0; // 8c81a6: mov ecx, ebx
        R.call(0x8bfa30, { n: 3, thisEcx: true, calleeClean: true }); // 8c81a8: call 0x8bfa30
        pc = 0x8c8724; continue; // 8c81ad: jmp 0x8c8724
      case 0x8c81b2:
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 8c81b2: mov eax, dword ptr [esi]
        R.push(0x0); // 8c81b4: push 0
        R.push(0x0); // 8c81b6: push 0
        R.push((R.eax >>> 0)); // 8c81b8: push eax
        R.ecx = ((R.ebx >>> 0)) | 0; // 8c81b9: mov ecx, ebx
        R.call(0x8cd240, { n: 3, thisEcx: false, calleeClean: true }); // 8c81bb: call 0x8cd240
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8c81c0: test eax, eax
        if (R.zf) { pc = 0x8c81e2; continue; } // 8c81c2: je 0x8c81e2
        pc = 0x8c81c4; continue;
      case 0x8c81c4:
        R.eax = (R.m.u32(((R.esp + 0x298) | 0) >>> 0)) | 0; // 8c81c4: mov eax, dword ptr [esp + 0x298]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8c81cb: test eax, eax
        if (!R.zf) { pc = 0x8c8724; continue; } // 8c81cd: jne 0x8c8724
        pc = 0x8c81d3; continue;
      case 0x8c81d3:
        R.push(0x0); // 8c81d3: push 0
        R.push((R.esi >>> 0)); // 8c81d5: push esi
        R.ecx = ((R.ebx >>> 0)) | 0; // 8c81d6: mov ecx, ebx
        R.call(0x8c0080, { n: 2, thisEcx: true, calleeClean: true }); // 8c81d8: call 0x8c0080
        pc = 0x8c8724; continue; // 8c81dd: jmp 0x8c8724
      case 0x8c81e2:
        R.logic((R.ebp >>> 0) & (R.ebp >>> 0), 32); // 8c81e2: test ebp, ebp
        if (R.zf) { pc = 0x8c8277; continue; } // 8c81e4: je 0x8c8277
        pc = 0x8c81ea; continue;
      case 0x8c81ea:
        R.push(0x0); // 8c81ea: push 0
        R.push(0x0); // 8c81ec: push 0
        R.push(0x1); // 8c81ee: push 1
        R.push(0x1); // 8c81f0: push 1
        R.push((R.ebp >>> 0)); // 8c81f2: push ebp
        R.call(0x600a50, { n: 5, thisEcx: false, calleeClean: false }); // 8c81f3: call 0x600a50
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 8c81f8: add esp, 0x14
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8c81fb: test eax, eax
        if (R.zf) { pc = 0x8c8277; continue; } // 8c81fd: je 0x8c8277
        pc = 0x8c81ff; continue;
      case 0x8c81ff:
        R.push((R.ebp >>> 0)); // 8c81ff: push ebp
        R.call(0x53ca90, { n: 1, thisEcx: false, calleeClean: false }); // 8c8200: call 0x53ca90
        R.ecx = (R.m.u32(((0xb63c98) | 0) >>> 0)) | 0; // 8c8205: mov ecx, dword ptr [0xb63c98]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 8c820b: add esp, 4
        R.push((R.eax >>> 0)); // 8c820e: push eax
        R.call(0x5fd210, { n: 1, thisEcx: false, calleeClean: true }); // 8c820f: call 0x5fd210
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8c8214: test eax, eax
        if (R.zf) { pc = 0x8c8277; continue; } // 8c8216: je 0x8c8277
        pc = 0x8c8218; continue;
      case 0x8c8218:
        R.push((R.ebp >>> 0)); // 8c8218: push ebp
        R.call(0x53ca90, { n: 1, thisEcx: false, calleeClean: false }); // 8c8219: call 0x53ca90
        R.ecx = (R.m.u32(((0xb63c98) | 0) >>> 0)) | 0; // 8c821e: mov ecx, dword ptr [0xb63c98]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 8c8224: add esp, 4
        R.push((R.eax >>> 0)); // 8c8227: push eax
        R.push(0x0); // 8c8228: push 0
        R.call(0x5fea50, { n: 2, thisEcx: false, calleeClean: true }); // 8c822a: call 0x5fea50
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 8c822f: test al, al
        if (R.zf) { pc = 0x8c824b; continue; } // 8c8231: je 0x8c824b
        pc = 0x8c8233; continue;
      case 0x8c8233:
        R.eax = (R.m.u32(((R.edi + 0x4) | 0) >>> 0)) | 0; // 8c8233: mov eax, dword ptr [edi + 4]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8c8236: test eax, eax
        if (R.zf) { pc = 0x8c824b; continue; } // 8c8238: je 0x8c824b
        pc = 0x8c823a; continue;
      case 0x8c823a:
        R.push(0x0); // 8c823a: push 0
        R.push(0x0); // 8c823c: push 0
        R.push((R.esi >>> 0)); // 8c823e: push esi
        R.ecx = ((R.ebx >>> 0)) | 0; // 8c823f: mov ecx, ebx
        R.call(0x8bf680, { n: 3, thisEcx: true, calleeClean: true }); // 8c8241: call 0x8bf680
        pc = 0x8c8724; continue; // 8c8246: jmp 0x8c8724
      case 0x8c824b:
        R.push((R.ebp >>> 0)); // 8c824b: push ebp
        R.call(0x53ca90, { n: 1, thisEcx: false, calleeClean: false }); // 8c824c: call 0x53ca90
        R.ecx = (R.m.u32(((0xb63c98) | 0) >>> 0)) | 0; // 8c8251: mov ecx, dword ptr [0xb63c98]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 8c8257: add esp, 4
        R.push((R.eax >>> 0)); // 8c825a: push eax
        R.push(0x0); // 8c825b: push 0
        R.call(0x5fea50, { n: 2, thisEcx: false, calleeClean: true }); // 8c825d: call 0x5fea50
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 8c8262: cmp al, 1
        if (!R.zf) { pc = 0x8c8277; continue; } // 8c8264: jne 0x8c8277
        pc = 0x8c8266; continue;
      case 0x8c8266:
        R.push(0x0); // 8c8266: push 0
        R.push(0x0); // 8c8268: push 0
        R.push((R.esi >>> 0)); // 8c826a: push esi
        R.ecx = ((R.ebx >>> 0)) | 0; // 8c826b: mov ecx, ebx
        R.call(0x8bf680, { n: 3, thisEcx: true, calleeClean: true }); // 8c826d: call 0x8bf680
        pc = 0x8c8724; continue; // 8c8272: jmp 0x8c8724
      case 0x8c8277:
        R.edx = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 8c8277: mov edx, dword ptr [esp + 0x24]
        R.eax = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 8c827b: mov eax, dword ptr [esp + 0x20]
        R.push(0x1); // 8c827f: push 1
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 8c8281: lea ecx, [esp + 0x18]
        R.push(0x1); // 8c8285: push 1
        R.push((R.ecx >>> 0)); // 8c8287: push ecx
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 8c8288: mov ecx, dword ptr [0xae1050]
        R.push((R.edx >>> 0)); // 8c828e: push edx
        R.push((R.eax >>> 0)); // 8c828f: push eax
        R.push((R.ebp >>> 0)); // 8c8290: push ebp
        R.call(0x4d1600, { n: 6, thisEcx: true, calleeClean: true }); // 8c8291: call 0x4d1600
        R.esi = ((R.eax >>> 0)) | 0; // 8c8296: mov esi, eax
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 8c8298: mov eax, dword ptr [edi]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8c829a: test eax, eax
        R.m.w32(((R.esp + 0x38) | 0) >>> 0, (R.esi >>> 0)); // 8c829c: mov dword ptr [esp + 0x38], esi
        if (R.zf) { pc = 0x8c8318; continue; } // 8c82a0: je 0x8c8318
        pc = 0x8c82a2; continue;
      case 0x8c82a2:
        R.ecx = (R.m.u32(((R.esp + 0x298) | 0) >>> 0)) | 0; // 8c82a2: mov ecx, dword ptr [esp + 0x298]
        R.ebp = (R.logic((R.ebp >>> 0) ^ (R.ebp >>> 0), 32)) | 0; // 8c82a9: xor ebp, ebp
        R.sub((R.ecx >>> 0), (R.ebp >>> 0), 32); // 8c82ab: cmp ecx, ebp
        if (!R.zf) { pc = 0x8c8318; continue; } // 8c82ad: jne 0x8c8318
        pc = 0x8c82af; continue;
      case 0x8c82af:
        R.ecx = (R.m.u32(((R.eax + 0x2) | 0) >>> 0)) | 0; // 8c82af: mov ecx, dword ptr [eax + 2]
        R.m.w32(((R.eax + 0xa) | 0) >>> 0, (R.ecx >>> 0)); // 8c82b2: mov dword ptr [eax + 0xa], ecx
        R.ecx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 8c82b5: mov ecx, dword ptr [edi]
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 8c82b7: call 0x68d1b0
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 8c82bc: cmp eax, ebp
        if (R.zf) { pc = 0x8c8318; continue; } // 8c82be: je 0x8c8318
        pc = 0x8c82c0; continue;
      case 0x8c82c0:
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 8c82c0: mov eax, dword ptr [eax]
        R.edx = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 8c82c2: mov edx, dword ptr [ebx]
        R.ecx = (R.m.u32(((R.edx + R.eax * 4) | 0) >>> 0)) | 0; // 8c82c4: mov ecx, dword ptr [edx + eax*4]
        R.edx = (R.m.u32(((R.edi + 0x20) | 0) >>> 0)) | 0; // 8c82c7: mov edx, dword ptr [edi + 0x20]
        R.sub((R.eax >>> 0), (R.edx >>> 0), 32); // 8c82ca: cmp eax, edx
        if (R.zf) { pc = 0x8c8309; continue; } // 8c82cc: je 0x8c8309
        pc = 0x8c82ce; continue;
      case 0x8c82ce:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ecx + 0x2c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8c82ce: mov al, byte ptr [ecx + 0x2c]
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 8c82d1: cmp al, 2
        if (R.zf) { pc = 0x8c82e9; continue; } // 8c82d3: je 0x8c82e9
        pc = 0x8c82d5; continue;
      case 0x8c82d5:
        R.sub(((R.eax >>> 0) & 0xff), 0x3, 8); // 8c82d5: cmp al, 3
        if (R.zf) { pc = 0x8c82e9; continue; } // 8c82d7: je 0x8c82e9
        pc = 0x8c82d9; continue;
      case 0x8c82d9:
        R.sub(((R.eax >>> 0) & 0xff), 0x14, 8); // 8c82d9: cmp al, 0x14
        if (R.zf) { pc = 0x8c82e9; continue; } // 8c82db: je 0x8c82e9
        pc = 0x8c82dd; continue;
      case 0x8c82dd:
        R.sub(((R.eax >>> 0) & 0xff), 0xf, 8); // 8c82dd: cmp al, 0xf
        if (R.zf) { pc = 0x8c82ed; continue; } // 8c82df: je 0x8c82ed
        pc = 0x8c82e1; continue;
      case 0x8c82e1:
        R.sub(((R.eax >>> 0) & 0xff), 0x10, 8); // 8c82e1: cmp al, 0x10
        if (R.zf) { pc = 0x8c82e9; continue; } // 8c82e3: je 0x8c82e9
        pc = 0x8c82e5; continue;
      case 0x8c82e5:
        R.sub(((R.eax >>> 0) & 0xff), 0x4, 8); // 8c82e5: cmp al, 4
        if (!R.zf) { pc = 0x8c82f3; continue; } // 8c82e7: jne 0x8c82f3
        pc = 0x8c82e9; continue;
      case 0x8c82e9:
        R.sub(((R.eax >>> 0) & 0xff), 0xf, 8); // 8c82e9: cmp al, 0xf
        if (!R.zf) { pc = 0x8c8309; continue; } // 8c82eb: jne 0x8c8309
        pc = 0x8c82ed; continue;
      case 0x8c82ed:
        R.sub(R.m.u8(((R.ecx + 0x2e) | 0) >>> 0), 0x3, 8); // 8c82ed: cmp byte ptr [ecx + 0x2e], 3
        if (!R.cf) { pc = 0x8c8309; continue; } // 8c82f1: jae 0x8c8309
        pc = 0x8c82f3; continue;
      case 0x8c82f3:
        R.push(0x1); // 8c82f3: push 1
        R.push((R.ebp >>> 0)); // 8c82f5: push ebp
        R.push(0x1); // 8c82f6: push 1
        R.push((R.ebp >>> 0)); // 8c82f8: push ebp
        R.push((R.ebp >>> 0)); // 8c82f9: push ebp
        R.call(0x8e7b50, { n: 5, thisEcx: true, calleeClean: true }); // 8c82fa: call 0x8e7b50
        R.sub((R.eax >>> 0), (R.esi >>> 0), 32); // 8c82ff: cmp eax, esi
        if (R.cLE) { pc = 0x8c8309; continue; } // 8c8301: jle 0x8c8309
        pc = 0x8c8303; continue;
      case 0x8c8303:
        R.esi = ((R.eax >>> 0)) | 0; // 8c8303: mov esi, eax
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.ebp >>> 0)); // 8c8305: mov dword ptr [esp + 0x14], ebp
        pc = 0x8c8309; continue;
      case 0x8c8309:
        R.ecx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 8c8309: mov ecx, dword ptr [edi]
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 8c830b: call 0x68d1b0
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 8c8310: cmp eax, ebp
        if (!R.zf) { pc = 0x8c82c0; continue; } // 8c8312: jne 0x8c82c0
        pc = 0x8c8314; continue;
      case 0x8c8314:
        R.m.w32(((R.esp + 0x38) | 0) >>> 0, (R.esi >>> 0)); // 8c8314: mov dword ptr [esp + 0x38], esi
        pc = 0x8c8318; continue;
      case 0x8c8318:
        R.push(0x1); // 8c8318: push 1
        R.push(0x0); // 8c831a: push 0
        R.push(0x0); // 8c831c: push 0
        R.push(0x1); // 8c831e: push 1
        R.ecx = ((R.edi >>> 0)) | 0; // 8c8320: mov ecx, edi
        R.call(0x8e7a70, { n: 4, thisEcx: true, calleeClean: true }); // 8c8322: call 0x8e7a70
        R.push(0x1); // 8c8327: push 1
        R.push(0x1); // 8c8329: push 1
        R.push(0x1); // 8c832b: push 1
        R.push(0x0); // 8c832d: push 0
        R.push(0x0); // 8c832f: push 0
        R.ecx = ((R.edi >>> 0)) | 0; // 8c8331: mov ecx, edi
        R.m.w32(((R.esp + 0x48) | 0) >>> 0, (R.eax >>> 0)); // 8c8333: mov dword ptr [esp + 0x48], eax
        R.call(0x8e7b50, { n: 5, thisEcx: true, calleeClean: true }); // 8c8337: call 0x8e7b50
        R.push(0x1); // 8c833c: push 1
        R.push(0x1); // 8c833e: push 1
        R.push(0x1); // 8c8340: push 1
        R.push(0x1); // 8c8342: push 1
        R.push(0x0); // 8c8344: push 0
        R.ecx = ((R.edi >>> 0)) | 0; // 8c8346: mov ecx, edi
        R.m.w32(((R.esp + 0x2c) | 0) >>> 0, (R.eax >>> 0)); // 8c8348: mov dword ptr [esp + 0x2c], eax
        R.call(0x8e7b50, { n: 5, thisEcx: true, calleeClean: true }); // 8c834c: call 0x8e7b50
        R.ebp = ((R.eax >>> 0)) | 0; // 8c8351: mov ebp, eax
        R.eax = (R.m.u32(((R.edi + 0x4) | 0) >>> 0)) | 0; // 8c8353: mov eax, dword ptr [edi + 4]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8c8356: test eax, eax
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, (R.ebp >>> 0)); // 8c8358: mov dword ptr [esp + 0x28], ebp
        if (R.zf) { pc = 0x8c8464; continue; } // 8c835c: je 0x8c8464
        pc = 0x8c8362; continue;
      case 0x8c8362:
        R.ecx = (R.m.u32(((R.eax + 0x2) | 0) >>> 0)) | 0; // 8c8362: mov ecx, dword ptr [eax + 2]
        R.m.w32(((R.eax + 0xa) | 0) >>> 0, (R.ecx >>> 0)); // 8c8365: mov dword ptr [eax + 0xa], ecx
        R.ecx = (R.m.u32(((R.edi + 0x4) | 0) >>> 0)) | 0; // 8c8368: mov ecx, dword ptr [edi + 4]
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 8c836b: call 0x68d1b0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8c8370: test eax, eax
        if (R.zf) { pc = 0x8c8464; continue; } // 8c8372: je 0x8c8464
        pc = 0x8c8378; continue;
      case 0x8c8378:
        R.ebp = (R.m.u32(((R.esp + 0x38) | 0) >>> 0)) | 0; // 8c8378: mov ebp, dword ptr [esp + 0x38]
        R.ecx = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 8c837c: mov ecx, dword ptr [esp + 0x28]
        R.ebp = (R.sub((R.ebp >>> 0), (R.ecx >>> 0), 32)) | 0; // 8c8380: sub ebp, ecx
        pc = 0x8c8382; continue;
      case 0x8c8382:
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 8c8382: mov eax, dword ptr [eax]
        R.ecx = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 8c8384: mov ecx, dword ptr [0xae23bc]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 8c838a: lea edx, [eax + eax*4]
        R.eax = (((R.eax + R.edx * 2) | 0)) | 0; // 8c838d: lea eax, [eax + edx*2]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 8c8390: lea eax, [eax + eax*4]
        R.edx = (R.m.u32(((R.ecx + R.eax * 2 + 0x61) | 0) >>> 0)) | 0; // 8c8393: mov edx, dword ptr [ecx + eax*2 + 0x61]
        R.esi = (((R.ecx + R.eax * 2) | 0)) | 0; // 8c8397: lea esi, [ecx + eax*2]
        R.push((R.edx >>> 0)); // 8c839a: push edx
        R.call(0x5b7d20, { n: 1, thisEcx: false, calleeClean: false }); // 8c839b: call 0x5b7d20
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 8c83a0: add esp, 4
        R.logic(((R.eax >>> 0) & 0xff) & 0x1, 8); // 8c83a3: test al, 1
        if (R.zf) { pc = 0x8c83b0; continue; } // 8c83a5: je 0x8c83b0
        pc = 0x8c83a7; continue;
      case 0x8c83a7:
        R.m.w16(((R.esp + 0x59) | 0) >>> 0, 0x1); // 8c83a7: mov word ptr [esp + 0x59], 1
        pc = 0x8c83f4; continue; // 8c83ae: jmp 0x8c83f4
      case 0x8c83b0:
        R.logic(((R.eax >>> 0) & 0xff) & 0x2, 8); // 8c83b0: test al, 2
        if (R.zf) { pc = 0x8c83bd; continue; } // 8c83b2: je 0x8c83bd
        pc = 0x8c83b4; continue;
      case 0x8c83b4:
        R.m.w16(((R.esp + 0x59) | 0) >>> 0, 0x2); // 8c83b4: mov word ptr [esp + 0x59], 2
        pc = 0x8c83f4; continue; // 8c83bb: jmp 0x8c83f4
      case 0x8c83bd:
        R.logic(((R.eax >>> 0) & 0xff) & 0x4, 8); // 8c83bd: test al, 4
        if (R.zf) { pc = 0x8c83ca; continue; } // 8c83bf: je 0x8c83ca
        pc = 0x8c83c1; continue;
      case 0x8c83c1:
        R.m.w16(((R.esp + 0x59) | 0) >>> 0, 0x4); // 8c83c1: mov word ptr [esp + 0x59], 4
        pc = 0x8c83f4; continue; // 8c83c8: jmp 0x8c83f4
      case 0x8c83ca:
        R.logic(((R.eax >>> 0) & 0xff) & 0x10, 8); // 8c83ca: test al, 0x10
        if (R.zf) { pc = 0x8c83d7; continue; } // 8c83cc: je 0x8c83d7
        pc = 0x8c83ce; continue;
      case 0x8c83ce:
        R.m.w16(((R.esp + 0x59) | 0) >>> 0, 0x10); // 8c83ce: mov word ptr [esp + 0x59], 0x10
        pc = 0x8c83f4; continue; // 8c83d5: jmp 0x8c83f4
      case 0x8c83d7:
        R.logic(((R.eax >>> 0) & 0xff) & 0x8, 8); // 8c83d7: test al, 8
        if (R.zf) { pc = 0x8c83e4; continue; } // 8c83d9: je 0x8c83e4
        pc = 0x8c83db; continue;
      case 0x8c83db:
        R.m.w16(((R.esp + 0x59) | 0) >>> 0, 0x8); // 8c83db: mov word ptr [esp + 0x59], 8
        pc = 0x8c83f4; continue; // 8c83e2: jmp 0x8c83f4
      case 0x8c83e4:
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) & 0x20, 8)) & 0xff) << 0)) | 0; // 8c83e4: and al, 0x20
        R.eax = ((R.eax & 0xffffff00) | (((R.neg(((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 8c83e6: neg al
        R.eax = (R.sub((R.eax >>> 0), (R.eax >>> 0), 32, R.cf ? 1 : 0)) | 0; // 8c83e8: sbb eax, eax
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) & 0xe0, 8)) & 0xff) << 0)) | 0; // 8c83ea: and al, 0xe0
        R.eax = (R.add((R.eax >>> 0), 0x40, 32)) | 0; // 8c83ec: add eax, 0x40
        R.m.w16(((R.esp + 0x59) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 8c83ef: mov word ptr [esp + 0x59], ax
        pc = 0x8c83f4; continue;
      case 0x8c83f4:
        R.eax = (R.m.u32(((0xde1f54) | 0) >>> 0)) | 0; // 8c83f4: mov eax, dword ptr [0xde1f54]
        R.push(0x0); // 8c83f9: push 0
        R.edx = (((R.esp + 0x84) | 0)) | 0; // 8c83fb: lea edx, [esp + 0x84]
        R.push(0xffffffff); // 8c8402: push -1
        R.ecx = (R.m.u32(((R.eax + 0x856) | 0) >>> 0)) | 0; // 8c8404: mov ecx, dword ptr [eax + 0x856]
        R.eax = (((R.esp + 0x60) | 0)) | 0; // 8c840a: lea eax, [esp + 0x60]
        R.push((R.edx >>> 0)); // 8c840e: push edx
        R.edx = (R.m.u32(((R.esp + 0x3c) | 0) >>> 0)) | 0; // 8c840f: mov edx, dword ptr [esp + 0x3c]
        R.push((R.eax >>> 0)); // 8c8413: push eax
        R.push((R.esi >>> 0)); // 8c8414: push esi
        R.push((R.edx >>> 0)); // 8c8415: push edx
        R.call(0x840d80, { n: 6, thisEcx: true, calleeClean: true }); // 8c8416: call 0x840d80
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 8c841b: cmp eax, ebp
        if (R.cLE) { pc = 0x8c8421; continue; } // 8c841d: jle 0x8c8421
        pc = 0x8c841f; continue;
      case 0x8c841f:
        R.eax = ((R.ebp >>> 0)) | 0; // 8c841f: mov eax, ebp
        pc = 0x8c8421; continue;
      case 0x8c8421:
        R.ecx = (R.m.u32(((R.esp + 0x298) | 0) >>> 0)) | 0; // 8c8421: mov ecx, dword ptr [esp + 0x298]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 8c8428: test ecx, ecx
        if (!R.zf) { pc = 0x8c844c; continue; } // 8c842a: jne 0x8c844c
        pc = 0x8c842c; continue;
      case 0x8c842c:
        R.ecx = (R.m.u32(((R.ebx + 0x856) | 0) >>> 0)) | 0; // 8c842c: mov ecx, dword ptr [ebx + 0x856]
        R.push(0x1); // 8c8432: push 1
        R.push((R.eax >>> 0)); // 8c8434: push eax
        R.eax = (R.m.u32(((R.esp + 0x38) | 0) >>> 0)) | 0; // 8c8435: mov eax, dword ptr [esp + 0x38]
        R.push((R.eax >>> 0)); // 8c8439: push eax
        R.push((R.esi >>> 0)); // 8c843a: push esi
        R.call(0x843800, { n: 4, thisEcx: true, calleeClean: true }); // 8c843b: call 0x843800
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8c8440: test eax, eax
        if (!R.zf) { pc = 0x8c844c; continue; } // 8c8442: jne 0x8c844c
        pc = 0x8c8444; continue;
      case 0x8c8444:
        R.m.w32(((R.esp + 0x40) | 0) >>> 0, 0x1); // 8c8444: mov dword ptr [esp + 0x40], 1
        pc = 0x8c844c; continue;
      case 0x8c844c:
        R.ecx = (R.m.u32(((R.edi + 0x4) | 0) >>> 0)) | 0; // 8c844c: mov ecx, dword ptr [edi + 4]
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 8c844f: call 0x68d1b0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8c8454: test eax, eax
        if (!R.zf) { pc = 0x8c8382; continue; } // 8c8456: jne 0x8c8382
        pc = 0x8c845c; continue;
      case 0x8c845c:
        R.ebp = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 8c845c: mov ebp, dword ptr [esp + 0x28]
        R.esi = (R.m.u32(((R.esp + 0x38) | 0) >>> 0)) | 0; // 8c8460: mov esi, dword ptr [esp + 0x38]
        pc = 0x8c8464; continue;
      case 0x8c8464:
        R.sub((R.ebp >>> 0), (R.esi >>> 0), 32); // 8c8464: cmp ebp, esi
        if (R.cLE) { pc = 0x8c846a; continue; } // 8c8466: jle 0x8c846a
        pc = 0x8c8468; continue;
      case 0x8c8468:
        R.esi = ((R.ebp >>> 0)) | 0; // 8c8468: mov esi, ebp
        pc = 0x8c846a; continue;
      case 0x8c846a:
        R.ebp = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 8c846a: mov ebp, dword ptr [esp + 0x24]
        R.eax = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 8c846e: mov eax, dword ptr [esp + 0x20]
        R.ecx = (((R.esp + 0x2c) | 0)) | 0; // 8c8472: lea ecx, [esp + 0x2c]
        R.push((R.esi >>> 0)); // 8c8476: push esi
        R.edx = (((R.esp + 0x4c) | 0)) | 0; // 8c8477: lea edx, [esp + 0x4c]
        R.push((R.ecx >>> 0)); // 8c847b: push ecx
        R.push((R.edx >>> 0)); // 8c847c: push edx
        R.push((R.ebp >>> 0)); // 8c847d: push ebp
        R.push((R.eax >>> 0)); // 8c847e: push eax
        R.ecx = ((R.ebx >>> 0)) | 0; // 8c847f: mov ecx, ebx
        R.call(0x8c8740, { n: 5, thisEcx: false, calleeClean: true }); // 8c8481: call 0x8c8740
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8c8486: test eax, eax
        if (R.zf) { pc = 0x8c848f; continue; } // 8c8488: je 0x8c848f
        pc = 0x8c848a; continue;
      case 0x8c848a:
        R.m.w8(((R.esp + 0x12) | 0) >>> 0, 0x1); // 8c848a: mov byte ptr [esp + 0x12], 1
        pc = 0x8c848f; continue;
      case 0x8c848f:
        R.eax = (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) << 24 >> 24)) | 0; // 8c848f: movsx eax, byte ptr [esp + 0x12]
        R.push((R.esi >>> 0)); // 8c8494: push esi
        R.ecx = (((R.esp + R.eax + 0x30) | 0)) | 0; // 8c8495: lea ecx, [esp + eax + 0x30]
        R.edx = (((R.esp + R.eax * 4 + 0x4c) | 0)) | 0; // 8c8499: lea edx, [esp + eax*4 + 0x4c]
        R.eax = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 8c849d: mov eax, dword ptr [esp + 0x24]
        R.push((R.ecx >>> 0)); // 8c84a1: push ecx
        R.push((R.edx >>> 0)); // 8c84a2: push edx
        R.push((R.edi >>> 0)); // 8c84a3: push edi
        R.push((R.ebp >>> 0)); // 8c84a4: push ebp
        R.push((R.eax >>> 0)); // 8c84a5: push eax
        R.ecx = ((R.ebx >>> 0)) | 0; // 8c84a6: mov ecx, ebx
        R.call(0x8c8860, { n: 6, thisEcx: true, calleeClean: true }); // 8c84a8: call 0x8c8860
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8c84ad: test eax, eax
        if (R.zf) { pc = 0x8c84b5; continue; } // 8c84af: je 0x8c84b5
        pc = 0x8c84b1; continue;
      case 0x8c84b1:
        R.m.w8(((R.esp + 0x12) | 0) >>> 0, R.incdec(R.m.u8(((R.esp + 0x12) | 0) >>> 0), 1, 8)); // 8c84b1: inc byte ptr [esp + 0x12]
        pc = 0x8c84b5; continue;
      case 0x8c84b5:
        R.eax = (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) << 24 >> 24)) | 0; // 8c84b5: movsx eax, byte ptr [esp + 0x12]
        R.push((R.esi >>> 0)); // 8c84ba: push esi
        R.ecx = (((R.esp + R.eax + 0x30) | 0)) | 0; // 8c84bb: lea ecx, [esp + eax + 0x30]
        R.edx = (((R.esp + R.eax * 4 + 0x4c) | 0)) | 0; // 8c84bf: lea edx, [esp + eax*4 + 0x4c]
        R.eax = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 8c84c3: mov eax, dword ptr [esp + 0x24]
        R.push((R.ecx >>> 0)); // 8c84c7: push ecx
        R.push((R.edx >>> 0)); // 8c84c8: push edx
        R.push((R.ebp >>> 0)); // 8c84c9: push ebp
        R.push((R.eax >>> 0)); // 8c84ca: push eax
        R.ecx = ((R.ebx >>> 0)) | 0; // 8c84cb: mov ecx, ebx
        R.call(0x8c8fd0, { n: 5, thisEcx: false, calleeClean: true }); // 8c84cd: call 0x8c8fd0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8c84d2: test eax, eax
        if (R.zf) { pc = 0x8c84da; continue; } // 8c84d4: je 0x8c84da
        pc = 0x8c84d6; continue;
      case 0x8c84d6:
        R.m.w8(((R.esp + 0x12) | 0) >>> 0, R.incdec(R.m.u8(((R.esp + 0x12) | 0) >>> 0), 1, 8)); // 8c84d6: inc byte ptr [esp + 0x12]
        pc = 0x8c84da; continue;
      case 0x8c84da:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8c84da: mov al, byte ptr [esp + 0x12]
        R.ebp = (R.logic((R.ebp >>> 0) ^ (R.ebp >>> 0), 32)) | 0; // 8c84de: xor ebp, ebp
        R.ebx = ((R.ebx & 0xffffff00) | (((R.logic(((R.ebx >>> 0) & 0xff) ^ ((R.ebx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 8c84e0: xor bl, bl
        R.esi = (R.logic((R.esi >>> 0) ^ (R.esi >>> 0), 32)) | 0; // 8c84e2: xor esi, esi
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 8c84e4: test al, al
        if (R.cLE) { pc = 0x8c8574; continue; } // 8c84e6: jle 0x8c8574
        pc = 0x8c84ec; continue;
      case 0x8c84ec:
        R.fpush(R.m.s32(((R.esp + 0x18) | 0) >>> 0)); // 8c84ec: fild dword ptr [esp + 0x18]
        R.m.wf64(((R.esp + 0x38) | 0) >>> 0, R.st[0]); R.fpop(); // 8c84f0: fstp qword ptr [esp + 0x38]
        pc = 0x8c84f4; continue;
      case 0x8c84f4:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8c84f4: mov dl, byte ptr [esp + 0x13]
        R.eax = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 8c84f8: movsx eax, bl
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + R.eax + 0x2c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8c84fb: mov cl, byte ptr [esp + eax + 0x2c]
        R.sub(((R.ecx >>> 0) & 0xff), ((R.edx >>> 0) & 0xff), 8); // 8c84ff: cmp cl, dl
        if (R.cLE) { pc = 0x8c850b; continue; } // 8c8501: jle 0x8c850b
        pc = 0x8c8503; continue;
      case 0x8c8503:
        R.esi = (R.m.u32(((R.esp + R.eax * 4 + 0x48) | 0) >>> 0)) | 0; // 8c8503: mov esi, dword ptr [esp + eax*4 + 0x48]
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 8c8507: mov byte ptr [esp + 0x13], cl
        pc = 0x8c850b; continue;
      case 0x8c850b:
        R.ecx = (R.m.u32(((R.esp + R.eax * 4 + 0x48) | 0) >>> 0)) | 0; // 8c850b: mov ecx, dword ptr [esp + eax*4 + 0x48]
        R.push(0x1); // 8c850f: push 1
        R.push(0x1); // 8c8511: push 1
        R.push(0x1); // 8c8513: push 1
        R.push(0x0); // 8c8515: push 0
        R.push(0x0); // 8c8517: push 0
        R.call(0x8e7b50, { n: 5, thisEcx: true, calleeClean: true }); // 8c8519: call 0x8e7b50
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, (R.eax >>> 0)); // 8c851e: mov dword ptr [esp + 0x28], eax
        R.fpush(R.m.s32(((R.esp + 0x28) | 0) >>> 0)); // 8c8522: fild dword ptr [esp + 0x28]
        R.st[0] = R.st[0] * 0.85; // 8c8526: fmul qword ptr [0x969520]
        R.fcom(R.st[0], R.f64(((R.esp + 0x38) | 0))); R.fpop(); // 8c852c: fcomp qword ptr [esp + 0x38]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 8c8530: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 8c8532: test ah, 1
        if (R.zf) { pc = 0x8c853f; continue; } // 8c8535: je 0x8c853f
        pc = 0x8c8537; continue;
      case 0x8c8537:
        R.eax = (R.m.u32(((R.esp + 0x40) | 0) >>> 0)) | 0; // 8c8537: mov eax, dword ptr [esp + 0x40]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8c853b: test eax, eax
        if (R.zf) { pc = 0x8c854b; continue; } // 8c853d: je 0x8c854b
        pc = 0x8c853f; continue;
      case 0x8c853f:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8c853f: mov al, byte ptr [esp + 0x12]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 8c8543: inc bl
        R.sub(((R.ebx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8); // 8c8545: cmp bl, al
        if (R.cL) { pc = 0x8c84f4; continue; } // 8c8547: jl 0x8c84f4
        pc = 0x8c8549; continue;
      case 0x8c8549:
        pc = 0x8c856e; continue; // 8c8549: jmp 0x8c856e
      case 0x8c854b:
        R.eax = (R.m.u32(((R.esp + 0x298) | 0) >>> 0)) | 0; // 8c854b: mov eax, dword ptr [esp + 0x298]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8c8552: test eax, eax
        if (!R.zf) { pc = 0x8c8569; continue; } // 8c8554: jne 0x8c8569
        pc = 0x8c8556; continue;
      case 0x8c8556:
        R.ecx = (R.m.u32(((R.esp + 0x294) | 0) >>> 0)) | 0; // 8c8556: mov ecx, dword ptr [esp + 0x294]
        R.push(0x0); // 8c855d: push 0
        R.push((R.ecx >>> 0)); // 8c855f: push ecx
        R.ecx = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 8c8560: mov ecx, dword ptr [esp + 0x24]
        R.call(0x8c0080, { n: 2, thisEcx: true, calleeClean: true }); // 8c8564: call 0x8c0080
        pc = 0x8c8569; continue;
      case 0x8c8569:
        R.ebp = (0x1) | 0; // 8c8569: mov ebp, 1
        pc = 0x8c856e; continue;
      case 0x8c856e:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8c856e: mov al, byte ptr [esp + 0x12]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 8c8572: test al, al
        pc = 0x8c8574; continue;
      case 0x8c8574:
        if (!R.zf) { pc = 0x8c8593; continue; } // 8c8574: jne 0x8c8593
        pc = 0x8c8576; continue;
      case 0x8c8576:
        R.edx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 8c8576: mov edx, dword ptr [esp + 0x14]
        R.eax = (R.m.u32(((R.esp + 0x294) | 0) >>> 0)) | 0; // 8c857a: mov eax, dword ptr [esp + 0x294]
        R.ecx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 8c8581: mov ecx, dword ptr [esp + 0x1c]
        R.push((R.edx >>> 0)); // 8c8585: push edx
        R.push(0x1); // 8c8586: push 1
        R.push((R.eax >>> 0)); // 8c8588: push eax
        R.call(0x8bf680, { n: 3, thisEcx: true, calleeClean: true }); // 8c8589: call 0x8bf680
        pc = 0x8c8724; continue; // 8c858e: jmp 0x8c8724
      case 0x8c8593:
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 8c8593: test esi, esi
        if (!R.zf) { pc = 0x8c85fe; continue; } // 8c8595: jne 0x8c85fe
        pc = 0x8c8597; continue;
      case 0x8c8597:
        R.ecx = (((R.esp + 0x84) | 0)) | 0; // 8c8597: lea ecx, [esp + 0x84]
        R.edx = (((R.esp + 0x184) | 0)) | 0; // 8c859e: lea edx, [esp + 0x184]
        R.push((R.ecx >>> 0)); // 8c85a5: push ecx
        R.push((R.edx >>> 0)); // 8c85a6: push edx
        R.push((R.esi >>> 0)); // 8c85a7: push esi
        R.push((R.esi >>> 0)); // 8c85a8: push esi
        R.push(0xa8d514); // 8c85a9: push 0xa8d514
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 8c85ae: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 8c85b3: add esp, 0x14
        R.eax = (((R.esp + 0x84) | 0)) | 0; // 8c85b6: lea eax, [esp + 0x84]
        R.ecx = (((R.esp + 0x184) | 0)) | 0; // 8c85bd: lea ecx, [esp + 0x184]
        R.push(0x1eee); // 8c85c4: push 0x1eee
        R.push((R.eax >>> 0)); // 8c85c9: push eax
        R.push((R.ecx >>> 0)); // 8c85ca: push ecx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 8c85cb: call 0x90d130
        R.push((R.eax >>> 0)); // 8c85d0: push eax
        R.push(0x9870e8); // 8c85d1: push 0x9870e8
        R.push(0xae24d0); // 8c85d6: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 8c85db: call 0x944c9f
        R.push((R.esi >>> 0)); // 8c85e0: push esi
        R.push(0xae24d0); // 8c85e1: push 0xae24d0
        R.push(0x9870e0); // 8c85e6: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 8c85eb: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 8c85f0: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.esi >>> 0)); // 8c85f3: mov dword ptr [0xb67a34], esi
        pc = 0x8c8576; continue; // 8c85f9: jmp 0x8c8576
      case 0x8c85fe:
        R.logic((R.ebp >>> 0) & (R.ebp >>> 0), 32); // 8c85fe: test ebp, ebp
        if (!R.zf) { pc = 0x8c86f9; continue; } // 8c8600: jne 0x8c86f9
        pc = 0x8c8606; continue;
      case 0x8c8606:
        R.fpush(R.m.s32(((R.esp + 0x18) | 0) >>> 0)); // 8c8606: fild dword ptr [esp + 0x18]
        R.push(0x1); // 8c860a: push 1
        R.push((R.ebp >>> 0)); // 8c860c: push ebp
        R.push((R.ebp >>> 0)); // 8c860d: push ebp
        R.push((R.ebp >>> 0)); // 8c860e: push ebp
        R.m.wf64(((R.esp + 0x50) | 0) >>> 0, R.st[0]); R.fpop(); // 8c860f: fstp qword ptr [esp + 0x50]
        R.push((R.ebp >>> 0)); // 8c8613: push ebp
        R.ecx = ((R.esi >>> 0)) | 0; // 8c8614: mov ecx, esi
        R.call(0x8e7b50, { n: 5, thisEcx: true, calleeClean: true }); // 8c8616: call 0x8e7b50
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.eax >>> 0)); // 8c861b: mov dword ptr [esp + 0x18], eax
        R.fpush(R.m.s32(((R.esp + 0x18) | 0) >>> 0)); // 8c861f: fild dword ptr [esp + 0x18]
        R.st[0] = R.st[0] * 0.75; // 8c8623: fmul qword ptr [0x969040]
        R.fcom(R.st[0], R.f64(((R.esp + 0x40) | 0))); R.fpop(); // 8c8629: fcomp qword ptr [esp + 0x40]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 8c862d: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 8c862f: test ah, 1
        if (R.zf) { pc = 0x8c8676; continue; } // 8c8632: je 0x8c8676
        pc = 0x8c8634; continue;
      case 0x8c8634:
        R.eax = (R.m.u32(((R.edi + 0x31) | 0) >>> 0)) | 0; // 8c8634: mov eax, dword ptr [edi + 0x31]
        R.eax = (R.logic((R.eax >>> 0) & 0xf, 32)) | 0; // 8c8637: and eax, 0xf
        R.sub((R.eax >>> 0), 0x1, 32); // 8c863a: cmp eax, 1
        if (R.zf) { pc = 0x8c8676; continue; } // 8c863d: je 0x8c8676
        pc = 0x8c863f; continue;
      case 0x8c863f:
        R.sub((R.eax >>> 0), 0x2, 32); // 8c863f: cmp eax, 2
        if (R.zf) { pc = 0x8c8676; continue; } // 8c8642: je 0x8c8676
        pc = 0x8c8644; continue;
      case 0x8c8644:
        R.eax = (R.m.u32(((R.esp + 0x298) | 0) >>> 0)) | 0; // 8c8644: mov eax, dword ptr [esp + 0x298]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8c864b: test eax, eax
        if (!R.zf) { pc = 0x8c8676; continue; } // 8c864d: jne 0x8c8676
        pc = 0x8c864f; continue;
      case 0x8c864f:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x30) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8c864f: mov cl, byte ptr [edi + 0x30]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x30) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8c8652: mov al, byte ptr [esi + 0x30]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.shl(((R.ecx >>> 0) & 0xff), 0x4, 8)) & 0xff) << 0)) | 0; // 8c8655: shl cl, 4
        R.ecx = ((R.ecx & 0xffffff00) | (((R.sar(((R.ecx >>> 0) & 0xff), 0x4, 8)) & 0xff) << 0)) | 0; // 8c8658: sar cl, 4
        R.ecx = ((R.ecx & 0xffffff00) | (((R.logic(((R.ecx >>> 0) & 0xff) ^ ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 8c865b: xor cl, al
        R.push((R.ebp >>> 0)); // 8c865d: push ebp
        R.ecx = ((R.ecx & 0xffffff00) | (((R.logic(((R.ecx >>> 0) & 0xff) & 0xf, 8)) & 0xff) << 0)) | 0; // 8c865e: and cl, 0xf
        R.push((R.esi >>> 0)); // 8c8661: push esi
        R.ecx = ((R.ecx & 0xffffff00) | (((R.logic(((R.ecx >>> 0) & 0xff) ^ ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 8c8662: xor cl, al
        R.push((R.edi >>> 0)); // 8c8664: push edi
        R.m.w8(((R.esi + 0x30) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 8c8665: mov byte ptr [esi + 0x30], cl
        R.ecx = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 8c8668: mov ecx, dword ptr [esp + 0x28]
        R.call(0x8be9d0, { n: 3, thisEcx: true, calleeClean: true }); // 8c866c: call 0x8be9d0
        pc = 0x8c86f9; continue; // 8c8671: jmp 0x8c86f9
      case 0x8c8676:
        R.edx = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 8c8676: mov edx, dword ptr [esp + 0x24]
        R.fpush(R.m.s32(((R.esp + 0x34) | 0) >>> 0)); // 8c867a: fild dword ptr [esp + 0x34]
        R.ecx = (R.m.u32(((R.edx + 0x52) | 0) >>> 0)) | 0; // 8c867e: mov ecx, dword ptr [edx + 0x52]
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.ecx >>> 0)); // 8c8681: mov dword ptr [esp + 0x18], ecx
        R.fpush(R.m.s32(((R.esp + 0x18) | 0) >>> 0)); // 8c8685: fild dword ptr [esp + 0x18]
        R.fpush(R.st[0]); // 8c8689: fld st(0)
        R.st[0] = R.st[0] * 0.55; // 8c868b: fmul qword ptr [0x96a5d8]
        R.fpush(R.st[2]); // 8c8691: fld st(2)
        R.fcom(R.st[0], R.st[1]); R.fpop(); R.fpop(); // 8c8693: fcompp 
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 8c8695: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 8c8697: test ah, 1
        if (R.zf) { pc = 0x8c86ab; continue; } // 8c869a: je 0x8c86ab
        pc = 0x8c869c; continue;
      case 0x8c869c:
        R.esi = (R.m.u32(((R.esp + 0x34) | 0) >>> 0)) | 0; // 8c869c: mov esi, dword ptr [esp + 0x34]
        R.eax = ((R.ecx >>> 0)) | 0; // 8c86a0: mov eax, ecx
        R.eax = (R.sub((R.eax >>> 0), (R.esi >>> 0), 32)) | 0; // 8c86a2: sub eax, esi
        R.sub((R.eax >>> 0), 0x1e8480, 32); // 8c86a4: cmp eax, 0x1e8480
        if (!R.cLE) { pc = 0x8c86d5; continue; } // 8c86a9: jg 0x8c86d5
        pc = 0x8c86ab; continue;
      case 0x8c86ab:
        R.st[0] = R.st[0] * 0.1; // 8c86ab: fmul qword ptr [0x967880]
        { const t = R.st[0]; R.st[0] = R.st[1]; R.st[1] = t; } // 8c86b1: fxch st(1)
        R.fcom(R.st[0], R.st[1]); R.fpop(); R.fpop(); // 8c86b3: fcompp 
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 8c86b5: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 8c86b7: test ah, 1
        if (R.zf) { pc = 0x8c86e1; continue; } // 8c86ba: je 0x8c86e1
        pc = 0x8c86bc; continue;
      case 0x8c86bc:
        R.ecx = (R.sub((R.ecx >>> 0), R.m.u32(((R.esp + 0x34) | 0) >>> 0), 32)) | 0; // 8c86bc: sub ecx, dword ptr [esp + 0x34]
        R.sub((R.ecx >>> 0), 0x186a0, 32); // 8c86c0: cmp ecx, 0x186a0
        if (R.cLE) { pc = 0x8c86e1; continue; } // 8c86c6: jle 0x8c86e1
        pc = 0x8c86c8; continue;
      case 0x8c86c8:
        R.eax = (R.m.u32(((R.esp + 0x298) | 0) >>> 0)) | 0; // 8c86c8: mov eax, dword ptr [esp + 0x298]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8c86cf: test eax, eax
        if (!R.zf) { pc = 0x8c86e1; continue; } // 8c86d1: jne 0x8c86e1
        pc = 0x8c86d3; continue;
      case 0x8c86d3:
        pc = 0x8c86d9; continue; // 8c86d3: jmp 0x8c86d9
      case 0x8c86d5:
        R.fpop(); // 8c86d5: fstp st(0)
        R.fpop(); // 8c86d7: fstp st(0)
        pc = 0x8c86d9; continue;
      case 0x8c86d9:
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, 0xa); // 8c86d9: mov dword ptr [esp + 0x14], 0xa
        pc = 0x8c86e1; continue;
      case 0x8c86e1:
        R.ecx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 8c86e1: mov ecx, dword ptr [esp + 0x14]
        R.edx = (R.m.u32(((R.esp + 0x294) | 0) >>> 0)) | 0; // 8c86e5: mov edx, dword ptr [esp + 0x294]
        R.push((R.ecx >>> 0)); // 8c86ec: push ecx
        R.ecx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 8c86ed: mov ecx, dword ptr [esp + 0x20]
        R.push(0x1); // 8c86f1: push 1
        R.push((R.edx >>> 0)); // 8c86f3: push edx
        R.call(0x8bf680, { n: 3, thisEcx: true, calleeClean: true }); // 8c86f4: call 0x8bf680
        pc = 0x8c86f9; continue;
      case 0x8c86f9:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8c86f9: mov al, byte ptr [esp + 0x12]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 8c86fd: test al, al
        if (R.cLE) { pc = 0x8c8724; continue; } // 8c86ff: jle 0x8c8724
        pc = 0x8c8701; continue;
      case 0x8c8701:
        R.edi = (((R.esp + 0x48) | 0)) | 0; // 8c8701: lea edi, [esp + 0x48]
        R.ebx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 8c8705: movsx ebx, al
        pc = 0x8c8708; continue;
      case 0x8c8708:
        R.esi = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 8c8708: mov esi, dword ptr [edi]
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 8c870a: test esi, esi
        if (R.zf) { pc = 0x8c871e; continue; } // 8c870c: je 0x8c871e
        pc = 0x8c870e; continue;
      case 0x8c870e:
        R.ecx = ((R.esi >>> 0)) | 0; // 8c870e: mov ecx, esi
        R.call(0x8e5710, { n: 0, thisEcx: true, calleeClean: false }); // 8c8710: call 0x8e5710
        R.push((R.esi >>> 0)); // 8c8715: push esi
        R.call(0x944c94, { n: 1, thisEcx: false, calleeClean: false }); // 8c8716: call 0x944c94
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 8c871b: add esp, 4
        pc = 0x8c871e; continue;
      case 0x8c871e:
        R.edi = (R.add((R.edi >>> 0), 0x4, 32)) | 0; // 8c871e: add edi, 4
        R.ebx = (R.incdec((R.ebx >>> 0), -1, 32)) | 0; // 8c8721: dec ebx
        if (!R.zf) { pc = 0x8c8708; continue; } // 8c8722: jne 0x8c8708
        pc = 0x8c8724; continue;
      case 0x8c8724:
        R.ecx = (R.m.u32(((R.esp + 0x284) | 0) >>> 0)) | 0; // 8c8724: mov ecx, dword ptr [esp + 0x284]
        R.edi = (R.pop()) | 0; // 8c872b: pop edi
        R.esi = (R.pop()) | 0; // 8c872c: pop esi
        R.ebp = (R.pop()) | 0; // 8c872d: pop ebp
        R.ebx = (R.pop()) | 0; // 8c872e: pop ebx
        /* fs */ // 8c872f: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x280, 32)) | 0; // 8c8736: add esp, 0x280
        return R.ret(2); // 8c873c: ret 8
      default: throw new Error(`f_8c8090: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
