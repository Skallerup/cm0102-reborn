// 0x6eaea0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 48f150=1tc, 4a4850=1tc, 4b0700=1, 4cf5f0=2tc, 53b640=4, 53b900=1, 5409b0=1, 544410=2, 544520=2, 547770=2, 547790=2, 5477d0=2, 547840=2, 600a50=5, 62c400=1tc, 62c590=2tc, 6c38c0=1tc, 6d4280=0t, 7a7eb0=1c, 7c1e30=4tcf, 7c3a40=2c, 7c3bb0=2c, 7c3d20=1c, 7c47b0=2c, 8b1750=2tc, 944c9f=0, 945ff0=0
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_6eaea0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x6eaea0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x6eaea0:
        R.esp = (R.sub((R.esp >>> 0), 0x18, 32)) | 0; // 6eaea0: sub esp, 0x18
        R.eax = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 6eaea3: mov eax, dword ptr [esp + 0x1c]
        R.push((R.ebx >>> 0)); // 6eaea7: push ebx
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esp + 0x30) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6eaea8: mov bl, byte ptr [esp + 0x30]
        R.push((R.ebp >>> 0)); // 6eaeac: push ebp
        R.ebp = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 6eaead: mov ebp, dword ptr [esp + 0x28]
        R.push((R.esi >>> 0)); // 6eaeb1: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 6eaeb2: mov esi, ecx
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, 0x0); // 6eaeb4: mov dword ptr [esp + 0x10], 0
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x34) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6eaebc: mov cl, byte ptr [esp + 0x34]
        R.m.w8(((R.esp + 0xf) | 0) >>> 0, 0x0); // 6eaec0: mov byte ptr [esp + 0xf], 0
        R.m.w32(((R.esi + 0x19e) | 0) >>> 0, (R.eax >>> 0)); // 6eaec5: mov dword ptr [esi + 0x19e], eax
        R.m.w32(((R.esi + 0x69) | 0) >>> 0, (R.ebp >>> 0)); // 6eaecb: mov dword ptr [esi + 0x69], ebp
        R.m.w8(((R.esi) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 6eaece: mov byte ptr [esi], cl
        R.m.w8(((R.esi + 0x2e) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 6eaed0: mov byte ptr [esi + 0x2e], bl
        R.eax = (R.m.u32(((R.ebp + 0x61) | 0) >>> 0)) | 0; // 6eaed3: mov eax, dword ptr [ebp + 0x61]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6eaed6: test eax, eax
        if (R.zf) { pc = 0x6eaedf; continue; } // 6eaed8: je 0x6eaedf
        pc = 0x6eaeda; continue;
      case 0x6eaeda:
        R.m.w32(((R.esi + 0x6d) | 0) >>> 0, (R.eax >>> 0)); // 6eaeda: mov dword ptr [esi + 0x6d], eax
        pc = 0x6eaf46; continue; // 6eaedd: jmp 0x6eaf46
      case 0x6eaedf:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x30) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6eaedf: mov cl, byte ptr [esp + 0x30]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6eaee3: mov eax, dword ptr [esi + 0x19e]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 6eaee9: test cl, cl
        if (R.zf) { pc = 0x6eaef8; continue; } // 6eaeeb: je 0x6eaef8
        pc = 0x6eaeed; continue;
      case 0x6eaeed:
        R.edx = (R.m.u32(((R.eax + 0x4792) | 0) >>> 0)) | 0; // 6eaeed: mov edx, dword ptr [eax + 0x4792]
        R.eax = (R.m.u32(((R.edx + 0x20) | 0) >>> 0)) | 0; // 6eaef3: mov eax, dword ptr [edx + 0x20]
        pc = 0x6eaf01; continue; // 6eaef6: jmp 0x6eaf01
      case 0x6eaef8:
        R.eax = (R.m.u32(((R.eax + 0x4792) | 0) >>> 0)) | 0; // 6eaef8: mov eax, dword ptr [eax + 0x4792]
        R.eax = (R.m.u32(((R.eax + 0x1c) | 0) >>> 0)) | 0; // 6eaefe: mov eax, dword ptr [eax + 0x1c]
        pc = 0x6eaf01; continue;
      case 0x6eaf01:
        R.ecx = (R.m.u32(((R.ebp + 0x8) | 0) >>> 0)) | 0; // 6eaf01: mov ecx, dword ptr [ebp + 8]
        R.edx = (R.m.u32(((R.ebp + 0x4) | 0) >>> 0)) | 0; // 6eaf04: mov edx, dword ptr [ebp + 4]
        R.eax = (R.add((R.eax >>> 0), 0x4, 32)) | 0; // 6eaf07: add eax, 4
        R.push((R.eax >>> 0)); // 6eaf0a: push eax
        R.eax = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 6eaf0b: mov eax, dword ptr [ebp]
        R.push((R.ecx >>> 0)); // 6eaf0e: push ecx
        R.push((R.edx >>> 0)); // 6eaf0f: push edx
        R.push((R.eax >>> 0)); // 6eaf10: push eax
        R.push(0xa15ff4); // 6eaf11: push 0xa15ff4
        R.push(0xde1f64); // 6eaf16: push 0xde1f64
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 6eaf1b: call 0x944c9f
        R.ecx = (R.m.u32(((0xae236c) | 0) >>> 0)) | 0; // 6eaf20: mov ecx, dword ptr [0xae236c]
        R.push((R.ecx >>> 0)); // 6eaf26: push ecx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6eaf27: call 0x90cfc0
        R.ecx = (((R.eax * 8) | 0)) | 0; // 6eaf2c: lea ecx, [eax*8]
        R.esp = (R.add((R.esp >>> 0), 0x1c, 32)) | 0; // 6eaf33: add esp, 0x1c
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 6eaf36: sub ecx, eax
        R.eax = (R.m.u32(((0xae23c4) | 0) >>> 0)) | 0; // 6eaf38: mov eax, dword ptr [0xae23c4]
        R.edx = (((R.ecx + R.ecx * 4) | 0)) | 0; // 6eaf3d: lea edx, [ecx + ecx*4]
        R.ecx = (((R.eax + R.edx * 2) | 0)) | 0; // 6eaf40: lea ecx, [eax + edx*2]
        R.m.w32(((R.esi + 0x6d) | 0) >>> 0, (R.ecx >>> 0)); // 6eaf43: mov dword ptr [esi + 0x6d], ecx
        pc = 0x6eaf46; continue;
      case 0x6eaf46:
        R.eax = (R.m.u32(((R.esi + 0x69) | 0) >>> 0)) | 0; // 6eaf46: mov eax, dword ptr [esi + 0x69]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6eaf49: test eax, eax
        if (R.zf) { pc = 0x6eaf5e; continue; } // 6eaf4b: je 0x6eaf5e
        pc = 0x6eaf4d; continue;
      case 0x6eaf4d:
        R.edx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 6eaf4d: mov edx, dword ptr [eax]
        R.eax = (R.m.u32(((0xae2364) | 0) >>> 0)) | 0; // 6eaf4f: mov eax, dword ptr [0xae2364]
        R.sub((R.edx >>> 0), (R.eax >>> 0), 32); // 6eaf54: cmp edx, eax
        if (R.cL) { pc = 0x6eaf5e; continue; } // 6eaf56: jl 0x6eaf5e
        pc = 0x6eaf58; continue;
      case 0x6eaf58:
        R.m.w8(((R.esi + 0x17) | 0) >>> 0, 0xa); // 6eaf58: mov byte ptr [esi + 0x17], 0xa
        pc = 0x6eaf67; continue; // 6eaf5c: jmp 0x6eaf67
      case 0x6eaf5e:
        R.eax = (R.m.u32(((R.esi + 0x6d) | 0) >>> 0)) | 0; // 6eaf5e: mov eax, dword ptr [esi + 0x6d]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x45) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6eaf61: mov cl, byte ptr [eax + 0x45]
        R.m.w8(((R.esi + 0x17) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 6eaf64: mov byte ptr [esi + 0x17], cl
        pc = 0x6eaf67; continue;
      case 0x6eaf67:
        R.logic((R.ebp >>> 0) & (R.ebp >>> 0), 32); // 6eaf67: test ebp, ebp
        if (R.zf) { pc = 0x6eaf77; continue; } // 6eaf69: je 0x6eaf77
        pc = 0x6eaf6b; continue;
      case 0x6eaf6b:
        R.edx = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 6eaf6b: mov edx, dword ptr [ebp]
        R.eax = (R.m.u32(((0xae2364) | 0) >>> 0)) | 0; // 6eaf6e: mov eax, dword ptr [0xae2364]
        R.sub((R.edx >>> 0), (R.eax >>> 0), 32); // 6eaf73: cmp edx, eax
        if (!R.cL) { pc = 0x6eafa9; continue; } // 6eaf75: jge 0x6eafa9
        pc = 0x6eaf77; continue;
      case 0x6eaf77:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6eaf77: mov cl, byte ptr [esi + 0x27]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6eaf7a: mov eax, dword ptr [esi + 0x19e]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 6eaf80: test cl, cl
        if (R.zf) { pc = 0x6eaf8f; continue; } // 6eaf82: je 0x6eaf8f
        pc = 0x6eaf84; continue;
      case 0x6eaf84:
        R.eax = (R.m.u32(((R.eax + 0x4792) | 0) >>> 0)) | 0; // 6eaf84: mov eax, dword ptr [eax + 0x4792]
        R.eax = (R.m.u32(((R.eax + 0x20) | 0) >>> 0)) | 0; // 6eaf8a: mov eax, dword ptr [eax + 0x20]
        pc = 0x6eaf98; continue; // 6eaf8d: jmp 0x6eaf98
      case 0x6eaf8f:
        R.ecx = (R.m.u32(((R.eax + 0x4792) | 0) >>> 0)) | 0; // 6eaf8f: mov ecx, dword ptr [eax + 0x4792]
        R.eax = (R.m.u32(((R.ecx + 0x1c) | 0) >>> 0)) | 0; // 6eaf95: mov eax, dword ptr [ecx + 0x1c]
        pc = 0x6eaf98; continue;
      case 0x6eaf98:
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 6eaf98: mov ecx, dword ptr [0xae1050]
        R.push((R.eax >>> 0)); // 6eaf9e: push eax
        R.push((R.ebp >>> 0)); // 6eaf9f: push ebp
        R.call(0x4cf5f0, { n: 2, thisEcx: true, calleeClean: true }); // 6eafa0: call 0x4cf5f0
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 6eafa5: mov dword ptr [esp + 0x10], eax
        pc = 0x6eafa9; continue;
      case 0x6eafa9:
        R.edx = (R.m.u32(((R.esi + 0x6d) | 0) >>> 0)) | 0; // 6eafa9: mov edx, dword ptr [esi + 0x6d]
        R.push((R.edi >>> 0)); // 6eafac: push edi
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.edx + 0xb) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6eafad: mov ax, word ptr [edx + 0xb]
        R.m.w16(((R.esi + 0x47) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 6eafb1: mov word ptr [esi + 0x47], ax
        R.ecx = (R.m.u32(((R.esi + 0x6d) | 0) >>> 0)) | 0; // 6eafb5: mov ecx, dword ptr [esi + 0x6d]
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.ecx + 0x9) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6eafb8: mov dx, word ptr [ecx + 9]
        R.m.w16(((R.esi + 0x49) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 6eafbc: mov word ptr [esi + 0x49], dx
        R.eax = (R.m.u32(((R.esi + 0x6d) | 0) >>> 0)) | 0; // 6eafc0: mov eax, dword ptr [esi + 0x6d]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.eax + 0xd) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6eafc3: mov cx, word ptr [eax + 0xd]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x34) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6eafc7: mov al, byte ptr [esp + 0x34]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6eafcb: test al, al
        R.m.w16(((R.esi + 0x4b) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 6eafcd: mov word ptr [esi + 0x4b], cx
        if (R.zf) { pc = 0x6eaff9; continue; } // 6eafd1: je 0x6eaff9
        pc = 0x6eafd3; continue;
      case 0x6eafd3:
        R.edx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6eafd3: mov edx, dword ptr [esi + 0x19e]
        R.eax = (R.m.u32(((R.edx + 0x4792) | 0) >>> 0)) | 0; // 6eafd9: mov eax, dword ptr [edx + 0x4792]
        R.ecx = (R.m.u32(((R.eax + 0x20) | 0) >>> 0)) | 0; // 6eafdf: mov ecx, dword ptr [eax + 0x20]
        R.m.w32(((R.esi + 0xf9) | 0) >>> 0, (R.ecx >>> 0)); // 6eafe2: mov dword ptr [esi + 0xf9], ecx
        R.edx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6eafe8: mov edx, dword ptr [esi + 0x19e]
        R.eax = (R.m.u32(((R.edx + 0x4792) | 0) >>> 0)) | 0; // 6eafee: mov eax, dword ptr [edx + 0x4792]
        R.edi = (R.m.u32(((R.eax + 0x1c) | 0) >>> 0)) | 0; // 6eaff4: mov edi, dword ptr [eax + 0x1c]
        pc = 0x6eb01d; continue; // 6eaff7: jmp 0x6eb01d
      case 0x6eaff9:
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6eaff9: mov ecx, dword ptr [esi + 0x19e]
        R.edx = (R.m.u32(((R.ecx + 0x4792) | 0) >>> 0)) | 0; // 6eafff: mov edx, dword ptr [ecx + 0x4792]
        R.eax = (R.m.u32(((R.edx + 0x1c) | 0) >>> 0)) | 0; // 6eb005: mov eax, dword ptr [edx + 0x1c]
        R.m.w32(((R.esi + 0xf9) | 0) >>> 0, (R.eax >>> 0)); // 6eb008: mov dword ptr [esi + 0xf9], eax
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6eb00e: mov ecx, dword ptr [esi + 0x19e]
        R.edx = (R.m.u32(((R.ecx + 0x4792) | 0) >>> 0)) | 0; // 6eb014: mov edx, dword ptr [ecx + 0x4792]
        R.edi = (R.m.u32(((R.edx + 0x20) | 0) >>> 0)) | 0; // 6eb01a: mov edi, dword ptr [edx + 0x20]
        pc = 0x6eb01d; continue;
      case 0x6eb01d:
        R.ecx = (R.m.u32(((0xb63d28) | 0) >>> 0)) | 0; // 6eb01d: mov ecx, dword ptr [0xb63d28]
        R.push(0x0); // 6eb023: push 0
        R.push((R.ebp >>> 0)); // 6eb025: push ebp
        R.call(0x62c590, { n: 2, thisEcx: true, calleeClean: true }); // 6eb026: call 0x62c590
        R.eax = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 6eb02b: movsx eax, ax
        R.m.w32(((R.esp + 0x2c) | 0) >>> 0, (R.eax >>> 0)); // 6eb02e: mov dword ptr [esp + 0x2c], eax
        R.push(0x0); // 6eb032: push 0
        R.fpush(R.m.s32(((R.esp + 0x30) | 0) >>> 0)); // 6eb034: fild dword ptr [esp + 0x30]
        R.push((R.ebp >>> 0)); // 6eb038: push ebp
        R.m.wf32(((R.esi + 0x4d) | 0) >>> 0, R.st[0]); // 6eb039: fst dword ptr [esi + 0x4d]
        R.m.wf32(((R.esi + 0x51) | 0) >>> 0, R.st[0]); R.fpop(); // 6eb03c: fstp dword ptr [esi + 0x51]
        R.ecx = (R.m.u32(((0xde1f44) | 0) >>> 0)) | 0; // 6eb03f: mov ecx, dword ptr [0xde1f44]
        R.call(0x8b1750, { n: 2, thisEcx: true, calleeClean: true }); // 6eb045: call 0x8b1750
        R.m.w32(((R.esi + 0x59) | 0) >>> 0, 0x0); // 6eb04a: mov dword ptr [esi + 0x59], 0
        R.ecx = (R.m.u32(((0xb63d28) | 0) >>> 0)) | 0; // 6eb051: mov ecx, dword ptr [0xb63d28]
        R.push((R.ebp >>> 0)); // 6eb057: push ebp
        R.call(0x62c400, { n: 1, thisEcx: true, calleeClean: true }); // 6eb058: call 0x62c400
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 6eb05d: cmp al, 2
        if (!R.zf) { pc = 0x6eb067; continue; } // 6eb05f: jne 0x6eb067
        pc = 0x6eb061; continue;
      case 0x6eb061:
        R.m.w8(((R.esi + 0x19) | 0) >>> 0, 0xfe); // 6eb061: mov byte ptr [esi + 0x19], 0xfe
        pc = 0x6eb0aa; continue; // 6eb065: jmp 0x6eb0aa
      case 0x6eb067:
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 6eb067: test bl, bl
        if (R.cL) { pc = 0x6eb097; continue; } // 6eb069: jl 0x6eb097
        pc = 0x6eb06b; continue;
      case 0x6eb06b:
        R.sub(((R.ebx >>> 0) & 0xff), 0xa, 8); // 6eb06b: cmp bl, 0xa
        if (!R.cLE) { pc = 0x6eb097; continue; } // 6eb06e: jg 0x6eb097
        pc = 0x6eb070; continue;
      case 0x6eb070:
        R.m.w8(((R.esi + 0x19) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 6eb070: mov byte ptr [esi + 0x19], bl
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6eb073: mov ecx, dword ptr [esi + 0x19e]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 6eb079: test ecx, ecx
        if (R.zf) { pc = 0x6eb08c; continue; } // 6eb07b: je 0x6eb08c
        pc = 0x6eb07d; continue;
      case 0x6eb07d:
        R.push((R.esi >>> 0)); // 6eb07d: push esi
        R.call(0x6c38c0, { n: 1, thisEcx: true, calleeClean: true }); // 6eb07e: call 0x6c38c0
        R.m.w16(((R.esi + 0x1bc) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 6eb083: mov word ptr [esi + 0x1bc], ax
        pc = 0x6eb0aa; continue; // 6eb08a: jmp 0x6eb0aa
      case 0x6eb08c:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 6eb08c: xor eax, eax
        R.m.w16(((R.esi + 0x1bc) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 6eb08e: mov word ptr [esi + 0x1bc], ax
        pc = 0x6eb0aa; continue; // 6eb095: jmp 0x6eb0aa
      case 0x6eb097:
        R.m.w8(((R.esi + 0x19) | 0) >>> 0, 0xff); // 6eb097: mov byte ptr [esi + 0x19], 0xff
        R.m.w16(((R.esi + 0x35) | 0) >>> 0, 0x1900); // 6eb09b: mov word ptr [esi + 0x35], 0x1900
        R.m.w16(((R.esi + 0x1bc) | 0) >>> 0, 0x0); // 6eb0a1: mov word ptr [esi + 0x1bc], 0
        pc = 0x6eb0aa; continue;
      case 0x6eb0aa:
        R.m.w8(((R.esi + 0x1f) | 0) >>> 0, 0xff); // 6eb0aa: mov byte ptr [esi + 0x1f], 0xff
        R.eax = (R.m.u32(((R.esi + 0x69) | 0) >>> 0)) | 0; // 6eb0ae: mov eax, dword ptr [esi + 0x69]
        R.m.w8(((R.esi + 0x22) | 0) >>> 0, 0xff); // 6eb0b1: mov byte ptr [esi + 0x22], 0xff
        R.m.w8(((R.esi + 0x20) | 0) >>> 0, 0xff); // 6eb0b5: mov byte ptr [esi + 0x20], 0xff
        R.m.w8(((R.esi + 0x21) | 0) >>> 0, 0xff); // 6eb0b9: mov byte ptr [esi + 0x21], 0xff
        R.edx = (0x19) | 0; // 6eb0bd: mov edx, 0x19
        R.ecx = (((R.m.u8(((R.eax + 0x5d) | 0) >>> 0)) << 24 >> 24)) | 0; // 6eb0c2: movsx ecx, byte ptr [eax + 0x5d]
        R.edx = (R.sub((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 6eb0c6: sub edx, ecx
        R.push((R.edi >>> 0)); // 6eb0c8: push edi
        R.edx = (R.shl((R.edx >>> 0), 0x1, 32)) | 0; // 6eb0c9: shl edx, 1
        R.m.w32(((R.esp + 0x30) | 0) >>> 0, (R.edx >>> 0)); // 6eb0cb: mov dword ptr [esp + 0x30], edx
        R.push((R.eax >>> 0)); // 6eb0cf: push eax
        R.fpush(R.m.s32(((R.esp + 0x34) | 0) >>> 0)); // 6eb0d0: fild dword ptr [esp + 0x34]
        R.m.w16(((R.esi + 0x31) | 0) >>> 0, 0x0); // 6eb0d4: mov word ptr [esi + 0x31], 0
        R.m.wf32(((R.esi + 0x1a2) | 0) >>> 0, R.st[0]); R.fpop(); // 6eb0da: fstp dword ptr [esi + 0x1a2]
        R.call(0x547790, { n: 2, thisEcx: false, calleeClean: false }); // 6eb0e0: call 0x547790
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 6eb0e5: add esp, 8
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6eb0e8: test eax, eax
        if (R.zf) { pc = 0x6eb0f3; continue; } // 6eb0ea: je 0x6eb0f3
        pc = 0x6eb0ec; continue;
      case 0x6eb0ec:
        R.m.w16(((R.esi + 0x31) | 0) >>> 0, R.add(R.m.u16(((R.esi + 0x31) | 0) >>> 0), 0xa, 16)); // 6eb0ec: add word ptr [esi + 0x31], 0xa
        pc = 0x6eb109; continue; // 6eb0f1: jmp 0x6eb109
      case 0x6eb0f3:
        R.eax = (R.m.u32(((R.esi + 0x69) | 0) >>> 0)) | 0; // 6eb0f3: mov eax, dword ptr [esi + 0x69]
        R.push((R.edi >>> 0)); // 6eb0f6: push edi
        R.push((R.eax >>> 0)); // 6eb0f7: push eax
        R.call(0x5477d0, { n: 2, thisEcx: false, calleeClean: false }); // 6eb0f8: call 0x5477d0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 6eb0fd: add esp, 8
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6eb100: test eax, eax
        if (R.zf) { pc = 0x6eb109; continue; } // 6eb102: je 0x6eb109
        pc = 0x6eb104; continue;
      case 0x6eb104:
        R.m.w16(((R.esi + 0x31) | 0) >>> 0, R.add(R.m.u16(((R.esi + 0x31) | 0) >>> 0), 0xffec, 16)); // 6eb104: add word ptr [esi + 0x31], -0x14
        pc = 0x6eb109; continue;
      case 0x6eb109:
        R.eax = (R.m.u32(((R.esi + 0xf9) | 0) >>> 0)) | 0; // 6eb109: mov eax, dword ptr [esi + 0xf9]
        R.ecx = (R.m.u32(((R.edi + 0xb3) | 0) >>> 0)) | 0; // 6eb10f: mov ecx, dword ptr [edi + 0xb3]
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 6eb115: cmp eax, ecx
        R.ebx = (0xfffffff6) | 0; // 6eb117: mov ebx, 0xfffffff6
        if (R.zf) { pc = 0x6eb12e; continue; } // 6eb11c: je 0x6eb12e
        pc = 0x6eb11e; continue;
      case 0x6eb11e:
        R.sub((R.eax >>> 0), R.m.u32(((R.edi + 0xb7) | 0) >>> 0), 32); // 6eb11e: cmp eax, dword ptr [edi + 0xb7]
        if (R.zf) { pc = 0x6eb12e; continue; } // 6eb124: je 0x6eb12e
        pc = 0x6eb126; continue;
      case 0x6eb126:
        R.sub((R.eax >>> 0), R.m.u32(((R.edi + 0xbb) | 0) >>> 0), 32); // 6eb126: cmp eax, dword ptr [edi + 0xbb]
        if (!R.zf) { pc = 0x6eb132; continue; } // 6eb12c: jne 0x6eb132
        pc = 0x6eb12e; continue;
      case 0x6eb12e:
        R.m.w16(((R.esi + 0x31) | 0) >>> 0, R.add(R.m.u16(((R.esi + 0x31) | 0) >>> 0), ((R.ebx >>> 0) & 0xffff), 16)); // 6eb12e: add word ptr [esi + 0x31], bx
        pc = 0x6eb132; continue;
      case 0x6eb132:
        R.ecx = (R.m.u32(((R.esi + 0x69) | 0) >>> 0)) | 0; // 6eb132: mov ecx, dword ptr [esi + 0x69]
        R.push((R.eax >>> 0)); // 6eb135: push eax
        R.push((R.ecx >>> 0)); // 6eb136: push ecx
        R.m.w16(((R.esi + 0x33) | 0) >>> 0, 0xa); // 6eb137: mov word ptr [esi + 0x33], 0xa
        R.call(0x547790, { n: 2, thisEcx: false, calleeClean: false }); // 6eb13d: call 0x547790
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 6eb142: add esp, 8
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6eb145: test eax, eax
        if (R.zf) { pc = 0x6eb150; continue; } // 6eb147: je 0x6eb150
        pc = 0x6eb149; continue;
      case 0x6eb149:
        R.m.w16(((R.esi + 0x33) | 0) >>> 0, R.add(R.m.u16(((R.esi + 0x33) | 0) >>> 0), 0x1e, 16)); // 6eb149: add word ptr [esi + 0x33], 0x1e
        pc = 0x6eb16b; continue; // 6eb14e: jmp 0x6eb16b
      case 0x6eb150:
        R.edx = (R.m.u32(((R.esi + 0xf9) | 0) >>> 0)) | 0; // 6eb150: mov edx, dword ptr [esi + 0xf9]
        R.eax = (R.m.u32(((R.esi + 0x69) | 0) >>> 0)) | 0; // 6eb156: mov eax, dword ptr [esi + 0x69]
        R.push((R.edx >>> 0)); // 6eb159: push edx
        R.push((R.eax >>> 0)); // 6eb15a: push eax
        R.call(0x5477d0, { n: 2, thisEcx: false, calleeClean: false }); // 6eb15b: call 0x5477d0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 6eb160: add esp, 8
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6eb163: test eax, eax
        if (R.zf) { pc = 0x6eb16b; continue; } // 6eb165: je 0x6eb16b
        pc = 0x6eb167; continue;
      case 0x6eb167:
        R.m.w16(((R.esi + 0x33) | 0) >>> 0, R.add(R.m.u16(((R.esi + 0x33) | 0) >>> 0), ((R.ebx >>> 0) & 0xffff), 16)); // 6eb167: add word ptr [esi + 0x33], bx
        pc = 0x6eb16b; continue;
      case 0x6eb16b:
        R.ecx = (R.m.u32(((R.esi + 0xf9) | 0) >>> 0)) | 0; // 6eb16b: mov ecx, dword ptr [esi + 0xf9]
        R.eax = (R.m.u32(((R.edi + 0xb3) | 0) >>> 0)) | 0; // 6eb171: mov eax, dword ptr [edi + 0xb3]
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 6eb177: cmp ecx, eax
        if (R.zf) { pc = 0x6eb18b; continue; } // 6eb179: je 0x6eb18b
        pc = 0x6eb17b; continue;
      case 0x6eb17b:
        R.sub((R.ecx >>> 0), R.m.u32(((R.edi + 0xb7) | 0) >>> 0), 32); // 6eb17b: cmp ecx, dword ptr [edi + 0xb7]
        if (R.zf) { pc = 0x6eb18b; continue; } // 6eb181: je 0x6eb18b
        pc = 0x6eb183; continue;
      case 0x6eb183:
        R.sub((R.ecx >>> 0), R.m.u32(((R.edi + 0xbb) | 0) >>> 0), 32); // 6eb183: cmp ecx, dword ptr [edi + 0xbb]
        if (!R.zf) { pc = 0x6eb190; continue; } // 6eb189: jne 0x6eb190
        pc = 0x6eb18b; continue;
      case 0x6eb18b:
        R.m.w16(((R.esi + 0x33) | 0) >>> 0, R.add(R.m.u16(((R.esi + 0x33) | 0) >>> 0), 0x5, 16)); // 6eb18b: add word ptr [esi + 0x33], 5
        pc = 0x6eb190; continue;
      case 0x6eb190:
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6eb190: mov eax, dword ptr [esi + 0x19e]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esp + 0x34) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6eb196: mov bl, byte ptr [esp + 0x34]
        R.m.w8(((R.esi + 0x1d) | 0) >>> 0, 0x0); // 6eb19a: mov byte ptr [esi + 0x1d], 0
        R.m.w8(((R.esi + 0x1e) | 0) >>> 0, 0x0); // 6eb19e: mov byte ptr [esi + 0x1e], 0
        R.m.w16(((R.esi + 0x39) | 0) >>> 0, 0x0); // 6eb1a2: mov word ptr [esi + 0x39], 0
        R.m.w8(((R.esi + 0x2f) | 0) >>> 0, 0x0); // 6eb1a8: mov byte ptr [esi + 0x2f], 0
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + 0x8ebb) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6eb1ac: mov dl, byte ptr [eax + 0x8ebb]
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 6eb1b2: test dl, dl
        if (R.zf) { pc = 0x6eb39f; continue; } // 6eb1b4: je 0x6eb39f
        pc = 0x6eb1ba; continue;
      case 0x6eb1ba:
        R.eax = (R.m.u32(((R.eax + 0x4792) | 0) >>> 0)) | 0; // 6eb1ba: mov eax, dword ptr [eax + 0x4792]
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 6eb1c0: test bl, bl
        if (!R.zf) { pc = 0x6eb1d1; continue; } // 6eb1c2: jne 0x6eb1d1
        pc = 0x6eb1c4; continue;
      case 0x6eb1c4:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + 0x40) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6eb1c4: mov dl, byte ptr [eax + 0x40]
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 6eb1c7: test dl, dl
        if (R.zf) { pc = 0x6eb39f; continue; } // 6eb1c9: je 0x6eb39f
        pc = 0x6eb1cf; continue;
      case 0x6eb1cf:
        pc = 0x6eb1dc; continue; // 6eb1cf: jmp 0x6eb1dc
      case 0x6eb1d1:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + 0x41) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6eb1d1: mov dl, byte ptr [eax + 0x41]
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 6eb1d4: test dl, dl
        if (R.zf) { pc = 0x6eb39f; continue; } // 6eb1d6: je 0x6eb39f
        pc = 0x6eb1dc; continue;
      case 0x6eb1dc:
        R.logic((R.ebp >>> 0) & (R.ebp >>> 0), 32); // 6eb1dc: test ebp, ebp
        if (R.zf) { pc = 0x6eb1f1; continue; } // 6eb1de: je 0x6eb1f1
        pc = 0x6eb1e0; continue;
      case 0x6eb1e0:
        R.edx = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 6eb1e0: mov edx, dword ptr [ebp]
        R.edi = (R.m.u32(((0xae2364) | 0) >>> 0)) | 0; // 6eb1e3: mov edi, dword ptr [0xae2364]
        R.sub((R.edx >>> 0), (R.edi >>> 0), 32); // 6eb1e9: cmp edx, edi
        if (!R.cL) { pc = 0x6eb39f; continue; } // 6eb1eb: jge 0x6eb39f
        pc = 0x6eb1f1; continue;
      case 0x6eb1f1:
        R.sub(R.m.u8(((R.eax + 0x3a) | 0) >>> 0), 0x1, 8); // 6eb1f1: cmp byte ptr [eax + 0x3a], 1
        if (R.zf) { pc = 0x6eb39f; continue; } // 6eb1f5: je 0x6eb39f
        pc = 0x6eb1fb; continue;
      case 0x6eb1fb:
        R.push((R.ecx >>> 0)); // 6eb1fb: push ecx
        R.call(0x5409b0, { n: 1, thisEcx: false, calleeClean: false }); // 6eb1fc: call 0x5409b0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6eb201: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6eb204: test eax, eax
        if (!R.zf) { pc = 0x6eb3fd; continue; } // 6eb206: jne 0x6eb3fd
        pc = 0x6eb20c; continue;
      case 0x6eb20c:
        R.eax = (R.m.u32(((R.esi + 0xf9) | 0) >>> 0)) | 0; // 6eb20c: mov eax, dword ptr [esi + 0xf9]
        R.push((R.eax >>> 0)); // 6eb212: push eax
        R.call(0x53b900, { n: 1, thisEcx: false, calleeClean: false }); // 6eb213: call 0x53b900
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6eb218: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6eb21b: test eax, eax
        if (R.zf) { pc = 0x6eb24d; continue; } // 6eb21d: je 0x6eb24d
        pc = 0x6eb21f; continue;
      case 0x6eb21f:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ebp + 0x22) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6eb21f: mov al, byte ptr [ebp + 0x22]
        R.edi = (0xfffffc18) | 0; // 6eb222: mov edi, 0xfffffc18
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6eb227: test al, al
        R.ecx = ((R.ecx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 6eb229: sete cl
        R.m.w8(((R.esi + 0x30) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 6eb22c: mov byte ptr [esi + 0x30], cl
        R.m.w16(((R.esi + 0x3d) | 0) >>> 0, ((R.edi >>> 0) & 0xffff)); // 6eb22f: mov word ptr [esi + 0x3d], di
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u8(((R.ebp + 0x23) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6eb233: movzx dx, byte ptr [ebp + 0x23]
        R.m.w16(((R.esi + 0x3f) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 6eb238: mov word ptr [esi + 0x3f], dx
        R.m.w16(((R.esi + 0x43) | 0) >>> 0, ((R.edi >>> 0) & 0xffff)); // 6eb23c: mov word ptr [esi + 0x43], di
        R.m.w16(((R.esi + 0x45) | 0) >>> 0, ((R.edi >>> 0) & 0xffff)); // 6eb240: mov word ptr [esi + 0x45], di
        R.m.w16(((R.esi + 0x41) | 0) >>> 0, ((R.edi >>> 0) & 0xffff)); // 6eb244: mov word ptr [esi + 0x41], di
        pc = 0x6eb41a; continue; // 6eb248: jmp 0x6eb41a
      case 0x6eb24d:
        R.eax = (R.m.u32(((R.esi + 0xf9) | 0) >>> 0)) | 0; // 6eb24d: mov eax, dword ptr [esi + 0xf9]
        R.ecx = (R.m.u32(((R.eax + 0x53) | 0) >>> 0)) | 0; // 6eb253: mov ecx, dword ptr [eax + 0x53]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ecx + 0x11c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6eb256: mov dl, byte ptr [ecx + 0x11c]
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 6eb25c: test dl, dl
        if (R.zf) { pc = 0x6eb3fd; continue; } // 6eb25e: je 0x6eb3fd
        pc = 0x6eb264; continue;
      case 0x6eb264:
        R.eax = (R.m.u32(((R.eax + 0x57) | 0) >>> 0)) | 0; // 6eb264: mov eax, dword ptr [eax + 0x57]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6eb267: test eax, eax
        if (R.zf) { pc = 0x6eb3fd; continue; } // 6eb269: je 0x6eb3fd
        pc = 0x6eb26f; continue;
      case 0x6eb26f:
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 6eb26f: mov eax, dword ptr [eax]
        R.edx = (R.m.u32(((0xadadfc) | 0) >>> 0)) | 0; // 6eb271: mov edx, dword ptr [0xadadfc]
        R.sub(R.m.u32(((R.edx + R.eax * 4) | 0) >>> 0), 0x0, 32); // 6eb277: cmp dword ptr [edx + eax*4], 0
        if (R.zf) { pc = 0x6eb3fd; continue; } // 6eb27b: je 0x6eb3fd
        pc = 0x6eb281; continue;
      case 0x6eb281:
        R.eax = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 6eb281: mov eax, dword ptr [ecx]
        R.ecx = (R.m.u32(((0x9cf36c) | 0) >>> 0)) | 0; // 6eb283: mov ecx, dword ptr [0x9cf36c]
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 6eb289: cmp eax, ecx
        if (!R.zf) { pc = 0x6eb29c; continue; } // 6eb28b: jne 0x6eb29c
        pc = 0x6eb28d; continue;
      case 0x6eb28d:
        R.sub(R.m.u16(((0xae2c92) | 0) >>> 0), 0x7d2, 16); // 6eb28d: cmp word ptr [0xae2c92], 0x7d2
        if (R.cf) { pc = 0x6eb3fd; continue; } // 6eb296: jb 0x6eb3fd
        pc = 0x6eb29c; continue;
      case 0x6eb29c:
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6eb29c: mov ecx, dword ptr [esi + 0x19e]
        R.edi = (0xfffffc18) | 0; // 6eb2a2: mov edi, 0xfffffc18
        R.m.w16(((R.esi + 0x3f) | 0) >>> 0, ((R.edi >>> 0) & 0xffff)); // 6eb2a7: mov word ptr [esi + 0x3f], di
        R.eax = (R.m.u32(((R.ecx + 0x4792) | 0) >>> 0)) | 0; // 6eb2ab: mov eax, dword ptr [ecx + 0x4792]
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 6eb2b1: mov ecx, dword ptr [eax]
        R.sub((R.ecx >>> 0), 0xffffffff, 32); // 6eb2b3: cmp ecx, -1
        if (R.cLE) { pc = 0x6eb2f3; continue; } // 6eb2b6: jle 0x6eb2f3
        pc = 0x6eb2b8; continue;
      case 0x6eb2b8:
        R.edx = ((R.ecx >>> 0)) | 0; // 6eb2b8: mov edx, ecx
        R.push((R.edx >>> 0)); // 6eb2ba: push edx
        R.call(0x4b0700, { n: 1, thisEcx: false, calleeClean: false }); // 6eb2bb: call 0x4b0700
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6eb2c0: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6eb2c3: test eax, eax
        if (R.zf) { pc = 0x6eb2f3; continue; } // 6eb2c5: je 0x6eb2f3
        pc = 0x6eb2c7; continue;
      case 0x6eb2c7:
        R.eax = (R.m.u32(((R.esi + 0x6d) | 0) >>> 0)) | 0; // 6eb2c7: mov eax, dword ptr [esi + 0x6d]
        R.ecx = (R.m.u32(((0xb74350) | 0) >>> 0)) | 0; // 6eb2ca: mov ecx, dword ptr [0xb74350]
        R.push(0x2); // 6eb2d0: push 2
        R.push((R.eax >>> 0)); // 6eb2d2: push eax
        R.call(0x7c47b0, { n: 2, thisEcx: false, calleeClean: true }); // 6eb2d3: call 0x7c47b0
        R.ftol(); // 6eb2d8: call 0x945640
        R.m.w16(((R.esi + 0x41) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 6eb2dd: mov word ptr [esi + 0x41], ax
        R.ecx = (R.m.u32(((0xb74350) | 0) >>> 0)) | 0; // 6eb2e1: mov ecx, dword ptr [0xb74350]
        R.push((R.ebp >>> 0)); // 6eb2e7: push ebp
        R.call(0x7c3d20, { n: 1, thisEcx: false, calleeClean: true }); // 6eb2e8: call 0x7c3d20
        R.m.w16(((R.esi + 0x43) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 6eb2ed: mov word ptr [esi + 0x43], ax
        pc = 0x6eb2fb; continue; // 6eb2f1: jmp 0x6eb2fb
      case 0x6eb2f3:
        R.m.w16(((R.esi + 0x41) | 0) >>> 0, ((R.edi >>> 0) & 0xffff)); // 6eb2f3: mov word ptr [esi + 0x41], di
        R.m.w16(((R.esi + 0x43) | 0) >>> 0, ((R.edi >>> 0) & 0xffff)); // 6eb2f7: mov word ptr [esi + 0x43], di
        pc = 0x6eb2fb; continue;
      case 0x6eb2fb:
        R.ecx = (R.m.u32(((R.esi + 0xf9) | 0) >>> 0)) | 0; // 6eb2fb: mov ecx, dword ptr [esi + 0xf9]
        R.push((R.ecx >>> 0)); // 6eb301: push ecx
        R.ecx = (R.m.u32(((0xb74350) | 0) >>> 0)) | 0; // 6eb302: mov ecx, dword ptr [0xb74350]
        R.push((R.ebp >>> 0)); // 6eb308: push ebp
        R.call(0x7c3a40, { n: 2, thisEcx: false, calleeClean: true }); // 6eb309: call 0x7c3a40
        R.logic(((R.eax >>> 0) & 0xffff) & ((R.eax >>> 0) & 0xffff), 16); // 6eb30e: test ax, ax
        R.eax = (R.m.u32(((R.esi + 0xf9) | 0) >>> 0)) | 0; // 6eb311: mov eax, dword ptr [esi + 0xf9]
        R.edx = ((R.edx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 6eb317: sete dl
        R.m.w8(((R.esi + 0x30) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 6eb31a: mov byte ptr [esi + 0x30], dl
        R.ecx = (R.m.u32(((0xb74350) | 0) >>> 0)) | 0; // 6eb31d: mov ecx, dword ptr [0xb74350]
        R.push((R.eax >>> 0)); // 6eb323: push eax
        R.push((R.ebp >>> 0)); // 6eb324: push ebp
        R.call(0x7c3bb0, { n: 2, thisEcx: false, calleeClean: true }); // 6eb325: call 0x7c3bb0
        R.m.w16(((R.esi + 0x3d) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 6eb32a: mov word ptr [esi + 0x3d], ax
        R.m.w16(((R.esi + 0x45) | 0) >>> 0, ((R.edi >>> 0) & 0xffff)); // 6eb32e: mov word ptr [esi + 0x45], di
        R.eax = (R.m.u32(((R.ebp + 0x39) | 0) >>> 0)) | 0; // 6eb332: mov eax, dword ptr [ebp + 0x39]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6eb335: test eax, eax
        if (R.zf) { pc = 0x6eb41a; continue; } // 6eb337: je 0x6eb41a
        pc = 0x6eb33d; continue;
      case 0x6eb33d:
        R.push(0xae2c90); // 6eb33d: push 0xae2c90
        R.push((R.eax >>> 0)); // 6eb342: push eax
        R.call(0x547770, { n: 2, thisEcx: false, calleeClean: false }); // 6eb343: call 0x547770
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 6eb348: add esp, 8
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6eb34b: test eax, eax
        if (R.zf) { pc = 0x6eb41a; continue; } // 6eb34d: je 0x6eb41a
        pc = 0x6eb353; continue;
      case 0x6eb353:
        R.ecx = (R.m.u32(((R.esi + 0x6d) | 0) >>> 0)) | 0; // 6eb353: mov ecx, dword ptr [esi + 0x6d]
        R.push(0x40d00000); // 6eb356: push 0x40d00000
        R.push(0x1); // 6eb35b: push 1
        R.push(0x6); // 6eb35d: push 6
        R.push((R.ecx >>> 0)); // 6eb35f: push ecx
        R.ecx = (R.m.u32(((0xb74350) | 0) >>> 0)) | 0; // 6eb360: mov ecx, dword ptr [0xb74350]
        R.call(0x7c1e30, { n: 4, thisEcx: true, calleeClean: true, float: true }); // 6eb366: call 0x7c1e30
        R.fcom(R.st[0], 3.0); R.fpop(); // 6eb36b: fcomp qword ptr [0x968930]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6eb371: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 6eb373: test ah, 1
        if (!R.zf) { pc = 0x6eb41a; continue; } // 6eb376: jne 0x6eb41a
        pc = 0x6eb37c; continue;
      case 0x6eb37c:
        R.edx = (R.m.u32(((R.esi + 0x6d) | 0) >>> 0)) | 0; // 6eb37c: mov edx, dword ptr [esi + 0x6d]
        R.ecx = (R.m.u32(((0xb74350) | 0) >>> 0)) | 0; // 6eb37f: mov ecx, dword ptr [0xb74350]
        R.push(0x40d00000); // 6eb385: push 0x40d00000
        R.push(0x2); // 6eb38a: push 2
        R.push(0x6); // 6eb38c: push 6
        R.push((R.edx >>> 0)); // 6eb38e: push edx
        R.call(0x7c1e30, { n: 4, thisEcx: true, calleeClean: true, float: true }); // 6eb38f: call 0x7c1e30
        R.ftol(); // 6eb394: call 0x945640
        R.m.w16(((R.esi + 0x45) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 6eb399: mov word ptr [esi + 0x45], ax
        pc = 0x6eb41a; continue; // 6eb39d: jmp 0x6eb41a
      case 0x6eb39f:
        R.push((R.ecx >>> 0)); // 6eb39f: push ecx
        R.call(0x53b900, { n: 1, thisEcx: false, calleeClean: false }); // 6eb3a0: call 0x53b900
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6eb3a5: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6eb3a8: test eax, eax
        if (R.zf) { pc = 0x6eb3fd; continue; } // 6eb3aa: je 0x6eb3fd
        pc = 0x6eb3ac; continue;
      case 0x6eb3ac:
        R.eax = (R.m.u32(((R.esi + 0xf9) | 0) >>> 0)) | 0; // 6eb3ac: mov eax, dword ptr [esi + 0xf9]
        R.push((R.eax >>> 0)); // 6eb3b2: push eax
        R.call(0x5409b0, { n: 1, thisEcx: false, calleeClean: false }); // 6eb3b3: call 0x5409b0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6eb3b8: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6eb3bb: test eax, eax
        if (!R.zf) { pc = 0x6eb3fd; continue; } // 6eb3bd: jne 0x6eb3fd
        pc = 0x6eb3bf; continue;
      case 0x6eb3bf:
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6eb3bf: mov ecx, dword ptr [esi + 0x19e]
        R.edx = (R.m.u32(((R.ecx + 0x4792) | 0) >>> 0)) | 0; // 6eb3c5: mov edx, dword ptr [ecx + 0x4792]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edx + 0x40) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6eb3cb: mov al, byte ptr [edx + 0x40]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6eb3ce: test al, al
        if (R.zf) { pc = 0x6eb3fd; continue; } // 6eb3d0: je 0x6eb3fd
        pc = 0x6eb3d2; continue;
      case 0x6eb3d2:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ebp + 0x22) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6eb3d2: mov al, byte ptr [ebp + 0x22]
        R.edi = (0xfffffc18) | 0; // 6eb3d5: mov edi, 0xfffffc18
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6eb3da: test al, al
        R.eax = ((R.eax & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 6eb3dc: sete al
        R.m.w8(((R.esi + 0x30) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6eb3df: mov byte ptr [esi + 0x30], al
        R.m.w16(((R.esi + 0x3d) | 0) >>> 0, ((R.edi >>> 0) & 0xffff)); // 6eb3e2: mov word ptr [esi + 0x3d], di
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u8(((R.ebp + 0x23) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6eb3e6: movzx cx, byte ptr [ebp + 0x23]
        R.m.w16(((R.esi + 0x3f) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 6eb3eb: mov word ptr [esi + 0x3f], cx
        R.m.w16(((R.esi + 0x43) | 0) >>> 0, ((R.edi >>> 0) & 0xffff)); // 6eb3ef: mov word ptr [esi + 0x43], di
        R.m.w16(((R.esi + 0x45) | 0) >>> 0, ((R.edi >>> 0) & 0xffff)); // 6eb3f3: mov word ptr [esi + 0x45], di
        R.m.w16(((R.esi + 0x41) | 0) >>> 0, ((R.edi >>> 0) & 0xffff)); // 6eb3f7: mov word ptr [esi + 0x41], di
        pc = 0x6eb41a; continue; // 6eb3fb: jmp 0x6eb41a
      case 0x6eb3fd:
        R.edi = (0xfffffc18) | 0; // 6eb3fd: mov edi, 0xfffffc18
        R.m.w8(((R.esi + 0x30) | 0) >>> 0, 0x0); // 6eb402: mov byte ptr [esi + 0x30], 0
        R.m.w16(((R.esi + 0x3d) | 0) >>> 0, ((R.edi >>> 0) & 0xffff)); // 6eb406: mov word ptr [esi + 0x3d], di
        R.m.w16(((R.esi + 0x3f) | 0) >>> 0, ((R.edi >>> 0) & 0xffff)); // 6eb40a: mov word ptr [esi + 0x3f], di
        R.m.w16(((R.esi + 0x41) | 0) >>> 0, ((R.edi >>> 0) & 0xffff)); // 6eb40e: mov word ptr [esi + 0x41], di
        R.m.w16(((R.esi + 0x43) | 0) >>> 0, ((R.edi >>> 0) & 0xffff)); // 6eb412: mov word ptr [esi + 0x43], di
        R.m.w16(((R.esi + 0x45) | 0) >>> 0, ((R.edi >>> 0) & 0xffff)); // 6eb416: mov word ptr [esi + 0x45], di
        pc = 0x6eb41a; continue;
      case 0x6eb41a:
        R.eax = (R.m.u32(((R.esi + 0x6d) | 0) >>> 0)) | 0; // 6eb41a: mov eax, dword ptr [esi + 0x6d]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + 0x30) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6eb41d: mov dl, byte ptr [eax + 0x30]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x3b) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6eb420: mov cl, byte ptr [eax + 0x3b]
        R.sub(((R.edx >>> 0) & 0xff), ((R.ecx >>> 0) & 0xff), 8); // 6eb423: cmp dl, cl
        if (R.cLE) { pc = 0x6eb437; continue; } // 6eb425: jle 0x6eb437
        pc = 0x6eb427; continue;
      case 0x6eb427:
        R.m.w8(((R.esi + 0x2c) | 0) >>> 0, 0x0); // 6eb427: mov byte ptr [esi + 0x2c], 0
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + 0x3b) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6eb42b: mov dl, byte ptr [eax + 0x3b]
        R.ecx = ((R.ecx & 0xffffff00) | (((0x14) & 0xff) << 0)) | 0; // 6eb42e: mov cl, 0x14
        R.ecx = ((R.ecx & 0xffffff00) | (((R.sub(((R.ecx >>> 0) & 0xff), ((R.edx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6eb430: sub cl, dl
        R.m.w8(((R.esi + 0x2d) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 6eb432: mov byte ptr [esi + 0x2d], cl
        pc = 0x6eb445; continue; // 6eb435: jmp 0x6eb445
      case 0x6eb437:
        R.m.w8(((R.esi + 0x2c) | 0) >>> 0, 0x1); // 6eb437: mov byte ptr [esi + 0x2c], 1
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x30) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6eb43b: mov cl, byte ptr [eax + 0x30]
        R.edx = ((R.edx & 0xffffff00) | (((0x14) & 0xff) << 0)) | 0; // 6eb43e: mov dl, 0x14
        R.edx = ((R.edx & 0xffffff00) | (((R.sub(((R.edx >>> 0) & 0xff), ((R.ecx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6eb440: sub dl, cl
        R.m.w8(((R.esi + 0x2d) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 6eb442: mov byte ptr [esi + 0x2d], dl
        pc = 0x6eb445; continue;
      case 0x6eb445:
        R.eax = (R.m.u32(((R.ebp + 0x4) | 0) >>> 0)) | 0; // 6eb445: mov eax, dword ptr [ebp + 4]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6eb448: test eax, eax
        if (R.zf) { pc = 0x6eb457; continue; } // 6eb44a: je 0x6eb457
        pc = 0x6eb44c; continue;
      case 0x6eb44c:
        R.eax = (R.m.u32(((R.eax + 0x33) | 0) >>> 0)) | 0; // 6eb44c: mov eax, dword ptr [eax + 0x33]
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 6eb44f: or ecx, 0xffffffff
        R.m.w32(((R.esi + 0x5d) | 0) >>> 0, (R.eax >>> 0)); // 6eb452: mov dword ptr [esi + 0x5d], eax
        pc = 0x6eb45d; continue; // 6eb455: jmp 0x6eb45d
      case 0x6eb457:
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 6eb457: or ecx, 0xffffffff
        R.m.w32(((R.esi + 0x5d) | 0) >>> 0, (R.ecx >>> 0)); // 6eb45a: mov dword ptr [esi + 0x5d], ecx
        pc = 0x6eb45d; continue;
      case 0x6eb45d:
        R.eax = (R.m.u32(((R.ebp + 0x8) | 0) >>> 0)) | 0; // 6eb45d: mov eax, dword ptr [ebp + 8]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6eb460: test eax, eax
        if (R.zf) { pc = 0x6eb46c; continue; } // 6eb462: je 0x6eb46c
        pc = 0x6eb464; continue;
      case 0x6eb464:
        R.edx = (R.m.u32(((R.eax + 0x33) | 0) >>> 0)) | 0; // 6eb464: mov edx, dword ptr [eax + 0x33]
        R.m.w32(((R.esi + 0x61) | 0) >>> 0, (R.edx >>> 0)); // 6eb467: mov dword ptr [esi + 0x61], edx
        pc = 0x6eb46f; continue; // 6eb46a: jmp 0x6eb46f
      case 0x6eb46c:
        R.m.w32(((R.esi + 0x61) | 0) >>> 0, (R.ecx >>> 0)); // 6eb46c: mov dword ptr [esi + 0x61], ecx
        pc = 0x6eb46f; continue;
      case 0x6eb46f:
        R.eax = (R.m.u32(((R.ebp + 0xc) | 0) >>> 0)) | 0; // 6eb46f: mov eax, dword ptr [ebp + 0xc]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6eb472: test eax, eax
        if (R.zf) { pc = 0x6eb47e; continue; } // 6eb474: je 0x6eb47e
        pc = 0x6eb476; continue;
      case 0x6eb476:
        R.eax = (R.m.u32(((R.eax + 0x33) | 0) >>> 0)) | 0; // 6eb476: mov eax, dword ptr [eax + 0x33]
        R.m.w32(((R.esi + 0x65) | 0) >>> 0, (R.eax >>> 0)); // 6eb479: mov dword ptr [esi + 0x65], eax
        pc = 0x6eb481; continue; // 6eb47c: jmp 0x6eb481
      case 0x6eb47e:
        R.m.w32(((R.esi + 0x65) | 0) >>> 0, (R.ecx >>> 0)); // 6eb47e: mov dword ptr [esi + 0x65], ecx
        pc = 0x6eb481; continue;
      case 0x6eb481:
        R.m.w8(((R.esi + 0x27) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 6eb481: mov byte ptr [esi + 0x27], bl
        R.eax = (R.m.u32(((R.esi + 0xf9) | 0) >>> 0)) | 0; // 6eb484: mov eax, dword ptr [esi + 0xf9]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6eb48a: test eax, eax
        if (R.zf) { pc = 0x6eb502; continue; } // 6eb48c: je 0x6eb502
        pc = 0x6eb48e; continue;
      case 0x6eb48e:
        R.ecx = (R.m.u32(((R.eax + 0x53) | 0) >>> 0)) | 0; // 6eb48e: mov ecx, dword ptr [eax + 0x53]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 6eb491: test ecx, ecx
        if (R.zf) { pc = 0x6eb502; continue; } // 6eb493: je 0x6eb502
        pc = 0x6eb495; continue;
      case 0x6eb495:
        R.sub(R.m.u16(((R.eax + 0x80) | 0) >>> 0), 0x1676, 16); // 6eb495: cmp word ptr [eax + 0x80], 0x1676
        if (R.cLE) { pc = 0x6eb502; continue; } // 6eb49e: jle 0x6eb502
        pc = 0x6eb4a0; continue;
      case 0x6eb4a0:
        R.eax = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6eb4a0: movsx eax, bl
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6eb4a3: mov ecx, dword ptr [esi + 0x19e]
        R.edx = (((R.eax + R.eax * 2) | 0)) | 0; // 6eb4a9: lea edx, [eax + eax*2]
        R.eax = (((R.eax + R.edx * 4) | 0)) | 0; // 6eb4ac: lea eax, [eax + edx*4]
        R.eax = (R.shl((R.eax >>> 0), 0x4, 32)) | 0; // 6eb4af: shl eax, 4
        R.edx = (((R.eax + R.ecx + 0x9032) | 0)) | 0; // 6eb4b2: lea edx, [eax + ecx + 0x9032]
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 6eb4b9: test edx, edx
        if (!R.zf) { pc = 0x6eb502; continue; } // 6eb4bb: jne 0x6eb502
        pc = 0x6eb4bd; continue;
      case 0x6eb4bd:
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 6eb4bd: test bl, bl
        if (R.zf) { pc = 0x6eb4cc; continue; } // 6eb4bf: je 0x6eb4cc
        pc = 0x6eb4c1; continue;
      case 0x6eb4c1:
        R.eax = (R.m.u32(((R.ecx + 0x4792) | 0) >>> 0)) | 0; // 6eb4c1: mov eax, dword ptr [ecx + 0x4792]
        R.eax = (R.m.u32(((R.eax + 0x20) | 0) >>> 0)) | 0; // 6eb4c7: mov eax, dword ptr [eax + 0x20]
        pc = 0x6eb4d5; continue; // 6eb4ca: jmp 0x6eb4d5
      case 0x6eb4cc:
        R.ecx = (R.m.u32(((R.ecx + 0x4792) | 0) >>> 0)) | 0; // 6eb4cc: mov ecx, dword ptr [ecx + 0x4792]
        R.eax = (R.m.u32(((R.ecx + 0x1c) | 0) >>> 0)) | 0; // 6eb4d2: mov eax, dword ptr [ecx + 0x1c]
        pc = 0x6eb4d5; continue;
      case 0x6eb4d5:
        R.push(0x0); // 6eb4d5: push 0
        R.push(0x0); // 6eb4d7: push 0
        R.push(0x1); // 6eb4d9: push 1
        R.push(0x0); // 6eb4db: push 0
        R.push((R.eax >>> 0)); // 6eb4dd: push eax
        R.call(0x600a50, { n: 5, thisEcx: false, calleeClean: false }); // 6eb4de: call 0x600a50
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 6eb4e3: add esp, 0x14
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6eb4e6: test eax, eax
        if (!R.zf) { pc = 0x6eb502; continue; } // 6eb4e8: jne 0x6eb502
        pc = 0x6eb4ea; continue;
      case 0x6eb4ea:
        R.edx = (R.m.u32(((R.esi + 0xf9) | 0) >>> 0)) | 0; // 6eb4ea: mov edx, dword ptr [esi + 0xf9]
        R.eax = (R.m.u32(((R.edx + 0x53) | 0) >>> 0)) | 0; // 6eb4f0: mov eax, dword ptr [edx + 0x53]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x11c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6eb4f3: mov cl, byte ptr [eax + 0x11c]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 6eb4f9: test cl, cl
        if (!R.zf) { pc = 0x6eb502; continue; } // 6eb4fb: jne 0x6eb502
        pc = 0x6eb4fd; continue;
      case 0x6eb4fd:
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, 0x1); // 6eb4fd: mov byte ptr [esp + 0x13], 1
        pc = 0x6eb502; continue;
      case 0x6eb502:
        R.push(0x14); // 6eb502: push 0x14
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6eb504: call 0x90cfc0
        R.m.w8(((R.esi + 0x118) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6eb509: mov byte ptr [esi + 0x118], al
        R.eax = (R.m.u32(((R.esi + 0x6d) | 0) >>> 0)) | 0; // 6eb50f: mov eax, dword ptr [esi + 0x6d]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6eb512: add esp, 4
        R.sub(R.m.u8(((R.eax + 0xf) | 0) >>> 0), 0x14, 8); // 6eb515: cmp byte ptr [eax + 0xf], 0x14
        if (!R.zf) { pc = 0x6eb529; continue; } // 6eb519: jne 0x6eb529
        pc = 0x6eb51b; continue;
      case 0x6eb51b:
        R.ecx = (((R.m.u8(((R.eax + 0x21) | 0) >>> 0)) << 24 >> 24)) | 0; // 6eb51b: movsx ecx, byte ptr [eax + 0x21]
        R.edx = (0x23) | 0; // 6eb51f: mov edx, 0x23
        R.edx = (R.sub((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 6eb524: sub edx, ecx
        R.push((R.edx >>> 0)); // 6eb526: push edx
        pc = 0x6eb537; continue; // 6eb527: jmp 0x6eb537
      case 0x6eb529:
        R.eax = (((R.m.u8(((R.eax + 0x21) | 0) >>> 0)) << 24 >> 24)) | 0; // 6eb529: movsx eax, byte ptr [eax + 0x21]
        R.ecx = (0x1e) | 0; // 6eb52d: mov ecx, 0x1e
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 6eb532: sub ecx, eax
        R.ecx = (R.shl((R.ecx >>> 0), 0x1, 32)) | 0; // 6eb534: shl ecx, 1
        R.push((R.ecx >>> 0)); // 6eb536: push ecx
        pc = 0x6eb537; continue;
      case 0x6eb537:
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6eb537: call 0x90cfc0
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6eb53c: mov ecx, dword ptr [esi + 0x19e]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6eb542: add esp, 4
        R.m.w8(((R.esi + 0x119) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6eb545: mov byte ptr [esi + 0x119], al
        R.call(0x6d4280, { n: 0, thisEcx: true, calleeClean: false }); // 6eb54b: call 0x6d4280
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6eb550: test al, al
        if (!R.zf) { pc = 0x6eb9e3; continue; } // 6eb552: jne 0x6eb9e3
        pc = 0x6eb558; continue;
      case 0x6eb558:
        R.logic((R.ebp >>> 0) & (R.ebp >>> 0), 32); // 6eb558: test ebp, ebp
        if (R.zf) { pc = 0x6eb56c; continue; } // 6eb55a: je 0x6eb56c
        pc = 0x6eb55c; continue;
      case 0x6eb55c:
        R.edx = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 6eb55c: mov edx, dword ptr [ebp]
        R.eax = (R.m.u32(((0xae2364) | 0) >>> 0)) | 0; // 6eb55f: mov eax, dword ptr [0xae2364]
        R.sub((R.edx >>> 0), (R.eax >>> 0), 32); // 6eb564: cmp edx, eax
        if (!R.cL) { pc = 0x6eb9e3; continue; } // 6eb566: jge 0x6eb9e3
        pc = 0x6eb56c; continue;
      case 0x6eb56c:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6eb56c: mov cl, byte ptr [esi + 0x27]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6eb56f: mov eax, dword ptr [esi + 0x19e]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 6eb575: test cl, cl
        if (R.zf) { pc = 0x6eb584; continue; } // 6eb577: je 0x6eb584
        pc = 0x6eb579; continue;
      case 0x6eb579:
        R.eax = (R.m.u32(((R.eax + 0x4792) | 0) >>> 0)) | 0; // 6eb579: mov eax, dword ptr [eax + 0x4792]
        R.eax = (R.m.u32(((R.eax + 0x20) | 0) >>> 0)) | 0; // 6eb57f: mov eax, dword ptr [eax + 0x20]
        pc = 0x6eb58d; continue; // 6eb582: jmp 0x6eb58d
      case 0x6eb584:
        R.ecx = (R.m.u32(((R.eax + 0x4792) | 0) >>> 0)) | 0; // 6eb584: mov ecx, dword ptr [eax + 0x4792]
        R.eax = (R.m.u32(((R.ecx + 0x1c) | 0) >>> 0)) | 0; // 6eb58a: mov eax, dword ptr [ecx + 0x1c]
        pc = 0x6eb58d; continue;
      case 0x6eb58d:
        R.push((R.eax >>> 0)); // 6eb58d: push eax
        R.call(0x53b900, { n: 1, thisEcx: false, calleeClean: false }); // 6eb58e: call 0x53b900
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6eb593: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6eb596: test eax, eax
        if (R.zf) { pc = 0x6eb5ac; continue; } // 6eb598: je 0x6eb5ac
        pc = 0x6eb59a; continue;
      case 0x6eb59a:
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, 0x0); // 6eb59a: mov dword ptr [esp + 0x18], 0
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, 0x40140000); // 6eb5a2: mov dword ptr [esp + 0x1c], 0x40140000
        pc = 0x6eb616; continue; // 6eb5aa: jmp 0x6eb616
      case 0x6eb5ac:
        R.ecx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 6eb5ac: mov ecx, dword ptr [esp + 0x14]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 6eb5b0: test ecx, ecx
        if (R.zf) { pc = 0x6eb606; continue; } // 6eb5b2: je 0x6eb606
        pc = 0x6eb5b4; continue;
      case 0x6eb5b4:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ecx + 0x4f) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6eb5b4: mov dl, byte ptr [ecx + 0x4f]
        R.edx = ((R.edx & 0xffffff00) | (((R.shr(((R.edx >>> 0) & 0xff), 0x4, 8)) & 0xff) << 0)) | 0; // 6eb5b7: shr dl, 4
        R.eax = (((((R.edx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6eb5ba: movsx eax, dl
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 6eb5bd: dec eax
        if (R.zf) { pc = 0x6eb5de; continue; } // 6eb5be: je 0x6eb5de
        pc = 0x6eb5c0; continue;
      case 0x6eb5c0:
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 6eb5c0: dec eax
        if (R.zf) { pc = 0x6eb5d6; continue; } // 6eb5c1: je 0x6eb5d6
        pc = 0x6eb5c3; continue;
      case 0x6eb5c3:
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 6eb5c3: dec eax
        if (R.zf) { pc = 0x6eb5ce; continue; } // 6eb5c4: je 0x6eb5ce
        pc = 0x6eb5c6; continue;
      case 0x6eb5c6:
        R.fpush(3.0); // 6eb5c6: fld qword ptr [0x968930]
        pc = 0x6eb5e4; continue; // 6eb5cc: jmp 0x6eb5e4
      case 0x6eb5ce:
        R.fpush(0.75); // 6eb5ce: fld qword ptr [0x969040]
        pc = 0x6eb5e4; continue; // 6eb5d4: jmp 0x6eb5e4
      case 0x6eb5d6:
        R.fpush(0.5); // 6eb5d6: fld qword ptr [0x968968]
        pc = 0x6eb5e4; continue; // 6eb5dc: jmp 0x6eb5e4
      case 0x6eb5de:
        R.fpush(0.3); // 6eb5de: fld qword ptr [0x968e80]
        pc = 0x6eb5e4; continue;
      case 0x6eb5e4:
        R.eax = (((R.m.u8(((R.ecx + 0x44) | 0) >>> 0)) << 24 >> 24)) | 0; // 6eb5e4: movsx eax, byte ptr [ecx + 0x44]
        R.m.w32(((R.esp + 0x2c) | 0) >>> 0, (R.eax >>> 0)); // 6eb5e8: mov dword ptr [esp + 0x2c], eax
        R.fpush(R.m.s32(((R.esp + 0x2c) | 0) >>> 0)); // 6eb5ec: fild dword ptr [esp + 0x2c]
        R.st[0] = R.st[0] * 0.005; // 6eb5f0: fmul qword ptr [0x968ef0]
        R.st[0] = R.st[0] + 1.0; // 6eb5f6: fadd qword ptr [0x967890]
        R.st[0] = R.st[0] * R.st[1]; // 6eb5fc: fmul st(1)
        R.m.wf64(((R.esp + 0x18) | 0) >>> 0, R.st[0]); R.fpop(); // 6eb5fe: fstp qword ptr [esp + 0x18]
        R.fpop(); // 6eb602: fstp st(0)
        pc = 0x6eb616; continue; // 6eb604: jmp 0x6eb616
      case 0x6eb606:
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, 0x0); // 6eb606: mov dword ptr [esp + 0x18], 0
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, 0x3ff00000); // 6eb60e: mov dword ptr [esp + 0x1c], 0x3ff00000
        pc = 0x6eb616; continue;
      case 0x6eb616:
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6eb616: mov ecx, dword ptr [esi + 0x19e]
        R.ebp = (R.m.u32(((R.ecx + 0x4792) | 0) >>> 0)) | 0; // 6eb61c: mov ebp, dword ptr [ecx + 0x4792]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ebp + 0x40) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6eb622: mov al, byte ptr [ebp + 0x40]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6eb625: test al, al
        if (R.zf) { pc = 0x6eb66a; continue; } // 6eb627: je 0x6eb66a
        pc = 0x6eb629; continue;
      case 0x6eb629:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6eb629: mov al, byte ptr [esi + 0x27]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6eb62c: test al, al
        if (!R.zf) { pc = 0x6eb637; continue; } // 6eb62e: jne 0x6eb637
        pc = 0x6eb630; continue;
      case 0x6eb630:
        R.edx = ((R.ebp >>> 0)) | 0; // 6eb630: mov edx, ebp
        R.eax = (R.m.u32(((R.edx + 0x20) | 0) >>> 0)) | 0; // 6eb632: mov eax, dword ptr [edx + 0x20]
        pc = 0x6eb640; continue; // 6eb635: jmp 0x6eb640
      case 0x6eb637:
        R.eax = (R.m.u32(((R.ecx + 0x4792) | 0) >>> 0)) | 0; // 6eb637: mov eax, dword ptr [ecx + 0x4792]
        R.eax = (R.m.u32(((R.eax + 0x1c) | 0) >>> 0)) | 0; // 6eb63d: mov eax, dword ptr [eax + 0x1c]
        pc = 0x6eb640; continue;
      case 0x6eb640:
        R.edx = (R.m.u32(((R.ebp + 0x14) | 0) >>> 0)) | 0; // 6eb640: mov edx, dword ptr [ebp + 0x14]
        R.edi = (((R.m.u16(((R.edx + 0x69) | 0) >>> 0)) << 16 >> 16)) | 0; // 6eb643: movsx edi, word ptr [edx + 0x69]
        R.edx = (((R.m.u16(((R.eax + 0x80) | 0) >>> 0)) << 16 >> 16)) | 0; // 6eb647: movsx edx, word ptr [eax + 0x80]
        R.eax = (0x10624dd3) | 0; // 6eb64e: mov eax, 0x10624dd3
        { const p = BigInt(R.eax | 0) * BigInt((((R.edx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 6eb653: imul edx
        R.edx = (R.sar((R.edx >>> 0), 0x5, 32)) | 0; // 6eb655: sar edx, 5
        R.eax = ((R.edx >>> 0)) | 0; // 6eb658: mov eax, edx
        R.edx = (R.add((R.edx >>> 0), (R.edi >>> 0), 32)) | 0; // 6eb65a: add edx, edi
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 6eb65c: shr eax, 0x1f
        R.eax = (R.add((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 6eb65f: add eax, edx
        R.edx = R.eax < 0 ? -1 : 0; // 6eb661: cdq 
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 6eb662: sub eax, edx
        R.ebx = ((R.eax >>> 0)) | 0; // 6eb664: mov ebx, eax
        R.ebx = (R.sar((R.ebx >>> 0), 0x1, 32)) | 0; // 6eb666: sar ebx, 1
        pc = 0x6eb670; continue; // 6eb668: jmp 0x6eb670
      case 0x6eb66a:
        R.eax = (R.m.u32(((R.ebp + 0x14) | 0) >>> 0)) | 0; // 6eb66a: mov eax, dword ptr [ebp + 0x14]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.eax + 0x69) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6eb66d: mov bl, byte ptr [eax + 0x69]
        pc = 0x6eb670; continue;
      case 0x6eb670:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6eb670: mov dl, byte ptr [esi + 0x27]
        R.eax = (R.m.u32(((R.ecx + 0x4792) | 0) >>> 0)) | 0; // 6eb673: mov eax, dword ptr [ecx + 0x4792]
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 6eb679: test dl, dl
        if (R.zf) { pc = 0x6eb682; continue; } // 6eb67b: je 0x6eb682
        pc = 0x6eb67d; continue;
      case 0x6eb67d:
        R.edi = (R.m.u32(((R.eax + 0x20) | 0) >>> 0)) | 0; // 6eb67d: mov edi, dword ptr [eax + 0x20]
        pc = 0x6eb685; continue; // 6eb680: jmp 0x6eb685
      case 0x6eb682:
        R.edi = (R.m.u32(((R.eax + 0x1c) | 0) >>> 0)) | 0; // 6eb682: mov edi, dword ptr [eax + 0x1c]
        pc = 0x6eb685; continue;
      case 0x6eb685:
        R.eax = (R.m.u32(((R.ecx + 0x4792) | 0) >>> 0)) | 0; // 6eb685: mov eax, dword ptr [ecx + 0x4792]
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 6eb68b: test dl, dl
        if (!R.zf) { pc = 0x6eb694; continue; } // 6eb68d: jne 0x6eb694
        pc = 0x6eb68f; continue;
      case 0x6eb68f:
        R.eax = (R.m.u32(((R.eax + 0x20) | 0) >>> 0)) | 0; // 6eb68f: mov eax, dword ptr [eax + 0x20]
        pc = 0x6eb697; continue; // 6eb692: jmp 0x6eb697
      case 0x6eb694:
        R.eax = (R.m.u32(((R.eax + 0x1c) | 0) >>> 0)) | 0; // 6eb694: mov eax, dword ptr [eax + 0x1c]
        pc = 0x6eb697; continue;
      case 0x6eb697:
        R.sub(R.m.u32(((R.edi + 0xb3) | 0) >>> 0), (R.eax >>> 0), 32); // 6eb697: cmp dword ptr [edi + 0xb3], eax
        if (R.zf) { pc = 0x6eb6fd; continue; } // 6eb69d: je 0x6eb6fd
        pc = 0x6eb69f; continue;
      case 0x6eb69f:
        R.eax = (R.m.u32(((R.ecx + 0x4792) | 0) >>> 0)) | 0; // 6eb69f: mov eax, dword ptr [ecx + 0x4792]
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 6eb6a5: test dl, dl
        if (R.zf) { pc = 0x6eb6ae; continue; } // 6eb6a7: je 0x6eb6ae
        pc = 0x6eb6a9; continue;
      case 0x6eb6a9:
        R.edi = (R.m.u32(((R.eax + 0x20) | 0) >>> 0)) | 0; // 6eb6a9: mov edi, dword ptr [eax + 0x20]
        pc = 0x6eb6b1; continue; // 6eb6ac: jmp 0x6eb6b1
      case 0x6eb6ae:
        R.edi = (R.m.u32(((R.eax + 0x1c) | 0) >>> 0)) | 0; // 6eb6ae: mov edi, dword ptr [eax + 0x1c]
        pc = 0x6eb6b1; continue;
      case 0x6eb6b1:
        R.eax = (R.m.u32(((R.ecx + 0x4792) | 0) >>> 0)) | 0; // 6eb6b1: mov eax, dword ptr [ecx + 0x4792]
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 6eb6b7: test dl, dl
        if (!R.zf) { pc = 0x6eb6c0; continue; } // 6eb6b9: jne 0x6eb6c0
        pc = 0x6eb6bb; continue;
      case 0x6eb6bb:
        R.eax = (R.m.u32(((R.eax + 0x20) | 0) >>> 0)) | 0; // 6eb6bb: mov eax, dword ptr [eax + 0x20]
        pc = 0x6eb6c3; continue; // 6eb6be: jmp 0x6eb6c3
      case 0x6eb6c0:
        R.eax = (R.m.u32(((R.eax + 0x1c) | 0) >>> 0)) | 0; // 6eb6c0: mov eax, dword ptr [eax + 0x1c]
        pc = 0x6eb6c3; continue;
      case 0x6eb6c3:
        R.sub(R.m.u32(((R.edi + 0xb7) | 0) >>> 0), (R.eax >>> 0), 32); // 6eb6c3: cmp dword ptr [edi + 0xb7], eax
        if (R.zf) { pc = 0x6eb6fd; continue; } // 6eb6c9: je 0x6eb6fd
        pc = 0x6eb6cb; continue;
      case 0x6eb6cb:
        R.eax = (R.m.u32(((R.ecx + 0x4792) | 0) >>> 0)) | 0; // 6eb6cb: mov eax, dword ptr [ecx + 0x4792]
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 6eb6d1: test dl, dl
        if (R.zf) { pc = 0x6eb6da; continue; } // 6eb6d3: je 0x6eb6da
        pc = 0x6eb6d5; continue;
      case 0x6eb6d5:
        R.edi = (R.m.u32(((R.eax + 0x20) | 0) >>> 0)) | 0; // 6eb6d5: mov edi, dword ptr [eax + 0x20]
        pc = 0x6eb6dd; continue; // 6eb6d8: jmp 0x6eb6dd
      case 0x6eb6da:
        R.edi = (R.m.u32(((R.eax + 0x1c) | 0) >>> 0)) | 0; // 6eb6da: mov edi, dword ptr [eax + 0x1c]
        pc = 0x6eb6dd; continue;
      case 0x6eb6dd:
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 6eb6dd: test dl, dl
        if (!R.zf) { pc = 0x6eb6ec; continue; } // 6eb6df: jne 0x6eb6ec
        pc = 0x6eb6e1; continue;
      case 0x6eb6e1:
        R.ecx = (R.m.u32(((R.ecx + 0x4792) | 0) >>> 0)) | 0; // 6eb6e1: mov ecx, dword ptr [ecx + 0x4792]
        R.eax = (R.m.u32(((R.ecx + 0x20) | 0) >>> 0)) | 0; // 6eb6e7: mov eax, dword ptr [ecx + 0x20]
        pc = 0x6eb6f5; continue; // 6eb6ea: jmp 0x6eb6f5
      case 0x6eb6ec:
        R.edx = (R.m.u32(((R.ecx + 0x4792) | 0) >>> 0)) | 0; // 6eb6ec: mov edx, dword ptr [ecx + 0x4792]
        R.eax = (R.m.u32(((R.edx + 0x1c) | 0) >>> 0)) | 0; // 6eb6f2: mov eax, dword ptr [edx + 0x1c]
        pc = 0x6eb6f5; continue;
      case 0x6eb6f5:
        R.sub(R.m.u32(((R.edi + 0xbb) | 0) >>> 0), (R.eax >>> 0), 32); // 6eb6f5: cmp dword ptr [edi + 0xbb], eax
        if (!R.zf) { pc = 0x6eb700; continue; } // 6eb6fb: jne 0x6eb700
        pc = 0x6eb6fd; continue;
      case 0x6eb6fd:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.add(((R.ebx >>> 0) & 0xff), 0xa, 8)) & 0xff) << 0)) | 0; // 6eb6fd: add bl, 0xa
        pc = 0x6eb700; continue;
      case 0x6eb700:
        R.eax = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 6eb700: mov eax, dword ptr [ebp]
        R.sub((R.eax >>> 0), 0xffffffff, 32); // 6eb703: cmp eax, -1
        if (R.cLE) { pc = 0x6eb743; continue; } // 6eb706: jle 0x6eb743
        pc = 0x6eb708; continue;
      case 0x6eb708:
        R.ecx = (R.m.u32(((0xadadfc) | 0) >>> 0)) | 0; // 6eb708: mov ecx, dword ptr [0xadadfc]
        R.sub(R.m.u32(((R.ecx + R.eax * 4) | 0) >>> 0), 0x0, 32); // 6eb70e: cmp dword ptr [ecx + eax*4], 0
        if (!R.zf) { pc = 0x6eb743; continue; } // 6eb712: jne 0x6eb743
        pc = 0x6eb714; continue;
      case 0x6eb714:
        R.edx = (R.m.u32(((0x9cf668) | 0) >>> 0)) | 0; // 6eb714: mov edx, dword ptr [0x9cf668]
        R.m.w32(((R.ebp) | 0) >>> 0, (R.edx >>> 0)); // 6eb71a: mov dword ptr [ebp], edx
        R.eax = (R.m.u32(((0x9cf668) | 0) >>> 0)) | 0; // 6eb71d: mov eax, dword ptr [0x9cf668]
        R.edx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6eb722: mov edx, dword ptr [esi + 0x19e]
        R.ecx = (((R.eax + R.eax * 2) | 0)) | 0; // 6eb728: lea ecx, [eax + eax*2]
        R.ecx = (((R.ecx + R.ecx * 8) | 0)) | 0; // 6eb72b: lea ecx, [ecx + ecx*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x2, 32)) | 0; // 6eb72e: shl ecx, 2
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 6eb731: sub ecx, eax
        R.eax = (R.m.u32(((0xae23d0) | 0) >>> 0)) | 0; // 6eb733: mov eax, dword ptr [0xae23d0]
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 6eb738: add ecx, eax
        R.eax = (R.m.u32(((R.edx + 0x4792) | 0) >>> 0)) | 0; // 6eb73a: mov eax, dword ptr [edx + 0x4792]
        R.m.w32(((R.eax + 0x14) | 0) >>> 0, (R.ecx >>> 0)); // 6eb740: mov dword ptr [eax + 0x14], ecx
        pc = 0x6eb743; continue;
      case 0x6eb743:
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6eb743: mov eax, dword ptr [esi + 0x19e]
        R.ecx = (R.m.u32(((R.eax + 0x4792) | 0) >>> 0)) | 0; // 6eb749: mov ecx, dword ptr [eax + 0x4792]
        R.sub(R.m.u32(((R.ecx) | 0) >>> 0), 0xffffffff, 32); // 6eb74f: cmp dword ptr [ecx], -1
        if (R.cLE) { pc = 0x6eb783; continue; } // 6eb752: jle 0x6eb783
        pc = 0x6eb754; continue;
      case 0x6eb754:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6eb754: mov dl, byte ptr [esi + 0x27]
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 6eb757: test dl, dl
        if (R.zf) { pc = 0x6eb762; continue; } // 6eb759: je 0x6eb762
        pc = 0x6eb75b; continue;
      case 0x6eb75b:
        R.edx = ((R.ecx >>> 0)) | 0; // 6eb75b: mov edx, ecx
        R.eax = (R.m.u32(((R.edx + 0x20) | 0) >>> 0)) | 0; // 6eb75d: mov eax, dword ptr [edx + 0x20]
        pc = 0x6eb76b; continue; // 6eb760: jmp 0x6eb76b
      case 0x6eb762:
        R.eax = (R.m.u32(((R.eax + 0x4792) | 0) >>> 0)) | 0; // 6eb762: mov eax, dword ptr [eax + 0x4792]
        R.eax = (R.m.u32(((R.eax + 0x1c) | 0) >>> 0)) | 0; // 6eb768: mov eax, dword ptr [eax + 0x1c]
        pc = 0x6eb76b; continue;
      case 0x6eb76b:
        R.ecx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 6eb76b: mov ecx, dword ptr [ecx]
        R.edx = (R.m.u32(((0xadadfc) | 0) >>> 0)) | 0; // 6eb76d: mov edx, dword ptr [0xadadfc]
        R.push((R.eax >>> 0)); // 6eb773: push eax
        R.ecx = (R.m.u32(((R.edx + R.ecx * 4) | 0) >>> 0)) | 0; // 6eb774: mov ecx, dword ptr [edx + ecx*4]
        R.call(0x48f150, { n: 1, thisEcx: true, calleeClean: true }); // 6eb777: call 0x48f150
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6eb77c: test eax, eax
        if (!R.zf) { pc = 0x6eb783; continue; } // 6eb77e: jne 0x6eb783
        pc = 0x6eb780; continue;
      case 0x6eb780:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.add(((R.ebx >>> 0) & 0xff), 0xf6, 8)) & 0xff) << 0)) | 0; // 6eb780: add bl, 0xf6
        pc = 0x6eb783; continue;
      case 0x6eb783:
        R.eax = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6eb783: movsx eax, bl
        R.eax = (R.sub((R.eax >>> 0), 0xa, 32)) | 0; // 6eb786: sub eax, 0xa
        R.m.w32(((R.esp + 0x2c) | 0) >>> 0, (R.eax >>> 0)); // 6eb789: mov dword ptr [esp + 0x2c], eax
        R.fpush(R.m.s32(((R.esp + 0x2c) | 0) >>> 0)); // 6eb78d: fild dword ptr [esp + 0x2c]
        R.st[0] = R.st[0] * 0.05; // 6eb791: fmul qword ptr [0x967888]
        R.st[0] = R.st[0] + 1.0; // 6eb797: fadd qword ptr [0x967890]
        R.fpush(6.0); // 6eb79d: fld qword ptr [0x969000]
        R.call(0x945ff0, { n: 0, thisEcx: false, calleeClean: false }); // 6eb7a3: call 0x945ff0
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6eb7a8: mov al, byte ptr [esi + 0x27]
        R.m.wf64(((R.esp + 0x20) | 0) >>> 0, R.st[0]); R.fpop(); // 6eb7ab: fstp qword ptr [esp + 0x20]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6eb7af: test al, al
        if (!R.zf) { pc = 0x6eb81f; continue; } // 6eb7b1: jne 0x6eb81f
        pc = 0x6eb7b3; continue;
      case 0x6eb7b3:
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6eb7b3: mov eax, dword ptr [esi + 0x19e]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x1ad) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6eb7b9: mov cl, byte ptr [eax + 0x1ad]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 6eb7bf: test cl, cl
        if (!R.zf) { pc = 0x6eb81f; continue; } // 6eb7c1: jne 0x6eb81f
        pc = 0x6eb7c3; continue;
      case 0x6eb7c3:
        R.edx = (R.m.u32(((R.eax + 0x4792) | 0) >>> 0)) | 0; // 6eb7c3: mov edx, dword ptr [eax + 0x4792]
        R.ecx = (R.m.u32(((R.eax + 0x91d2) | 0) >>> 0)) | 0; // 6eb7c9: mov ecx, dword ptr [eax + 0x91d2]
        R.eax = (R.m.u32(((R.edx + 0x18) | 0) >>> 0)) | 0; // 6eb7cf: mov eax, dword ptr [edx + 0x18]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6eb7d2: test eax, eax
        if (R.zf) { pc = 0x6eb7e1; continue; } // 6eb7d4: je 0x6eb7e1
        pc = 0x6eb7d6; continue;
      case 0x6eb7d6:
        R.eax = (R.m.u32(((R.eax + 0x3c) | 0) >>> 0)) | 0; // 6eb7d6: mov eax, dword ptr [eax + 0x3c]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6eb7d9: test eax, eax
        R.m.w32(((R.esp + 0x2c) | 0) >>> 0, (R.eax >>> 0)); // 6eb7db: mov dword ptr [esp + 0x2c], eax
        if (!R.cLE) { pc = 0x6eb7e9; continue; } // 6eb7df: jg 0x6eb7e9
        pc = 0x6eb7e1; continue;
      case 0x6eb7e1:
        R.m.w32(((R.esp + 0x2c) | 0) >>> 0, 0x5dc); // 6eb7e1: mov dword ptr [esp + 0x2c], 0x5dc
        pc = 0x6eb7e9; continue;
      case 0x6eb7e9:
        R.ebp = (R.m.u32(((R.esp + 0x30) | 0) >>> 0)) | 0; // 6eb7e9: mov ebp, dword ptr [esp + 0x30]
        R.eax = (((R.m.u8(((R.ebp + 0x5b) | 0) >>> 0)) << 24 >> 24)) | 0; // 6eb7ed: movsx eax, byte ptr [ebp + 0x5b]
        R.m.w32(((R.esp + 0x30) | 0) >>> 0, (R.eax >>> 0)); // 6eb7f1: mov dword ptr [esp + 0x30], eax
        R.eax = (((R.ecx + R.ecx * 4) | 0)) | 0; // 6eb7f5: lea eax, [ecx + ecx*4]
        R.fpush(R.m.s32(((R.esp + 0x30) | 0) >>> 0)); // 6eb7f8: fild dword ptr [esp + 0x30]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 6eb7fc: lea eax, [eax + eax*4]
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 6eb7ff: lea ecx, [eax + eax*4]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 6eb802: shl ecx, 4
        R.m.w32(((R.esp + 0x30) | 0) >>> 0, (R.ecx >>> 0)); // 6eb805: mov dword ptr [esp + 0x30], ecx
        R.fpush(R.m.s32(((R.esp + 0x30) | 0) >>> 0)); // 6eb809: fild dword ptr [esp + 0x30]
        R.st[0] = R.st[0] * R.st[1]; // 6eb80d: fmul st(1)
        R.st[0] = R.st[0] * R.st[1]; // 6eb80f: fmul st(1)
        R.st[0] = R.st[0] * R.f64(((R.esp + 0x18) | 0)); // 6eb811: fmul qword ptr [esp + 0x18]
        R.st[0] = R.st[0] * R.f64(((R.esp + 0x20) | 0)); // 6eb815: fmul qword ptr [esp + 0x20]
        R.st[0] = R.st[0] / R.m.s32(((R.esp + 0x2c) | 0) >>> 0); // 6eb819: fidiv dword ptr [esp + 0x2c]
        pc = 0x6eb889; continue; // 6eb81d: jmp 0x6eb889
      case 0x6eb81f:
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6eb81f: mov eax, dword ptr [esi + 0x19e]
        R.edx = (R.m.u32(((R.eax + 0x4792) | 0) >>> 0)) | 0; // 6eb825: mov edx, dword ptr [eax + 0x4792]
        R.ecx = (R.m.u32(((R.eax + 0x91d2) | 0) >>> 0)) | 0; // 6eb82b: mov ecx, dword ptr [eax + 0x91d2]
        R.eax = (R.m.u32(((R.edx + 0x18) | 0) >>> 0)) | 0; // 6eb831: mov eax, dword ptr [edx + 0x18]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6eb834: test eax, eax
        if (R.zf) { pc = 0x6eb843; continue; } // 6eb836: je 0x6eb843
        pc = 0x6eb838; continue;
      case 0x6eb838:
        R.eax = (R.m.u32(((R.eax + 0x3c) | 0) >>> 0)) | 0; // 6eb838: mov eax, dword ptr [eax + 0x3c]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6eb83b: test eax, eax
        R.m.w32(((R.esp + 0x2c) | 0) >>> 0, (R.eax >>> 0)); // 6eb83d: mov dword ptr [esp + 0x2c], eax
        if (!R.cLE) { pc = 0x6eb84b; continue; } // 6eb841: jg 0x6eb84b
        pc = 0x6eb843; continue;
      case 0x6eb843:
        R.m.w32(((R.esp + 0x2c) | 0) >>> 0, 0x5dc); // 6eb843: mov dword ptr [esp + 0x2c], 0x5dc
        pc = 0x6eb84b; continue;
      case 0x6eb84b:
        R.ebp = (R.m.u32(((R.esp + 0x30) | 0) >>> 0)) | 0; // 6eb84b: mov ebp, dword ptr [esp + 0x30]
        R.edx = (R.m.u32(((R.esi + 0x6d) | 0) >>> 0)) | 0; // 6eb84f: mov edx, dword ptr [esi + 0x6d]
        R.eax = (((R.m.u8(((R.ebp + 0x5b) | 0) >>> 0)) << 24 >> 24)) | 0; // 6eb852: movsx eax, byte ptr [ebp + 0x5b]
        R.m.w32(((R.esp + 0x30) | 0) >>> 0, (R.eax >>> 0)); // 6eb856: mov dword ptr [esp + 0x30], eax
        R.eax = (((R.m.u8(((R.edx + 0x2c) | 0) >>> 0)) << 24 >> 24)) | 0; // 6eb85a: movsx eax, byte ptr [edx + 0x2c]
        R.fpush(R.m.s32(((R.esp + 0x30) | 0) >>> 0)); // 6eb85e: fild dword ptr [esp + 0x30]
        R.eax = (R.add((R.eax >>> 0), 0xa, 32)) | 0; // 6eb862: add eax, 0xa
        { const p = BigInt((((R.ecx >>> 0)) | 0)) * BigInt((((R.eax >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.eax = (Number(BigInt.asIntN(32, p))) | 0; } // 6eb865: imul eax, ecx
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 6eb868: lea eax, [eax + eax*4]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 6eb86b: lea eax, [eax + eax*4]
        R.eax = (R.shl((R.eax >>> 0), 0x2, 32)) | 0; // 6eb86e: shl eax, 2
        R.m.w32(((R.esp + 0x30) | 0) >>> 0, (R.eax >>> 0)); // 6eb871: mov dword ptr [esp + 0x30], eax
        R.fpush(R.m.s32(((R.esp + 0x30) | 0) >>> 0)); // 6eb875: fild dword ptr [esp + 0x30]
        R.st[0] = R.st[0] * R.st[1]; // 6eb879: fmul st(1)
        R.st[0] = R.st[0] * R.st[1]; // 6eb87b: fmul st(1)
        R.st[0] = R.st[0] * R.f64(((R.esp + 0x18) | 0)); // 6eb87d: fmul qword ptr [esp + 0x18]
        R.st[0] = R.st[0] * R.f64(((R.esp + 0x20) | 0)); // 6eb881: fmul qword ptr [esp + 0x20]
        R.st[0] = R.st[0] / R.m.s32(((R.esp + 0x2c) | 0) >>> 0); // 6eb885: fidiv dword ptr [esp + 0x2c]
        pc = 0x6eb889; continue;
      case 0x6eb889:
        R.ftol(); // 6eb889: call 0x945640
        R.push((R.eax >>> 0)); // 6eb88e: push eax
        R.fpop(); // 6eb88f: fstp st(0)
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6eb891: call 0x90cfc0
        R.push(0x1e8480); // 6eb896: push 0x1e8480
        R.edi = ((R.eax >>> 0)) | 0; // 6eb89b: mov edi, eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6eb89d: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 6eb8a2: add esp, 8
        R.sub((R.edi >>> 0), (R.eax >>> 0), 32); // 6eb8a5: cmp edi, eax
        if (R.cLE) { pc = 0x6eb975; continue; } // 6eb8a7: jle 0x6eb975
        pc = 0x6eb8ad; continue;
      case 0x6eb8ad:
        R.push(0xa); // 6eb8ad: push 0xa
        pc = 0x6eb8af; continue;
      case 0x6eb8af:
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6eb8af: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6eb8b4: add esp, 4
        R.m.w8(((R.esi + 0x100) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6eb8b7: mov byte ptr [esi + 0x100], al
        pc = 0x6eb8bd; continue;
      case 0x6eb8bd:
        R.fpush(R.f64(((R.esp + 0x20) | 0))); // 6eb8bd: fld qword ptr [esp + 0x20]
        R.fcom(R.st[0], 1.0); // 6eb8c1: fcom qword ptr [0x967890]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6eb8c7: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 6eb8c9: test ah, 0x41
        if (!R.zf) { pc = 0x6eb8da; continue; } // 6eb8cc: jne 0x6eb8da
        pc = 0x6eb8ce; continue;
      case 0x6eb8ce:
        R.st[0] = R.st[0] * 0.14285714285714285; // 6eb8ce: fmul qword ptr [0x96d658]
        R.st[0] = R.st[0] + 0.858; // 6eb8d4: fadd qword ptr [0x96d650]
        pc = 0x6eb8da; continue;
      case 0x6eb8da:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esp + 0x34) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6eb8da: mov bl, byte ptr [esp + 0x34]
        pc = 0x6eb8de; continue;
      case 0x6eb8de:
        R.ecx = (R.m.u32(((R.esi + 0x6d) | 0) >>> 0)) | 0; // 6eb8de: mov ecx, dword ptr [esi + 0x6d]
        R.edx = (((R.m.u8(((R.ecx + 0x2c) | 0) >>> 0)) << 24 >> 24)) | 0; // 6eb8e1: movsx edx, byte ptr [ecx + 0x2c]
        R.edx = (R.sub((R.edx >>> 0), 0xa, 32)) | 0; // 6eb8e5: sub edx, 0xa
        R.m.w32(((R.esp + 0x34) | 0) >>> 0, (R.edx >>> 0)); // 6eb8e8: mov dword ptr [esp + 0x34], edx
        R.fpush(R.m.s32(((R.esp + 0x34) | 0) >>> 0)); // 6eb8ec: fild dword ptr [esp + 0x34]
        R.st[0] = R.st[0] * R.st[1]; // 6eb8f0: fmul st(1)
        R.ftol(); // 6eb8f2: call 0x945640
        R.push((R.eax >>> 0)); // 6eb8f7: push eax
        R.fpop(); // 6eb8f8: fstp st(0)
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6eb8fa: call 0x90cfc0
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x100) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6eb8ff: mov cl, byte ptr [esi + 0x100]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6eb905: add esp, 4
        R.ecx = ((R.ecx & 0xffffff00) | (((R.add(((R.ecx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6eb908: add cl, al
        R.m.w8(((R.esi + 0x100) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 6eb90a: mov byte ptr [esi + 0x100], cl
        R.eax = ((R.eax & 0xffffff00) | (((((R.ecx >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 6eb910: mov al, cl
        R.ecx = (R.m.u32(((R.esi + 0x6d) | 0) >>> 0)) | 0; // 6eb912: mov ecx, dword ptr [esi + 0x6d]
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6eb915: movsx eax, al
        R.edx = (((R.m.u16(((R.ecx + 0x5) | 0) >>> 0)) << 16 >> 16)) | 0; // 6eb918: movsx edx, word ptr [ecx + 5]
        R.m.w32(((R.esp + 0x34) | 0) >>> 0, (R.edx >>> 0)); // 6eb91c: mov dword ptr [esp + 0x34], edx
        R.fpush(R.m.s32(((R.esp + 0x34) | 0) >>> 0)); // 6eb920: fild dword ptr [esp + 0x34]
        R.m.w32(((R.esp + 0x34) | 0) >>> 0, (R.eax >>> 0)); // 6eb924: mov dword ptr [esp + 0x34], eax
        R.st[0] = R.st[0] * 0.0025; // 6eb928: fmul qword ptr [0x969028]
        R.st[0] = 1.0 - R.st[0]; // 6eb92e: fsubr qword ptr [0x967890]
        R.fpush(R.m.s32(((R.esp + 0x34) | 0) >>> 0)); // 6eb934: fild dword ptr [esp + 0x34]
        R.st[1] = R.st[1] * R.st[0]; R.fpop(); // 6eb938: fmulp st(1)
        R.ftol(); // 6eb93a: call 0x945640
        R.m.w8(((R.esi + 0x100) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6eb93f: mov byte ptr [esi + 0x100], al
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6eb945: mov eax, dword ptr [esi + 0x19e]
        R.ecx = (R.m.u32(((R.eax + 0x4792) | 0) >>> 0)) | 0; // 6eb94b: mov ecx, dword ptr [eax + 0x4792]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ecx + 0x40) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6eb951: mov dl, byte ptr [ecx + 0x40]
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 6eb954: test dl, dl
        if (R.zf) { pc = 0x6eba20; continue; } // 6eb956: je 0x6eba20
        pc = 0x6eb95c; continue;
      case 0x6eb95c:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6eb95c: mov cl, byte ptr [esi + 0x27]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 6eb95f: test cl, cl
        if (!R.zf) { pc = 0x6eb9f9; continue; } // 6eb961: jne 0x6eb9f9
        pc = 0x6eb967; continue;
      case 0x6eb967:
        R.edx = (R.m.u32(((R.eax + 0x4792) | 0) >>> 0)) | 0; // 6eb967: mov edx, dword ptr [eax + 0x4792]
        R.eax = (R.m.u32(((R.edx + 0x20) | 0) >>> 0)) | 0; // 6eb96d: mov eax, dword ptr [edx + 0x20]
        pc = 0x6eba02; continue; // 6eb970: jmp 0x6eba02
      case 0x6eb975:
        R.push(0xf4240); // 6eb975: push 0xf4240
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6eb97a: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6eb97f: add esp, 4
        R.sub((R.edi >>> 0), (R.eax >>> 0), 32); // 6eb982: cmp edi, eax
        if (R.cLE) { pc = 0x6eb98d; continue; } // 6eb984: jle 0x6eb98d
        pc = 0x6eb986; continue;
      case 0x6eb986:
        R.push(0x5); // 6eb986: push 5
        pc = 0x6eb8af; continue; // 6eb988: jmp 0x6eb8af
      case 0x6eb98d:
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6eb98d: mov ecx, dword ptr [esi + 0x19e]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 6eb993: test ecx, ecx
        if (R.zf) { pc = 0x6eb9af; continue; } // 6eb995: je 0x6eb9af
        pc = 0x6eb997; continue;
      case 0x6eb997:
        R.push((R.esi >>> 0)); // 6eb997: push esi
        R.call(0x6c38c0, { n: 1, thisEcx: true, calleeClean: true }); // 6eb998: call 0x6c38c0
        R.sub(((R.eax >>> 0) & 0xffff), 0x1, 16); // 6eb99d: cmp ax, 1
        if (!R.zf) { pc = 0x6eb9af; continue; } // 6eb9a1: jne 0x6eb9af
        pc = 0x6eb9a3; continue;
      case 0x6eb9a3:
        R.m.w8(((R.esi + 0x100) | 0) >>> 0, 0x0); // 6eb9a3: mov byte ptr [esi + 0x100], 0
        pc = 0x6eb8bd; continue; // 6eb9aa: jmp 0x6eb8bd
      case 0x6eb9af:
        R.push(0x186a0); // 6eb9af: push 0x186a0
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6eb9b4: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6eb9b9: add esp, 4
        R.sub((R.edi >>> 0), (R.eax >>> 0), 32); // 6eb9bc: cmp edi, eax
        if (!R.cL) { pc = 0x6eb9c7; continue; } // 6eb9be: jge 0x6eb9c7
        pc = 0x6eb9c0; continue;
      case 0x6eb9c0:
        R.push(0xfffffffb); // 6eb9c0: push -5
        pc = 0x6eb8af; continue; // 6eb9c2: jmp 0x6eb8af
      case 0x6eb9c7:
        R.push(0x2710); // 6eb9c7: push 0x2710
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6eb9cc: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6eb9d1: add esp, 4
        R.sub((R.edi >>> 0), (R.eax >>> 0), 32); // 6eb9d4: cmp edi, eax
        if (R.cLE) { pc = 0x6eb8bd; continue; } // 6eb9d6: jle 0x6eb8bd
        pc = 0x6eb9dc; continue;
      case 0x6eb9dc:
        R.push(0xfffffff6); // 6eb9dc: push -0xa
        pc = 0x6eb8af; continue; // 6eb9de: jmp 0x6eb8af
      case 0x6eb9e3:
        R.fpush(1.0); // 6eb9e3: fld qword ptr [0x967890]
        R.ebp = (R.m.u32(((R.esp + 0x30) | 0) >>> 0)) | 0; // 6eb9e9: mov ebp, dword ptr [esp + 0x30]
        R.m.w8(((R.esi + 0x100) | 0) >>> 0, 0x0); // 6eb9ed: mov byte ptr [esi + 0x100], 0
        pc = 0x6eb8de; continue; // 6eb9f4: jmp 0x6eb8de
      case 0x6eb9f9:
        R.eax = (R.m.u32(((R.eax + 0x4792) | 0) >>> 0)) | 0; // 6eb9f9: mov eax, dword ptr [eax + 0x4792]
        R.eax = (R.m.u32(((R.eax + 0x1c) | 0) >>> 0)) | 0; // 6eb9ff: mov eax, dword ptr [eax + 0x1c]
        pc = 0x6eba02; continue;
      case 0x6eba02:
        R.ecx = (R.m.u32(((R.esi + 0x69) | 0) >>> 0)) | 0; // 6eba02: mov ecx, dword ptr [esi + 0x69]
        R.edx = (R.m.u32(((R.eax + 0xcf) | 0) >>> 0)) | 0; // 6eba05: mov edx, dword ptr [eax + 0xcf]
        R.push((R.ecx >>> 0)); // 6eba0b: push ecx
        R.push((R.edx >>> 0)); // 6eba0c: push edx
        R.call(0x547840, { n: 2, thisEcx: false, calleeClean: false }); // 6eba0d: call 0x547840
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 6eba12: add esp, 8
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6eba15: test eax, eax
        if (R.zf) { pc = 0x6eba20; continue; } // 6eba17: je 0x6eba20
        pc = 0x6eba19; continue;
      case 0x6eba19:
        R.m.w8(((R.esi + 0x100) | 0) >>> 0, R.add(R.m.u8(((R.esi + 0x100) | 0) >>> 0), 0xa, 8)); // 6eba19: add byte ptr [esi + 0x100], 0xa
        pc = 0x6eba20; continue;
      case 0x6eba20:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6eba20: mov cl, byte ptr [esi + 0x27]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6eba23: mov eax, dword ptr [esi + 0x19e]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 6eba29: test cl, cl
        if (R.zf) { pc = 0x6eba38; continue; } // 6eba2b: je 0x6eba38
        pc = 0x6eba2d; continue;
      case 0x6eba2d:
        R.eax = (R.m.u32(((R.eax + 0x4792) | 0) >>> 0)) | 0; // 6eba2d: mov eax, dword ptr [eax + 0x4792]
        R.eax = (R.m.u32(((R.eax + 0x20) | 0) >>> 0)) | 0; // 6eba33: mov eax, dword ptr [eax + 0x20]
        pc = 0x6eba41; continue; // 6eba36: jmp 0x6eba41
      case 0x6eba38:
        R.ecx = (R.m.u32(((R.eax + 0x4792) | 0) >>> 0)) | 0; // 6eba38: mov ecx, dword ptr [eax + 0x4792]
        R.eax = (R.m.u32(((R.ecx + 0x1c) | 0) >>> 0)) | 0; // 6eba3e: mov eax, dword ptr [ecx + 0x1c]
        pc = 0x6eba41; continue;
      case 0x6eba41:
        R.push(0x0); // 6eba41: push 0
        R.push(0x0); // 6eba43: push 0
        R.push(0x1); // 6eba45: push 1
        R.push(0x0); // 6eba47: push 0
        R.push((R.eax >>> 0)); // 6eba49: push eax
        R.call(0x600a50, { n: 5, thisEcx: false, calleeClean: false }); // 6eba4a: call 0x600a50
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 6eba4f: add esp, 0x14
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6eba52: test eax, eax
        if (!R.zf) { pc = 0x6eba98; continue; } // 6eba54: jne 0x6eba98
        pc = 0x6eba56; continue;
      case 0x6eba56:
        R.eax = (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) << 24 >> 24)) | 0; // 6eba56: movsx eax, byte ptr [esi + 0x27]
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6eba5a: mov ecx, dword ptr [esi + 0x19e]
        R.edx = (((R.eax + R.eax * 2) | 0)) | 0; // 6eba60: lea edx, [eax + eax*2]
        R.eax = (((R.eax + R.edx * 4) | 0)) | 0; // 6eba63: lea eax, [eax + edx*4]
        R.eax = (R.shl((R.eax >>> 0), 0x4, 32)) | 0; // 6eba66: shl eax, 4
        R.eax = (R.m.u32(((R.eax + R.ecx + 0x904d) | 0) >>> 0)) | 0; // 6eba69: mov eax, dword ptr [eax + ecx + 0x904d]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6eba70: test eax, eax
        if (R.zf) { pc = 0x6eba98; continue; } // 6eba72: je 0x6eba98
        pc = 0x6eba74; continue;
      case 0x6eba74:
        R.ecx = (R.m.u32(((R.eax + 0x69) | 0) >>> 0)) | 0; // 6eba74: mov ecx, dword ptr [eax + 0x69]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 6eba77: test ecx, ecx
        if (R.zf) { pc = 0x6eba98; continue; } // 6eba79: je 0x6eba98
        pc = 0x6eba7b; continue;
      case 0x6eba7b:
        R.edx = ((R.ecx >>> 0)) | 0; // 6eba7b: mov edx, ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edx + 0x1b) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6eba7d: mov cl, byte ptr [edx + 0x1b]
        R.push((R.ecx >>> 0)); // 6eba80: push ecx
        R.push((R.edx >>> 0)); // 6eba81: push edx
        R.call(0x544410, { n: 2, thisEcx: false, calleeClean: false }); // 6eba82: call 0x544410
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6eba87: movsx eax, al
        R.eax = (R.sub((R.eax >>> 0), 0xa, 32)) | 0; // 6eba8a: sub eax, 0xa
        R.push((R.eax >>> 0)); // 6eba8d: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6eba8e: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 6eba93: add esp, 0xc
        pc = 0x6ebaae; continue; // 6eba96: jmp 0x6ebaae
      case 0x6eba98:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6eba98: mov al, byte ptr [esp + 0x13]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6eba9c: test al, al
        if (R.zf) { pc = 0x6ebaa4; continue; } // 6eba9e: je 0x6ebaa4
        pc = 0x6ebaa0; continue;
      case 0x6ebaa0:
        R.push(0x8); // 6ebaa0: push 8
        pc = 0x6ebaa6; continue; // 6ebaa2: jmp 0x6ebaa6
      case 0x6ebaa4:
        R.push(0x6); // 6ebaa4: push 6
        pc = 0x6ebaa6; continue;
      case 0x6ebaa6:
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6ebaa6: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6ebaab: add esp, 4
        pc = 0x6ebaae; continue;
      case 0x6ebaae:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x100) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ebaae: mov cl, byte ptr [esi + 0x100]
        R.edx = (R.m.u32(((R.esi + 0xf9) | 0) >>> 0)) | 0; // 6ebab4: mov edx, dword ptr [esi + 0xf9]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.add(((R.ecx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6ebaba: add cl, al
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 6ebabc: test edx, edx
        R.m.w8(((R.esi + 0x100) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 6ebabe: mov byte ptr [esi + 0x100], cl
        if (R.zf) { pc = 0x6ebbdd; continue; } // 6ebac4: je 0x6ebbdd
        pc = 0x6ebaca; continue;
      case 0x6ebaca:
        R.eax = (R.m.u32(((R.edx + 0x57) | 0) >>> 0)) | 0; // 6ebaca: mov eax, dword ptr [edx + 0x57]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6ebacd: test eax, eax
        if (R.zf) { pc = 0x6ebbdd; continue; } // 6ebacf: je 0x6ebbdd
        pc = 0x6ebad5; continue;
      case 0x6ebad5:
        R.edi = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 6ebad5: mov edi, dword ptr [esp + 0x14]
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 6ebad9: test edi, edi
        if (R.zf) { pc = 0x6ebbe1; continue; } // 6ebadb: je 0x6ebbe1
        pc = 0x6ebae1; continue;
      case 0x6ebae1:
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6ebae1: mov ecx, dword ptr [esi + 0x19e]
        R.ecx = (R.m.u32(((R.ecx + 0x4792) | 0) >>> 0)) | 0; // 6ebae7: mov ecx, dword ptr [ecx + 0x4792]
        R.sub(R.m.u32(((R.ecx + 0x14) | 0) >>> 0), (R.eax >>> 0), 32); // 6ebaed: cmp dword ptr [ecx + 0x14], eax
        if (!R.zf) { pc = 0x6ebbe1; continue; } // 6ebaf0: jne 0x6ebbe1
        pc = 0x6ebaf6; continue;
      case 0x6ebaf6:
        R.sub(R.m.u8(((R.edi + 0x3d) | 0) >>> 0), 0x19, 8); // 6ebaf6: cmp byte ptr [edi + 0x3d], 0x19
        if (R.cLE) { pc = 0x6ebbe1; continue; } // 6ebafa: jle 0x6ebbe1
        pc = 0x6ebb00; continue;
      case 0x6ebb00:
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 6ebb00: mov eax, dword ptr [eax]
        R.ecx = (R.m.u32(((0xadadfc) | 0) >>> 0)) | 0; // 6ebb02: mov ecx, dword ptr [0xadadfc]
        R.eax = (R.m.u32(((R.ecx + R.eax * 4) | 0) >>> 0)) | 0; // 6ebb08: mov eax, dword ptr [ecx + eax*4]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6ebb0b: test eax, eax
        if (R.zf) { pc = 0x6ebbe1; continue; } // 6ebb0d: je 0x6ebbe1
        pc = 0x6ebb13; continue;
      case 0x6ebb13:
        R.ecx = (R.m.u32(((R.eax + 0x8) | 0) >>> 0)) | 0; // 6ebb13: mov ecx, dword ptr [eax + 8]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 6ebb16: test ecx, ecx
        if (R.zf) { pc = 0x6ebbe1; continue; } // 6ebb18: je 0x6ebbe1
        pc = 0x6ebb1e; continue;
      case 0x6ebb1e:
        R.push((R.edx >>> 0)); // 6ebb1e: push edx
        R.call(0x4a4850, { n: 1, thisEcx: true, calleeClean: true }); // 6ebb1f: call 0x4a4850
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6ebb24: test eax, eax
        if (R.zf) { pc = 0x6ebb93; continue; } // 6ebb26: je 0x6ebb93
        pc = 0x6ebb28; continue;
      case 0x6ebb28:
        R.ecx = (R.m.u32(((R.eax + 0x19) | 0) >>> 0)) | 0; // 6ebb28: mov ecx, dword ptr [eax + 0x19]
        R.sub((R.ecx >>> 0), 0x5, 32); // 6ebb2b: cmp ecx, 5
        if (!R.cLE) { pc = 0x6ebb36; continue; } // 6ebb2e: jg 0x6ebb36
        pc = 0x6ebb30; continue;
      case 0x6ebb30:
        R.sub(R.m.u32(((R.eax + 0x41) | 0) >>> 0), 0x9, 32); // 6ebb30: cmp dword ptr [eax + 0x41], 9
        if (R.cLE) { pc = 0x6ebb41; continue; } // 6ebb34: jle 0x6ebb41
        pc = 0x6ebb36; continue;
      case 0x6ebb36:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + 0x19) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ebb36: mov dl, byte ptr [eax + 0x19]
        R.edx = ((R.edx & 0xffffff00) | (((R.add(((R.edx >>> 0) & 0xff), 0xa, 8)) & 0xff) << 0)) | 0; // 6ebb39: add dl, 0xa
        R.sub(R.m.u8(((R.ebp + 0x5b) | 0) >>> 0), ((R.edx >>> 0) & 0xff), 8); // 6ebb3c: cmp byte ptr [ebp + 0x5b], dl
        if (R.cL) { pc = 0x6ebb59; continue; } // 6ebb3f: jl 0x6ebb59
        pc = 0x6ebb41; continue;
      case 0x6ebb41:
        R.sub((R.ecx >>> 0), 0x3, 32); // 6ebb41: cmp ecx, 3
        if (!R.cLE) { pc = 0x6ebb4c; continue; } // 6ebb44: jg 0x6ebb4c
        pc = 0x6ebb46; continue;
      case 0x6ebb46:
        R.sub(R.m.u32(((R.eax + 0x41) | 0) >>> 0), 0x7, 32); // 6ebb46: cmp dword ptr [eax + 0x41], 7
        if (R.cLE) { pc = 0x6ebb5f; continue; } // 6ebb4a: jle 0x6ebb5f
        pc = 0x6ebb4c; continue;
      case 0x6ebb4c:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x19) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ebb4c: mov cl, byte ptr [eax + 0x19]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ebp + 0x5b) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ebb4f: mov dl, byte ptr [ebp + 0x5b]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.add(((R.ecx >>> 0) & 0xff), 0x6, 8)) & 0xff) << 0)) | 0; // 6ebb52: add cl, 6
        R.sub(((R.edx >>> 0) & 0xff), ((R.ecx >>> 0) & 0xff), 8); // 6ebb55: cmp dl, cl
        if (!R.cL) { pc = 0x6ebb5f; continue; } // 6ebb57: jge 0x6ebb5f
        pc = 0x6ebb59; continue;
      case 0x6ebb59:
        R.m.w8(((R.esi + 0x100) | 0) >>> 0, R.incdec(R.m.u8(((R.esi + 0x100) | 0) >>> 0), -1, 8)); // 6ebb59: dec byte ptr [esi + 0x100]
        pc = 0x6ebb5f; continue;
      case 0x6ebb5f:
        R.sub(R.m.u32(((R.eax + 0x19) | 0) >>> 0), 0x3, 32); // 6ebb5f: cmp dword ptr [eax + 0x19], 3
        if (!R.cLE) { pc = 0x6ebb6b; continue; } // 6ebb63: jg 0x6ebb6b
        pc = 0x6ebb65; continue;
      case 0x6ebb65:
        R.sub(R.m.u32(((R.eax + 0x41) | 0) >>> 0), 0x5, 32); // 6ebb65: cmp dword ptr [eax + 0x41], 5
        if (R.cLE) { pc = 0x6ebb93; continue; } // 6ebb69: jle 0x6ebb93
        pc = 0x6ebb6b; continue;
      case 0x6ebb6b:
        R.edx = (((R.m.u8(((R.ebp + 0x5b) | 0) >>> 0)) << 24 >> 24)) | 0; // 6ebb6b: movsx edx, byte ptr [ebp + 0x5b]
        R.push((R.edx >>> 0)); // 6ebb6f: push edx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6ebb70: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6ebb75: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6ebb78: test eax, eax
        if (R.zf) { pc = 0x6ebb8d; continue; } // 6ebb7a: je 0x6ebb8d
        pc = 0x6ebb7c; continue;
      case 0x6ebb7c:
        R.eax = (((R.m.u8(((R.ebp + 0x5a) | 0) >>> 0)) << 24 >> 24)) | 0; // 6ebb7c: movsx eax, byte ptr [ebp + 0x5a]
        R.push((R.eax >>> 0)); // 6ebb80: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6ebb81: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6ebb86: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6ebb89: test eax, eax
        if (!R.zf) { pc = 0x6ebb93; continue; } // 6ebb8b: jne 0x6ebb93
        pc = 0x6ebb8d; continue;
      case 0x6ebb8d:
        R.m.w8(((R.esi + 0x100) | 0) >>> 0, R.incdec(R.m.u8(((R.esi + 0x100) | 0) >>> 0), -1, 8)); // 6ebb8d: dec byte ptr [esi + 0x100]
        pc = 0x6ebb93; continue;
      case 0x6ebb93:
        R.ecx = (R.m.u32(((R.esi + 0xf9) | 0) >>> 0)) | 0; // 6ebb93: mov ecx, dword ptr [esi + 0xf9]
        R.eax = (R.m.u32(((R.ecx + 0xcf) | 0) >>> 0)) | 0; // 6ebb99: mov eax, dword ptr [ecx + 0xcf]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6ebb9f: test eax, eax
        if (R.zf) { pc = 0x6ebbe1; continue; } // 6ebba1: je 0x6ebbe1
        pc = 0x6ebba3; continue;
      case 0x6ebba3:
        R.ecx = (R.m.u32(((0xb7434c) | 0) >>> 0)) | 0; // 6ebba3: mov ecx, dword ptr [0xb7434c]
        R.push((R.eax >>> 0)); // 6ebba9: push eax
        R.call(0x7a7eb0, { n: 1, thisEcx: false, calleeClean: true }); // 6ebbaa: call 0x7a7eb0
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6ebbaf: test al, al
        if (R.zf) { pc = 0x6ebbe1; continue; } // 6ebbb1: je 0x6ebbe1
        pc = 0x6ebbb3; continue;
      case 0x6ebbb3:
        R.edx = (((R.m.u8(((R.ebp + 0x5b) | 0) >>> 0)) << 24 >> 24)) | 0; // 6ebbb3: movsx edx, byte ptr [ebp + 0x5b]
        R.push((R.edx >>> 0)); // 6ebbb7: push edx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6ebbb8: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6ebbbd: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6ebbc0: test eax, eax
        if (R.zf) { pc = 0x6ebbd5; continue; } // 6ebbc2: je 0x6ebbd5
        pc = 0x6ebbc4; continue;
      case 0x6ebbc4:
        R.eax = (((R.m.u8(((R.ebp + 0x59) | 0) >>> 0)) << 24 >> 24)) | 0; // 6ebbc4: movsx eax, byte ptr [ebp + 0x59]
        R.push((R.eax >>> 0)); // 6ebbc8: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6ebbc9: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6ebbce: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6ebbd1: test eax, eax
        if (!R.zf) { pc = 0x6ebbe1; continue; } // 6ebbd3: jne 0x6ebbe1
        pc = 0x6ebbd5; continue;
      case 0x6ebbd5:
        R.m.w8(((R.esi + 0x100) | 0) >>> 0, R.incdec(R.m.u8(((R.esi + 0x100) | 0) >>> 0), -1, 8)); // 6ebbd5: dec byte ptr [esi + 0x100]
        pc = 0x6ebbe1; continue; // 6ebbdb: jmp 0x6ebbe1
      case 0x6ebbdd:
        R.edi = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 6ebbdd: mov edi, dword ptr [esp + 0x14]
        pc = 0x6ebbe1; continue;
      case 0x6ebbe1:
        R.ecx = (R.m.u32(((R.esi + 0xf9) | 0) >>> 0)) | 0; // 6ebbe1: mov ecx, dword ptr [esi + 0xf9]
        R.push(0x0); // 6ebbe7: push 0
        R.push(0x0); // 6ebbe9: push 0
        R.push(0x1); // 6ebbeb: push 1
        R.push(0x0); // 6ebbed: push 0
        R.push((R.ecx >>> 0)); // 6ebbef: push ecx
        R.call(0x600a50, { n: 5, thisEcx: false, calleeClean: false }); // 6ebbf0: call 0x600a50
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 6ebbf5: add esp, 0x14
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6ebbf8: test eax, eax
        if (R.zf) { pc = 0x6ebc18; continue; } // 6ebbfa: je 0x6ebc18
        pc = 0x6ebbfc; continue;
      case 0x6ebbfc:
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6ebbfc: mov ecx, dword ptr [esi + 0x19e]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 6ebc02: test ecx, ecx
        if (R.zf) { pc = 0x6ebc18; continue; } // 6ebc04: je 0x6ebc18
        pc = 0x6ebc06; continue;
      case 0x6ebc06:
        R.push((R.esi >>> 0)); // 6ebc06: push esi
        R.call(0x6c38c0, { n: 1, thisEcx: true, calleeClean: true }); // 6ebc07: call 0x6c38c0
        R.sub(((R.eax >>> 0) & 0xffff), 0x1, 16); // 6ebc0c: cmp ax, 1
        if (!R.zf) { pc = 0x6ebc18; continue; } // 6ebc10: jne 0x6ebc18
        pc = 0x6ebc12; continue;
      case 0x6ebc12:
        R.m.w8(((R.esi + 0x100) | 0) >>> 0, R.incdec(R.m.u8(((R.esi + 0x100) | 0) >>> 0), 1, 8)); // 6ebc12: inc byte ptr [esi + 0x100]
        pc = 0x6ebc18; continue;
      case 0x6ebc18:
        R.ecx = (R.m.u32(((R.esi + 0xf9) | 0) >>> 0)) | 0; // 6ebc18: mov ecx, dword ptr [esi + 0xf9]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 6ebc1e: test ecx, ecx
        if (R.zf) { pc = 0x6ebcb6; continue; } // 6ebc20: je 0x6ebcb6
        pc = 0x6ebc26; continue;
      case 0x6ebc26:
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 6ebc26: test edi, edi
        if (R.zf) { pc = 0x6ebcb6; continue; } // 6ebc28: je 0x6ebcb6
        pc = 0x6ebc2e; continue;
      case 0x6ebc2e:
        R.edx = (R.m.u32(((0xadadfc) | 0) >>> 0)) | 0; // 6ebc2e: mov edx, dword ptr [0xadadfc]
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 6ebc34: test edx, edx
        if (R.zf) { pc = 0x6ebcb6; continue; } // 6ebc36: je 0x6ebcb6
        pc = 0x6ebc38; continue;
      case 0x6ebc38:
        R.eax = (R.m.u32(((R.ecx + 0x57) | 0) >>> 0)) | 0; // 6ebc38: mov eax, dword ptr [ecx + 0x57]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6ebc3b: test eax, eax
        if (R.zf) { pc = 0x6ebcb6; continue; } // 6ebc3d: je 0x6ebcb6
        pc = 0x6ebc3f; continue;
      case 0x6ebc3f:
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 6ebc3f: mov eax, dword ptr [eax]
        R.sub(R.m.u32(((R.edx + R.eax * 4) | 0) >>> 0), 0x0, 32); // 6ebc41: cmp dword ptr [edx + eax*4], 0
        if (R.zf) { pc = 0x6ebcb6; continue; } // 6ebc45: je 0x6ebcb6
        pc = 0x6ebc47; continue;
      case 0x6ebc47:
        R.push(0x0); // 6ebc47: push 0
        R.push(0x0); // 6ebc49: push 0
        R.push(0x1); // 6ebc4b: push 1
        R.push(0x0); // 6ebc4d: push 0
        R.push((R.ecx >>> 0)); // 6ebc4f: push ecx
        R.call(0x600a50, { n: 5, thisEcx: false, calleeClean: false }); // 6ebc50: call 0x600a50
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 6ebc55: add esp, 0x14
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6ebc58: test eax, eax
        if (!R.zf) { pc = 0x6ebc65; continue; } // 6ebc5a: jne 0x6ebc65
        pc = 0x6ebc5c; continue;
      case 0x6ebc5c:
        R.sub(R.m.u8(((R.esi + 0x100) | 0) >>> 0), 0x5, 8); // 6ebc5c: cmp byte ptr [esi + 0x100], 5
        if (!R.cL) { pc = 0x6ebcb6; continue; } // 6ebc63: jge 0x6ebcb6
        pc = 0x6ebc65; continue;
      case 0x6ebc65:
        R.eax = (R.m.u32(((R.edi + 0x45) | 0) >>> 0)) | 0; // 6ebc65: mov eax, dword ptr [edi + 0x45]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6ebc68: test eax, eax
        if (!R.zf) { pc = 0x6ebcb6; continue; } // 6ebc6a: jne 0x6ebcb6
        pc = 0x6ebc6c; continue;
      case 0x6ebc6c:
        R.sub(R.m.u8(((R.edi + 0x44) | 0) >>> 0), 0x19, 8); // 6ebc6c: cmp byte ptr [edi + 0x44], 0x19
        if (R.cLE) { pc = 0x6ebcb6; continue; } // 6ebc70: jle 0x6ebcb6
        pc = 0x6ebc72; continue;
      case 0x6ebc72:
        R.push(0x0); // 6ebc72: push 0
        R.push((R.ebp >>> 0)); // 6ebc74: push ebp
        R.call(0x544520, { n: 2, thisEcx: false, calleeClean: false }); // 6ebc75: call 0x544520
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 6ebc7a: add esp, 8
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6ebc7d: test eax, eax
        if (!R.zf) { pc = 0x6ebcb6; continue; } // 6ebc7f: jne 0x6ebcb6
        pc = 0x6ebc81; continue;
      case 0x6ebc81:
        R.ecx = (R.m.u32(((R.esi + 0xf9) | 0) >>> 0)) | 0; // 6ebc81: mov ecx, dword ptr [esi + 0xf9]
        R.eax = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 6ebc87: mov eax, dword ptr [ecx]
        R.edx = (((R.eax + R.eax * 2) | 0)) | 0; // 6ebc89: lea edx, [eax + eax*2]
        R.eax = (R.m.u32(((0xae2d14) | 0) >>> 0)) | 0; // 6ebc8c: mov eax, dword ptr [0xae2d14]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + R.edx * 2 + 0x5) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ebc91: mov cl, byte ptr [eax + edx*2 + 5]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 6ebc95: test cl, cl
        if (!R.zf) { pc = 0x6ebcb6; continue; } // 6ebc97: jne 0x6ebcb6
        pc = 0x6ebc99; continue;
      case 0x6ebc99:
        R.sub(R.m.u8(((R.ebp + 0x5b) | 0) >>> 0), 0xe, 8); // 6ebc99: cmp byte ptr [ebp + 0x5b], 0xe
        if (R.cLE) { pc = 0x6ebcb6; continue; } // 6ebc9d: jle 0x6ebcb6
        pc = 0x6ebc9f; continue;
      case 0x6ebc9f:
        R.ecx = (((R.m.u8(((R.ebp + 0x59) | 0) >>> 0)) << 24 >> 24)) | 0; // 6ebc9f: movsx ecx, byte ptr [ebp + 0x59]
        R.push((R.ecx >>> 0)); // 6ebca3: push ecx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6ebca4: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6ebca9: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6ebcac: test eax, eax
        if (R.zf) { pc = 0x6ebcb6; continue; } // 6ebcae: je 0x6ebcb6
        pc = 0x6ebcb0; continue;
      case 0x6ebcb0:
        R.m.w8(((R.esi + 0x100) | 0) >>> 0, R.incdec(R.m.u8(((R.esi + 0x100) | 0) >>> 0), 1, 8)); // 6ebcb0: inc byte ptr [esi + 0x100]
        pc = 0x6ebcb6; continue;
      case 0x6ebcb6:
        R.edx = (R.m.u32(((R.esi + 0x6d) | 0) >>> 0)) | 0; // 6ebcb6: mov edx, dword ptr [esi + 0x6d]
        R.edi = (R.pop()) | 0; // 6ebcb9: pop edi
        R.eax = (((R.m.u8(((R.esi + 0x100) | 0) >>> 0)) << 24 >> 24)) | 0; // 6ebcba: movsx eax, byte ptr [esi + 0x100]
        R.ecx = (((R.m.u8(((R.edx + 0x25) | 0) >>> 0)) << 24 >> 24)) | 0; // 6ebcc1: movsx ecx, byte ptr [edx + 0x25]
        R.edx = R.eax < 0 ? -1 : 0; // 6ebcc5: cdq 
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 6ebcc6: sub eax, edx
        R.eax = (R.sar((R.eax >>> 0), 0x1, 32)) | 0; // 6ebcc8: sar eax, 1
        R.eax = (((R.ecx + R.eax + 0xa) | 0)) | 0; // 6ebcca: lea eax, [ecx + eax + 0xa]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ebcce: mov cl, byte ptr [esi + 0x27]
        R.edx = R.eax < 0 ? -1 : 0; // 6ebcd1: cdq 
        R.edx = (R.logic((R.edx >>> 0) & 0x3, 32)) | 0; // 6ebcd2: and edx, 3
        R.eax = (R.add((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 6ebcd5: add eax, edx
        R.eax = (R.sar((R.eax >>> 0), 0x2, 32)) | 0; // 6ebcd7: sar eax, 2
        R.m.w8(((R.esi + 0xff) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6ebcda: mov byte ptr [esi + 0xff], al
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6ebce0: mov eax, dword ptr [esi + 0x19e]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 6ebce6: test cl, cl
        if (!R.zf) { pc = 0x6ebcf2; continue; } // 6ebce8: jne 0x6ebcf2
        pc = 0x6ebcea; continue;
      case 0x6ebcea:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.eax + 0x8d4f) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ebcea: mov al, byte ptr [eax + 0x8d4f]
        pc = 0x6ebcf8; continue; // 6ebcf0: jmp 0x6ebcf8
      case 0x6ebcf2:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.eax + 0x8d50) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ebcf2: mov al, byte ptr [eax + 0x8d50]
        pc = 0x6ebcf8; continue;
      case 0x6ebcf8:
        R.edx = (((R.esp + 0x34) | 0)) | 0; // 6ebcf8: lea edx, [esp + 0x34]
        R.ecx = (((R.esp + 0x38) | 0)) | 0; // 6ebcfc: lea ecx, [esp + 0x38]
        R.push((R.edx >>> 0)); // 6ebd00: push edx
        R.edx = (R.m.u32(((R.esi + 0xf9) | 0) >>> 0)) | 0; // 6ebd01: mov edx, dword ptr [esi + 0xf9]
        R.push((R.ecx >>> 0)); // 6ebd07: push ecx
        R.push((R.eax >>> 0)); // 6ebd08: push eax
        R.push((R.edx >>> 0)); // 6ebd09: push edx
        R.call(0x53b640, { n: 4, thisEcx: false, calleeClean: false }); // 6ebd0a: call 0x53b640
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esp + 0x44) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6ebd0f: mov ax, word ptr [esp + 0x44]
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 6ebd14: add esp, 0x10
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 6ebd17: test bl, bl
        R.m.w16(((R.esi + 0x1ba) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 6ebd19: mov word ptr [esi + 0x1ba], ax
        if (R.zf) { pc = 0x6ebd2d; continue; } // 6ebd20: je 0x6ebd2d
        pc = 0x6ebd22; continue;
      case 0x6ebd22:
        R.m.w16(((R.esi + 0x19a) | 0) >>> 0, 0xb4); // 6ebd22: mov word ptr [esi + 0x19a], 0xb4
        pc = 0x6ebd36; continue; // 6ebd2b: jmp 0x6ebd36
      case 0x6ebd2d:
        R.m.w16(((R.esi + 0x19a) | 0) >>> 0, 0x0); // 6ebd2d: mov word ptr [esi + 0x19a], 0
        pc = 0x6ebd36; continue;
      case 0x6ebd36:
        R.m.w8(((R.esi + 0x2b) | 0) >>> 0, 0x0); // 6ebd36: mov byte ptr [esi + 0x2b], 0
        R.m.w8(((R.esi + 0x102) | 0) >>> 0, 0x0); // 6ebd3a: mov byte ptr [esi + 0x102], 0
        R.m.w8(((R.esi + 0x103) | 0) >>> 0, 0x0); // 6ebd41: mov byte ptr [esi + 0x103], 0
        R.m.w16(((R.esi + 0x198) | 0) >>> 0, 0x65); // 6ebd48: mov word ptr [esi + 0x198], 0x65
        R.esi = (R.pop()) | 0; // 6ebd51: pop esi
        R.ebp = (R.pop()) | 0; // 6ebd52: pop ebp
        R.ebx = (R.pop()) | 0; // 6ebd53: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x18, 32)) | 0; // 6ebd54: add esp, 0x18
        return R.ret(5); // 6ebd57: ret 0x14
      default: throw new Error(`f_6eaea0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
