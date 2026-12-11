// 0x633300 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 521e60=0, 521eb0=16, 5e8290=9, 90d130=0, 944c9f=0, 944cff=5t, 944e46=1
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_633300(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x633300;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x633300:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x4) | 0) >>> 0)) & 0xff) << 0)) | 0; // 633300: mov al, byte ptr [esp + 4]
        R.esp = (R.sub((R.esp >>> 0), 0x200, 32)) | 0; // 633304: sub esp, 0x200
        R.sub(((R.eax >>> 0) & 0xff), 0xff, 8); // 63330a: cmp al, 0xff
        R.push((R.ebx >>> 0)); // 63330c: push ebx
        R.push((R.esi >>> 0)); // 63330d: push esi
        R.push((R.edi >>> 0)); // 63330e: push edi
        R.edi = ((R.ecx >>> 0)) | 0; // 63330f: mov edi, ecx
        if (!R.zf) { pc = 0x6333ab; continue; } // 633311: jne 0x6333ab
        pc = 0x633317; continue;
      case 0x633317:
        R.eax = (R.m.u32(((R.esp + 0x21c) | 0) >>> 0)) | 0; // 633317: mov eax, dword ptr [esp + 0x21c]
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 63331e: xor ebx, ebx
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 633320: cmp eax, ebx
        if (R.zf) { pc = 0x633326; continue; } // 633322: je 0x633326
        pc = 0x633324; continue;
      case 0x633324:
        R.m.w32(((R.eax) | 0) >>> 0, (R.ebx >>> 0)); // 633324: mov dword ptr [eax], ebx
        pc = 0x633326; continue;
      case 0x633326:
        R.eax = (R.m.u32(((R.esp + 0x214) | 0) >>> 0)) | 0; // 633326: mov eax, dword ptr [esp + 0x214]
        R.ecx = (R.m.u32(((R.esp + 0x218) | 0) >>> 0)) | 0; // 63332d: mov ecx, dword ptr [esp + 0x218]
        R.push(0x208); // 633334: push 0x208
        R.m.w16(((R.eax) | 0) >>> 0, 0x5); // 633339: mov word ptr [eax], 5
        R.m.w16(((R.ecx) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 63333e: mov word ptr [ecx], bx
        R.call(0x944e46, { n: 1, thisEcx: false, calleeClean: false }); // 633341: call 0x944e46
        R.esi = ((R.eax >>> 0)) | 0; // 633346: mov esi, eax
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 633348: add esp, 4
        R.sub((R.esi >>> 0), (R.ebx >>> 0), 32); // 63334b: cmp esi, ebx
        if (!R.zf) { pc = 0x6333b9; continue; } // 63334d: jne 0x6333b9
        pc = 0x63334f; continue;
      case 0x63334f:
        R.edx = (((R.esp + 0xc) | 0)) | 0; // 63334f: lea edx, [esp + 0xc]
        R.eax = (((R.esp + 0x10c) | 0)) | 0; // 633353: lea eax, [esp + 0x10c]
        R.push((R.edx >>> 0)); // 63335a: push edx
        R.push((R.eax >>> 0)); // 63335b: push eax
        R.push((R.ebx >>> 0)); // 63335c: push ebx
        R.push((R.ebx >>> 0)); // 63335d: push ebx
        R.push(0x9e9e14); // 63335e: push 0x9e9e14
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 633363: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 633368: add esp, 0x14
        R.ecx = (((R.esp + 0xc) | 0)) | 0; // 63336b: lea ecx, [esp + 0xc]
        R.edx = (((R.esp + 0x10c) | 0)) | 0; // 63336f: lea edx, [esp + 0x10c]
        R.push(0xe4); // 633376: push 0xe4
        R.push((R.ecx >>> 0)); // 63337b: push ecx
        R.push((R.edx >>> 0)); // 63337c: push edx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 63337d: call 0x90d130
        R.push((R.eax >>> 0)); // 633382: push eax
        R.push(0x9870e8); // 633383: push 0x9870e8
        R.push(0xae24d0); // 633388: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 63338d: call 0x944c9f
        R.push((R.ebx >>> 0)); // 633392: push ebx
        R.push(0xae24d0); // 633393: push 0xae24d0
        R.push(0x9870e0); // 633398: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 63339d: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 6333a2: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebx >>> 0)); // 6333a5: mov dword ptr [0xb67a34], ebx
        pc = 0x6333ab; continue;
      case 0x6333ab:
        R.edi = (R.pop()) | 0; // 6333ab: pop edi
        R.esi = (R.pop()) | 0; // 6333ac: pop esi
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 6333ad: xor eax, eax
        R.ebx = (R.pop()) | 0; // 6333af: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 6333b0: add esp, 0x200
        return R.ret(4); // 6333b6: ret 0x10
      case 0x6333b9:
        R.eax = (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) << 16 >> 16)) | 0; // 6333b9: movsx eax, word ptr [edi + 0x40]
        R.push((R.ebp >>> 0)); // 6333bd: push ebp
        R.push((R.eax >>> 0)); // 6333be: push eax
        R.push(0x4); // 6333bf: push 4
        R.push((R.ebx >>> 0)); // 6333c1: push ebx
        R.push(0x5); // 6333c2: push 5
        R.push(0x19); // 6333c4: push 0x19
        R.push((R.ebx >>> 0)); // 6333c6: push ebx
        R.push((R.esi >>> 0)); // 6333c7: push esi
        R.call(0x521e60, { n: 0, thisEcx: false, calleeClean: false }); // 6333c8: call 0x521e60
        R.ecx = (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) << 16 >> 16)) | 0; // 6333cd: movsx ecx, word ptr [edi + 0x40]
        R.push((R.ebx >>> 0)); // 6333d1: push ebx
        R.push((R.ecx >>> 0)); // 6333d2: push ecx
        R.push(0x1); // 6333d3: push 1
        R.push(0x5); // 6333d5: push 5
        R.push((R.ebx >>> 0)); // 6333d7: push ebx
        R.push(0x5); // 6333d8: push 5
        R.push(0x1a); // 6333da: push 0x1a
        R.push((R.ebx >>> 0)); // 6333dc: push ebx
        R.push((R.esi >>> 0)); // 6333dd: push esi
        R.call(0x521eb0, { n: 0, thisEcx: false, calleeClean: false }); // 6333de: call 0x521eb0
        R.m.w16(((R.esi + 0x7) | 0) >>> 0, 0xa); // 6333e3: mov word ptr [esi + 7], 0xa
        R.m.w16(((R.esi + 0x9) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 6333e9: mov word ptr [esi + 9], bx
        R.m.w16(((R.esi + 0xb) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 6333ed: mov word ptr [esi + 0xb], bx
        R.m.w16(((R.esi + 0xd) | 0) >>> 0, 0x4); // 6333f1: mov word ptr [esi + 0xd], 4
        R.eax = (0x28) | 0; // 6333f7: mov eax, 0x28
        R.m.w8(((R.esi + 0x17) | 0) >>> 0, 0x7); // 6333fc: mov byte ptr [esi + 0x17], 7
        R.m.w16(((R.esi + 0x18) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 633400: mov word ptr [esi + 0x18], ax
        R.m.w16(((R.esi + 0x1a) | 0) >>> 0, 0x14); // 633404: mov word ptr [esi + 0x1a], 0x14
        R.m.w16(((R.esi + 0x1c) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 63340a: mov word ptr [esi + 0x1c], ax
        R.m.w16(((R.esi + 0xf) | 0) >>> 0, 0x7); // 63340e: mov word ptr [esi + 0xf], 7
        R.m.w16(((R.esi + 0x1e) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 633414: mov word ptr [esi + 0x1e], bx
        R.m.w8(((R.esi + 0x20) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 633418: mov byte ptr [esi + 0x20], bl
        R.m.w8(((R.esi + 0x21) | 0) >>> 0, 0x2); // 63341b: mov byte ptr [esi + 0x21], 2
        R.m.w8(((R.esi + 0x22) | 0) >>> 0, 0x4); // 63341f: mov byte ptr [esi + 0x22], 4
        R.m.w32(((R.esi + 0x5c) | 0) >>> 0, (R.ebx >>> 0)); // 633423: mov dword ptr [esi + 0x5c], ebx
        R.m.w32(((R.esi + 0x60) | 0) >>> 0, (R.ebx >>> 0)); // 633426: mov dword ptr [esi + 0x60], ebx
        R.m.w32(((R.esi + 0x64) | 0) >>> 0, (R.ebx >>> 0)); // 633429: mov dword ptr [esi + 0x64], ebx
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 63342c: add esp, 0x40
        R.edx = (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) << 16 >> 16)) | 0; // 63342f: movsx edx, word ptr [edi + 0x40]
        R.ebp = (0x3) | 0; // 633433: mov ebp, 3
        R.push((R.edx >>> 0)); // 633438: push edx
        R.push((R.ebp >>> 0)); // 633439: push ebp
        R.push((R.ebx >>> 0)); // 63343a: push ebx
        R.push(0x6); // 63343b: push 6
        R.push(0x1); // 63343d: push 1
        R.push(0x1); // 63343f: push 1
        R.push((R.esi >>> 0)); // 633441: push esi
        R.call(0x521e60, { n: 0, thisEcx: false, calleeClean: false }); // 633442: call 0x521e60
        R.eax = (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) << 16 >> 16)) | 0; // 633447: movsx eax, word ptr [edi + 0x40]
        R.push((R.ebx >>> 0)); // 63344b: push ebx
        R.push((R.eax >>> 0)); // 63344c: push eax
        R.push(0x1); // 63344d: push 1
        R.push(0x5); // 63344f: push 5
        R.push((R.ebx >>> 0)); // 633451: push ebx
        R.push(0x6); // 633452: push 6
        R.push((R.ebp >>> 0)); // 633454: push ebp
        R.push(0x1); // 633455: push 1
        R.push((R.esi >>> 0)); // 633457: push esi
        R.call(0x521eb0, { n: 0, thisEcx: false, calleeClean: false }); // 633458: call 0x521eb0
        R.m.w16(((R.esi + 0x6f) | 0) >>> 0, 0x14); // 63345d: mov word ptr [esi + 0x6f], 0x14
        R.m.w16(((R.esi + 0x71) | 0) >>> 0, 0x1); // 633463: mov word ptr [esi + 0x71], 1
        R.m.w16(((R.esi + 0x73) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 633469: mov word ptr [esi + 0x73], bx
        R.m.w16(((R.esi + 0x75) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 63346d: mov word ptr [esi + 0x75], bx
        R.m.w16(((R.esi + 0x77) | 0) >>> 0, ((R.ebp >>> 0) & 0xffff)); // 633471: mov word ptr [esi + 0x77], bp
        R.m.w8(((R.esi + 0x7f) | 0) >>> 0, 0x7); // 633475: mov byte ptr [esi + 0x7f], 7
        R.m.w16(((R.esi + 0x80) | 0) >>> 0, 0x20); // 633479: mov word ptr [esi + 0x80], 0x20
        R.m.w16(((R.esi + 0x82) | 0) >>> 0, 0x10); // 633482: mov word ptr [esi + 0x82], 0x10
        R.m.w16(((R.esi + 0x84) | 0) >>> 0, 0xc); // 63348b: mov word ptr [esi + 0x84], 0xc
        R.m.w16(((R.esi + 0x86) | 0) >>> 0, 0x28); // 633494: mov word ptr [esi + 0x86], 0x28
        R.m.w8(((R.esi + 0x88) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 63349d: mov byte ptr [esi + 0x88], bl
        R.m.w8(((R.esi + 0x89) | 0) >>> 0, 0x2); // 6334a3: mov byte ptr [esi + 0x89], 2
        R.m.w8(((R.esi + 0x8a) | 0) >>> 0, 0x7); // 6334aa: mov byte ptr [esi + 0x8a], 7
        R.m.w32(((R.esi + 0xc4) | 0) >>> 0, (R.ebx >>> 0)); // 6334b1: mov dword ptr [esi + 0xc4], ebx
        R.m.w32(((R.esi + 0xc8) | 0) >>> 0, (R.ebx >>> 0)); // 6334b7: mov dword ptr [esi + 0xc8], ebx
        R.m.w32(((R.esi + 0xcc) | 0) >>> 0, (R.ebx >>> 0)); // 6334bd: mov dword ptr [esi + 0xcc], ebx
        R.ecx = (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) << 16 >> 16)) | 0; // 6334c3: movsx ecx, word ptr [edi + 0x40]
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 6334c7: add esp, 0x40
        R.push((R.ecx >>> 0)); // 6334ca: push ecx
        R.push(0x6); // 6334cb: push 6
        R.push((R.ebx >>> 0)); // 6334cd: push ebx
        R.push(0x6); // 6334ce: push 6
        R.push(0xb); // 6334d0: push 0xb
        R.push(0x2); // 6334d2: push 2
        R.push((R.esi >>> 0)); // 6334d4: push esi
        R.call(0x521e60, { n: 0, thisEcx: false, calleeClean: false }); // 6334d5: call 0x521e60
        R.edx = (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) << 16 >> 16)) | 0; // 6334da: movsx edx, word ptr [edi + 0x40]
        R.push((R.ebx >>> 0)); // 6334de: push ebx
        R.push((R.edx >>> 0)); // 6334df: push edx
        R.push(0x1); // 6334e0: push 1
        R.push(0x5); // 6334e2: push 5
        R.push((R.ebx >>> 0)); // 6334e4: push ebx
        R.push(0x6); // 6334e5: push 6
        R.push(0x11); // 6334e7: push 0x11
        R.push(0x2); // 6334e9: push 2
        R.push((R.esi >>> 0)); // 6334eb: push esi
        R.call(0x521eb0, { n: 0, thisEcx: false, calleeClean: false }); // 6334ec: call 0x521eb0
        R.m.w16(((R.esi + 0xd7) | 0) >>> 0, 0x1e); // 6334f1: mov word ptr [esi + 0xd7], 0x1e
        R.m.w16(((R.esi + 0xd9) | 0) >>> 0, 0x2); // 6334fa: mov word ptr [esi + 0xd9], 2
        R.m.w16(((R.esi + 0xdb) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 633503: mov word ptr [esi + 0xdb], bx
        R.m.w16(((R.esi + 0xdd) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 63350a: mov word ptr [esi + 0xdd], bx
        R.m.w16(((R.esi + 0xdf) | 0) >>> 0, ((R.ebp >>> 0) & 0xffff)); // 633511: mov word ptr [esi + 0xdf], bp
        R.m.w8(((R.esi + 0xe7) | 0) >>> 0, 0x7); // 633518: mov byte ptr [esi + 0xe7], 7
        R.m.w16(((R.esi + 0xe8) | 0) >>> 0, 0x18); // 63351f: mov word ptr [esi + 0xe8], 0x18
        R.m.w16(((R.esi + 0xea) | 0) >>> 0, 0xc); // 633528: mov word ptr [esi + 0xea], 0xc
        R.m.w16(((R.esi + 0xec) | 0) >>> 0, 0x8); // 633531: mov word ptr [esi + 0xec], 8
        R.m.w16(((R.esi + 0xee) | 0) >>> 0, 0x34); // 63353a: mov word ptr [esi + 0xee], 0x34
        R.m.w8(((R.esi + 0xf0) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 633543: mov byte ptr [esi + 0xf0], bl
        R.m.w8(((R.esi + 0xf1) | 0) >>> 0, 0x2); // 633549: mov byte ptr [esi + 0xf1], 2
        R.m.w8(((R.esi + 0xf2) | 0) >>> 0, 0x7); // 633550: mov byte ptr [esi + 0xf2], 7
        R.m.w32(((R.esi + 0x12c) | 0) >>> 0, (R.ebx >>> 0)); // 633557: mov dword ptr [esi + 0x12c], ebx
        R.m.w32(((R.esi + 0x130) | 0) >>> 0, (R.ebx >>> 0)); // 63355d: mov dword ptr [esi + 0x130], ebx
        R.m.w32(((R.esi + 0x134) | 0) >>> 0, (R.ebx >>> 0)); // 633563: mov dword ptr [esi + 0x134], ebx
        R.eax = (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) << 16 >> 16)) | 0; // 633569: movsx eax, word ptr [edi + 0x40]
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 63356d: add esp, 0x40
        R.push((R.eax >>> 0)); // 633570: push eax
        R.push(0x6); // 633571: push 6
        R.push((R.ebx >>> 0)); // 633573: push ebx
        R.push(0x6); // 633574: push 6
        R.push(0x19); // 633576: push 0x19
        R.push((R.ebp >>> 0)); // 633578: push ebp
        R.push((R.esi >>> 0)); // 633579: push esi
        R.call(0x521e60, { n: 0, thisEcx: false, calleeClean: false }); // 63357a: call 0x521e60
        R.ecx = (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) << 16 >> 16)) | 0; // 63357f: movsx ecx, word ptr [edi + 0x40]
        R.push((R.ebx >>> 0)); // 633583: push ebx
        R.push((R.ecx >>> 0)); // 633584: push ecx
        R.push(0x2); // 633585: push 2
        R.push(0x2); // 633587: push 2
        R.push((R.ebx >>> 0)); // 633589: push ebx
        R.push(0x6); // 63358a: push 6
        R.push(0x1c); // 63358c: push 0x1c
        R.push((R.ebp >>> 0)); // 63358e: push ebp
        R.push((R.esi >>> 0)); // 63358f: push esi
        R.call(0x521eb0, { n: 0, thisEcx: false, calleeClean: false }); // 633590: call 0x521eb0
        R.m.w16(((R.esi + 0x13f) | 0) >>> 0, 0x82); // 633595: mov word ptr [esi + 0x13f], 0x82
        R.m.w16(((R.esi + 0x141) | 0) >>> 0, ((R.ebp >>> 0) & 0xffff)); // 63359e: mov word ptr [esi + 0x141], bp
        R.m.w16(((R.esi + 0x143) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 6335a5: mov word ptr [esi + 0x143], bx
        R.m.w16(((R.esi + 0x145) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 6335ac: mov word ptr [esi + 0x145], bx
        R.m.w8(((R.esi + 0x14f) | 0) >>> 0, 0x8); // 6335b3: mov byte ptr [esi + 0x14f], 8
        R.m.w16(((R.esi + 0x150) | 0) >>> 0, 0xc); // 6335ba: mov word ptr [esi + 0x150], 0xc
        R.m.w16(((R.esi + 0x152) | 0) >>> 0, 0x6); // 6335c3: mov word ptr [esi + 0x152], 6
        R.m.w16(((R.esi + 0x154) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 6335cc: mov word ptr [esi + 0x154], bx
        R.m.w16(((R.esi + 0x147) | 0) >>> 0, ((R.ebp >>> 0) & 0xffff)); // 6335d3: mov word ptr [esi + 0x147], bp
        R.m.w16(((R.esi + 0x156) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 6335da: mov word ptr [esi + 0x156], bx
        R.m.w8(((R.esi + 0x158) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 6335e1: mov byte ptr [esi + 0x158], bl
        R.m.w8(((R.esi + 0x159) | 0) >>> 0, 0x2); // 6335e7: mov byte ptr [esi + 0x159], 2
        R.m.w8(((R.esi + 0x15a) | 0) >>> 0, 0x7); // 6335ee: mov byte ptr [esi + 0x15a], 7
        R.m.w32(((R.esi + 0x194) | 0) >>> 0, (R.ebx >>> 0)); // 6335f5: mov dword ptr [esi + 0x194], ebx
        R.m.w32(((R.esi + 0x198) | 0) >>> 0, (R.ebx >>> 0)); // 6335fb: mov dword ptr [esi + 0x198], ebx
        R.m.w32(((R.esi + 0x19c) | 0) >>> 0, (R.ebx >>> 0)); // 633601: mov dword ptr [esi + 0x19c], ebx
        R.edx = (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) << 16 >> 16)) | 0; // 633607: movsx edx, word ptr [edi + 0x40]
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 63360b: add esp, 0x40
        R.push((R.edx >>> 0)); // 63360e: push edx
        R.push((R.ebp >>> 0)); // 63360f: push ebp
        R.push((R.ebx >>> 0)); // 633610: push ebx
        R.push(0x7); // 633611: push 7
        R.push(0x5); // 633613: push 5
        R.push(0x4); // 633615: push 4
        R.push((R.esi >>> 0)); // 633617: push esi
        R.call(0x521e60, { n: 0, thisEcx: false, calleeClean: false }); // 633618: call 0x521e60
        R.eax = (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) << 16 >> 16)) | 0; // 63361d: movsx eax, word ptr [edi + 0x40]
        R.push((R.ebx >>> 0)); // 633621: push ebx
        R.push((R.eax >>> 0)); // 633622: push eax
        R.push(0x2); // 633623: push 2
        R.push(0x1); // 633625: push 1
        R.push((R.ebx >>> 0)); // 633627: push ebx
        R.push(0x7); // 633628: push 7
        R.push(0xa); // 63362a: push 0xa
        R.push(0x4); // 63362c: push 4
        R.push((R.esi >>> 0)); // 63362e: push esi
        R.call(0x521eb0, { n: 16, thisEcx: false, calleeClean: false }); // 63362f: call 0x521eb0
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 633634: add esp, 0x40
        R.m.w16(((R.esi + 0x1ba) | 0) >>> 0, ((R.ebp >>> 0) & 0xffff)); // 633637: mov word ptr [esi + 0x1ba], bp
        R.m.w16(((R.esi + 0x1af) | 0) >>> 0, ((R.ebp >>> 0) & 0xffff)); // 63363e: mov word ptr [esi + 0x1af], bp
        R.m.w16(((R.esi + 0x1a7) | 0) >>> 0, 0x96); // 633645: mov word ptr [esi + 0x1a7], 0x96
        R.ebp = (R.pop()) | 0; // 63364e: pop ebp
        R.m.w16(((R.esi + 0x1a9) | 0) >>> 0, 0x4); // 63364f: mov word ptr [esi + 0x1a9], 4
        R.m.w16(((R.esi + 0x1ab) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 633658: mov word ptr [esi + 0x1ab], bx
        R.m.w16(((R.esi + 0x1ad) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 63365f: mov word ptr [esi + 0x1ad], bx
        R.m.w8(((R.esi + 0x1b7) | 0) >>> 0, 0x8); // 633666: mov byte ptr [esi + 0x1b7], 8
        R.m.w16(((R.esi + 0x1b8) | 0) >>> 0, 0x6); // 63366d: mov word ptr [esi + 0x1b8], 6
        R.m.w16(((R.esi + 0x1bc) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 633676: mov word ptr [esi + 0x1bc], bx
        R.m.w16(((R.esi + 0x1be) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 63367d: mov word ptr [esi + 0x1be], bx
        R.m.w8(((R.esi + 0x1c0) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 633684: mov byte ptr [esi + 0x1c0], bl
        R.m.w8(((R.esi + 0x1c1) | 0) >>> 0, 0x2); // 63368a: mov byte ptr [esi + 0x1c1], 2
        R.m.w8(((R.esi + 0x1c2) | 0) >>> 0, 0xe); // 633691: mov byte ptr [esi + 0x1c2], 0xe
        R.m.w32(((R.esi + 0x1fc) | 0) >>> 0, (R.ebx >>> 0)); // 633698: mov dword ptr [esi + 0x1fc], ebx
        R.m.w32(((R.esi + 0x200) | 0) >>> 0, (R.ebx >>> 0)); // 63369e: mov dword ptr [esi + 0x200], ebx
        R.m.w32(((R.esi + 0x204) | 0) >>> 0, (R.ebx >>> 0)); // 6336a4: mov dword ptr [esi + 0x204], ebx
        R.eax = ((R.esi >>> 0)) | 0; // 6336aa: mov eax, esi
        R.edi = (R.pop()) | 0; // 6336ac: pop edi
        R.esi = (R.pop()) | 0; // 6336ad: pop esi
        R.ebx = (R.pop()) | 0; // 6336ae: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 6336af: add esp, 0x200
        return R.ret(4); // 6336b5: ret 0x10
      default: throw new Error(`f_633300: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
