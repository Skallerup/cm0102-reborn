// 0x8d5170 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 4cf5a0=1tc, 77bbe0=2tc, 785790=2tc, 7861e0=2c, 8d1130=4tc, 8e7a70=4tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_8d5170(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x8d5170;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x8d5170:
        R.push(0xffffffff); // 8d5170: push -1
        R.push(0x96432b); // 8d5172: push 0x96432b
        R.eax = (0) | 0; // 8d5177: mov eax, dword ptr fs:[0]
        R.push((R.eax >>> 0)); // 8d517d: push eax
        /* fs */ // 8d517e: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0x164, 32)) | 0; // 8d5185: sub esp, 0x164
        R.push((R.ebp >>> 0)); // 8d518b: push ebp
        R.push((R.esi >>> 0)); // 8d518c: push esi
        R.esi = (R.m.u32(((R.esp + 0x17c) | 0) >>> 0)) | 0; // 8d518d: mov esi, dword ptr [esp + 0x17c]
        R.ebp = ((R.ecx >>> 0)) | 0; // 8d5194: mov ebp, ecx
        R.push((R.edi >>> 0)); // 8d5196: push edi
        R.eax = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 8d5197: mov eax, dword ptr [esi + 0xc]
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 8d519a: lea ecx, [eax + eax*4]
        R.eax = (((R.eax + R.ecx * 2) | 0)) | 0; // 8d519d: lea eax, [eax + ecx*2]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 8d51a0: lea edx, [eax + eax*4]
        R.eax = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 8d51a3: mov eax, dword ptr [0xae23bc]
        R.edi = (((R.eax + R.edx * 2) | 0)) | 0; // 8d51a8: lea edi, [eax + edx*2]
        R.eax = (R.m.u32(((R.esi + 0x8) | 0) >>> 0)) | 0; // 8d51ab: mov eax, dword ptr [esi + 8]
        R.edx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 8d51ae: mov edx, dword ptr [0xae23b4]
        R.push((R.edi >>> 0)); // 8d51b4: push edi
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 8d51b5: lea ecx, [eax + eax*8]
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 8d51b8: add edx, eax
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 8d51ba: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 8d51bd: add ecx, eax
        R.eax = (((R.edx + R.ecx * 4) | 0)) | 0; // 8d51bf: lea eax, [edx + ecx*4]
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 8d51c2: mov ecx, dword ptr [0xae1050]
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.eax >>> 0)); // 8d51c8: mov dword ptr [esp + 0x18], eax
        R.call(0x4cf5a0, { n: 1, thisEcx: true, calleeClean: true }); // 8d51cc: call 0x4cf5a0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8d51d1: test eax, eax
        R.m.w32(((0xae1080) | 0) >>> 0, (R.eax >>> 0)); // 8d51d3: mov dword ptr [0xae1080], eax
        if (R.zf) { pc = 0x8d5201; continue; } // 8d51d8: je 0x8d5201
        pc = 0x8d51da; continue;
      case 0x8d51da:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x35) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8d51da: mov cl, byte ptr [eax + 0x35]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.logic(((R.ecx >>> 0) & 0xff) & 0x3f, 8)) & 0xff) << 0)) | 0; // 8d51dd: and cl, 0x3f
        R.sub(((R.ecx >>> 0) & 0xff), 0x5, 8); // 8d51e0: cmp cl, 5
        if (R.zf) { pc = 0x8d5201; continue; } // 8d51e3: je 0x8d5201
        pc = 0x8d51e5; continue;
      case 0x8d51e5:
        R.eax = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 8d51e5: mov eax, dword ptr [eax + 4]
        R.ecx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 8d51e8: mov ecx, dword ptr [0xae23b4]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 8d51ee: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 8d51f1: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 8d51f4: add edx, eax
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 8d51f6: add ecx, eax
        R.edx = (((R.ecx + R.edx * 4) | 0)) | 0; // 8d51f8: lea edx, [ecx + edx*4]
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.edx >>> 0)); // 8d51fb: mov dword ptr [esp + 0x10], edx
        pc = 0x8d5209; continue; // 8d51ff: jmp 0x8d5209
      case 0x8d5201:
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, 0x0); // 8d5201: mov dword ptr [esp + 0x10], 0
        pc = 0x8d5209; continue;
      case 0x8d5209:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8d5209: mov dl, byte ptr [esi + 0x2c]
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 8d520c: xor eax, eax
        R.sub(((R.edx >>> 0) & 0xff), 0x2, 8); // 8d520e: cmp dl, 2
        R.ecx = (((R.esp + 0xf8) | 0)) | 0; // 8d5211: lea ecx, [esp + 0xf8]
        R.eax = ((R.eax & 0xffffff00) | (((!R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 8d5218: setne al
        R.eax = (R.add((R.eax >>> 0), 0x2d, 32)) | 0; // 8d521b: add eax, 0x2d
        R.push(0x1e); // 8d521e: push 0x1e
        R.push((R.ecx >>> 0)); // 8d5220: push ecx
        R.push((R.eax >>> 0)); // 8d5221: push eax
        R.push((R.esi >>> 0)); // 8d5222: push esi
        R.ecx = ((R.ebp >>> 0)) | 0; // 8d5223: mov ecx, ebp
        R.call(0x8d1130, { n: 4, thisEcx: true, calleeClean: true }); // 8d5225: call 0x8d1130
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 8d522a: test al, al
        R.m.w8(((R.esp + 0xf) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 8d522c: mov byte ptr [esp + 0xf], al
        if (R.zf) { pc = 0x8d53fb; continue; } // 8d5230: je 0x8d53fb
        pc = 0x8d5236; continue;
      case 0x8d5236:
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 8d5236: mov ecx, dword ptr [0xae1050]
        R.push((R.edi >>> 0)); // 8d523c: push edi
        R.call(0x4cf5a0, { n: 1, thisEcx: true, calleeClean: true }); // 8d523d: call 0x4cf5a0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8d5242: test eax, eax
        R.m.w32(((0xae1080) | 0) >>> 0, (R.eax >>> 0)); // 8d5244: mov dword ptr [0xae1080], eax
        if (R.zf) { pc = 0x8d526e; continue; } // 8d5249: je 0x8d526e
        pc = 0x8d524b; continue;
      case 0x8d524b:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + 0x35) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8d524b: mov dl, byte ptr [eax + 0x35]
        R.edx = ((R.edx & 0xffffff00) | (((R.logic(((R.edx >>> 0) & 0xff) & 0x3f, 8)) & 0xff) << 0)) | 0; // 8d524e: and dl, 0x3f
        R.sub(((R.edx >>> 0) & 0xff), 0x5, 8); // 8d5251: cmp dl, 5
        if (R.zf) { pc = 0x8d526e; continue; } // 8d5254: je 0x8d526e
        pc = 0x8d5256; continue;
      case 0x8d5256:
        R.eax = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 8d5256: mov eax, dword ptr [eax + 4]
        R.edx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 8d5259: mov edx, dword ptr [0xae23b4]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 8d525f: lea ecx, [eax + eax*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 8d5262: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 8d5265: add ecx, eax
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 8d5267: add edx, eax
        R.ebp = (((R.edx + R.ecx * 4) | 0)) | 0; // 8d5269: lea ebp, [edx + ecx*4]
        pc = 0x8d5270; continue; // 8d526c: jmp 0x8d5270
      case 0x8d526e:
        R.ebp = (R.logic((R.ebp >>> 0) ^ (R.ebp >>> 0), 32)) | 0; // 8d526e: xor ebp, ebp
        pc = 0x8d5270; continue;
      case 0x8d5270:
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 8d5270: mov ecx, dword ptr [0xae1050]
        R.push((R.edi >>> 0)); // 8d5276: push edi
        R.call(0x4cf5a0, { n: 1, thisEcx: true, calleeClean: true }); // 8d5277: call 0x4cf5a0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8d527c: test eax, eax
        R.m.w32(((0xae1080) | 0) >>> 0, (R.eax >>> 0)); // 8d527e: mov dword ptr [0xae1080], eax
        if (R.zf) { pc = 0x8d5299; continue; } // 8d5283: je 0x8d5299
        pc = 0x8d5285; continue;
      case 0x8d5285:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.eax + 0x35) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8d5285: mov al, byte ptr [eax + 0x35]
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 8d5288: xor ecx, ecx
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) & 0x3f, 8)) & 0xff) << 0)) | 0; // 8d528a: and al, 0x3f
        R.sub(((R.eax >>> 0) & 0xff), 0x5, 8); // 8d528c: cmp al, 5
        R.ecx = ((R.ecx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 8d528e: sete cl
        R.eax = ((R.ecx >>> 0)) | 0; // 8d5291: mov eax, ecx
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8d5293: test eax, eax
        if (R.zf) { pc = 0x8d5299; continue; } // 8d5295: je 0x8d5299
        pc = 0x8d5297; continue;
      case 0x8d5297:
        R.ebp = (R.logic((R.ebp >>> 0) ^ (R.ebp >>> 0), 32)) | 0; // 8d5297: xor ebp, ebp
        pc = 0x8d5299; continue;
      case 0x8d5299:
        R.push((R.ebx >>> 0)); // 8d5299: push ebx
        R.ebx = ((R.ebx & 0xffff0000) | (((R.m.u16(((R.esp + 0x188) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 8d529a: mov bx, word ptr [esp + 0x188]
        R.sub(((R.ebx >>> 0) & 0xffff), 0x6, 16); // 8d52a2: cmp bx, 6
        if (!R.zf) { pc = 0x8d52b1; continue; } // 8d52a6: jne 0x8d52b1
        pc = 0x8d52a8; continue;
      case 0x8d52a8:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x2f) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8d52a8: mov al, byte ptr [esi + 0x2f]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 8d52ab: test al, al
        if (R.zf) { pc = 0x8d52b1; continue; } // 8d52ad: je 0x8d52b1
        pc = 0x8d52af; continue;
      case 0x8d52af:
        R.ebp = (R.logic((R.ebp >>> 0) ^ (R.ebp >>> 0), 32)) | 0; // 8d52af: xor ebp, ebp
        pc = 0x8d52b1; continue;
      case 0x8d52b1:
        R.push(0x0); // 8d52b1: push 0
        R.push(0xfa1); // 8d52b3: push 0xfa1
        R.ecx = (((R.esp + 0x24) | 0)) | 0; // 8d52b8: lea ecx, [esp + 0x24]
        R.call(0x77bbe0, { n: 2, thisEcx: true, calleeClean: true }); // 8d52bc: call 0x77bbe0
        R.edx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 8d52c1: mov edx, dword ptr [edi]
        R.ecx = (((R.esp + 0x1c) | 0)) | 0; // 8d52c3: lea ecx, [esp + 0x1c]
        R.push((R.edx >>> 0)); // 8d52c7: push edx
        R.push(0x0); // 8d52c8: push 0
        R.m.w32(((R.esp + 0x184) | 0) >>> 0, 0x0); // 8d52ca: mov dword ptr [esp + 0x184], 0
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 8d52d5: call 0x785790
        R.eax = (R.m.u32(((R.edi + 0x4) | 0) >>> 0)) | 0; // 8d52da: mov eax, dword ptr [edi + 4]
        R.ecx = (R.m.u32(((R.eax + 0x33) | 0) >>> 0)) | 0; // 8d52dd: mov ecx, dword ptr [eax + 0x33]
        R.push((R.ecx >>> 0)); // 8d52e0: push ecx
        R.push(0x1); // 8d52e1: push 1
        R.ecx = (((R.esp + 0x24) | 0)) | 0; // 8d52e3: lea ecx, [esp + 0x24]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 8d52e7: call 0x785790
        R.edx = (R.m.u32(((R.edi + 0x8) | 0) >>> 0)) | 0; // 8d52ec: mov edx, dword ptr [edi + 8]
        R.ecx = (((R.esp + 0x1c) | 0)) | 0; // 8d52ef: lea ecx, [esp + 0x1c]
        R.eax = (R.m.u32(((R.edx + 0x33) | 0) >>> 0)) | 0; // 8d52f3: mov eax, dword ptr [edx + 0x33]
        R.push((R.eax >>> 0)); // 8d52f6: push eax
        R.push(0x2); // 8d52f7: push 2
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 8d52f9: call 0x785790
        R.ecx = (R.m.u32(((R.edi + 0xc) | 0) >>> 0)) | 0; // 8d52fe: mov ecx, dword ptr [edi + 0xc]
        R.edx = (R.m.u32(((R.ecx + 0x33) | 0) >>> 0)) | 0; // 8d5301: mov edx, dword ptr [ecx + 0x33]
        R.ecx = (((R.esp + 0x1c) | 0)) | 0; // 8d5304: lea ecx, [esp + 0x1c]
        R.push((R.edx >>> 0)); // 8d5308: push edx
        R.push(0x3); // 8d5309: push 3
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 8d530b: call 0x785790
        R.logic((R.ebp >>> 0) & (R.ebp >>> 0), 32); // 8d5310: test ebp, ebp
        if (R.zf) { pc = 0x8d5319; continue; } // 8d5312: je 0x8d5319
        pc = 0x8d5314; continue;
      case 0x8d5314:
        R.eax = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 8d5314: mov eax, dword ptr [ebp]
        pc = 0x8d531c; continue; // 8d5317: jmp 0x8d531c
      case 0x8d5319:
        R.eax = (R.logic((R.eax >>> 0) | 0xffffffff, 32)) | 0; // 8d5319: or eax, 0xffffffff
        pc = 0x8d531c; continue;
      case 0x8d531c:
        R.push((R.eax >>> 0)); // 8d531c: push eax
        R.push(0x4); // 8d531d: push 4
        R.ecx = (((R.esp + 0x24) | 0)) | 0; // 8d531f: lea ecx, [esp + 0x24]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 8d5323: call 0x785790
        R.eax = (R.m.u32(((R.esi + 0x8) | 0) >>> 0)) | 0; // 8d5328: mov eax, dword ptr [esi + 8]
        R.ecx = (((R.esp + 0x1c) | 0)) | 0; // 8d532b: lea ecx, [esp + 0x1c]
        R.push((R.eax >>> 0)); // 8d532f: push eax
        R.push(0x5); // 8d5330: push 5
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 8d5332: call 0x785790
        R.ecx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 8d5337: mov ecx, dword ptr [esi + 4]
        R.push((R.ecx >>> 0)); // 8d533a: push ecx
        R.push(0x6); // 8d533b: push 6
        R.ecx = (((R.esp + 0x24) | 0)) | 0; // 8d533d: lea ecx, [esp + 0x24]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 8d5341: call 0x785790
        R.edx = (((R.m.u8(((R.esi + 0x2c) | 0) >>> 0)) << 24 >> 24)) | 0; // 8d5346: movsx edx, byte ptr [esi + 0x2c]
        R.push((R.edx >>> 0)); // 8d534a: push edx
        R.push(0x7); // 8d534b: push 7
        R.ecx = (((R.esp + 0x24) | 0)) | 0; // 8d534d: lea ecx, [esp + 0x24]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 8d5351: call 0x785790
        R.eax = (((((R.ebx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 8d5356: movsx eax, bx
        R.push((R.eax >>> 0)); // 8d5359: push eax
        R.push(0x8); // 8d535a: push 8
        R.ecx = (((R.esp + 0x24) | 0)) | 0; // 8d535c: lea ecx, [esp + 0x24]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 8d5360: call 0x785790
        R.ecx = (((R.m.u8(((R.esi + 0x1f) | 0) >>> 0)) << 24 >> 24)) | 0; // 8d5365: movsx ecx, byte ptr [esi + 0x1f]
        R.push((R.ecx >>> 0)); // 8d5369: push ecx
        R.push(0x9); // 8d536a: push 9
        R.ecx = (((R.esp + 0x24) | 0)) | 0; // 8d536c: lea ecx, [esp + 0x24]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 8d5370: call 0x785790
        R.push(0x1); // 8d5375: push 1
        R.push(0x0); // 8d5377: push 0
        R.push(0x0); // 8d5379: push 0
        R.push(0x0); // 8d537b: push 0
        R.ecx = ((R.esi >>> 0)) | 0; // 8d537d: mov ecx, esi
        R.call(0x8e7a70, { n: 4, thisEcx: true, calleeClean: true }); // 8d537f: call 0x8e7a70
        R.push((R.eax >>> 0)); // 8d5384: push eax
        R.push(0xa); // 8d5385: push 0xa
        R.ecx = (((R.esp + 0x24) | 0)) | 0; // 8d5387: lea ecx, [esp + 0x24]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 8d538b: call 0x785790
        R.logic((R.ebp >>> 0) & (R.ebp >>> 0), 32); // 8d5390: test ebp, ebp
        R.ebx = (R.pop()) | 0; // 8d5392: pop ebx
        if (R.zf) { pc = 0x8d53a2; continue; } // 8d5393: je 0x8d53a2
        pc = 0x8d5395; continue;
      case 0x8d5395:
        R.ebp = (R.m.u32(((R.ebp + 0x57) | 0) >>> 0)) | 0; // 8d5395: mov ebp, dword ptr [ebp + 0x57]
        R.logic((R.ebp >>> 0) & (R.ebp >>> 0), 32); // 8d5398: test ebp, ebp
        if (R.zf) { pc = 0x8d53a2; continue; } // 8d539a: je 0x8d53a2
        pc = 0x8d539c; continue;
      case 0x8d539c:
        R.edx = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 8d539c: mov edx, dword ptr [ebp]
        R.push((R.edx >>> 0)); // 8d539f: push edx
        pc = 0x8d53a4; continue; // 8d53a0: jmp 0x8d53a4
      case 0x8d53a2:
        R.push(0xffffffff); // 8d53a2: push -1
        pc = 0x8d53a4; continue;
      case 0x8d53a4:
        R.push(0xb); // 8d53a4: push 0xb
        R.ecx = (((R.esp + 0x20) | 0)) | 0; // 8d53a6: lea ecx, [esp + 0x20]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 8d53aa: call 0x785790
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0xf) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8d53af: mov al, byte ptr [esp + 0xf]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 8d53b3: test al, al
        if (R.cLE) { pc = 0x8d53fb; continue; } // 8d53b5: jle 0x8d53fb
        pc = 0x8d53b7; continue;
      case 0x8d53b7:
        R.esi = (((R.esp + 0xf8) | 0)) | 0; // 8d53b7: lea esi, [esp + 0xf8]
        R.edi = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 8d53be: movsx edi, al
        pc = 0x8d53c1; continue;
      case 0x8d53c1:
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 8d53c1: mov eax, dword ptr [esi]
        R.ecx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 8d53c3: mov ecx, dword ptr [esp + 0x14]
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 8d53c7: cmp eax, ecx
        if (R.zf) { pc = 0x8d53d5; continue; } // 8d53c9: je 0x8d53d5
        pc = 0x8d53cb; continue;
      case 0x8d53cb:
        R.sub((R.eax >>> 0), R.m.u32(((R.esp + 0x10) | 0) >>> 0), 32); // 8d53cb: cmp eax, dword ptr [esp + 0x10]
        if (R.zf) { pc = 0x8d53d5; continue; } // 8d53cf: je 0x8d53d5
        pc = 0x8d53d1; continue;
      case 0x8d53d1:
        R.push(0x0); // 8d53d1: push 0
        pc = 0x8d53d7; continue; // 8d53d3: jmp 0x8d53d7
      case 0x8d53d5:
        R.push(0x1); // 8d53d5: push 1
        pc = 0x8d53d7; continue;
      case 0x8d53d7:
        R.push(0xc); // 8d53d7: push 0xc
        R.ecx = (((R.esp + 0x20) | 0)) | 0; // 8d53d9: lea ecx, [esp + 0x20]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 8d53dd: call 0x785790
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 8d53e2: mov eax, dword ptr [esi]
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 8d53e4: lea ecx, [esp + 0x18]
        R.push((R.eax >>> 0)); // 8d53e8: push eax
        R.push((R.ecx >>> 0)); // 8d53e9: push ecx
        R.ecx = (R.m.u32(((0xb7431c) | 0) >>> 0)) | 0; // 8d53ea: mov ecx, dword ptr [0xb7431c]
        R.call(0x7861e0, { n: 2, thisEcx: false, calleeClean: true }); // 8d53f0: call 0x7861e0
        R.esi = (R.add((R.esi >>> 0), 0x4, 32)) | 0; // 8d53f5: add esi, 4
        R.edi = (R.incdec((R.edi >>> 0), -1, 32)) | 0; // 8d53f8: dec edi
        if (!R.zf) { pc = 0x8d53c1; continue; } // 8d53f9: jne 0x8d53c1
        pc = 0x8d53fb; continue;
      case 0x8d53fb:
        R.ecx = (R.m.u32(((R.esp + 0x170) | 0) >>> 0)) | 0; // 8d53fb: mov ecx, dword ptr [esp + 0x170]
        R.edi = (R.pop()) | 0; // 8d5402: pop edi
        R.esi = (R.pop()) | 0; // 8d5403: pop esi
        R.ebp = (R.pop()) | 0; // 8d5404: pop ebp
        /* fs */ // 8d5405: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x170, 32)) | 0; // 8d540c: add esp, 0x170
        return R.ret(2); // 8d5412: ret 8
      default: throw new Error(`f_8d5170: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
