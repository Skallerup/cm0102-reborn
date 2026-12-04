// 0x846920 – mekanisk oversat af ~/cm0102-engine/tools/x86lift.py (2. generation, 4/12-2026) fra cm0102.exe 3.9.68:
// lokale registre, dovne flag, 886 blokke i 8 stykker. Ret ikke i hånden – generér igen. Køretid: ./x86.ts, ./lift.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 4a4850=1tc, 4b02e0=2, 4ca470=2c, 4cbb60=2tc, 4cf5a0=1c, 4cf5f0=2tc, 53d980=3, 5407e0=3, 5444a0=2, 544520=2, 544590=2, 547810=2, 547840=2, 547d30=2, 547d60=2, 54a110=0t, 54c8e0=2tc, 54cdb0=2tc, 5968d0=2tc, 5986b0=0t, 5a0590=1tc, 600a50=5, 669bd0=3, 7c6830=4tc, 85e410=0t, 864550=6cf, 8cca10=2tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, type X86, TRACE } from './x86';
import { CC, SETF } from './lift';

const JT_847592 = new Int32Array([224, 227, 243, 230, 237, 244, 247]);
const JT_8476e3 = new Int32Array([253, 259, 265, 270, 286, 297, 308]);
const JT_8482ac = new Int32Array([464, 465, 460, 462, 466]);
const JT_8483ce = new Int32Array([477, 482, 478, 480, 483]);
const JT_848831 = new Int32Array([552, 566, 560, 553, 556, 561, 564]);
const CV0 = { n: 0, thisEcx: true, calleeClean: false };
const CV1 = { n: 2, thisEcx: true, calleeClean: true };
const CV2 = { n: 1, thisEcx: false, calleeClean: true };
const CV3 = { n: 3, thisEcx: false, calleeClean: false };
const CV4 = { n: 2, thisEcx: false, calleeClean: false };
const CV5 = { n: 2, thisEcx: false, calleeClean: true };
const CV6 = { n: 5, thisEcx: false, calleeClean: false };
const CV7 = { n: 1, thisEcx: true, calleeClean: true };
const CV8 = { n: 4, thisEcx: true, calleeClean: true };
const CV9 = { n: 6, thisEcx: false, calleeClean: true, float: true };
const PCH = new Uint8Array([0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7]);

function f_846920_0(R: X86, pc: number): number {
  const m = R.m;
  let eax = R.eax, ebx = R.ebx, ecx = R.ecx, edx = R.edx, esi = R.esi, edi = R.edi, ebp = R.ebp, esp = R.esp;
  let fk = R.lk, fa = R.la, fb = R.lb, fr = R.lr;
  out: for (;;) {
    switch (pc) {
      case 0: // 846920
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x846920, R); }
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ebp); // 846920: push ebp
        ebp = esp; // 846921: mov ebp, esp
        esp = (esp & -8) | 0; // 846923: and esp, 0xfffffff8
        esp = (esp - 4) | 0; m.w32(esp >>> 0, -1); // 846926: push -1
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x962568); // 846928: push 0x962568
        eax = 0; // 84692d: mov eax, dword ptr fs:[0]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 846933: push eax
        /* fs */ // 846934: mov dword ptr fs:[0], esp
        esp = ((esp - 0xe4) | 0) | 0; // 84693b: sub esp, 0xe4
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ebx); // 846941: push ebx
        m.w32((esp + 0x1c /*locdc*/) >>> 0, ecx); // 846942: mov dword ptr [esp + 0x1c], ecx
        esp = (esp - 4) | 0; m.w32(esp >>> 0, esi); // 846946: push esi
        ebx = 0; // 846947: xor ebx, ebx
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edi); // 846949: push edi
        ecx = (((esp + 0x98) | 0)) | 0; // 84694a: lea ecx, [esp + 0x98]
        m.w8((esp + 0x57 /*loca9*/) >>> 0, (ebx & 0xff)); // 846951: mov byte ptr [esp + 0x57], bl
        m.w32((esp + 0x80 /*loc80*/) >>> 0, ebx); // 846955: mov dword ptr [esp + 0x80], ebx
        m.w32((esp + 0x78 /*loc88*/) >>> 0, ebx); // 84695c: mov dword ptr [esp + 0x78], ebx
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x54a110, CV0); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 846960: call 0x54a110
        ecx = (((esp + 0x90) | 0)) | 0; // 846965: lea ecx, [esp + 0x90]
        m.w32((esp + 0xf8 /*loc8*/) >>> 0, ebx); // 84696c: mov dword ptr [esp + 0xf8], ebx
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x54a110, CV0); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 846973: call 0x54a110
        eax = m.s32((ebp + 0x1c /*arg5*/) >>> 0); // 846978: mov eax, dword ptr [ebp + 0x1c]
        m.w8((esp + 0xf8 /*loc8*/) >>> 0, 0x1); // 84697b: mov byte ptr [esp + 0xf8], 1
        fa = eax; fb = ebx; fk = 2; // 846983: cmp eax, ebx
        m.w32((esp + 0x84 /*loc7c*/) >>> 0, ebx); // 846985: mov dword ptr [esp + 0x84], ebx
        m.w32((esp + 0x88 /*loc78*/) >>> 0, 0x3ff00000); // 84698c: mov dword ptr [esp + 0x88], 0x3ff00000
        if (fa === fb) { pc = 2; continue; } // 846997: je 0x84699b
        { pc = 1; continue; }
      case 1: // 846999
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x846999, R); }
        m.w32((eax) >>> 0, ebx); // 846999: mov dword ptr [eax], ebx
        { pc = 2; continue; }
      case 2: // 84699b
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x84699b, R); }
        esi = m.s32((ebp + 0x8 /*arg0*/) >>> 0); // 84699b: mov esi, dword ptr [ebp + 8]
        fa = m.s32((esi + 0x61 /*staff.player*/) >>> 0); fb = ebx; fk = 2; // 84699e: cmp dword ptr [esi + 0x61], ebx
        if (fa === fb) { pc = 39; continue; } // 8469a1: je 0x846c70
        { pc = 3; continue; }
      case 3: // 8469a7
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8469a7, R); }
        eax = m.s32((ebp + 0xc /*arg1*/) >>> 0); // 8469a7: mov eax, dword ptr [ebp + 0xc]
        fa = m.s32((eax + 0x53 /*club.nation*/) >>> 0); fb = ebx; fk = 2; // 8469aa: cmp dword ptr [eax + 0x53], ebx
        if (fa === fb) { pc = 39; continue; } // 8469ad: je 0x846c70
        { pc = 4; continue; }
      case 4: // 8469b3
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8469b3, R); }
        fa = m.s32((esi + 0x1a /*staff.nation*/) >>> 0); fb = ebx; fk = 2; // 8469b3: cmp dword ptr [esi + 0x1a], ebx
        if (fa === fb) { pc = 39; continue; } // 8469b6: je 0x846c70
        { pc = 5; continue; }
      case 5: // 8469bc
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8469bc, R); }
        ecx = m.s32(0xde1f54); // 8469bc: mov ecx, dword ptr [0xde1f54]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ebx); // 8469c2: push ebx
        esp = (esp - 4) | 0; m.w32(esp >>> 0, esi); // 8469c3: push esi
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x8cca10, CV1); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 8469c4: call 0x8cca10
        fr = (eax & eax) | 0; fk = 10; // 8469c9: test eax, eax
        if (fr !== 0) { pc = 39; continue; } // 8469cb: jne 0x846c70
        { pc = 6; continue; }
      case 6: // 8469d1
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8469d1, R); }
        eax = m.s32((esi /*staff.id*/) >>> 0); // 8469d1: mov eax, dword ptr [esi]
        edx = m.s32(0xae2d0c /*ROWS*/); // 8469d3: mov edx, dword ptr [0xae2d0c]
        ecx = (((eax + eax * 4) | 0)) | 0; // 8469d9: lea ecx, [eax + eax*4]
        ecx = (ecx << 4) | 0; // 8469dc: shl ecx, 4
        ecx = ((ecx - eax) | 0) | 0; // 8469df: sub ecx, eax
        fr = (m.u8((ecx + edx + 0xb) >>> 0) & 0x30) & 0xff; fk = 8; // 8469e1: test byte ptr [ecx + edx + 0xb], 0x30
        if (fr !== 0) { pc = 39; continue; } // 8469e6: jne 0x846c70
        { pc = 7; continue; }
      case 7: // 8469ec
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8469ec, R); }
        ecx = (((m.u8((esi + 0x57 /*staff.ambition*/) >>> 0)) << 24 >> 24)) | 0; // 8469ec: movsx ecx, byte ptr [esi + 0x57]
        m.w32((esp + 0x1c /*loce4*/) >>> 0, ecx); // 8469f0: mov dword ptr [esp + 0x1c], ecx
        eax = (eax & -256) | (((m.u8((esi + 0x18) >>> 0)) & 0xff) << 0); // 8469f4: mov al, byte ptr [esi + 0x18]
        R.fpush(R.m.s32(((esp + 0x1c) | 0) >>> 0)); // 8469f7: fild dword ptr [esp + 0x1c]
        edx = (((m.u8((esi + 0x5b) >>> 0)) << 24 >> 24)) | 0; // 8469fb: movsx edx, byte ptr [esi + 0x5b]
        R.fpush(R.st[0]); // 8469ff: fld st(0)
        R.st[0] = R.st[0] * 0.025; // 846a01: fmul qword ptr [0x967878]
        m.w32((esp + 0x1c /*loce4*/) >>> 0, edx); // 846a07: mov dword ptr [esp + 0x1c], edx
        ecx = m.s32(0xae1050 /*CONTRACT_MANAGER*/); // 846a0b: mov ecx, dword ptr [0xae1050]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, esi); // 846a11: push esi
        m.w8((esp + 0x1f /*loce5*/) >>> 0, (eax & 0xff)); // 846a12: mov byte ptr [esp + 0x1f], al
        R.st[0] = 1.4 - R.st[0]; // 846a16: fsubr qword ptr [0x968dc0]
        R.fpush(R.m.s32(((esp + 0x20) | 0) >>> 0)); // 846a1c: fild dword ptr [esp + 0x20]
        R.st[0] = R.st[0] * 0.025; // 846a20: fmul qword ptr [0x967878]
        R.st[1] = R.st[1] - R.st[0]; R.fpop(); // 846a26: fsubp st(1)
        R.m.wf32(((esp + 0x60) | 0) >>> 0, R.st[0]); R.fpop(); // 846a28: fstp dword ptr [esp + 0x60]
        R.fpush(R.st[0]); // 846a2c: fld st(0)
        R.st[0] = R.st[0] * 0.02; // 846a2e: fmul qword ptr [0x968a98]
        R.st[0] = R.st[0] + 0.8; // 846a34: fadd qword ptr [0x9689b0]
        R.m.wf32(((esp + 0x80) | 0) >>> 0, R.st[0]); R.fpop(); // 846a3a: fstp dword ptr [esp + 0x80]
        R.st[0] = R.st[0] * 0.05; // 846a41: fmul qword ptr [0x967888]
        R.st[0] = R.st[0] + 0.5; // 846a47: fadd qword ptr [0x968968]
        R.m.wf32(((esp + 0x54) | 0) >>> 0, R.st[0]); R.fpop(); // 846a4d: fstp dword ptr [esp + 0x54]
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x4cf5a0, CV2); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 846a51: call 0x4cf5a0
        fa = eax; fb = ebx; fk = 2; // 846a56: cmp eax, ebx
        m.w32(0xae1080 /*LAST_CONTRACT*/, eax); // 846a58: mov dword ptr [0xae1080], eax
        if (fa === fb) { pc = 12; continue; } // 846a5d: je 0x846ab4
        { pc = 8; continue; }
      case 8: // 846a5f
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x846a5f, R); }
        eax = m.s32((eax + 0x4) >>> 0); // 846a5f: mov eax, dword ptr [eax + 4]
        edx = m.s32(0xae23b4 /*CLUBS*/); // 846a62: mov edx, dword ptr [0xae23b4]
        edx = ((edx + eax) | 0) | 0; // 846a68: add edx, eax
        ecx = (((eax + eax * 8) | 0)) | 0; // 846a6a: lea ecx, [eax + eax*8]
        ecx = (ecx << 4) | 0; // 846a6d: shl ecx, 4
        ecx = ((ecx + eax) | 0) | 0; // 846a70: add ecx, eax
        edi = (((edx + ecx * 4) | 0)) | 0; // 846a72: lea edi, [edx + ecx*4]
        fa = edi; fb = ebx; fk = 2; // 846a75: cmp edi, ebx
        m.w32((esp + 0x30 /*locd0*/) >>> 0, edi); // 846a77: mov dword ptr [esp + 0x30], edi
        if (fa === fb) { pc = 13; continue; } // 846a7b: je 0x846aba
        { pc = 9; continue; }
      case 9: // 846a7d
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x846a7d, R); }
        fa = m.s32((edi + 0x53) >>> 0); fb = ebx; fk = 2; // 846a7d: cmp dword ptr [edi + 0x53], ebx
        if (fa !== fb) { pc = 11; continue; } // 846a80: jne 0x846a9f
        { pc = 10; continue; }
      case 10: // 846a82
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x846a82, R); }
        R.fpush(3.5); // 846a82: fld qword ptr [0x968e38]
        ecx = m.s32((esp + 0xf0 /*loc10*/) >>> 0); // 846a88: mov ecx, dword ptr [esp + 0xf0]
        /* fs */ // 846a8f: mov dword ptr fs:[0], ecx
        edi = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 846a96: pop edi
        esi = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 846a97: pop esi
        ebx = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 846a98: pop ebx
        esp = ebp; // 846a99: mov esp, ebp
        ebp = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 846a9b: pop ebp
        R.retN = 6; R.rv = R.st[0]; pc = -1; break out; // 846a9c: ret 0x18
      case 11: // 846a9f
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x846a9f, R); }
        ecx = m.s32(0xae1050 /*CONTRACT_MANAGER*/); // 846a9f: mov ecx, dword ptr [0xae1050]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, esi); // 846aa5: push esi
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x4cf5a0, CV2); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 846aa6: call 0x4cf5a0
        eax = (eax & -256) | (((m.u8((eax + 0x35) >>> 0)) & 0xff) << 0); // 846aab: mov al, byte ptr [eax + 0x35]
        eax = (eax & -256) | (((((eax & 0xff) & 0x3f) & 0xff) & 0xff) << 0); // 846aae: and al, 0x3f
        fa = (eax & 0xff); fb = 0x5; fk = 0; // 846ab0: cmp al, 5
        if (fa !== fb) { pc = 13; continue; } // 846ab2: jne 0x846aba
        { pc = 12; continue; }
      case 12: // 846ab4
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x846ab4, R); }
        edi = 0; // 846ab4: xor edi, edi
        m.w32((esp + 0x30 /*locd0*/) >>> 0, edi); // 846ab6: mov dword ptr [esp + 0x30], edi
        { pc = 13; continue; }
      case 13: // 846aba
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x846aba, R); }
        ecx = m.s32(0xae1050 /*CONTRACT_MANAGER*/); // 846aba: mov ecx, dword ptr [0xae1050]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edi); // 846ac0: push edi
        esp = (esp - 4) | 0; m.w32(esp >>> 0, esi); // 846ac1: push esi
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x4cf5f0, CV1); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 846ac2: call 0x4cf5f0
        fa = eax; fb = ebx; fk = 2; // 846ac7: cmp eax, ebx
        m.w32((esp + 0x3c /*locc4*/) >>> 0, eax); // 846ac9: mov dword ptr [esp + 0x3c], eax
        if (fa === fb) { pc = 15; continue; } // 846acd: je 0x846ad8
        { pc = 14; continue; }
      case 14: // 846acf
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x846acf, R); }
        ecx = m.s32((eax + 0x45) >>> 0); // 846acf: mov ecx, dword ptr [eax + 0x45]
        m.w32((esp + 0x64 /*loc9c*/) >>> 0, ecx); // 846ad2: mov dword ptr [esp + 0x64], ecx
        { pc = 16; continue; } // 846ad6: jmp 0x846adc
      case 15: // 846ad8
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x846ad8, R); }
        m.w32((esp + 0x64 /*loc9c*/) >>> 0, ebx); // 846ad8: mov dword ptr [esp + 0x64], ebx
        { pc = 16; continue; }
      case 16: // 846adc
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x846adc, R); }
        eax = m.s32((ebp + 0xc /*arg1*/) >>> 0); // 846adc: mov eax, dword ptr [ebp + 0xc]
        fa = eax; fb = ebx; fk = 2; // 846adf: cmp eax, ebx
        if (fa === fb) { pc = 30; continue; } // 846ae1: je 0x846c0f
        { pc = 17; continue; }
      case 17: // 846ae7
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x846ae7, R); }
        edx = m.s32((esp + 0x30 /*locd0*/) >>> 0); // 846ae7: mov edx, dword ptr [esp + 0x30]
        fa = eax; fb = edx; fk = 2; // 846aeb: cmp eax, edx
        if (fa !== fb) { pc = 31; continue; } // 846aed: jne 0x846c1e
        { pc = 18; continue; }
      case 18: // 846af3
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x846af3, R); }
        eax = m.s32((esp + 0x3c /*locc4*/) >>> 0); // 846af3: mov eax, dword ptr [esp + 0x3c]
        fr = (eax & eax) | 0; fk = 10; // 846af7: test eax, eax
        if (fr === 0) { pc = 30; continue; } // 846af9: je 0x846c0f
        { pc = 19; continue; }
      case 19: // 846aff
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x846aff, R); }
        eax = m.s32(0xae2c94); // 846aff: mov eax, dword ptr [0xae2c94]
        ecx = m.s32(0xae2c90 /*TODAY*/); // 846b04: mov ecx, dword ptr [0xae2c90]
        edx = m.s32((esp + 0x3c /*locc4*/) >>> 0); // 846b0a: mov edx, dword ptr [esp + 0x3c]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 846b0e: push eax
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ecx); // 846b0f: push ecx
        ecx = (((edx + 0x2d) | 0)) | 0; // 846b10: lea ecx, [edx + 0x2d]
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x54cdb0, CV1); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 846b13: call 0x54cdb0
        esi = m.s32((ebp + 0x8 /*arg0*/) >>> 0); // 846b18: mov esi, dword ptr [ebp + 8]
        ecx = m.s32((ebp + 0xc /*arg1*/) >>> 0); // 846b1b: mov ecx, dword ptr [ebp + 0xc]
        m.w32((esp + 0x44 /*locbc*/) >>> 0, eax); // 846b1e: mov dword ptr [esp + 0x44], eax
        eax = m.s32((esi + 0x61 /*staff.player*/) >>> 0); // 846b22: mov eax, dword ptr [esi + 0x61]
        edx = (((m.u16((ecx + 0x80 /*club+0x80*/) >>> 0)) << 16 >> 16)) | 0; // 846b25: movsx edx, word ptr [ecx + 0x80]
        edi = (((m.u16((eax + 0xb /*player.repHome*/) >>> 0)) << 16 >> 16)) | 0; // 846b2c: movsx edi, word ptr [eax + 0xb]
        edx = ((edx - edi) | 0) | 0; // 846b30: sub edx, edi
        m.w32((esp + 0x1c /*loce4*/) >>> 0, edx); // 846b32: mov dword ptr [esp + 0x1c], edx
        R.fpush(R.m.s32(((esp + 0x1c) | 0) >>> 0)); // 846b36: fild dword ptr [esp + 0x1c]
        R.st[0] = R.st[0] * 0.5; // 846b3a: fmul qword ptr [0x968968]
        R.ftol(); eax = R.eax; edx = R.edx; // 846b40: call 0x945640
        ebx = m.s32((esp + 0x64 /*loc9c*/) >>> 0); // 846b45: mov ebx, dword ptr [esp + 0x64]
        ecx = eax; // 846b49: mov ecx, eax
        fr = ((ebx & 0xff) & 0x10) & 0xff; fk = 8; // 846b4b: test bl, 0x10
        if (fr === 0) { pc = 21; continue; } // 846b4e: je 0x846b68
        { pc = 20; continue; }
      case 20: // 846b50
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x846b50, R); }
        eax = ((((ecx & 0xffff)) << 16 >> 16)) | 0; // 846b50: movsx eax, cx
        m.w32((esp + 0x1c /*loce4*/) >>> 0, eax); // 846b53: mov dword ptr [esp + 0x1c], eax
        R.fpush(R.m.s32(((esp + 0x1c) | 0) >>> 0)); // 846b57: fild dword ptr [esp + 0x1c]
        R.st[0] = R.st[0] * 0.5; // 846b5b: fmul qword ptr [0x968968]
        R.ftol(); eax = R.eax; edx = R.edx; // 846b61: call 0x945640
        ecx = eax; // 846b66: mov ecx, eax
        { pc = 21; continue; }
      case 21: // 846b68
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x846b68, R); }
        fr = ((ecx & 0xffff) & (ecx & 0xffff)) & 0xffff; fk = 9; // 846b68: test cx, cx
        if (!(((fr) & 0x8000) !== 0)) { pc = 23; continue; } // 846b6b: jge 0x846b71
        { pc = 22; continue; }
      case 22: // 846b6d
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x846b6d, R); }
        ecx = 0; // 846b6d: xor ecx, ecx
        { pc = 25; continue; } // 846b6f: jmp 0x846b96
      case 23: // 846b71
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x846b71, R); }
        edx = (edx & -256) | (((m.u8((esi + 0x59) >>> 0)) & 0xff) << 0); // 846b71: mov dl, byte ptr [esi + 0x59]
        eax = ((((edx & 0xff)) << 24 >> 24)) | 0; // 846b74: movsx eax, dl
        esi = ((((ecx & 0xffff)) << 16 >> 16)) | 0; // 846b77: movsx esi, cx
        eax = (((eax + eax * 4) | 0)) | 0; // 846b7a: lea eax, [eax + eax*4]
        eax = (((eax + eax + 0x465) | 0)) | 0; // 846b7d: lea eax, [eax + eax + 0x465]
        fa = esi; fb = eax; fk = 2; // 846b84: cmp esi, eax
        if (fa <= fb) { pc = 25; continue; } // 846b86: jle 0x846b96
        { pc = 24; continue; }
      case 24: // 846b88
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x846b88, R); }
        eax = (eax & -65536) | (((((((edx & 0xff)) << 24 >> 24)) & 0xffff) & 0xffff) << 0); // 846b88: movsx ax, dl
        ecx = (((eax + eax * 4) | 0)) | 0; // 846b8c: lea ecx, [eax + eax*4]
        ecx = (((ecx + ecx + 0x465) | 0)) | 0; // 846b8f: lea ecx, [ecx + ecx + 0x465]
        { pc = 25; continue; }
      case 25: // 846b96
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x846b96, R); }
        fr = (ebx & 0x161a8) | 0; fk = 10; // 846b96: test ebx, 0x161a8
        if (fr !== 0) { pc = 30; continue; } // 846b9c: jne 0x846c0f
        { pc = 26; continue; }
      case 26: // 846b9e
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x846b9e, R); }
        edx = m.s32((ebp + 0x8 /*arg0*/) >>> 0); // 846b9e: mov edx, dword ptr [ebp + 8]
        ebx = 0x23; // 846ba1: mov ebx, 0x23
        esi = m.s32((edx /*staff.id*/) >>> 0); // 846ba6: mov esi, dword ptr [edx]
        eax = esi; // 846ba8: mov eax, esi
        edx = eax >> 31; // 846baa: cdq
        { const d = ebx; if (d === 0) throw new Error("idiv 0"); if (edx === eax >> 31 && !(eax === -2147483648 && d === -1)) { const q = (eax / d) | 0; edx = (eax - Math.imul(q, d)) | 0; eax = q; } else { const n = (BigInt(edx) << 32n) | BigInt(eax >>> 0); const D = BigInt(d); eax = Number(BigInt.asIntN(32, n / D)); edx = Number(BigInt.asIntN(32, n % D)); } } // 846bab: idiv ebx
        eax = m.s32((esp + 0x44 /*locbc*/) >>> 0); // 846bad: mov eax, dword ptr [esp + 0x44]
        edx = ((edx + 0x14) | 0) | 0; // 846bb1: add edx, 0x14
        fa = eax; fb = edx; fk = 2; // 846bb4: cmp eax, edx
        if (fa >= fb) { pc = 30; continue; } // 846bb6: jge 0x846c0f
        { pc = 27; continue; }
      case 27: // 846bb8
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x846bb8, R); }
        edx = m.s32(0xae2d0c /*ROWS*/); // 846bb8: mov edx, dword ptr [0xae2d0c]
        eax = (((esi + esi * 4) | 0)) | 0; // 846bbe: lea eax, [esi + esi*4]
        eax = (eax << 4) | 0; // 846bc1: shl eax, 4
        eax = ((eax - esi) | 0) | 0; // 846bc4: sub eax, esi
        fr = (m.u8((eax + edx + 0xb) >>> 0) & 0xf) & 0xff; fk = 8; // 846bc6: test byte ptr [eax + edx + 0xb], 0xf
        if (fr !== 0) { pc = 30; continue; } // 846bcb: jne 0x846c0f
        { pc = 28; continue; }
      case 28: // 846bcd
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x846bcd, R); }
        edx = m.s32((ebp + 0x8 /*arg0*/) >>> 0); // 846bcd: mov edx, dword ptr [ebp + 8]
        eax = (((m.u8((edx + 0x59 /*staff.loyalty*/) >>> 0)) << 24 >> 24)) | 0; // 846bd0: movsx eax, byte ptr [edx + 0x59]
        eax = ((eax + 0xaa) | 0) | 0; // 846bd4: add eax, 0xaa
        esi = (((eax + eax * 2) | 0)) | 0; // 846bd9: lea esi, [eax + eax*2]
        esi = (((eax + esi * 8) | 0)) | 0; // 846bdc: lea esi, [eax + esi*8]
        eax = ((((ecx & 0xffff)) << 16 >> 16)) | 0; // 846bdf: movsx eax, cx
        esi = ((esi + eax) | 0) | 0; // 846be2: add esi, eax
        eax = (((m.u8((edx + 0x57 /*staff.ambition*/) >>> 0)) << 24 >> 24)) | 0; // 846be4: movsx eax, byte ptr [edx + 0x57]
        ecx = (((eax + eax * 4) | 0)) | 0; // 846be8: lea ecx, [eax + eax*4]
        edx = (((edi + ecx * 4) | 0)) | 0; // 846beb: lea edx, [edi + ecx*4]
        fa = edx; fb = esi; fk = 2; // 846bee: cmp edx, esi
        if (fa >= fb) { pc = 30; continue; } // 846bf0: jge 0x846c0f
        { pc = 29; continue; }
      case 29: // 846bf2
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x846bf2, R); }
        R.fpush(3.5); // 846bf2: fld qword ptr [0x968e38]
        ecx = m.s32((esp + 0xf0 /*loc10*/) >>> 0); // 846bf8: mov ecx, dword ptr [esp + 0xf0]
        /* fs */ // 846bff: mov dword ptr fs:[0], ecx
        edi = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 846c06: pop edi
        esi = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 846c07: pop esi
        ebx = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 846c08: pop ebx
        esp = ebp; // 846c09: mov esp, ebp
        ebp = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 846c0b: pop ebp
        R.retN = 6; R.rv = R.st[0]; pc = -1; break out; // 846c0c: ret 0x18
      case 30: // 846c0f
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x846c0f, R); }
        eax = m.s32((esp + 0x30 /*locd0*/) >>> 0); // 846c0f: mov eax, dword ptr [esp + 0x30]
        ecx = m.s32((ebp + 0xc /*arg1*/) >>> 0); // 846c13: mov ecx, dword ptr [ebp + 0xc]
        fa = ecx; fb = eax; fk = 2; // 846c16: cmp ecx, eax
        if (fa === fb) { pc = 65; continue; } // 846c18: je 0x846e34
        { pc = 31; continue; }
      case 31: // 846c1e
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x846c1e, R); }
        esi = m.s32((esp + 0x3c /*locc4*/) >>> 0); // 846c1e: mov esi, dword ptr [esp + 0x3c]
        edi = m.s32((esp + 0x30 /*locd0*/) >>> 0); // 846c22: mov edi, dword ptr [esp + 0x30]
        fr = (esi & esi) | 0; fk = 10; // 846c26: test esi, esi
        if (fr === 0) { pc = 37; continue; } // 846c28: je 0x846c50
        { pc = 32; continue; }
      case 32: // 846c2a
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x846c2a, R); }
        fr = (edi & edi) | 0; fk = 10; // 846c2a: test edi, edi
        if (fr === 0) { pc = 37; continue; } // 846c2c: je 0x846c50
        { pc = 33; continue; }
      case 33: // 846c2e
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x846c2e, R); }
        ecx = m.s32((edi + 0x53) >>> 0); // 846c2e: mov ecx, dword ptr [edi + 0x53]
        fr = (ecx & ecx) | 0; fk = 10; // 846c31: test ecx, ecx
        if (fr === 0) { pc = 37; continue; } // 846c33: je 0x846c50
        { pc = 34; continue; }
      case 34: // 846c35
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x846c35, R); }
        edx = m.s32((ebp + 0xc /*arg1*/) >>> 0); // 846c35: mov edx, dword ptr [ebp + 0xc]
        eax = m.s32((edx + 0x53 /*club.nation*/) >>> 0); // 846c38: mov eax, dword ptr [edx + 0x53]
        fr = (eax & eax) | 0; fk = 10; // 846c3b: test eax, eax
        if (fr === 0) { pc = 37; continue; } // 846c3d: je 0x846c50
        { pc = 35; continue; }
      case 35: // 846c3f
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x846c3f, R); }
        eax = (eax & -256) | (((m.u8((eax + 0x77 /*nation.language*/) >>> 0)) & 0xff) << 0); // 846c3f: mov al, byte ptr [eax + 0x77]
        edx = (edx & -256) | (((m.u8((ecx + 0x77) >>> 0)) & 0xff) << 0); // 846c42: mov dl, byte ptr [ecx + 0x77]
        fa = (eax & 0xff); fb = (edx & 0xff); fk = 0; // 846c45: cmp al, dl
        if (fa !== fb) { pc = 37; continue; } // 846c47: jne 0x846c50
        { pc = 36; continue; }
      case 36: // 846c49
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x846c49, R); }
        fr = (m.u8((esp + 0x64 /*loc9c*/) >>> 0) & 0x20) & 0xff; fk = 8; // 846c49: test byte ptr [esp + 0x64], 0x20
        if (fr !== 0) { pc = 39; continue; } // 846c4e: jne 0x846c70
        { pc = 37; continue; }
      case 37: // 846c50
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x846c50, R); }
        fa = m.u8((esp + 0x1b /*loce5*/) >>> 0); fb = 0x10; fk = 0; // 846c50: cmp byte ptr [esp + 0x1b], 0x10
        if (((fa) << 24 >> 24) >= ((fb) << 24 >> 24)) { pc = 40; continue; } // 846c55: jge 0x846c8d
        { pc = 38; continue; }
      case 38: // 846c57
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x846c57, R); }
        ecx = m.s32((ebp + 0xc /*arg1*/) >>> 0); // 846c57: mov ecx, dword ptr [ebp + 0xc]
        ebx = m.s32((ebp + 0x8 /*arg0*/) >>> 0); // 846c5a: mov ebx, dword ptr [ebp + 8]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x1); // 846c5d: push 1
        edx = m.s32((ecx + 0x53 /*club.nation*/) >>> 0); // 846c5f: mov edx, dword ptr [ecx + 0x53]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edx); // 846c62: push edx
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ebx); // 846c63: push ebx
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x53d980, CV3); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 846c64: call 0x53d980
        esp = ((esp + 0xc) | 0) | 0; // 846c69: add esp, 0xc
        fr = (eax & eax) | 0; fk = 10; // 846c6c: test eax, eax
        if (fr === 0) { pc = 41; continue; } // 846c6e: je 0x846c90
        { pc = 39; continue; }
      case 39: // 846c70
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x846c70, R); }
        R.fpush(0.0); // 846c70: fld qword ptr [0x9689a0]
        ecx = m.s32((esp + 0xf0 /*loc10*/) >>> 0); // 846c76: mov ecx, dword ptr [esp + 0xf0]
        /* fs */ // 846c7d: mov dword ptr fs:[0], ecx
        edi = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 846c84: pop edi
        esi = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 846c85: pop esi
        ebx = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 846c86: pop ebx
        esp = ebp; // 846c87: mov esp, ebp
        ebp = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 846c89: pop ebp
        R.retN = 6; R.rv = R.st[0]; pc = -1; break out; // 846c8a: ret 0x18
      case 40: // 846c8d
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x846c8d, R); }
        ebx = m.s32((ebp + 0x8 /*arg0*/) >>> 0); // 846c8d: mov ebx, dword ptr [ebp + 8]
        { pc = 41; continue; }
      case 41: // 846c90
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x846c90, R); }
        fr = (esi & esi) | 0; fk = 10; // 846c90: test esi, esi
        m.w32((esp + 0xc /*locf4*/) >>> 0, 0x0); // 846c92: mov dword ptr [esp + 0xc], 0
        m.w32((esp + 0x10 /*locf0*/) >>> 0, 0x40060000); // 846c9a: mov dword ptr [esp + 0x10], 0x40060000
        if (fr === 0) { pc = 47; continue; } // 846ca2: je 0x846d36
        { pc = 42; continue; }
      case 42: // 846ca8
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x846ca8, R); }
        eax = (eax & -256) | (((m.u8((esi + 0x49) >>> 0)) & 0xff) << 0); // 846ca8: mov al, byte ptr [esi + 0x49]
        fr = ((eax & 0xff) & (eax & 0xff)) & 0xff; fk = 8; // 846cab: test al, al
        if (fr === 0) { pc = 47; continue; } // 846cad: je 0x846d36
        { pc = 43; continue; }
      case 43: // 846cb3
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x846cb3, R); }
        ecx = m.s32((esp + 0x3c /*locc4*/) >>> 0); // 846cb3: mov ecx, dword ptr [esp + 0x3c]
        edx = 0; // 846cb7: xor edx, edx
        edx = (edx & -65536) | (((m.u16(0xae2c92)) & 0xffff) << 0); // 846cb9: mov dx, word ptr [0xae2c92]
        esi = m.s32((ebp + 0x1c /*arg5*/) >>> 0); // 846cc0: mov esi, dword ptr [ebp + 0x1c]
        eax = (eax & -65536) | (((m.u16((ecx + 0x2f) >>> 0)) & 0xffff) << 0); // 846cc3: mov ax, word ptr [ecx + 0x2f]
        ecx = (ecx & -65536) | (((m.u16((ecx + 0x2d) >>> 0)) & 0xffff) << 0); // 846cc7: mov cx, word ptr [ecx + 0x2d]
        eax = (eax & 0xffff) | 0; // 846ccb: and eax, 0xffff
        eax = ((eax - edx) | 0) | 0; // 846cd0: sub eax, edx
        ecx = ((((ecx & 0xffff)) << 16 >> 16)) | 0; // 846cd2: movsx ecx, cx
        edx = (((eax + eax * 8) | 0)) | 0; // 846cd5: lea edx, [eax + eax*8]
        eax = (((eax + edx * 8) | 0)) | 0; // 846cd8: lea eax, [eax + edx*8]
        edx = (((m.u16(0xae2c90 /*TODAY*/)) << 16 >> 16)) | 0; // 846cdb: movsx edx, word ptr [0xae2c90]
        eax = (((eax + eax * 4) | 0)) | 0; // 846ce2: lea eax, [eax + eax*4]
        eax = ((eax - edx) | 0) | 0; // 846ce5: sub eax, edx
        eax = ((eax + ecx) | 0) | 0; // 846ce7: add eax, ecx
        m.w32((esp + 0x1c /*loce4*/) >>> 0, eax); // 846ce9: mov dword ptr [esp + 0x1c], eax
        R.fpush(R.m.s32(((esp + 0x1c) | 0) >>> 0)); // 846ced: fild dword ptr [esp + 0x1c]
        fr = (esi & esi) | 0; fk = 10; // 846cf1: test esi, esi
        R.st[0] = R.st[0] * 0.002; // 846cf3: fmul qword ptr [0x969048]
        R.st[0] = 1.1 - R.st[0]; // 846cf9: fsubr qword ptr [0x9689c0]
        if (fr === 0) { pc = 46; continue; } // 846cff: je 0x846d2a
        { pc = 44; continue; }
      case 44: // 846d01
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x846d01, R); }
        edx = (((m.u8((ebx + 0x5a /*staff.pressure*/) >>> 0)) << 24 >> 24)) | 0; // 846d01: movsx edx, byte ptr [ebx + 0x5a]
        m.w32((esp + 0x1c /*loce4*/) >>> 0, edx); // 846d05: mov dword ptr [esp + 0x1c], edx
        R.fpush(R.m.s32(((esp + 0x1c) | 0) >>> 0)); // 846d09: fild dword ptr [esp + 0x1c]
        R.st[0] = R.st[0] * 0.02; // 846d0d: fmul qword ptr [0x968a98]
        R.st[0] = R.st[0] + 0.6; // 846d13: fadd qword ptr [0x968e48]
        R.fpush(R.st[1]); // 846d19: fld st(1)
        R.fcom(R.st[0], R.st[1]); R.fpop(); R.fpop(); // 846d1b: fcompp
        eax = (eax & -65536) | R.sw(); // 846d1d: fnstsw ax
        fr = (((eax >>> 8) & 0xff) & 0x1) & 0xff; fk = 8; // 846d1f: test ah, 1
        if (fr === 0) { pc = 46; continue; } // 846d22: je 0x846d2a
        { pc = 45; continue; }
      case 45: // 846d24
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x846d24, R); }
        eax = m.s32((esi) >>> 0); // 846d24: mov eax, dword ptr [esi]
        eax = (eax & -256) | (((((eax & 0xff) | 0x1) & 0xff) & 0xff) << 0); // 846d26: or al, 1
        m.w32((esi) >>> 0, eax); // 846d28: mov dword ptr [esi], eax
        { pc = 46; continue; }
      case 46: // 846d2a
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x846d2a, R); }
        R.st[0] = R.st[0] * 2.75; // 846d2a: fmul qword ptr [0x9690a8]
        R.m.wf64(((esp + 0xc) | 0) >>> 0, R.st[0]); R.fpop(); // 846d30: fstp qword ptr [esp + 0xc]
        { pc = 52; continue; } // 846d34: jmp 0x846da0
      case 47: // 846d36
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x846d36, R); }
        fr = (edi & edi) | 0; fk = 10; // 846d36: test edi, edi
        if (fr !== 0) { pc = 51; continue; } // 846d38: jne 0x846d9d
        { pc = 48; continue; }
      case 48: // 846d3a
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x846d3a, R); }
        ecx = (ecx & -65536) | (((m.u16((ebx + 0x40 /*staff+0x40*/) >>> 0)) & 0xffff) << 0); // 846d3a: mov cx, word ptr [ebx + 0x40]
        eax = 0; // 846d3e: xor eax, eax
        eax = (eax & -65536) | (((m.u16(0xae2c92)) & 0xffff) << 0); // 846d40: mov ax, word ptr [0xae2c92]
        edx = (edx & -65536) | (((m.u16((ebx + 0x3e /*staff.joined*/) >>> 0)) & 0xffff) << 0); // 846d46: mov dx, word ptr [ebx + 0x3e]
        ecx = (ecx & 0xffff) | 0; // 846d4a: and ecx, 0xffff
        eax = ((eax - ecx) | 0) | 0; // 846d50: sub eax, ecx
        edx = ((((edx & 0xffff)) << 16 >> 16)) | 0; // 846d52: movsx edx, dx
        ecx = (((eax + eax * 8) | 0)) | 0; // 846d55: lea ecx, [eax + eax*8]
        eax = (((eax + ecx * 8) | 0)) | 0; // 846d58: lea eax, [eax + ecx*8]
        ecx = (((m.u16(0xae2c90 /*TODAY*/)) << 16 >> 16)) | 0; // 846d5b: movsx ecx, word ptr [0xae2c90]
        eax = (((eax + eax * 4) | 0)) | 0; // 846d62: lea eax, [eax + eax*4]
        eax = ((eax - edx) | 0) | 0; // 846d65: sub eax, edx
        eax = ((eax + ecx) | 0) | 0; // 846d67: add eax, ecx
        edx = eax; // 846d69: mov edx, eax
        edx = (Math.imul(eax, edx)) | 0; // 846d6b: imul edx, eax
        m.w32((esp + 0x1c /*loce4*/) >>> 0, edx); // 846d6e: mov dword ptr [esp + 0x1c], edx
        R.fpush(R.m.s32(((esp + 0x1c) | 0) >>> 0)); // 846d72: fild dword ptr [esp + 0x1c]
        R.st[0] = R.st[0] * 0.0011111111111111111; // 846d76: fmul qword ptr [0x96f9b8]
        R.fpush(12.0); // 846d7c: fld qword ptr [0x96d6a0]
        R.fcom(R.st[0], R.st[1]); R.fpop(); // 846d82: fcomp st(1)
        eax = (eax & -65536) | R.sw(); // 846d84: fnstsw ax
        fr = (((eax >>> 8) & 0xff) & 0x1) & 0xff; fk = 8; // 846d86: test ah, 1
        if (fr === 0) { pc = 50; continue; } // 846d89: je 0x846d93
        { pc = 49; continue; }
      case 49: // 846d8b
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x846d8b, R); }
        R.fpop(); // 846d8b: fstp st(0)
        R.fpush(12.0); // 846d8d: fld qword ptr [0x96d6a0]
        { pc = 50; continue; }
      case 50: // 846d93
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x846d93, R); }
        R.st[0] = R.st[0] + 2.75; // 846d93: fadd qword ptr [0x9690a8]
        R.m.wf64(((esp + 0xc) | 0) >>> 0, R.st[0]); R.fpop(); // 846d99: fstp qword ptr [esp + 0xc]
        { pc = 51; continue; }
      case 51: // 846d9d
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x846d9d, R); }
        esi = m.s32((ebp + 0x1c /*arg5*/) >>> 0); // 846d9d: mov esi, dword ptr [ebp + 0x1c]
        { pc = 52; continue; }
      case 52: // 846da0
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x846da0, R); }
        eax = (eax & -256) | (((m.u8((ebp + 0x14 /*arg3*/) >>> 0)) & 0xff) << 0); // 846da0: mov al, byte ptr [ebp + 0x14]
        fr = ((eax & 0xff) & (eax & 0xff)) & 0xff; fk = 8; // 846da3: test al, al
        if (fr === 0) { pc = 89; continue; } // 846da5: je 0x846f18
        { pc = 53; continue; }
      case 53: // 846dab
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x846dab, R); }
        edx = m.s32((ebx + 0x61 /*staff.player*/) >>> 0); // 846dab: mov edx, dword ptr [ebx + 0x61]
        fr = (edx & edx) | 0; fk = 10; // 846dae: test edx, edx
        if (fr === 0) { pc = 89; continue; } // 846db0: je 0x846f18
        { pc = 54; continue; }
      case 54: // 846db6
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x846db6, R); }
        fa = m.u16((edx + 0xd /*player.repWorld*/) >>> 0); fb = 0x128e; fk = 1; // 846db6: cmp word ptr [edx + 0xd], 0x128e
        if (((fa) << 16 >> 16) >= ((fb) << 16 >> 16)) { pc = 89; continue; } // 846dbc: jge 0x846f18
        { pc = 55; continue; }
      case 55: // 846dc2
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x846dc2, R); }
        ecx = m.s32((ebp + 0xc /*arg1*/) >>> 0); // 846dc2: mov ecx, dword ptr [ebp + 0xc]
        fr = (ecx & ecx) | 0; fk = 10; // 846dc5: test ecx, ecx
        if (fr === 0) { pc = 89; continue; } // 846dc7: je 0x846f18
        { pc = 56; continue; }
      case 56: // 846dcd
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x846dcd, R); }
        fr = (edi & edi) | 0; fk = 10; // 846dcd: test edi, edi
        if (fr === 0) { pc = 89; continue; } // 846dcf: je 0x846f18
        { pc = 57; continue; }
      case 57: // 846dd5
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x846dd5, R); }
        fa = ecx; fb = edi; fk = 2; // 846dd5: cmp ecx, edi
        if (fa === fb) { pc = 89; continue; } // 846dd7: je 0x846f18
        { pc = 58; continue; }
      case 58: // 846ddd
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x846ddd, R); }
        fr = (m.u8((esp + 0x64 /*loc9c*/) >>> 0) & 0x10) & 0xff; fk = 8; // 846ddd: test byte ptr [esp + 0x64], 0x10
        if (fr === 0) { pc = 89; continue; } // 846de2: je 0x846f18
        { pc = 59; continue; }
      case 59: // 846de8
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x846de8, R); }
        eax = (eax & -65536) | (((m.u16((ecx + 0x80 /*club+0x80*/) >>> 0)) & 0xffff) << 0); // 846de8: mov ax, word ptr [ecx + 0x80]
        fa = (eax & 0xffff); fb = m.u16((edi + 0x80) >>> 0); fk = 1; // 846def: cmp ax, word ptr [edi + 0x80]
        if (((fa) << 16 >> 16) <= ((fb) << 16 >> 16)) { pc = 70; continue; } // 846df6: jle 0x846e6f
        { pc = 60; continue; }
      case 60: // 846df8
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x846df8, R); }
        ecx = m.s32((ecx + 0x53 /*club.nation*/) >>> 0); // 846df8: mov ecx, dword ptr [ecx + 0x53]
        fa = ecx; fb = m.s32((edi + 0x53) >>> 0); fk = 2; // 846dfb: cmp ecx, dword ptr [edi + 0x53]
        if (fa === fb) { pc = 62; continue; } // 846dfe: je 0x846e06
        { pc = 61; continue; }
      case 61: // 846e00
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x846e00, R); }
        fa = (eax & 0xffff); fb = 0x1676; fk = 1; // 846e00: cmp ax, 0x1676
        if (((fa) << 16 >> 16) <= ((fb) << 16 >> 16)) { pc = 69; continue; } // 846e04: jle 0x846e6c
        { pc = 62; continue; }
      case 62: // 846e06
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x846e06, R); }
        fa = m.u16((edx + 0xb /*player.repHome*/) >>> 0); fb = 0x1c52; fk = 1; // 846e06: cmp word ptr [edx + 0xb], 0x1c52
        if (((fa) << 16 >> 16) > ((fb) << 16 >> 16)) { pc = 86; continue; } // 846e0c: jg 0x846efe
        { pc = 63; continue; }
      case 63: // 846e12
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x846e12, R); }
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x0); // 846e12: push 0
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ebx); // 846e14: push ebx
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x544590, CV4); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 846e15: call 0x544590
        esp = ((esp + 0x8) | 0) | 0; // 846e1a: add esp, 8
        fr = (eax & eax) | 0; fk = 10; // 846e1d: test eax, eax
        if (fr === 0) { pc = 86; continue; } // 846e1f: je 0x846efe
        { pc = 64; continue; }
      case 64: // 846e25
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x846e25, R); }
        R.fpush(R.f64(((esp + 0xc) | 0))); // 846e25: fld qword ptr [esp + 0xc]
        R.st[0] = R.st[0] * 1.5; // 846e29: fmul qword ptr [0x968940]
        { pc = 88; continue; } // 846e2f: jmp 0x846f14
      case 65: // 846e34
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x846e34, R); }
        eax = m.s32((esp + 0x3c /*locc4*/) >>> 0); // 846e34: mov eax, dword ptr [esp + 0x3c]
        fr = (eax & eax) | 0; fk = 10; // 846e38: test eax, eax
        if (fr === 0) { pc = 68; continue; } // 846e3a: je 0x846e4d
        { pc = 66; continue; }
      case 66: // 846e3c
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x846e3c, R); }
        eax = m.s32((esp + 0x64 /*loc9c*/) >>> 0); // 846e3c: mov eax, dword ptr [esp + 0x64]
        fr = (eax & eax) | 0; fk = 10; // 846e40: test eax, eax
        if (fr === 0) { pc = 68; continue; } // 846e42: je 0x846e4d
        { pc = 67; continue; }
      case 67: // 846e44
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x846e44, R); }
        fa = eax; fb = 0x2; fk = 2; // 846e44: cmp eax, 2
        if (fa !== fb) { pc = 39; continue; } // 846e47: jne 0x846c70
        { pc = 68; continue; }
      case 68: // 846e4d
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x846e4d, R); }
        edi = m.s32((esp + 0x30 /*locd0*/) >>> 0); // 846e4d: mov edi, dword ptr [esp + 0x30]
        esi = m.s32((ebp + 0x1c /*arg5*/) >>> 0); // 846e51: mov esi, dword ptr [ebp + 0x1c]
        ebx = m.s32((ebp + 0x8 /*arg0*/) >>> 0); // 846e54: mov ebx, dword ptr [ebp + 8]
        m.w32((esp + 0xc /*locf4*/) >>> 0, 0x0); // 846e57: mov dword ptr [esp + 0xc], 0
        m.w32((esp + 0x10 /*locf0*/) >>> 0, 0x400c0000); // 846e5f: mov dword ptr [esp + 0x10], 0x400c0000
        { pc = 52; continue; } // 846e67: jmp 0x846da0
      case 69: // 846e6c
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x846e6c, R); }
        ecx = m.s32((ebp + 0xc /*arg1*/) >>> 0); // 846e6c: mov ecx, dword ptr [ebp + 0xc]
        { pc = 70; continue; }
      case 70: // 846e6f
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x846e6f, R); }
        fa = (eax & 0xffff); fb = 0xabe; fk = 1; // 846e6f: cmp ax, 0xabe
        if (((fa) << 16 >> 16) <= ((fb) << 16 >> 16)) { pc = 79; continue; } // 846e73: jle 0x846ebd
        { pc = 71; continue; }
      case 71: // 846e75
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x846e75, R); }
        ecx = m.s32((ecx + 0x53 /*club.nation*/) >>> 0); // 846e75: mov ecx, dword ptr [ecx + 0x53]
        fa = ecx; fb = m.s32((edi + 0x53) >>> 0); fk = 2; // 846e78: cmp ecx, dword ptr [edi + 0x53]
        if (fa === fb) { pc = 73; continue; } // 846e7b: je 0x846e83
        { pc = 72; continue; }
      case 72: // 846e7d
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x846e7d, R); }
        fa = (eax & 0xffff); fb = 0x1676; fk = 1; // 846e7d: cmp ax, 0x1676
        if (((fa) << 16 >> 16) <= ((fb) << 16 >> 16)) { pc = 78; continue; } // 846e81: jle 0x846eba
        { pc = 73; continue; }
      case 73: // 846e83
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x846e83, R); }
        ecx = (ecx & -65536) | (((m.u16((edx + 0xb /*player.repHome*/) >>> 0)) & 0xffff) << 0); // 846e83: mov cx, word ptr [edx + 0xb]
        fa = (eax & 0xffff); fb = (ecx & 0xffff); fk = 1; // 846e87: cmp ax, cx
        if (((fa) << 16 >> 16) <= ((fb) << 16 >> 16)) { pc = 78; continue; } // 846e8a: jle 0x846eba
        { pc = 74; continue; }
      case 74: // 846e8c
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x846e8c, R); }
        fa = (ecx & 0xffff); fb = 0x1c52; fk = 1; // 846e8c: cmp cx, 0x1c52
        if (((fa) << 16 >> 16) > ((fb) << 16 >> 16)) { pc = 77; continue; } // 846e91: jg 0x846eae
        { pc = 75; continue; }
      case 75: // 846e93
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x846e93, R); }
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x0); // 846e93: push 0
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ebx); // 846e95: push ebx
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x544590, CV4); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 846e96: call 0x544590
        esp = ((esp + 0x8) | 0) | 0; // 846e9b: add esp, 8
        fr = (eax & eax) | 0; fk = 10; // 846e9e: test eax, eax
        if (fr === 0) { pc = 77; continue; } // 846ea0: je 0x846eae
        { pc = 76; continue; }
      case 76: // 846ea2
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x846ea2, R); }
        R.fpush(R.f64(((esp + 0xc) | 0))); // 846ea2: fld qword ptr [esp + 0xc]
        R.st[0] = R.st[0] * 1.35; // 846ea6: fmul qword ptr [0x969588]
        { pc = 88; continue; } // 846eac: jmp 0x846f14
      case 77: // 846eae
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x846eae, R); }
        R.fpush(R.f64(((esp + 0xc) | 0))); // 846eae: fld qword ptr [esp + 0xc]
        R.st[0] = R.st[0] * 1.15; // 846eb2: fmul qword ptr [0x968980]
        { pc = 88; continue; } // 846eb8: jmp 0x846f14
      case 78: // 846eba
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x846eba, R); }
        ecx = m.s32((ebp + 0xc /*arg1*/) >>> 0); // 846eba: mov ecx, dword ptr [ebp + 0xc]
        { pc = 79; continue; }
      case 79: // 846ebd
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x846ebd, R); }
        fa = (eax & 0xffff); fb = 0x109a; fk = 1; // 846ebd: cmp ax, 0x109a
        if (((fa) << 16 >> 16) <= ((fb) << 16 >> 16)) { pc = 89; continue; } // 846ec1: jle 0x846f18
        { pc = 80; continue; }
      case 80: // 846ec3
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x846ec3, R); }
        ecx = m.s32((ecx + 0x53 /*club.nation*/) >>> 0); // 846ec3: mov ecx, dword ptr [ecx + 0x53]
        fa = ecx; fb = m.s32((edi + 0x53) >>> 0); fk = 2; // 846ec6: cmp ecx, dword ptr [edi + 0x53]
        if (fa !== fb) { pc = 89; continue; } // 846ec9: jne 0x846f18
        { pc = 81; continue; }
      case 81: // 846ecb
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x846ecb, R); }
        ecx = (ecx & -65536) | (((m.u16((edx + 0xb /*player.repHome*/) >>> 0)) & 0xffff) << 0); // 846ecb: mov cx, word ptr [edx + 0xb]
        fa = (ecx & 0xffff); fb = 0x186a; fk = 1; // 846ecf: cmp cx, 0x186a
        if (((fa) << 16 >> 16) <= ((fb) << 16 >> 16)) { pc = 84; continue; } // 846ed4: jle 0x846ee8
        { pc = 82; continue; }
      case 82: // 846ed6
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x846ed6, R); }
        fa = (eax & 0xffff); fb = 0x1482; fk = 1; // 846ed6: cmp ax, 0x1482
        if (((fa) << 16 >> 16) >= ((fb) << 16 >> 16)) { pc = 84; continue; } // 846eda: jge 0x846ee8
        { pc = 83; continue; }
      case 83: // 846edc
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x846edc, R); }
        R.fpush(R.f64(((esp + 0xc) | 0))); // 846edc: fld qword ptr [esp + 0xc]
        R.st[0] = R.st[0] * 1.025; // 846ee0: fmul qword ptr [0x968fa0]
        { pc = 88; continue; } // 846ee6: jmp 0x846f14
      case 84: // 846ee8
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x846ee8, R); }
        fa = (ecx & 0xffff); fb = 0x1c52; fk = 1; // 846ee8: cmp cx, 0x1c52
        if (((fa) << 16 >> 16) > ((fb) << 16 >> 16)) { pc = 87; continue; } // 846eed: jg 0x846f0a
        { pc = 85; continue; }
      case 85: // 846eef
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x846eef, R); }
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x0); // 846eef: push 0
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ebx); // 846ef1: push ebx
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x544590, CV4); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 846ef2: call 0x544590
        esp = ((esp + 0x8) | 0) | 0; // 846ef7: add esp, 8
        fr = (eax & eax) | 0; fk = 10; // 846efa: test eax, eax
        if (fr === 0) { pc = 87; continue; } // 846efc: je 0x846f0a
        { pc = 86; continue; }
      case 86: // 846efe
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x846efe, R); }
        R.fpush(R.f64(((esp + 0xc) | 0))); // 846efe: fld qword ptr [esp + 0xc]
        R.st[0] = R.st[0] * 1.25; // 846f02: fmul qword ptr [0x968928]
        { pc = 88; continue; } // 846f08: jmp 0x846f14
      case 87: // 846f0a
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x846f0a, R); }
        R.fpush(R.f64(((esp + 0xc) | 0))); // 846f0a: fld qword ptr [esp + 0xc]
        R.st[0] = R.st[0] * 1.1; // 846f0e: fmul qword ptr [0x9689c0]
        { pc = 88; continue; }
      case 88: // 846f14
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x846f14, R); }
        R.m.wf64(((esp + 0xc) | 0) >>> 0, R.st[0]); R.fpop(); // 846f14: fstp qword ptr [esp + 0xc]
        { pc = 89; continue; }
      case 89: // 846f18
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x846f18, R); }
        edx = m.s32((ebp + 0xc /*arg1*/) >>> 0); // 846f18: mov edx, dword ptr [ebp + 0xc]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edx); // 846f1b: push edx
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ebx); // 846f1c: push ebx
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x547d30, CV4); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 846f1d: call 0x547d30
        esp = ((esp + 0x8) | 0) | 0; // 846f22: add esp, 8
        fr = (eax & eax) | 0; fk = 10; // 846f25: test eax, eax
        if (fr === 0) { pc = 92; continue; } // 846f27: je 0x846f41
        { pc = 90; continue; }
      case 90: // 846f29
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x846f29, R); }
        R.fpush(R.f64(((esp + 0xc) | 0))); // 846f29: fld qword ptr [esp + 0xc]
        R.st[0] = R.st[0] * 0.33; // 846f2d: fmul qword ptr [0x968f78]
        fr = (esi & esi) | 0; fk = 10; // 846f33: test esi, esi
        R.m.wf64(((esp + 0xc) | 0) >>> 0, R.st[0]); R.fpop(); // 846f35: fstp qword ptr [esp + 0xc]
        if (fr === 0) { pc = 92; continue; } // 846f39: je 0x846f41
        { pc = 91; continue; }
      case 91: // 846f3b
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x846f3b, R); }
        eax = m.s32((esi) >>> 0); // 846f3b: mov eax, dword ptr [esi]
        eax = (eax & -256) | (((((eax & 0xff) | 0x2) & 0xff) & 0xff) << 0); // 846f3d: or al, 2
        m.w32((esi) >>> 0, eax); // 846f3f: mov dword ptr [esi], eax
        { pc = 92; continue; }
      case 92: // 846f41
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x846f41, R); }
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edi); // 846f41: push edi
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ebx); // 846f42: push ebx
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x547d30, CV4); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 846f43: call 0x547d30
        esp = ((esp + 0x8) | 0) | 0; // 846f48: add esp, 8
        fr = (eax & eax) | 0; fk = 10; // 846f4b: test eax, eax
        if (fr === 0) { pc = 100; continue; } // 846f4d: je 0x846f8c
        { pc = 93; continue; }
      case 93: // 846f4f
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x846f4f, R); }
        eax = (eax & -256) | (((m.u8((ebx + 0x5a /*staff.pressure*/) >>> 0)) & 0xff) << 0); // 846f4f: mov al, byte ptr [ebx + 0x5a]
        ecx = (ecx & -256) | (((m.u8((ebx + 0x59 /*staff.loyalty*/) >>> 0)) & 0xff) << 0); // 846f52: mov cl, byte ptr [ebx + 0x59]
        edx = (edx & -256) | (((m.u8((ebx + 0x5b /*staff.professionalism*/) >>> 0)) & 0xff) << 0); // 846f55: mov dl, byte ptr [ebx + 0x5b]
        eax = (eax & -256) | (((((eax & 0xff) + (ecx & 0xff)) & 0xff) & 0xff) << 0); // 846f58: add al, cl
        eax = (eax & -256) | (((((eax & 0xff) + (edx & 0xff)) & 0xff) & 0xff) << 0); // 846f5a: add al, dl
        fa = (eax & 0xff); fb = 0x2d; fk = 0; // 846f5c: cmp al, 0x2d
        if (((fa) << 24 >> 24) <= ((fb) << 24 >> 24)) { pc = 95; continue; } // 846f5e: jle 0x846f6c
        { pc = 94; continue; }
      case 94: // 846f60
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x846f60, R); }
        R.fpush(R.f64(((esp + 0xc) | 0))); // 846f60: fld qword ptr [esp + 0xc]
        R.st[0] = R.st[0] * 1.25; // 846f64: fmul qword ptr [0x968928]
        { pc = 98; continue; } // 846f6a: jmp 0x846f7e
      case 95: // 846f6c
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x846f6c, R); }
        R.fpush(R.f64(((esp + 0xc) | 0))); // 846f6c: fld qword ptr [esp + 0xc]
        fa = (eax & 0xff); fb = 0x19; fk = 0; // 846f70: cmp al, 0x19
        if (((fa) << 24 >> 24) <= ((fb) << 24 >> 24)) { pc = 97; continue; } // 846f72: jle 0x846f7c
        { pc = 96; continue; }
      case 96: // 846f74
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x846f74, R); }
        R.st[0] = R.st[0] * 1.5; // 846f74: fmul qword ptr [0x968940]
        { pc = 98; continue; } // 846f7a: jmp 0x846f7e
      case 97: // 846f7c
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x846f7c, R); }
        R.st[0] = R.st[0] + R.st[0]; // 846f7c: fadd st(0), st(0)
        { pc = 98; continue; }
      case 98: // 846f7e
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x846f7e, R); }
        R.m.wf64(((esp + 0xc) | 0) >>> 0, R.st[0]); R.fpop(); // 846f7e: fstp qword ptr [esp + 0xc]
        fr = (esi & esi) | 0; fk = 10; // 846f82: test esi, esi
        if (fr === 0) { pc = 100; continue; } // 846f84: je 0x846f8c
        { pc = 99; continue; }
      case 99: // 846f86
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x846f86, R); }
        eax = m.s32((esi) >>> 0); // 846f86: mov eax, dword ptr [esi]
        eax = (eax & -256) | (((((eax & 0xff) | 0x4) & 0xff) & 0xff) << 0); // 846f88: or al, 4
        m.w32((esi) >>> 0, eax); // 846f8a: mov dword ptr [esi], eax
        { pc = 100; continue; }
      case 100: // 846f8c
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x846f8c, R); }
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edi); // 846f8c: push edi
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ebx); // 846f8d: push ebx
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x547d60, CV4); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 846f8e: call 0x547d60
        esp = ((esp + 0x8) | 0) | 0; // 846f93: add esp, 8
        fr = (eax & eax) | 0; fk = 10; // 846f96: test eax, eax
        if (fr === 0) { pc = 105; break out; } // 846f98: je 0x846fcb
        { pc = 101; continue; }
      case 101: // 846f9a
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x846f9a, R); }
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edi); // 846f9a: push edi
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ebx); // 846f9b: push ebx
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x544520, CV4); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 846f9c: call 0x544520
        esp = ((esp + 0x8) | 0) | 0; // 846fa1: add esp, 8
        fr = (eax & eax) | 0; fk = 10; // 846fa4: test eax, eax
        if (fr !== 0) { pc = 105; break out; } // 846fa6: jne 0x846fcb
        { pc = 102; continue; }
      case 102: // 846fa8
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x846fa8, R); }
        eax = m.s32((esp + 0x3c /*locc4*/) >>> 0); // 846fa8: mov eax, dword ptr [esp + 0x3c]
        ecx = (ecx & -256) | (((m.u8((eax + 0x49) >>> 0)) & 0xff) << 0); // 846fac: mov cl, byte ptr [eax + 0x49]
        fr = ((ecx & 0xff) & (ecx & 0xff)) & 0xff; fk = 8; // 846faf: test cl, cl
        if (fr !== 0) { pc = 105; break out; } // 846fb1: jne 0x846fcb
        { pc = 103; continue; }
      case 103: // 846fb3
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x846fb3, R); }
        R.fpush(R.f64(((esp + 0xc) | 0))); // 846fb3: fld qword ptr [esp + 0xc]
        R.st[0] = R.st[0] * 0.5; // 846fb7: fmul qword ptr [0x968968]
        fr = (esi & esi) | 0; fk = 10; // 846fbd: test esi, esi
        R.m.wf64(((esp + 0xc) | 0) >>> 0, R.st[0]); R.fpop(); // 846fbf: fstp qword ptr [esp + 0xc]
        if (fr === 0) { pc = 105; break out; } // 846fc3: je 0x846fcb
        { pc = 104; continue; }
      case 104: // 846fc5
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x846fc5, R); }
        eax = m.s32((esi) >>> 0); // 846fc5: mov eax, dword ptr [esi]
        eax = (eax & -256) | (((((eax & 0xff) | 0x8) & 0xff) & 0xff) << 0); // 846fc7: or al, 8
        m.w32((esi) >>> 0, eax); // 846fc9: mov dword ptr [esi], eax
        { pc = 105; break out; }
      default: throw new Error(`f_846920: blok ${pc}`);
    }
  }
  R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.lk = fk; R.la = fa; R.lb = fb; R.lr = fr;
  return pc;
}
function f_846920_1(R: X86, pc: number): number {
  const m = R.m;
  let eax = R.eax, ebx = R.ebx, ecx = R.ecx, edx = R.edx, esi = R.esi, edi = R.edi, ebp = R.ebp, esp = R.esp;
  let fk = R.lk, fa = R.la, fb = R.lb, fr = R.lr;
  out: for (;;) {
    switch (pc) {
      case 105: // 846fcb
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x846fcb, R); }
        ecx = m.s32((ebp + 0xc /*arg1*/) >>> 0); // 846fcb: mov ecx, dword ptr [ebp + 0xc]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ecx); // 846fce: push ecx
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ebx); // 846fcf: push ebx
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x547d60, CV4); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 846fd0: call 0x547d60
        esp = ((esp + 0x8) | 0) | 0; // 846fd5: add esp, 8
        fr = (eax & eax) | 0; fk = 10; // 846fd8: test eax, eax
        if (fr === 0) { pc = 109; continue; } // 846fda: je 0x846ff4
        { pc = 106; continue; }
      case 106: // 846fdc
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x846fdc, R); }
        fr = (esi & esi) | 0; fk = 10; // 846fdc: test esi, esi
        if (fr === 0) { pc = 108; continue; } // 846fde: je 0x846fe6
        { pc = 107; continue; }
      case 107: // 846fe0
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x846fe0, R); }
        eax = m.s32((esi) >>> 0); // 846fe0: mov eax, dword ptr [esi]
        eax = (eax & -256) | (((((eax & 0xff) | 0x10) & 0xff) & 0xff) << 0); // 846fe2: or al, 0x10
        m.w32((esi) >>> 0, eax); // 846fe4: mov dword ptr [esi], eax
        { pc = 108; continue; }
      case 108: // 846fe6
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x846fe6, R); }
        R.fpush(R.f64(((esp + 0xc) | 0))); // 846fe6: fld qword ptr [esp + 0xc]
        R.st[0] = R.st[0] * 3.0; // 846fea: fmul qword ptr [0x968930]
        R.m.wf64(((esp + 0xc) | 0) >>> 0, R.st[0]); R.fpop(); // 846ff0: fstp qword ptr [esp + 0xc]
        { pc = 109; continue; }
      case 109: // 846ff4
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x846ff4, R); }
        eax = (eax & -256) | (((m.u8((esp + 0x1b /*loce5*/) >>> 0)) & 0xff) << 0); // 846ff4: mov al, byte ptr [esp + 0x1b]
        fa = (eax & 0xff); fb = 0x22; fk = 0; // 846ff8: cmp al, 0x22
        eax = m.s32((ebp + 0xc /*arg1*/) >>> 0); // 846ffa: mov eax, dword ptr [ebp + 0xc]
        if (((fa) << 24 >> 24) <= ((fb) << 24 >> 24)) { pc = 113; continue; } // 846ffd: jle 0x84701b
        { pc = 110; continue; }
      case 110: // 846fff
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x846fff, R); }
        fa = edi; fb = eax; fk = 2; // 846fff: cmp edi, eax
        if (fa === fb) { pc = 113; continue; } // 847001: je 0x84701b
        { pc = 111; continue; }
      case 111: // 847003
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x847003, R); }
        edx = m.s32((eax + 0x53 /*club.nation*/) >>> 0); // 847003: mov edx, dword ptr [eax + 0x53]
        ecx = m.s32((ebx + 0x1a /*staff.nation*/) >>> 0); // 847006: mov ecx, dword ptr [ebx + 0x1a]
        fa = edx; fb = ecx; fk = 2; // 847009: cmp edx, ecx
        if (fa === fb) { pc = 113; continue; } // 84700b: je 0x84701b
        { pc = 112; continue; }
      case 112: // 84700d
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x84700d, R); }
        R.fpush(R.f64(((esp + 0xc) | 0))); // 84700d: fld qword ptr [esp + 0xc]
        R.st[0] = R.st[0] * 0.75; // 847011: fmul qword ptr [0x969040]
        R.m.wf64(((esp + 0xc) | 0) >>> 0, R.st[0]); R.fpop(); // 847017: fstp qword ptr [esp + 0xc]
        { pc = 113; continue; }
      case 113: // 84701b
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x84701b, R); }
        fr = (edi & edi) | 0; fk = 10; // 84701b: test edi, edi
        if (fr === 0) { pc = 125; continue; } // 84701d: je 0x84709d
        { pc = 114; continue; }
      case 114: // 84701f
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x84701f, R); }
        fa = edi; fb = eax; fk = 2; // 84701f: cmp edi, eax
        if (fa === fb) { pc = 125; continue; } // 847021: je 0x84709d
        { pc = 115; continue; }
      case 115: // 847023
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x847023, R); }
        eax = m.s32((ebp + 0xc /*arg1*/) >>> 0); // 847023: mov eax, dword ptr [ebp + 0xc]
        ecx = m.s32(0x9d0118); // 847026: mov ecx, dword ptr [0x9d0118]
        edx = m.s32(0x9d011c); // 84702c: mov edx, dword ptr [0x9d011c]
        eax = m.s32((eax /*club.id*/) >>> 0); // 847032: mov eax, dword ptr [eax]
        fa = eax; fb = ecx; fk = 2; // 847034: cmp eax, ecx
        if (fa === fb) { pc = 117; continue; } // 847036: je 0x84703c
        { pc = 116; continue; }
      case 116: // 847038
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x847038, R); }
        fa = eax; fb = edx; fk = 2; // 847038: cmp eax, edx
        if (fa !== fb) { pc = 119; continue; } // 84703a: jne 0x84704e
        { pc = 117; continue; }
      case 117: // 84703c
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x84703c, R); }
        eax = m.s32((edi) >>> 0); // 84703c: mov eax, dword ptr [edi]
        fa = eax; fb = ecx; fk = 2; // 84703e: cmp eax, ecx
        if (fa === fb) { pc = 171; continue; } // 847040: je 0x8472cc
        { pc = 118; continue; }
      case 118: // 847046
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x847046, R); }
        fa = eax; fb = edx; fk = 2; // 847046: cmp eax, edx
        if (fa === fb) { pc = 171; continue; } // 847048: je 0x8472cc
        { pc = 119; continue; }
      case 119: // 84704e
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x84704e, R); }
        ecx = m.s32((ebp + 0xc /*arg1*/) >>> 0); // 84704e: mov ecx, dword ptr [ebp + 0xc]
        eax = m.s32(0x9cf2ac); // 847051: mov eax, dword ptr [0x9cf2ac]
        edx = m.s32((ecx + 0x53 /*club.nation*/) >>> 0); // 847056: mov edx, dword ptr [ecx + 0x53]
        ecx = m.s32(0x9cf51c); // 847059: mov ecx, dword ptr [0x9cf51c]
        edx = m.s32((edx /*nation.id*/) >>> 0); // 84705f: mov edx, dword ptr [edx]
        fa = edx; fb = ecx; fk = 2; // 847061: cmp edx, ecx
        if (fa !== fb) { pc = 143; continue; } // 847063: jne 0x847186
        { pc = 120; continue; }
      case 120: // 847069
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x847069, R); }
        ebx = m.s32((edi + 0x53) >>> 0); // 847069: mov ebx, dword ptr [edi + 0x53]
        fa = m.s32((ebx) >>> 0); fb = eax; fk = 2; // 84706c: cmp dword ptr [ebx], eax
        if (fa !== fb) { pc = 142; continue; } // 84706e: jne 0x847183
        { pc = 121; continue; }
      case 121: // 847074
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x847074, R); }
        ebx = m.s32((ebp + 0x8 /*arg0*/) >>> 0); // 847074: mov ebx, dword ptr [ebp + 8]
        ebx = m.s32((ebx + 0x1a /*staff.nation*/) >>> 0); // 847077: mov ebx, dword ptr [ebx + 0x1a]
        fa = m.s32((ebx /*nation.id*/) >>> 0); fb = eax; fk = 2; // 84707a: cmp dword ptr [ebx], eax
        if (fa !== fb) { pc = 142; continue; } // 84707c: jne 0x847183
        { pc = 122; continue; }
      case 122: // 847082
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x847082, R); }
        R.fpush(R.f64(((esp + 0xc) | 0))); // 847082: fld qword ptr [esp + 0xc]
        R.st[0] = R.st[0] * 0.05; // 847086: fmul qword ptr [0x967888]
        fr = (esi & esi) | 0; fk = 10; // 84708c: test esi, esi
        R.m.wf64(((esp + 0xc) | 0) >>> 0, R.st[0]); R.fpop(); // 84708e: fstp qword ptr [esp + 0xc]
        if (fr === 0) { pc = 124; continue; } // 847092: je 0x84709a
        { pc = 123; continue; }
      case 123: // 847094
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x847094, R); }
        eax = m.s32((esi) >>> 0); // 847094: mov eax, dword ptr [esi]
        eax = (eax & -256) | (((((eax & 0xff) | 0x2) & 0xff) & 0xff) << 0); // 847096: or al, 2
        m.w32((esi) >>> 0, eax); // 847098: mov dword ptr [esi], eax
        { pc = 124; continue; }
      case 124: // 84709a
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x84709a, R); }
        ebx = m.s32((ebp + 0x8 /*arg0*/) >>> 0); // 84709a: mov ebx, dword ptr [ebp + 8]
        { pc = 125; continue; }
      case 125: // 84709d
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x84709d, R); }
        ecx = m.s32((ebp + 0xc /*arg1*/) >>> 0); // 84709d: mov ecx, dword ptr [ebp + 0xc]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ebx); // 8470a0: push ebx
        edx = m.s32((ecx + 0xcf /*club.manager*/) >>> 0); // 8470a1: mov edx, dword ptr [ecx + 0xcf]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edx); // 8470a7: push edx
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x547810, CV4); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 8470a8: call 0x547810
        esp = ((esp + 0x8) | 0) | 0; // 8470ad: add esp, 8
        fr = (eax & eax) | 0; fk = 10; // 8470b0: test eax, eax
        if (fr === 0) { pc = 128; continue; } // 8470b2: je 0x8470c8
        { pc = 126; continue; }
      case 126: // 8470b4
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8470b4, R); }
        R.fpush(R.f64(((esp + 0xc) | 0))); // 8470b4: fld qword ptr [esp + 0xc]
        R.st[0] = R.st[0] + R.st[0]; // 8470b8: fadd st(0), st(0)
        fr = (esi & esi) | 0; fk = 10; // 8470ba: test esi, esi
        R.m.wf64(((esp + 0xc) | 0) >>> 0, R.st[0]); R.fpop(); // 8470bc: fstp qword ptr [esp + 0xc]
        if (fr === 0) { pc = 128; continue; } // 8470c0: je 0x8470c8
        { pc = 127; continue; }
      case 127: // 8470c2
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8470c2, R); }
        eax = m.s32((esi) >>> 0); // 8470c2: mov eax, dword ptr [esi]
        eax = (eax & -256) | (((((eax & 0xff) | 0x40) & 0xff) & 0xff) << 0); // 8470c4: or al, 0x40
        m.w32((esi) >>> 0, eax); // 8470c6: mov dword ptr [esi], eax
        { pc = 128; continue; }
      case 128: // 8470c8
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8470c8, R); }
        eax = m.s32((ebp + 0xc /*arg1*/) >>> 0); // 8470c8: mov eax, dword ptr [ebp + 0xc]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ebx); // 8470cb: push ebx
        ecx = m.s32((eax + 0xcf /*club.manager*/) >>> 0); // 8470cc: mov ecx, dword ptr [eax + 0xcf]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ecx); // 8470d2: push ecx
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x547840, CV4); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 8470d3: call 0x547840
        esp = ((esp + 0x8) | 0) | 0; // 8470d8: add esp, 8
        fr = (eax & eax) | 0; fk = 10; // 8470db: test eax, eax
        if (fr === 0) { pc = 131; continue; } // 8470dd: je 0x8470f7
        { pc = 129; continue; }
      case 129: // 8470df
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8470df, R); }
        R.fpush(R.f64(((esp + 0xc) | 0))); // 8470df: fld qword ptr [esp + 0xc]
        R.st[0] = R.st[0] * 0.33; // 8470e3: fmul qword ptr [0x968f78]
        fr = (esi & esi) | 0; fk = 10; // 8470e9: test esi, esi
        R.m.wf64(((esp + 0xc) | 0) >>> 0, R.st[0]); R.fpop(); // 8470eb: fstp qword ptr [esp + 0xc]
        if (fr === 0) { pc = 131; continue; } // 8470ef: je 0x8470f7
        { pc = 130; continue; }
      case 130: // 8470f1
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8470f1, R); }
        eax = m.s32((esi) >>> 0); // 8470f1: mov eax, dword ptr [esi]
        eax = (eax & -256) | (((((eax & 0xff) | 0x80) & 0xff) & 0xff) << 0); // 8470f3: or al, 0x80
        m.w32((esi) >>> 0, eax); // 8470f5: mov dword ptr [esi], eax
        { pc = 131; continue; }
      case 131: // 8470f7
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8470f7, R); }
        fr = (edi & edi) | 0; fk = 10; // 8470f7: test edi, edi
        if (fr === 0) { pc = 139; continue; } // 8470f9: je 0x84715b
        { pc = 132; continue; }
      case 132: // 8470fb
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8470fb, R); }
        edx = m.s32((edi + 0xcf) >>> 0); // 8470fb: mov edx, dword ptr [edi + 0xcf]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ebx); // 847101: push ebx
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edx); // 847102: push edx
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x547840, CV4); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 847103: call 0x547840
        esp = ((esp + 0x8) | 0) | 0; // 847108: add esp, 8
        fr = (eax & eax) | 0; fk = 10; // 84710b: test eax, eax
        if (fr === 0) { pc = 135; continue; } // 84710d: je 0x847124
        { pc = 133; continue; }
      case 133: // 84710f
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x84710f, R); }
        R.fpush(R.f64(((esp + 0xc) | 0))); // 84710f: fld qword ptr [esp + 0xc]
        R.st[0] = R.st[0] + R.st[0]; // 847113: fadd st(0), st(0)
        fr = (esi & esi) | 0; fk = 10; // 847115: test esi, esi
        R.m.wf64(((esp + 0xc) | 0) >>> 0, R.st[0]); R.fpop(); // 847117: fstp qword ptr [esp + 0xc]
        if (fr === 0) { pc = 135; continue; } // 84711b: je 0x847124
        { pc = 134; continue; }
      case 134: // 84711d
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x84711d, R); }
        eax = m.s32((esi) >>> 0); // 84711d: mov eax, dword ptr [esi]
        eax = (eax & -65281) | ((((((eax >>> 8) & 0xff) | 0x1) & 0xff) & 0xff) << 8); // 84711f: or ah, 1
        m.w32((esi) >>> 0, eax); // 847122: mov dword ptr [esi], eax
        { pc = 135; continue; }
      case 135: // 847124
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x847124, R); }
        eax = m.s32((edi + 0xcf) >>> 0); // 847124: mov eax, dword ptr [edi + 0xcf]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ebx); // 84712a: push ebx
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 84712b: push eax
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x547810, CV4); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 84712c: call 0x547810
        esp = ((esp + 0x8) | 0) | 0; // 847131: add esp, 8
        fr = (eax & eax) | 0; fk = 10; // 847134: test eax, eax
        if (fr === 0) { pc = 139; continue; } // 847136: je 0x84715b
        { pc = 136; continue; }
      case 136: // 847138
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x847138, R); }
        R.fpush(R.f64(((esp + 0xc) | 0))); // 847138: fld qword ptr [esp + 0xc]
        R.st[0] = R.st[0] * 0.5; // 84713c: fmul qword ptr [0x968968]
        fr = (esi & esi) | 0; fk = 10; // 847142: test esi, esi
        R.m.wf64(((esp + 0xc) | 0) >>> 0, R.st[0]); R.fpop(); // 847144: fstp qword ptr [esp + 0xc]
        if (fr === 0) { pc = 139; continue; } // 847148: je 0x84715b
        { pc = 137; continue; }
      case 137: // 84714a
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x84714a, R); }
        ecx = m.s32((esp + 0x3c /*locc4*/) >>> 0); // 84714a: mov ecx, dword ptr [esp + 0x3c]
        fr = (m.u8((ecx + 0x4e) >>> 0) & 0x8) & 0xff; fk = 8; // 84714e: test byte ptr [ecx + 0x4e], 8
        if (fr !== 0) { pc = 139; continue; } // 847152: jne 0x84715b
        { pc = 138; continue; }
      case 138: // 847154
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x847154, R); }
        eax = m.s32((esi) >>> 0); // 847154: mov eax, dword ptr [esi]
        eax = (eax & -65281) | ((((((eax >>> 8) & 0xff) | 0x2) & 0xff) & 0xff) << 8); // 847156: or ah, 2
        m.w32((esi) >>> 0, eax); // 847159: mov dword ptr [esi], eax
        { pc = 139; continue; }
      case 139: // 84715b
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x84715b, R); }
        ecx = m.s32((esp + 0x3c /*locc4*/) >>> 0); // 84715b: mov ecx, dword ptr [esp + 0x3c]
        eax = m.s32((ebp + 0xc /*arg1*/) >>> 0); // 84715f: mov eax, dword ptr [ebp + 0xc]
        fr = (ecx & ecx) | 0; fk = 10; // 847162: test ecx, ecx
        if (fr !== 0) { pc = 178; continue; } // 847164: jne 0x847320
        { pc = 140; continue; }
      case 140: // 84716a
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x84716a, R); }
        fa = eax; fb = edi; fk = 2; // 84716a: cmp eax, edi
        if (fa !== fb) { pc = 177; continue; } // 84716c: jne 0x847310
        { pc = 141; continue; }
      case 141: // 847172
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x847172, R); }
        ebx = (ebx & -256) | (((m.u8((ebp + 0x18 /*arg4*/) >>> 0)) & 0xff) << 0); // 847172: mov bl, byte ptr [ebp + 0x18]
        m.w8((esp + 0x43 /*locbd*/) >>> 0, 0x0); // 847175: mov byte ptr [esp + 0x43], 0
        m.w8((esp + 0x1a /*loce6*/) >>> 0, (ebx & 0xff)); // 84717a: mov byte ptr [esp + 0x1a], bl
        { pc = 216; continue; } // 84717e: jmp 0x847520
      case 142: // 847183
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x847183, R); }
        ebx = m.s32((ebp + 0x8 /*arg0*/) >>> 0); // 847183: mov ebx, dword ptr [ebp + 8]
        { pc = 143; continue; }
      case 143: // 847186
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x847186, R); }
        fa = edx; fb = eax; fk = 2; // 847186: cmp edx, eax
        if (fa !== fb) { pc = 148; continue; } // 847188: jne 0x8471b9
        { pc = 144; continue; }
      case 144: // 84718a
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x84718a, R); }
        eax = m.s32((edi + 0x53) >>> 0); // 84718a: mov eax, dword ptr [edi + 0x53]
        fa = m.s32((eax) >>> 0); fb = ecx; fk = 2; // 84718d: cmp dword ptr [eax], ecx
        if (fa !== fb) { pc = 148; continue; } // 84718f: jne 0x8471b9
        { pc = 145; continue; }
      case 145: // 847191
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x847191, R); }
        eax = m.s32((ebx + 0x1a /*staff.nation*/) >>> 0); // 847191: mov eax, dword ptr [ebx + 0x1a]
        fa = m.s32((eax /*nation.id*/) >>> 0); fb = ecx; fk = 2; // 847194: cmp dword ptr [eax], ecx
        if (fa !== fb) { pc = 148; continue; } // 847196: jne 0x8471b9
        { pc = 146; continue; }
      case 146: // 847198
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x847198, R); }
        R.fpush(R.f64(((esp + 0xc) | 0))); // 847198: fld qword ptr [esp + 0xc]
        R.st[0] = R.st[0] * 0.1; // 84719c: fmul qword ptr [0x967880]
        fr = (esi & esi) | 0; fk = 10; // 8471a2: test esi, esi
        R.m.wf64(((esp + 0xc) | 0) >>> 0, R.st[0]); R.fpop(); // 8471a4: fstp qword ptr [esp + 0xc]
        if (fr === 0) { pc = 125; continue; } // 8471a8: je 0x84709d
        { pc = 147; continue; }
      case 147: // 8471ae
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8471ae, R); }
        eax = m.s32((esi) >>> 0); // 8471ae: mov eax, dword ptr [esi]
        eax = (eax & -256) | (((((eax & 0xff) | 0x2) & 0xff) & 0xff) << 0); // 8471b0: or al, 2
        m.w32((esi) >>> 0, eax); // 8471b2: mov dword ptr [esi], eax
        { pc = 125; continue; } // 8471b4: jmp 0x84709d
      case 148: // 8471b9
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8471b9, R); }
        eax = m.s32((ebp + 0xc /*arg1*/) >>> 0); // 8471b9: mov eax, dword ptr [ebp + 0xc]
        ecx = m.s32((edi + 0xb3) >>> 0); // 8471bc: mov ecx, dword ptr [edi + 0xb3]
        fa = eax; fb = ecx; fk = 2; // 8471c2: cmp eax, ecx
        if (fa === fb) { pc = 151; continue; } // 8471c4: je 0x8471d6
        { pc = 149; continue; }
      case 149: // 8471c6
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8471c6, R); }
        fa = eax; fb = m.s32((edi + 0xb7) >>> 0); fk = 2; // 8471c6: cmp eax, dword ptr [edi + 0xb7]
        if (fa === fb) { pc = 151; continue; } // 8471cc: je 0x8471d6
        { pc = 150; continue; }
      case 150: // 8471ce
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8471ce, R); }
        fa = eax; fb = m.s32((edi + 0xbb) >>> 0); fk = 2; // 8471ce: cmp eax, dword ptr [edi + 0xbb]
        if (fa !== fb) { pc = 161; continue; } // 8471d4: jne 0x84723f
        { pc = 151; continue; }
      case 151: // 8471d6
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8471d6, R); }
        fa = edx; fb = m.s32(0x9cf360); fk = 2; // 8471d6: cmp edx, dword ptr [0x9cf360]
        if (fa !== fb) { pc = 153; continue; } // 8471dc: jne 0x8471f8
        { pc = 152; continue; }
      case 152: // 8471de
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8471de, R); }
        ecx = (((m.u8((ebx + 0x59 /*staff.loyalty*/) >>> 0)) << 24 >> 24)) | 0; // 8471de: movsx ecx, byte ptr [ebx + 0x59]
        m.w32((esp + 0x1c /*loce4*/) >>> 0, ecx); // 8471e2: mov dword ptr [esp + 0x1c], ecx
        R.fpush(R.m.s32(((esp + 0x1c) | 0) >>> 0)); // 8471e6: fild dword ptr [esp + 0x1c]
        R.st[0] = R.st[0] * 0.02; // 8471ea: fmul qword ptr [0x968a98]
        R.st[0] = 1.0 - R.st[0]; // 8471f0: fsubr qword ptr [0x967890]
        { pc = 157; continue; } // 8471f6: jmp 0x84721a
      case 153: // 8471f8
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8471f8, R); }
        eax = (eax & -256) | (((m.u8((ebx + 0x59 /*staff.loyalty*/) >>> 0)) & 0xff) << 0); // 8471f8: mov al, byte ptr [ebx + 0x59]
        fa = (eax & 0xff); fb = 0x1; fk = 0; // 8471fb: cmp al, 1
        if (((fa) << 24 >> 24) >= ((fb) << 24 >> 24)) { pc = 155; continue; } // 8471fd: jge 0x847209
        { pc = 154; continue; }
      case 154: // 8471ff
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8471ff, R); }
        m.w32((esp + 0x1c /*loce4*/) >>> 0, 0x1); // 8471ff: mov dword ptr [esp + 0x1c], 1
        { pc = 156; continue; } // 847207: jmp 0x847210
      case 155: // 847209
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x847209, R); }
        edx = ((((eax & 0xff)) << 24 >> 24)) | 0; // 847209: movsx edx, al
        m.w32((esp + 0x1c /*loce4*/) >>> 0, edx); // 84720c: mov dword ptr [esp + 0x1c], edx
        { pc = 156; continue; }
      case 156: // 847210
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x847210, R); }
        R.fpush(R.m.s32(((esp + 0x1c) | 0) >>> 0)); // 847210: fild dword ptr [esp + 0x1c]
        R.st[0] = 0.2 / R.st[0]; // 847214: fdivr qword ptr [0x968918]
        { pc = 157; continue; }
      case 157: // 84721a
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x84721a, R); }
        R.fpush(R.st[0]); // 84721a: fld st(0)
        R.st[0] = R.st[0] * R.f64(((esp + 0xc) | 0)); // 84721c: fmul qword ptr [esp + 0xc]
        fr = (esi & esi) | 0; fk = 10; // 847220: test esi, esi
        R.m.wf64(((esp + 0xc) | 0) >>> 0, R.st[0]); R.fpop(); // 847222: fstp qword ptr [esp + 0xc]
        if (fr === 0) { pc = 160; continue; } // 847226: je 0x84723d
        { pc = 158; continue; }
      case 158: // 847228
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x847228, R); }
        R.fcom(R.st[0], 0.7); R.fpop(); // 847228: fcomp qword ptr [0x968e40]
        eax = (eax & -65536) | R.sw(); // 84722e: fnstsw ax
        fr = (((eax >>> 8) & 0xff) & 0x1) & 0xff; fk = 8; // 847230: test ah, 1
        if (fr === 0) { pc = 161; continue; } // 847233: je 0x84723f
        { pc = 159; continue; }
      case 159: // 847235
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x847235, R); }
        eax = m.s32((esi) >>> 0); // 847235: mov eax, dword ptr [esi]
        eax = (eax & -256) | (((((eax & 0xff) | 0x20) & 0xff) & 0xff) << 0); // 847237: or al, 0x20
        m.w32((esi) >>> 0, eax); // 847239: mov dword ptr [esi], eax
        { pc = 161; continue; } // 84723b: jmp 0x84723f
      case 160: // 84723d
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x84723d, R); }
        R.fpop(); // 84723d: fstp st(0)
        { pc = 161; continue; }
      case 161: // 84723f
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x84723f, R); }
        eax = m.s32((ebp + 0xc /*arg1*/) >>> 0); // 84723f: mov eax, dword ptr [ebp + 0xc]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edi); // 847242: push edi
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 847243: push eax
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x4b02e0, CV4); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 847244: call 0x4b02e0
        esp = ((esp + 0x8) | 0) | 0; // 847249: add esp, 8
        fr = ((eax & 0xff) & (eax & 0xff)) & 0xff; fk = 8; // 84724c: test al, al
        if (fr === 0) { pc = 125; continue; } // 84724e: je 0x84709d
        { pc = 162; continue; }
      case 162: // 847254
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x847254, R); }
        ecx = m.s32((ebp + 0xc /*arg1*/) >>> 0); // 847254: mov ecx, dword ptr [ebp + 0xc]
        edx = m.s32((ecx + 0x53 /*club.nation*/) >>> 0); // 847257: mov edx, dword ptr [ecx + 0x53]
        ecx = m.s32(0x9cf360); // 84725a: mov ecx, dword ptr [0x9cf360]
        eax = m.s32((edx /*nation.id*/) >>> 0); // 847260: mov eax, dword ptr [edx]
        fa = eax; fb = ecx; fk = 2; // 847262: cmp eax, ecx
        if (fa !== fb) { pc = 164; continue; } // 847264: jne 0x847280
        { pc = 163; continue; }
      case 163: // 847266
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x847266, R); }
        ecx = (((m.u8((ebx + 0x59 /*staff.loyalty*/) >>> 0)) << 24 >> 24)) | 0; // 847266: movsx ecx, byte ptr [ebx + 0x59]
        m.w32((esp + 0x1c /*loce4*/) >>> 0, ecx); // 84726a: mov dword ptr [esp + 0x1c], ecx
        R.fpush(R.m.s32(((esp + 0x1c) | 0) >>> 0)); // 84726e: fild dword ptr [esp + 0x1c]
        R.st[0] = R.st[0] * 0.02; // 847272: fmul qword ptr [0x968a98]
        R.st[0] = 1.0 - R.st[0]; // 847278: fsubr qword ptr [0x967890]
        { pc = 168; continue; } // 84727e: jmp 0x8472a2
      case 164: // 847280
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x847280, R); }
        eax = (eax & -256) | (((m.u8((ebx + 0x59 /*staff.loyalty*/) >>> 0)) & 0xff) << 0); // 847280: mov al, byte ptr [ebx + 0x59]
        fa = (eax & 0xff); fb = 0x1; fk = 0; // 847283: cmp al, 1
        if (((fa) << 24 >> 24) >= ((fb) << 24 >> 24)) { pc = 166; continue; } // 847285: jge 0x847291
        { pc = 165; continue; }
      case 165: // 847287
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x847287, R); }
        m.w32((esp + 0x1c /*loce4*/) >>> 0, 0x1); // 847287: mov dword ptr [esp + 0x1c], 1
        { pc = 167; continue; } // 84728f: jmp 0x847298
      case 166: // 847291
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x847291, R); }
        edx = ((((eax & 0xff)) << 24 >> 24)) | 0; // 847291: movsx edx, al
        m.w32((esp + 0x1c /*loce4*/) >>> 0, edx); // 847294: mov dword ptr [esp + 0x1c], edx
        { pc = 167; continue; }
      case 167: // 847298
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x847298, R); }
        R.fpush(R.m.s32(((esp + 0x1c) | 0) >>> 0)); // 847298: fild dword ptr [esp + 0x1c]
        R.st[0] = 0.75 / R.st[0]; // 84729c: fdivr qword ptr [0x969040]
        { pc = 168; continue; }
      case 168: // 8472a2
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8472a2, R); }
        R.fpush(R.st[0]); // 8472a2: fld st(0)
        R.st[0] = R.st[0] * R.f64(((esp + 0xc) | 0)); // 8472a4: fmul qword ptr [esp + 0xc]
        fr = (esi & esi) | 0; fk = 10; // 8472a8: test esi, esi
        R.m.wf64(((esp + 0xc) | 0) >>> 0, R.st[0]); R.fpop(); // 8472aa: fstp qword ptr [esp + 0xc]
        if (fr === 0) { pc = 176; continue; } // 8472ae: je 0x847309
        { pc = 169; continue; }
      case 169: // 8472b0
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8472b0, R); }
        R.fcom(R.st[0], 0.7); R.fpop(); // 8472b0: fcomp qword ptr [0x968e40]
        eax = (eax & -65536) | R.sw(); // 8472b6: fnstsw ax
        fr = (((eax >>> 8) & 0xff) & 0x1) & 0xff; fk = 8; // 8472b8: test ah, 1
        if (fr === 0) { pc = 125; continue; } // 8472bb: je 0x84709d
        { pc = 170; continue; }
      case 170: // 8472c1
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8472c1, R); }
        eax = m.s32((esi) >>> 0); // 8472c1: mov eax, dword ptr [esi]
        eax = (eax & -256) | (((((eax & 0xff) | 0x20) & 0xff) & 0xff) << 0); // 8472c3: or al, 0x20
        m.w32((esi) >>> 0, eax); // 8472c5: mov dword ptr [esi], eax
        { pc = 125; continue; } // 8472c7: jmp 0x84709d
      case 171: // 8472cc
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8472cc, R); }
        eax = (eax & -256) | (((m.u8((ebx + 0x59 /*staff.loyalty*/) >>> 0)) & 0xff) << 0); // 8472cc: mov al, byte ptr [ebx + 0x59]
        fa = (eax & 0xff); fb = 0x1; fk = 0; // 8472cf: cmp al, 1
        if (((fa) << 24 >> 24) >= ((fb) << 24 >> 24)) { pc = 173; continue; } // 8472d1: jge 0x8472dd
        { pc = 172; continue; }
      case 172: // 8472d3
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8472d3, R); }
        m.w32((esp + 0x1c /*loce4*/) >>> 0, 0x1); // 8472d3: mov dword ptr [esp + 0x1c], 1
        { pc = 174; continue; } // 8472db: jmp 0x8472e4
      case 173: // 8472dd
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8472dd, R); }
        eax = ((((eax & 0xff)) << 24 >> 24)) | 0; // 8472dd: movsx eax, al
        m.w32((esp + 0x1c /*loce4*/) >>> 0, eax); // 8472e0: mov dword ptr [esp + 0x1c], eax
        { pc = 174; continue; }
      case 174: // 8472e4
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8472e4, R); }
        R.fpush(R.m.s32(((esp + 0x1c) | 0) >>> 0)); // 8472e4: fild dword ptr [esp + 0x1c]
        fr = (esi & esi) | 0; fk = 10; // 8472e8: test esi, esi
        R.st[0] = 0.025 / R.st[0]; // 8472ea: fdivr qword ptr [0x967878]
        R.st[0] = R.st[0] * R.f64(((esp + 0xc) | 0)); // 8472f0: fmul qword ptr [esp + 0xc]
        R.m.wf64(((esp + 0xc) | 0) >>> 0, R.st[0]); R.fpop(); // 8472f4: fstp qword ptr [esp + 0xc]
        if (fr === 0) { pc = 125; continue; } // 8472f8: je 0x84709d
        { pc = 175; continue; }
      case 175: // 8472fe
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8472fe, R); }
        eax = m.s32((esi) >>> 0); // 8472fe: mov eax, dword ptr [esi]
        eax = (eax & -256) | (((((eax & 0xff) | 0x20) & 0xff) & 0xff) << 0); // 847300: or al, 0x20
        m.w32((esi) >>> 0, eax); // 847302: mov dword ptr [esi], eax
        { pc = 125; continue; } // 847304: jmp 0x84709d
      case 176: // 847309
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x847309, R); }
        R.fpop(); // 847309: fstp st(0)
        { pc = 125; continue; } // 84730b: jmp 0x84709d
      case 177: // 847310
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x847310, R); }
        ebx = (ebx & -256) | (((0x7) & 0xff) << 0); // 847310: mov bl, 7
        m.w8((esp + 0x43 /*locbd*/) >>> 0, 0x9c); // 847312: mov byte ptr [esp + 0x43], 0x9c
        m.w8((esp + 0x1a /*loce6*/) >>> 0, (ebx & 0xff)); // 847317: mov byte ptr [esp + 0x1a], bl
        { pc = 216; continue; } // 84731b: jmp 0x847520
      case 178: // 847320
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x847320, R); }
        edx = (((m.u8((ecx + 0x44) >>> 0)) << 24 >> 24)) | 0; // 847320: movsx edx, byte ptr [ecx + 0x44]
        fa = eax; fb = edi; fk = 2; // 847324: cmp eax, edi
        if (fa !== fb) { pc = 185; continue; } // 847326: jne 0x8473c0
        { pc = 179; continue; }
      case 179: // 84732c
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x84732c, R); }
        m.w32((esp + 0x1c /*loce4*/) >>> 0, edx); // 84732c: mov dword ptr [esp + 0x1c], edx
        ecx = m.s32((eax + 0xcf /*club.manager*/) >>> 0); // 847330: mov ecx, dword ptr [eax + 0xcf]
        R.fpush(R.m.s32(((esp + 0x1c) | 0) >>> 0)); // 847336: fild dword ptr [esp + 0x1c]
        fr = (ecx & ecx) | 0; fk = 10; // 84733a: test ecx, ecx
        R.st[0] = R.st[0] * 0.0025; // 84733c: fmul qword ptr [0x969028]
        R.st[0] = R.st[0] + 1.0; // 847342: fadd qword ptr [0x967890]
        R.st[0] = R.st[0] * R.f64(((esp + 0xc) | 0)); // 847348: fmul qword ptr [esp + 0xc]
        R.m.wf64(((esp + 0xc) | 0) >>> 0, R.st[0]); R.fpop(); // 84734c: fstp qword ptr [esp + 0xc]
        if (fr === 0) { pc = 184; continue; } // 847350: je 0x8473b8
        { pc = 180; continue; }
      case 180: // 847352
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x847352, R); }
        eax = (((esp + 0x44) | 0)) | 0; // 847352: lea eax, [esp + 0x44]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x96); // 847356: push 0x96
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 84735b: push eax
        ecx = 0xae2c90; // 84735c: mov ecx, 0xae2c90
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x54c8e0, CV1); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 847361: call 0x54c8e0
        edx = m.s32((eax) >>> 0); // 847366: mov edx, dword ptr [eax]
        ecx = m.s32((eax + 0x4) >>> 0); // 847368: mov ecx, dword ptr [eax + 4]
        eax = m.s32((ebp + 0xc /*arg1*/) >>> 0); // 84736b: mov eax, dword ptr [ebp + 0xc]
        m.w32((esp + 0x1c /*loce4*/) >>> 0, edx); // 84736e: mov dword ptr [esp + 0x1c], edx
        esi = (esi & -65536) | (((m.u16((esp + 0x1e /*loce2*/) >>> 0)) & 0xffff) << 0); // 847372: mov si, word ptr [esp + 0x1e]
        m.w32((esp + 0x20 /*loce0*/) >>> 0, ecx); // 847377: mov dword ptr [esp + 0x20], ecx
        eax = m.s32((eax + 0xcf /*club.manager*/) >>> 0); // 84737b: mov eax, dword ptr [eax + 0xcf]
        eax = ((eax + 0x3e) | 0) | 0; // 847381: add eax, 0x3e
        ecx = (ecx & -65536) | (((m.u16((eax + 0x2) >>> 0)) & 0xffff) << 0); // 847384: mov cx, word ptr [eax + 2]
        fa = (esi & 0xffff); fb = (ecx & 0xffff); fk = 1; // 847388: cmp si, cx
        if (fa > fb) { pc = 183; continue; } // 84738b: ja 0x84739d
        { pc = 181; continue; }
      case 181: // 84738d
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x84738d, R); }
        if (fa < fb) { pc = 184; continue; } // 84738d: jb 0x8473b8
        { pc = 182; continue; }
      case 182: // 84738f
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x84738f, R); }
        ecx = 0; // 84738f: xor ecx, ecx
        fa = (edx & 0xffff); fb = m.u16((eax) >>> 0); fk = 1; // 847391: cmp dx, word ptr [eax]
        ecx = (ecx & -256) | ((((((fa) << 16 >> 16) > ((fb) << 16 >> 16)) ? 1 : 0) & 0xff) << 0); // 847394: setg cl
        eax = ecx; // 847397: mov eax, ecx
        fr = (eax & eax) | 0; fk = 10; // 847399: test eax, eax
        if (fr === 0) { pc = 184; continue; } // 84739b: je 0x8473b8
        { pc = 183; continue; }
      case 183: // 84739d
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x84739d, R); }
        edx = m.s32((esp + 0x3c /*locc4*/) >>> 0); // 84739d: mov edx, dword ptr [esp + 0x3c]
        eax = m.s32((ebp + 0x8 /*arg0*/) >>> 0); // 8473a1: mov eax, dword ptr [ebp + 8]
        ecx = m.s32(0xae1050 /*CONTRACT_MANAGER*/); // 8473a4: mov ecx, dword ptr [0xae1050]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edx); // 8473aa: push edx
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 8473ab: push eax
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x4ca470, CV5); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 8473ac: call 0x4ca470
        ebx = (ebx & -256) | ((((eax & 0xff)) & 0xff) << 0); // 8473b1: mov bl, al
        { pc = 214; continue; } // 8473b3: jmp 0x84750a
      case 184: // 8473b8
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8473b8, R); }
        ebx = (ebx & -256) | (((m.u8((ebp + 0x18 /*arg4*/) >>> 0)) & 0xff) << 0); // 8473b8: mov bl, byte ptr [ebp + 0x18]
        { pc = 214; continue; } // 8473bb: jmp 0x84750a
      case 185: // 8473c0
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8473c0, R); }
        m.w32((esp + 0x1c /*loce4*/) >>> 0, edx); // 8473c0: mov dword ptr [esp + 0x1c], edx
        R.fpush(R.m.s32(((esp + 0x1c) | 0) >>> 0)); // 8473c4: fild dword ptr [esp + 0x1c]
        R.st[0] = R.st[0] * 0.0025; // 8473c8: fmul qword ptr [0x969028]
        R.st[0] = 1.0 - R.st[0]; // 8473ce: fsubr qword ptr [0x967890]
        R.fpush(R.st[0]); // 8473d4: fld st(0)
        R.st[0] = R.st[0] * R.f64(((esp + 0xc) | 0)); // 8473d6: fmul qword ptr [esp + 0xc]
        R.m.wf64(((esp + 0xc) | 0) >>> 0, R.st[0]); R.fpop(); // 8473da: fstp qword ptr [esp + 0xc]
        R.fcom(R.st[0], 1.01); // 8473de: fcom qword ptr [0x96afa8]
        eax = (eax & -65536) | R.sw(); // 8473e4: fnstsw ax
        fr = (((eax >>> 8) & 0xff) & 0x41) & 0xff; fk = 8; // 8473e6: test ah, 0x41
        if (fr !== 0) { pc = 187; continue; } // 8473e9: jne 0x8473f5
        { pc = 186; continue; }
      case 186: // 8473eb
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8473eb, R); }
        R.fpush(R.st[0]); // 8473eb: fld st(0)
        R.st[0] = R.st[0] * R.f64(((esp + 0xc) | 0)); // 8473ed: fmul qword ptr [esp + 0xc]
        R.m.wf64(((esp + 0xc) | 0) >>> 0, R.st[0]); R.fpop(); // 8473f1: fstp qword ptr [esp + 0xc]
        { pc = 187; continue; }
      case 187: // 8473f5
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8473f5, R); }
        eax = m.s32((esp + 0x64 /*loc9c*/) >>> 0); // 8473f5: mov eax, dword ptr [esp + 0x64]
        fr = ((eax & 0xff) & 0x10) & 0xff; fk = 8; // 8473f9: test al, 0x10
        if (fr === 0) { pc = 189; continue; } // 8473fb: je 0x84740b
        { pc = 188; continue; }
      case 188: // 8473fd
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8473fd, R); }
        R.fpush(R.f32(((esp + 0x7c) | 0))); // 8473fd: fld dword ptr [esp + 0x7c]
        R.st[0] = R.st[0] * 1.5; // 847401: fmul qword ptr [0x968940]
        R.m.wf32(((esp + 0x7c) | 0) >>> 0, R.st[0]); R.fpop(); // 847407: fstp dword ptr [esp + 0x7c]
        { pc = 189; continue; }
      case 189: // 84740b
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x84740b, R); }
        fr = (((eax >>> 8) & 0xff) & 0x1) & 0xff; fk = 8; // 84740b: test ah, 1
        if (fr === 0) { pc = 191; continue; } // 84740e: je 0x84741e
        { pc = 190; continue; }
      case 190: // 847410
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x847410, R); }
        R.fpush(R.f32(((esp + 0x7c) | 0))); // 847410: fld dword ptr [esp + 0x7c]
        R.st[0] = R.st[0] * 1.5; // 847414: fmul qword ptr [0x968940]
        R.m.wf32(((esp + 0x7c) | 0) >>> 0, R.st[0]); R.fpop(); // 84741a: fstp dword ptr [esp + 0x7c]
        { pc = 191; continue; }
      case 191: // 84741e
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x84741e, R); }
        fr = ((eax & 0xff) & 0x1) & 0xff; fk = 8; // 84741e: test al, 1
        if (fr === 0) { pc = 193; continue; } // 847420: je 0x847430
        { pc = 192; continue; }
      case 192: // 847422
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x847422, R); }
        R.fpush(R.f32(((esp + 0x50) | 0))); // 847422: fld dword ptr [esp + 0x50]
        R.st[0] = R.st[0] * 1.5; // 847426: fmul qword ptr [0x968940]
        R.m.wf32(((esp + 0x50) | 0) >>> 0, R.st[0]); R.fpop(); // 84742c: fstp dword ptr [esp + 0x50]
        { pc = 193; continue; }
      case 193: // 847430
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x847430, R); }
        fr = (esi & esi) | 0; fk = 10; // 847430: test esi, esi
        if (fr === 0) { pc = 199; continue; } // 847432: je 0x847468
        { pc = 194; continue; }
      case 194: // 847434
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x847434, R); }
        R.fcom(R.st[0], 1.5); // 847434: fcom qword ptr [0x968940]
        eax = (eax & -65536) | R.sw(); // 84743a: fnstsw ax
        fr = (((eax >>> 8) & 0xff) & 0x41) & 0xff; fk = 8; // 84743c: test ah, 0x41
        if (fr !== 0) { pc = 197; continue; } // 84743f: jne 0x847452
        { pc = 195; continue; }
      case 195: // 847441
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x847441, R); }
        fr = (m.u8((ecx + 0x4e) >>> 0) & 0x8) & 0xff; fk = 8; // 847441: test byte ptr [ecx + 0x4e], 8
        if (fr !== 0) { pc = 197; continue; } // 847445: jne 0x847452
        { pc = 196; continue; }
      case 196: // 847447
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x847447, R); }
        eax = m.s32((esi) >>> 0); // 847447: mov eax, dword ptr [esi]
        eax = (eax & -65281) | ((((((eax >>> 8) & 0xff) | 0x4) & 0xff) & 0xff) << 8); // 847449: or ah, 4
        R.fpop(); // 84744c: fstp st(0)
        m.w32((esi) >>> 0, eax); // 84744e: mov dword ptr [esi], eax
        { pc = 200; continue; } // 847450: jmp 0x84746a
      case 197: // 847452
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x847452, R); }
        R.fcom(R.st[0], 0.5); R.fpop(); // 847452: fcomp qword ptr [0x968968]
        eax = (eax & -65536) | R.sw(); // 847458: fnstsw ax
        fr = (((eax >>> 8) & 0xff) & 0x1) & 0xff; fk = 8; // 84745a: test ah, 1
        if (fr === 0) { pc = 200; continue; } // 84745d: je 0x84746a
        { pc = 198; continue; }
      case 198: // 84745f
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x84745f, R); }
        eax = m.s32((esi) >>> 0); // 84745f: mov eax, dword ptr [esi]
        eax = (eax & -65281) | ((((((eax >>> 8) & 0xff) | 0x8) & 0xff) & 0xff) << 8); // 847461: or ah, 8
        m.w32((esi) >>> 0, eax); // 847464: mov dword ptr [esi], eax
        { pc = 200; continue; } // 847466: jmp 0x84746a
      case 199: // 847468
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x847468, R); }
        R.fpop(); // 847468: fstp st(0)
        { pc = 200; continue; }
      case 200: // 84746a
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x84746a, R); }
        fr = (edi & edi) | 0; fk = 10; // 84746a: test edi, edi
        if (fr === 0) { pc = 206; continue; } // 84746c: je 0x8474dc
        { pc = 201; continue; }
      case 201: // 84746e
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x84746e, R); }
        eax = m.s32((edi + 0xcf) >>> 0); // 84746e: mov eax, dword ptr [edi + 0xcf]
        fr = (eax & eax) | 0; fk = 10; // 847474: test eax, eax
        if (fr === 0) { pc = 206; continue; } // 847476: je 0x8474dc
        { pc = 202; continue; }
      case 202: // 847478
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x847478, R); }
        eax = (((esp + 0x44) | 0)) | 0; // 847478: lea eax, [esp + 0x44]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x96); // 84747c: push 0x96
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 847481: push eax
        ecx = 0xae2c90; // 847482: mov ecx, 0xae2c90
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x54c8e0, CV1); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 847487: call 0x54c8e0
        edx = m.s32((eax) >>> 0); // 84748c: mov edx, dword ptr [eax]
        ecx = m.s32((eax + 0x4) >>> 0); // 84748e: mov ecx, dword ptr [eax + 4]
        eax = m.s32((esp + 0x30 /*locd0*/) >>> 0); // 847491: mov eax, dword ptr [esp + 0x30]
        m.w32((esp + 0x1c /*loce4*/) >>> 0, edx); // 847495: mov dword ptr [esp + 0x1c], edx
        esi = (esi & -65536) | (((m.u16((esp + 0x1e /*loce2*/) >>> 0)) & 0xffff) << 0); // 847499: mov si, word ptr [esp + 0x1e]
        m.w32((esp + 0x20 /*loce0*/) >>> 0, ecx); // 84749e: mov dword ptr [esp + 0x20], ecx
        eax = m.s32((eax + 0xcf) >>> 0); // 8474a2: mov eax, dword ptr [eax + 0xcf]
        eax = ((eax + 0x3e) | 0) | 0; // 8474a8: add eax, 0x3e
        ecx = (ecx & -65536) | (((m.u16((eax + 0x2) >>> 0)) & 0xffff) << 0); // 8474ab: mov cx, word ptr [eax + 2]
        fa = (esi & 0xffff); fb = (ecx & 0xffff); fk = 1; // 8474af: cmp si, cx
        if (fa > fb) { pc = 205; continue; } // 8474b2: ja 0x8474c4
        { pc = 203; continue; }
      case 203: // 8474b4
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8474b4, R); }
        if (fa < fb) { pc = 206; continue; } // 8474b4: jb 0x8474dc
        { pc = 204; continue; }
      case 204: // 8474b6
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8474b6, R); }
        ecx = 0; // 8474b6: xor ecx, ecx
        fa = (edx & 0xffff); fb = m.u16((eax) >>> 0); fk = 1; // 8474b8: cmp dx, word ptr [eax]
        ecx = (ecx & -256) | ((((((fa) << 16 >> 16) > ((fb) << 16 >> 16)) ? 1 : 0) & 0xff) << 0); // 8474bb: setg cl
        eax = ecx; // 8474be: mov eax, ecx
        fr = (eax & eax) | 0; fk = 10; // 8474c0: test eax, eax
        if (fr === 0) { pc = 206; continue; } // 8474c2: je 0x8474dc
        { pc = 205; continue; }
      case 205: // 8474c4
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8474c4, R); }
        edx = m.s32((esp + 0x3c /*locc4*/) >>> 0); // 8474c4: mov edx, dword ptr [esp + 0x3c]
        eax = m.s32((ebp + 0x8 /*arg0*/) >>> 0); // 8474c8: mov eax, dword ptr [ebp + 8]
        ecx = m.s32(0xae1050 /*CONTRACT_MANAGER*/); // 8474cb: mov ecx, dword ptr [0xae1050]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edx); // 8474d1: push edx
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 8474d2: push eax
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x4ca470, CV5); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 8474d3: call 0x4ca470
        ebx = (ebx & -256) | ((((eax & 0xff)) & 0xff) << 0); // 8474d8: mov bl, al
        { pc = 207; continue; } // 8474da: jmp 0x8474e6
      case 206: // 8474dc
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8474dc, R); }
        ecx = m.s32((esp + 0x3c /*locc4*/) >>> 0); // 8474dc: mov ecx, dword ptr [esp + 0x3c]
        ebx = (ebx & -256) | (((m.u8((ecx + 0x4f) >>> 0)) & 0xff) << 0); // 8474e0: mov bl, byte ptr [ecx + 0x4f]
        ebx = (ebx & -256) | ((((ebx & 0xff) >>> 4) & 0xff) << 0); // 8474e3: shr bl, 4
        { pc = 207; continue; }
      case 207: // 8474e6
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8474e6, R); }
        edx = m.s32((esp + 0x3c /*locc4*/) >>> 0); // 8474e6: mov edx, dword ptr [esp + 0x3c]
        m.w8((esp + 0x1a /*loce6*/) >>> 0, (ebx & 0xff)); // 8474ea: mov byte ptr [esp + 0x1a], bl
        fr = (m.u8((edx + 0x4e) >>> 0) & 0x8) & 0xff; fk = 8; // 8474ee: test byte ptr [edx + 0x4e], 8
        if (fr === 0) { pc = 215; continue; } // 8474f2: je 0x84750e
        { pc = 208; continue; }
      case 208: // 8474f4
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8474f4, R); }
        fa = (ebx & 0xff); fb = 0x1; fk = 0; // 8474f4: cmp bl, 1
        if (fa === fb) { pc = 213; continue; } // 8474f7: je 0x847508
        { pc = 209; continue; }
      case 209: // 8474f9
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8474f9, R); }
        if (((fa) << 24 >> 24) <= ((fb) << 24 >> 24)) { pc = 212; continue; } // 8474f9: jle 0x847504
        { pc = 210; continue; }
      case 210: // 8474fb
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8474fb, R); }
        fa = (ebx & 0xff); fb = 0x3; fk = 0; // 8474fb: cmp bl, 3
        if (((fa) << 24 >> 24) > ((fb) << 24 >> 24)) { pc = 212; continue; } // 8474fe: jg 0x847504
        { pc = 211; continue; }
      case 211: // 847500
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x847500, R); }
        ebx = (ebx & -256) | (((0x4) & 0xff) << 0); // 847500: mov bl, 4
        { pc = 214; continue; } // 847502: jmp 0x84750a
      case 212: // 847504
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x847504, R); }
        ebx = (ebx & -256) | (((0x7) & 0xff) << 0); // 847504: mov bl, 7
        { pc = 214; continue; } // 847506: jmp 0x84750a
      case 213: // 847508
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x847508, R); }
        ebx = (ebx & -256) | (((0x3) & 0xff) << 0); // 847508: mov bl, 3
        { pc = 214; continue; }
      case 214: // 84750a
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x84750a, R); }
        m.w8((esp + 0x1a /*loce6*/) >>> 0, (ebx & 0xff)); // 84750a: mov byte ptr [esp + 0x1a], bl
        { pc = 215; continue; }
      case 215: // 84750e
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x84750e, R); }
        eax = m.s32((esp + 0x3c /*locc4*/) >>> 0); // 84750e: mov eax, dword ptr [esp + 0x3c]
        edi = m.s32((esp + 0x30 /*locd0*/) >>> 0); // 847512: mov edi, dword ptr [esp + 0x30]
        esi = m.s32((ebp + 0x1c /*arg5*/) >>> 0); // 847516: mov esi, dword ptr [ebp + 0x1c]
        ecx = (ecx & -256) | (((m.u8((eax + 0x3d) >>> 0)) & 0xff) << 0); // 847519: mov cl, byte ptr [eax + 0x3d]
        m.w8((esp + 0x43 /*locbd*/) >>> 0, (ecx & 0xff)); // 84751c: mov byte ptr [esp + 0x43], cl
        { pc = 216; continue; }
      case 216: // 847520
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x847520, R); }
        eax = m.s32((ebp + 0xc /*arg1*/) >>> 0); // 847520: mov eax, dword ptr [ebp + 0xc]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x0); // 847523: push 0
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x0); // 847525: push 0
        fa = eax; fb = edi; fk = 2; // 847527: cmp eax, edi
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x1); // 847529: push 1
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x0); // 84752b: push 0
        if (fa === fb) { pc = 529; break out; } // 84752d: je 0x84875a
        { pc = 217; continue; }
      case 217: // 847533
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x847533, R); }
        edi = eax; // 847533: mov edi, eax
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edi); // 847535: push edi
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x600a50, CV6); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 847536: call 0x600a50
        esp = ((esp + 0x14) | 0) | 0; // 84753b: add esp, 0x14
        fr = (eax & eax) | 0; fk = 10; // 84753e: test eax, eax
        if (fr === 0) { pc = 222; continue; } // 847540: je 0x847585
        { pc = 218; continue; }
      case 218: // 847542
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x847542, R); }
        edx = m.s32((edi + 0xcf /*club.manager*/) >>> 0); // 847542: mov edx, dword ptr [edi + 0xcf]
        fr = (esi & esi) | 0; fk = 10; // 847548: test esi, esi
        eax = (((m.u8((edx + 0x59 /*staff.loyalty*/) >>> 0)) << 24 >> 24)) | 0; // 84754a: movsx eax, byte ptr [edx + 0x59]
        m.w32((esp + 0x1c /*loce4*/) >>> 0, eax); // 84754e: mov dword ptr [esp + 0x1c], eax
        R.fpush(R.m.s32(((esp + 0x1c) | 0) >>> 0)); // 847552: fild dword ptr [esp + 0x1c]
        R.st[0] = R.st[0] * 0.025; // 847556: fmul qword ptr [0x967878]
        R.st[0] = R.st[0] + 0.5; // 84755c: fadd qword ptr [0x968968]
        R.fpush(R.st[0]); // 847562: fld st(0)
        R.st[0] = R.st[0] * R.f64(((esp + 0xc) | 0)); // 847564: fmul qword ptr [esp + 0xc]
        R.m.wf64(((esp + 0xc) | 0) >>> 0, R.st[0]); R.fpop(); // 847568: fstp qword ptr [esp + 0xc]
        if (fr === 0) { pc = 221; continue; } // 84756c: je 0x847583
        { pc = 219; continue; }
      case 219: // 84756e
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x84756e, R); }
        R.fcom(R.st[0], 0.675); R.fpop(); // 84756e: fcomp qword ptr [0x96a698]
        eax = (eax & -65536) | R.sw(); // 847574: fnstsw ax
        fr = (((eax >>> 8) & 0xff) & 0x1) & 0xff; fk = 8; // 847576: test ah, 1
        if (fr === 0) { pc = 222; continue; } // 847579: je 0x847585
        { pc = 220; continue; }
      case 220: // 84757b
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x84757b, R); }
        m.w32((esi) >>> 0, m.s32((esi) >>> 0) | 0x20000000); // 84757b: or dword ptr [esi], 0x20000000
        { pc = 222; continue; } // 847581: jmp 0x847585
      case 221: // 847583
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x847583, R); }
        R.fpop(); // 847583: fstp st(0)
        { pc = 222; continue; }
      case 222: // 847585
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x847585, R); }
        eax = ((((ebx & 0xff)) << 24 >> 24)) | 0; // 847585: movsx eax, bl
        eax = ((eax - 1) | 0) | 0; // 847588: dec eax
        fa = eax; fb = 0x6; fk = 2; // 847589: cmp eax, 6
        if ((fa >>> 0) > (fb >>> 0)) { pc = 250; break out; } // 84758c: ja 0x8476cd
        { pc = 223; continue; }
      case 223: // 847592
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x847592, R); }
        pc = JT_847592[eax >>> 0]; if (!(pc >= 0) || PCH[pc] !== 1) break out; continue; // 847592: jmp dword ptr [eax*4 + 0x849c58]
      case 224: // 847599
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x847599, R); }
        R.fpush(R.f64(((esp + 0xc) | 0))); // 847599: fld qword ptr [esp + 0xc]
        R.st[0] = R.st[0] * 0.65; // 84759d: fmul qword ptr [0x96a5d0]
        fr = (esi & esi) | 0; fk = 10; // 8475a3: test esi, esi
        R.m.wf64(((esp + 0xc) | 0) >>> 0, R.st[0]); R.fpop(); // 8475a5: fstp qword ptr [esp + 0xc]
        if (fr === 0) { pc = 250; break out; } // 8475a9: je 0x8476cd
        { pc = 225; continue; }
      case 225: // 8475af
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8475af, R); }
        ecx = m.s32((esp + 0x3c /*locc4*/) >>> 0); // 8475af: mov ecx, dword ptr [esp + 0x3c]
        eax = m.s32((ecx + 0x45) >>> 0); // 8475b3: mov eax, dword ptr [ecx + 0x45]
        fr = (eax & eax) | 0; fk = 10; // 8475b6: test eax, eax
        if (fr !== 0) { pc = 250; break out; } // 8475b8: jne 0x8476cd
        { pc = 226; continue; }
      case 226: // 8475be
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8475be, R); }
        eax = m.s32((esi) >>> 0); // 8475be: mov eax, dword ptr [esi]
        eax = (eax & -65281) | ((((((eax >>> 8) & 0xff) | 0x10) & 0xff) & 0xff) << 8); // 8475c0: or ah, 0x10
        { pc = 249; break out; } // 8475c3: jmp 0x8476cb
      case 227: // 8475c8
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8475c8, R); }
        R.fpush(R.f64(((esp + 0xc) | 0))); // 8475c8: fld qword ptr [esp + 0xc]
        R.st[0] = R.st[0] * 0.75; // 8475cc: fmul qword ptr [0x969040]
        fr = (esi & esi) | 0; fk = 10; // 8475d2: test esi, esi
        R.m.wf64(((esp + 0xc) | 0) >>> 0, R.st[0]); R.fpop(); // 8475d4: fstp qword ptr [esp + 0xc]
        if (fr === 0) { pc = 250; break out; } // 8475d8: je 0x8476cd
        { pc = 228; continue; }
      case 228: // 8475de
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8475de, R); }
        edx = m.s32((esp + 0x3c /*locc4*/) >>> 0); // 8475de: mov edx, dword ptr [esp + 0x3c]
        eax = m.s32((edx + 0x45) >>> 0); // 8475e2: mov eax, dword ptr [edx + 0x45]
        fr = (eax & eax) | 0; fk = 10; // 8475e5: test eax, eax
        if (fr !== 0) { pc = 250; break out; } // 8475e7: jne 0x8476cd
        { pc = 229; continue; }
      case 229: // 8475ed
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8475ed, R); }
        eax = m.s32((esi) >>> 0); // 8475ed: mov eax, dword ptr [esi]
        eax = (eax & -65281) | ((((((eax >>> 8) & 0xff) | 0x10) & 0xff) & 0xff) << 8); // 8475ef: or ah, 0x10
        { pc = 249; break out; } // 8475f2: jmp 0x8476cb
      case 230: // 8475f7
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8475f7, R); }
        R.fpush(R.f64(((esp + 0xc) | 0))); // 8475f7: fld qword ptr [esp + 0xc]
        R.st[0] = R.st[0] * 1.8; // 8475fb: fmul qword ptr [0x96d640]
        fr = (esi & esi) | 0; fk = 10; // 847601: test esi, esi
        R.m.wf64(((esp + 0xc) | 0) >>> 0, R.st[0]); R.fpop(); // 847603: fstp qword ptr [esp + 0xc]
        if (fr === 0) { pc = 232; continue; } // 847607: je 0x847610
        { pc = 231; continue; }
      case 231: // 847609
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x847609, R); }
        eax = m.s32((esi) >>> 0); // 847609: mov eax, dword ptr [esi]
        eax = (eax & -65281) | ((((((eax >>> 8) & 0xff) | 0x20) & 0xff) & 0xff) << 8); // 84760b: or ah, 0x20
        m.w32((esi) >>> 0, eax); // 84760e: mov dword ptr [esi], eax
        { pc = 232; continue; }
      case 232: // 847610
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x847610, R); }
        ecx = (ecx & -256) | (((m.u8((esp + 0x1b /*loce5*/) >>> 0)) & 0xff) << 0); // 847610: mov cl, byte ptr [esp + 0x1b]
        fa = (ecx & 0xff); fb = 0x17; fk = 0; // 847614: cmp cl, 0x17
        if (((fa) << 24 >> 24) <= ((fb) << 24 >> 24)) { pc = 235; continue; } // 847617: jle 0x84762c
        { pc = 233; continue; }
      case 233: // 847619
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x847619, R); }
        fa = (ecx & 0xff); fb = 0x20; fk = 0; // 847619: cmp cl, 0x20
        if (((fa) << 24 >> 24) >= ((fb) << 24 >> 24)) { pc = 251; break out; } // 84761c: jge 0x8476d1
        { pc = 234; continue; }
      case 234: // 847622
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x847622, R); }
        R.fpush(R.f64(((esp + 0xc) | 0))); // 847622: fld qword ptr [esp + 0xc]
        R.st[0] = R.st[0] + R.st[0]; // 847626: fadd st(0), st(0)
        R.m.wf64(((esp + 0xc) | 0) >>> 0, R.st[0]); R.fpop(); // 847628: fstp qword ptr [esp + 0xc]
        { pc = 235; continue; }
      case 235: // 84762c
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x84762c, R); }
        fa = (ecx & 0xff); fb = 0x20; fk = 0; // 84762c: cmp cl, 0x20
        if (((fa) << 24 >> 24) >= ((fb) << 24 >> 24)) { pc = 251; break out; } // 84762f: jge 0x8476d1
        { pc = 236; break out; }
      default: throw new Error(`f_846920: blok ${pc}`);
    }
  }
  R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.lk = fk; R.la = fa; R.lb = fb; R.lr = fr;
  return pc;
}
function f_846920_2(R: X86, pc: number): number {
  const m = R.m;
  let eax = R.eax, ebx = R.ebx, ecx = R.ecx, edx = R.edx, esi = R.esi, edi = R.edi, ebp = R.ebp, esp = R.esp;
  let fk = R.lk, fa = R.la, fb = R.lb, fr = R.lr;
  out: for (;;) {
    switch (pc) {
      case 236: // 847635
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x847635, R); }
        eax = m.s32((ebp + 0x8 /*arg0*/) >>> 0); // 847635: mov eax, dword ptr [ebp + 8]
        edx = (edx & -256) | (((m.u8((eax + 0x22 /*staff.caps*/) >>> 0)) & 0xff) << 0); // 847638: mov dl, byte ptr [eax + 0x22]
        fr = ((edx & 0xff) & (edx & 0xff)) & 0xff; fk = 8; // 84763b: test dl, dl
        { pc = 241; continue; } // 84763d: jmp 0x847665
      case 237: // 84763f
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x84763f, R); }
        eax = (eax & -256) | (((m.u8((ebp + 0x14 /*arg3*/) >>> 0)) & 0xff) << 0); // 84763f: mov al, byte ptr [ebp + 0x14]
        fr = ((eax & 0xff) & (eax & 0xff)) & 0xff; fk = 8; // 847642: test al, al
        if (fr !== 0) { pc = 239; continue; } // 847644: jne 0x847654
        { pc = 238; continue; }
      case 238: // 847646
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x847646, R); }
        R.fpush(R.f64(((esp + 0xc) | 0))); // 847646: fld qword ptr [esp + 0xc]
        R.st[0] = R.st[0] * 0.75; // 84764a: fmul qword ptr [0x969040]
        R.m.wf64(((esp + 0xc) | 0) >>> 0, R.st[0]); R.fpop(); // 847650: fstp qword ptr [esp + 0xc]
        { pc = 239; continue; }
      case 239: // 847654
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x847654, R); }
        ecx = (ecx & -256) | (((m.u8((esp + 0x1b /*loce5*/) >>> 0)) & 0xff) << 0); // 847654: mov cl, byte ptr [esp + 0x1b]
        fa = (ecx & 0xff); fb = 0x20; fk = 0; // 847658: cmp cl, 0x20
        if (((fa) << 24 >> 24) >= ((fb) << 24 >> 24)) { pc = 251; continue; } // 84765b: jge 0x8476d1
        { pc = 240; continue; }
      case 240: // 84765d
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x84765d, R); }
        edx = m.s32((ebp + 0x8 /*arg0*/) >>> 0); // 84765d: mov edx, dword ptr [ebp + 8]
        eax = (eax & -256) | (((m.u8((edx + 0x22 /*staff.caps*/) >>> 0)) & 0xff) << 0); // 847660: mov al, byte ptr [edx + 0x22]
        fr = ((eax & 0xff) & (eax & 0xff)) & 0xff; fk = 8; // 847663: test al, al
        { pc = 241; continue; }
      case 241: // 847665
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x847665, R); }
        if (CC(4, fk, fa, fb, fr)) { pc = 251; continue; } // 847665: je 0x8476d1
        { pc = 242; continue; }
      case 242: // 847667
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x847667, R); }
        R.fpush(R.f64(((esp + 0xc) | 0))); // 847667: fld qword ptr [esp + 0xc]
        R.st[0] = R.st[0] + R.st[0]; // 84766b: fadd st(0), st(0)
        R.m.wf64(((esp + 0xc) | 0) >>> 0, R.st[0]); R.fpop(); // 84766d: fstp qword ptr [esp + 0xc]
        { pc = 251; continue; } // 847671: jmp 0x8476d1
      case 243: // 847673
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x847673, R); }
        R.fpush(R.f64(((esp + 0xc) | 0))); // 847673: fld qword ptr [esp + 0xc]
        R.st[0] = R.st[0] * 0.9; // 847677: fmul qword ptr [0x9689d8]
        R.m.wf64(((esp + 0xc) | 0) >>> 0, R.st[0]); R.fpop(); // 84767d: fstp qword ptr [esp + 0xc]
        { pc = 250; continue; } // 847681: jmp 0x8476cd
      case 244: // 847683
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x847683, R); }
        R.fpush(R.f64(((esp + 0xc) | 0))); // 847683: fld qword ptr [esp + 0xc]
        R.st[0] = R.st[0] * 1.1; // 847687: fmul qword ptr [0x9689c0]
        ecx = (ecx & -256) | (((m.u8((esp + 0x1b /*loce5*/) >>> 0)) & 0xff) << 0); // 84768d: mov cl, byte ptr [esp + 0x1b]
        fa = (ecx & 0xff); fb = 0x20; fk = 0; // 847691: cmp cl, 0x20
        R.m.wf64(((esp + 0xc) | 0) >>> 0, R.st[0]); R.fpop(); // 847694: fstp qword ptr [esp + 0xc]
        if (((fa) << 24 >> 24) >= ((fb) << 24 >> 24)) { pc = 251; continue; } // 847698: jge 0x8476d1
        { pc = 245; continue; }
      case 245: // 84769a
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x84769a, R); }
        eax = m.s32((ebp + 0x8 /*arg0*/) >>> 0); // 84769a: mov eax, dword ptr [ebp + 8]
        edx = (edx & -256) | (((m.u8((eax + 0x22 /*staff.caps*/) >>> 0)) & 0xff) << 0); // 84769d: mov dl, byte ptr [eax + 0x22]
        fr = ((edx & 0xff) & (edx & 0xff)) & 0xff; fk = 8; // 8476a0: test dl, dl
        if (fr === 0) { pc = 251; continue; } // 8476a2: je 0x8476d1
        { pc = 246; continue; }
      case 246: // 8476a4
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8476a4, R); }
        R.fpush(R.f64(((esp + 0xc) | 0))); // 8476a4: fld qword ptr [esp + 0xc]
        R.st[0] = R.st[0] * 4.0; // 8476a8: fmul qword ptr [0x968938]
        R.m.wf64(((esp + 0xc) | 0) >>> 0, R.st[0]); R.fpop(); // 8476ae: fstp qword ptr [esp + 0xc]
        { pc = 251; continue; } // 8476b2: jmp 0x8476d1
      case 247: // 8476b4
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8476b4, R); }
        R.fpush(R.f64(((esp + 0xc) | 0))); // 8476b4: fld qword ptr [esp + 0xc]
        R.st[0] = R.st[0] * 7.0; // 8476b8: fmul qword ptr [0x968988]
        fr = (esi & esi) | 0; fk = 10; // 8476be: test esi, esi
        R.m.wf64(((esp + 0xc) | 0) >>> 0, R.st[0]); R.fpop(); // 8476c0: fstp qword ptr [esp + 0xc]
        if (fr === 0) { pc = 250; continue; } // 8476c4: je 0x8476cd
        { pc = 248; continue; }
      case 248: // 8476c6
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8476c6, R); }
        eax = m.s32((esi) >>> 0); // 8476c6: mov eax, dword ptr [esi]
        eax = (eax & -65281) | ((((((eax >>> 8) & 0xff) | 0x20) & 0xff) & 0xff) << 8); // 8476c8: or ah, 0x20
        { pc = 249; continue; }
      case 249: // 8476cb
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8476cb, R); }
        m.w32((esi) >>> 0, eax); // 8476cb: mov dword ptr [esi], eax
        { pc = 250; continue; }
      case 250: // 8476cd
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8476cd, R); }
        ecx = (ecx & -256) | (((m.u8((esp + 0x1b /*loce5*/) >>> 0)) & 0xff) << 0); // 8476cd: mov cl, byte ptr [esp + 0x1b]
        { pc = 251; continue; }
      case 251: // 8476d1
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8476d1, R); }
        eax = (((m.u8((ebp + 0x18 /*arg4*/) >>> 0)) << 24 >> 24)) | 0; // 8476d1: movsx eax, byte ptr [ebp + 0x18]
        m.w32((esp + 0x44 /*locbc*/) >>> 0, eax); // 8476d5: mov dword ptr [esp + 0x44], eax
        eax = ((eax - 1) | 0) | 0; // 8476d9: dec eax
        fa = eax; fb = 0x6; fk = 2; // 8476da: cmp eax, 6
        if ((fa >>> 0) > (fb >>> 0)) { pc = 310; continue; } // 8476dd: ja 0x847966
        { pc = 252; continue; }
      case 252: // 8476e3
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8476e3, R); }
        pc = JT_8476e3[eax >>> 0]; if (!(pc >= 0) || PCH[pc] !== 2) break out; continue; // 8476e3: jmp dword ptr [eax*4 + 0x849c74]
      case 253: // 8476ea
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8476ea, R); }
        eax = m.s32((esp + 0x3c /*locc4*/) >>> 0); // 8476ea: mov eax, dword ptr [esp + 0x3c]
        fr = (eax & eax) | 0; fk = 10; // 8476ee: test eax, eax
        if (fr === 0) { pc = 257; continue; } // 8476f0: je 0x847720
        { pc = 254; continue; }
      case 254: // 8476f2
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8476f2, R); }
        fr = (m.u8((eax + 0x45) >>> 0) & 0x10) & 0xff; fk = 8; // 8476f2: test byte ptr [eax + 0x45], 0x10
        if (fr === 0) { pc = 257; continue; } // 8476f6: je 0x847720
        { pc = 255; continue; }
      case 255: // 8476f8
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8476f8, R); }
        R.fpush(R.f64(((esp + 0xc) | 0))); // 8476f8: fld qword ptr [esp + 0xc]
        R.st[0] = R.st[0] + R.st[0]; // 8476fc: fadd st(0), st(0)
        fr = (esi & esi) | 0; fk = 10; // 8476fe: test esi, esi
        R.m.wf64(((esp + 0xc) | 0) >>> 0, R.st[0]); R.fpop(); // 847700: fstp qword ptr [esp + 0xc]
        if (fr === 0) { pc = 258; continue; } // 847704: je 0x84772e
        { pc = 256; continue; }
      case 256: // 847706
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x847706, R); }
        R.fpush(R.f32(((esp + 0x50) | 0))); // 847706: fld dword ptr [esp + 0x50]
        R.st[0] = R.st[0] * 1.100000023841858; // 84770a: fmul dword ptr [0x96a33c]
        eax = m.s32((esi) >>> 0); // 847710: mov eax, dword ptr [esi]
        eax = (eax & -65281) | ((((((eax >>> 8) & 0xff) | 0x40) & 0xff) & 0xff) << 8); // 847712: or ah, 0x40
        m.w32((esi) >>> 0, eax); // 847715: mov dword ptr [esi], eax
        R.m.wf32(((esp + 0x50) | 0) >>> 0, R.st[0]); R.fpop(); // 847717: fstp dword ptr [esp + 0x50]
        { pc = 310; continue; } // 84771b: jmp 0x847966
      case 257: // 847720
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x847720, R); }
        R.fpush(R.f64(((esp + 0xc) | 0))); // 847720: fld qword ptr [esp + 0xc]
        R.st[0] = R.st[0] * 1.5384615384615383; // 847724: fmul qword ptr [0x96f9b0]
        R.m.wf64(((esp + 0xc) | 0) >>> 0, R.st[0]); R.fpop(); // 84772a: fstp qword ptr [esp + 0xc]
        { pc = 258; continue; }
      case 258: // 84772e
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x84772e, R); }
        R.fpush(R.f32(((esp + 0x50) | 0))); // 84772e: fld dword ptr [esp + 0x50]
        R.st[0] = R.st[0] * 1.100000023841858; // 847732: fmul dword ptr [0x96a33c]
        R.m.wf32(((esp + 0x50) | 0) >>> 0, R.st[0]); R.fpop(); // 847738: fstp dword ptr [esp + 0x50]
        { pc = 310; continue; } // 84773c: jmp 0x847966
      case 259: // 847741
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x847741, R); }
        eax = m.s32((esp + 0x3c /*locc4*/) >>> 0); // 847741: mov eax, dword ptr [esp + 0x3c]
        fr = (eax & eax) | 0; fk = 10; // 847745: test eax, eax
        if (fr === 0) { pc = 263; continue; } // 847747: je 0x84777b
        { pc = 260; continue; }
      case 260: // 847749
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x847749, R); }
        fr = (m.u8((eax + 0x45) >>> 0) & 0x10) & 0xff; fk = 8; // 847749: test byte ptr [eax + 0x45], 0x10
        if (fr === 0) { pc = 263; continue; } // 84774d: je 0x84777b
        { pc = 261; continue; }
      case 261: // 84774f
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x84774f, R); }
        R.fpush(R.f64(((esp + 0xc) | 0))); // 84774f: fld qword ptr [esp + 0xc]
        R.st[0] = R.st[0] * 1.6666666666666667; // 847753: fmul qword ptr [0x96f9a8]
        fr = (esi & esi) | 0; fk = 10; // 847759: test esi, esi
        R.m.wf64(((esp + 0xc) | 0) >>> 0, R.st[0]); R.fpop(); // 84775b: fstp qword ptr [esp + 0xc]
        if (fr === 0) { pc = 264; continue; } // 84775f: je 0x847789
        { pc = 262; continue; }
      case 262: // 847761
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x847761, R); }
        R.fpush(R.f32(((esp + 0x50) | 0))); // 847761: fld dword ptr [esp + 0x50]
        R.st[0] = R.st[0] * 1.0499999523162842; // 847765: fmul dword ptr [0x96d3b8]
        eax = m.s32((esi) >>> 0); // 84776b: mov eax, dword ptr [esi]
        eax = (eax & -65281) | ((((((eax >>> 8) & 0xff) | 0x40) & 0xff) & 0xff) << 8); // 84776d: or ah, 0x40
        m.w32((esi) >>> 0, eax); // 847770: mov dword ptr [esi], eax
        R.m.wf32(((esp + 0x50) | 0) >>> 0, R.st[0]); R.fpop(); // 847772: fstp dword ptr [esp + 0x50]
        { pc = 310; continue; } // 847776: jmp 0x847966
      case 263: // 84777b
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x84777b, R); }
        R.fpush(R.f64(((esp + 0xc) | 0))); // 84777b: fld qword ptr [esp + 0xc]
        R.st[0] = R.st[0] * 1.3333333333333333; // 84777f: fmul qword ptr [0x96f9a0]
        R.m.wf64(((esp + 0xc) | 0) >>> 0, R.st[0]); R.fpop(); // 847785: fstp qword ptr [esp + 0xc]
        { pc = 264; continue; }
      case 264: // 847789
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x847789, R); }
        R.fpush(R.f32(((esp + 0x50) | 0))); // 847789: fld dword ptr [esp + 0x50]
        R.st[0] = R.st[0] * 1.0499999523162842; // 84778d: fmul dword ptr [0x96d3b8]
        R.m.wf32(((esp + 0x50) | 0) >>> 0, R.st[0]); R.fpop(); // 847793: fstp dword ptr [esp + 0x50]
        { pc = 310; continue; } // 847797: jmp 0x847966
      case 265: // 84779c
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x84779c, R); }
        eax = m.s32((esp + 0x3c /*locc4*/) >>> 0); // 84779c: mov eax, dword ptr [esp + 0x3c]
        fr = (eax & eax) | 0; fk = 10; // 8477a0: test eax, eax
        if (fr === 0) { pc = 267; continue; } // 8477a2: je 0x8477aa
        { pc = 266; continue; }
      case 266: // 8477a4
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8477a4, R); }
        fr = (m.u8((eax + 0x45) >>> 0) & 0x10) & 0xff; fk = 8; // 8477a4: test byte ptr [eax + 0x45], 0x10
        if (fr !== 0) { pc = 268; continue; } // 8477a8: jne 0x8477b8
        { pc = 267; continue; }
      case 267: // 8477aa
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8477aa, R); }
        R.fpush(R.f64(((esp + 0xc) | 0))); // 8477aa: fld qword ptr [esp + 0xc]
        R.st[0] = R.st[0] * 1.1111111111111112; // 8477ae: fmul qword ptr [0x96f998]
        R.m.wf64(((esp + 0xc) | 0) >>> 0, R.st[0]); R.fpop(); // 8477b4: fstp qword ptr [esp + 0xc]
        { pc = 268; continue; }
      case 268: // 8477b8
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8477b8, R); }
        ecx = m.s32((ebp + 0x8 /*arg0*/) >>> 0); // 8477b8: mov ecx, dword ptr [ebp + 8]
        edx = m.s32((ecx + 0x61 /*staff.player*/) >>> 0); // 8477bb: mov edx, dword ptr [ecx + 0x61]
        fa = m.u8((edx + 0xf /*player.posGk*/) >>> 0); fb = 0x14; fk = 0; // 8477be: cmp byte ptr [edx + 0xf], 0x14
        if (fa !== fb) { pc = 310; continue; } // 8477c2: jne 0x847966
        { pc = 269; continue; }
      case 269: // 8477c8
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8477c8, R); }
        R.fpush(R.f64(((esp + 0xc) | 0))); // 8477c8: fld qword ptr [esp + 0xc]
        R.st[0] = R.st[0] * 0.8; // 8477cc: fmul qword ptr [0x9689b0]
        { pc = 309; continue; } // 8477d2: jmp 0x847962
      case 270: // 8477d7
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8477d7, R); }
        fr = (m.u8((esp + 0x64 /*loc9c*/) >>> 0) & 0x10) & 0xff; fk = 8; // 8477d7: test byte ptr [esp + 0x64], 0x10
        if (fr === 0) { pc = 275; continue; } // 8477dc: je 0x84780f
        { pc = 271; continue; }
      case 271: // 8477de
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8477de, R); }
        R.fpush(R.f64(((esp + 0xc) | 0))); // 8477de: fld qword ptr [esp + 0xc]
        eax = m.s32((ebp + 0x8 /*arg0*/) >>> 0); // 8477e2: mov eax, dword ptr [ebp + 8]
        R.st[0] = R.st[0] * 0.175; // 8477e5: fmul qword ptr [0x96f990]
        edx = m.s32((eax + 0x69 /*staff.nonPlayer*/) >>> 0); // 8477eb: mov edx, dword ptr [eax + 0x69]
        fr = (edx & edx) | 0; fk = 10; // 8477ee: test edx, edx
        R.m.wf64(((esp + 0xc) | 0) >>> 0, R.st[0]); R.fpop(); // 8477f0: fstp qword ptr [esp + 0xc]
        if (fr === 0) { pc = 273; continue; } // 8477f4: je 0x847802
        { pc = 272; continue; }
      case 272: // 8477f6
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8477f6, R); }
        R.fpush(R.f64(((esp + 0xc) | 0))); // 8477f6: fld qword ptr [esp + 0xc]
        R.st[0] = R.st[0] * 2.6666666666666665; // 8477fa: fmul qword ptr [0x96f988]
        { pc = 278; continue; } // 847800: jmp 0x84782d
      case 273: // 847802
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x847802, R); }
        fr = (esi & esi) | 0; fk = 10; // 847802: test esi, esi
        if (fr === 0) { pc = 279; continue; } // 847804: je 0x847831
        { pc = 274; continue; }
      case 274: // 847806
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x847806, R); }
        edx = m.s32((esi) >>> 0); // 847806: mov edx, dword ptr [esi]
        edx = (edx & -65281) | ((((((edx >>> 8) & 0xff) | 0x80) & 0xff) & 0xff) << 8); // 847808: or dh, 0x80
        m.w32((esi) >>> 0, edx); // 84780b: mov dword ptr [esi], edx
        { pc = 279; continue; } // 84780d: jmp 0x847831
      case 275: // 84780f
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x84780f, R); }
        eax = m.s32((ebp + 0x8 /*arg0*/) >>> 0); // 84780f: mov eax, dword ptr [ebp + 8]
        R.fpush(R.f64(((esp + 0xc) | 0))); // 847812: fld qword ptr [esp + 0xc]
        edx = m.s32((eax + 0x61 /*staff.player*/) >>> 0); // 847816: mov edx, dword ptr [eax + 0x61]
        fa = m.u8((edx + 0xf /*player.posGk*/) >>> 0); fb = 0x14; fk = 0; // 847819: cmp byte ptr [edx + 0xf], 0x14
        if (fa !== fb) { pc = 277; continue; } // 84781d: jne 0x847827
        { pc = 276; continue; }
      case 276: // 84781f
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x84781f, R); }
        R.st[0] = R.st[0] * 0.15; // 84781f: fmul qword ptr [0x968f20]
        { pc = 278; continue; } // 847825: jmp 0x84782d
      case 277: // 847827
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x847827, R); }
        R.st[0] = R.st[0] * 0.375; // 847827: fmul qword ptr [0x968fb0]
        { pc = 278; continue; }
      case 278: // 84782d
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x84782d, R); }
        R.m.wf64(((esp + 0xc) | 0) >>> 0, R.st[0]); R.fpop(); // 84782d: fstp qword ptr [esp + 0xc]
        { pc = 279; continue; }
      case 279: // 847831
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x847831, R); }
        fa = (ecx & 0xff); fb = 0x17; fk = 0; // 847831: cmp cl, 0x17
        if (((fa) << 24 >> 24) <= ((fb) << 24 >> 24)) { pc = 282; continue; } // 847834: jle 0x847849
        { pc = 280; continue; }
      case 280: // 847836
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x847836, R); }
        fa = (ecx & 0xff); fb = 0x20; fk = 0; // 847836: cmp cl, 0x20
        if (((fa) << 24 >> 24) >= ((fb) << 24 >> 24)) { pc = 285; continue; } // 847839: jge 0x847863
        { pc = 281; continue; }
      case 281: // 84783b
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x84783b, R); }
        R.fpush(R.f64(((esp + 0xc) | 0))); // 84783b: fld qword ptr [esp + 0xc]
        R.st[0] = R.st[0] * 0.5; // 84783f: fmul qword ptr [0x968968]
        R.m.wf64(((esp + 0xc) | 0) >>> 0, R.st[0]); R.fpop(); // 847845: fstp qword ptr [esp + 0xc]
        { pc = 282; continue; }
      case 282: // 847849
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x847849, R); }
        fa = (ecx & 0xff); fb = 0x20; fk = 0; // 847849: cmp cl, 0x20
        if (((fa) << 24 >> 24) >= ((fb) << 24 >> 24)) { pc = 285; continue; } // 84784c: jge 0x847863
        { pc = 283; continue; }
      case 283: // 84784e
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x84784e, R); }
        ecx = (ecx & -256) | (((m.u8((eax + 0x22 /*staff.caps*/) >>> 0)) & 0xff) << 0); // 84784e: mov cl, byte ptr [eax + 0x22]
        fr = ((ecx & 0xff) & (ecx & 0xff)) & 0xff; fk = 8; // 847851: test cl, cl
        if (fr === 0) { pc = 285; continue; } // 847853: je 0x847863
        { pc = 284; continue; }
      case 284: // 847855
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x847855, R); }
        R.fpush(R.f64(((esp + 0xc) | 0))); // 847855: fld qword ptr [esp + 0xc]
        R.st[0] = R.st[0] * 0.5; // 847859: fmul qword ptr [0x968968]
        R.m.wf64(((esp + 0xc) | 0) >>> 0, R.st[0]); R.fpop(); // 84785f: fstp qword ptr [esp + 0xc]
        { pc = 285; continue; }
      case 285: // 847863
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x847863, R); }
        R.fpush(R.f32(((esp + 0x50) | 0))); // 847863: fld dword ptr [esp + 0x50]
        R.st[0] = R.st[0] * 0.800000011920929; // 847867: fmul dword ptr [0x96d38c]
        R.m.wf32(((esp + 0x50) | 0) >>> 0, R.st[0]); R.fpop(); // 84786d: fstp dword ptr [esp + 0x50]
        { pc = 310; continue; } // 847871: jmp 0x847966
      case 286: // 847876
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x847876, R); }
        fr = (m.u8((esp + 0x64 /*loc9c*/) >>> 0) & 0x10) & 0xff; fk = 8; // 847876: test byte ptr [esp + 0x64], 0x10
        if (fr === 0) { pc = 289; continue; } // 84787b: je 0x847898
        { pc = 287; continue; }
      case 287: // 84787d
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x84787d, R); }
        R.fpush(R.f64(((esp + 0xc) | 0))); // 84787d: fld qword ptr [esp + 0xc]
        R.st[0] = R.st[0] * 0.03333333333333333; // 847881: fmul qword ptr [0x969020]
        fr = (esi & esi) | 0; fk = 10; // 847887: test esi, esi
        R.m.wf64(((esp + 0xc) | 0) >>> 0, R.st[0]); R.fpop(); // 847889: fstp qword ptr [esp + 0xc]
        if (fr === 0) { pc = 293; continue; } // 84788d: je 0x8478ba
        { pc = 288; continue; }
      case 288: // 84788f
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x84788f, R); }
        eax = m.s32((esi) >>> 0); // 84788f: mov eax, dword ptr [esi]
        eax = (eax & -65281) | ((((((eax >>> 8) & 0xff) | 0x80) & 0xff) & 0xff) << 8); // 847891: or ah, 0x80
        m.w32((esi) >>> 0, eax); // 847894: mov dword ptr [esi], eax
        { pc = 293; continue; } // 847896: jmp 0x8478ba
      case 289: // 847898
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x847898, R); }
        eax = m.s32((ebp + 0x8 /*arg0*/) >>> 0); // 847898: mov eax, dword ptr [ebp + 8]
        R.fpush(R.f64(((esp + 0xc) | 0))); // 84789b: fld qword ptr [esp + 0xc]
        edx = m.s32((eax + 0x61 /*staff.player*/) >>> 0); // 84789f: mov edx, dword ptr [eax + 0x61]
        fa = m.u8((edx + 0xf /*player.posGk*/) >>> 0); fb = 0x14; fk = 0; // 8478a2: cmp byte ptr [edx + 0xf], 0x14
        if (fa !== fb) { pc = 291; continue; } // 8478a6: jne 0x8478b0
        { pc = 290; continue; }
      case 290: // 8478a8
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8478a8, R); }
        R.st[0] = R.st[0] * 0.2; // 8478a8: fmul qword ptr [0x968918]
        { pc = 292; continue; } // 8478ae: jmp 0x8478b6
      case 291: // 8478b0
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8478b0, R); }
        R.st[0] = R.st[0] * 0.4; // 8478b0: fmul qword ptr [0x968e00]
        { pc = 292; continue; }
      case 292: // 8478b6
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8478b6, R); }
        R.m.wf64(((esp + 0xc) | 0) >>> 0, R.st[0]); R.fpop(); // 8478b6: fstp qword ptr [esp + 0xc]
        { pc = 293; continue; }
      case 293: // 8478ba
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8478ba, R); }
        fa = (ecx & 0xff); fb = 0x20; fk = 0; // 8478ba: cmp cl, 0x20
        if (((fa) << 24 >> 24) >= ((fb) << 24 >> 24)) { pc = 296; continue; } // 8478bd: jge 0x8478d7
        { pc = 294; continue; }
      case 294: // 8478bf
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8478bf, R); }
        eax = m.s32((ebp + 0x8 /*arg0*/) >>> 0); // 8478bf: mov eax, dword ptr [ebp + 8]
        ecx = (ecx & -256) | (((m.u8((eax + 0x22 /*staff.caps*/) >>> 0)) & 0xff) << 0); // 8478c2: mov cl, byte ptr [eax + 0x22]
        fr = ((ecx & 0xff) & (ecx & 0xff)) & 0xff; fk = 8; // 8478c5: test cl, cl
        if (fr === 0) { pc = 296; continue; } // 8478c7: je 0x8478d7
        { pc = 295; continue; }
      case 295: // 8478c9
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8478c9, R); }
        R.fpush(R.f64(((esp + 0xc) | 0))); // 8478c9: fld qword ptr [esp + 0xc]
        R.st[0] = R.st[0] * 0.5; // 8478cd: fmul qword ptr [0x968968]
        R.m.wf64(((esp + 0xc) | 0) >>> 0, R.st[0]); R.fpop(); // 8478d3: fstp qword ptr [esp + 0xc]
        { pc = 296; continue; }
      case 296: // 8478d7
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8478d7, R); }
        R.fpush(R.f32(((esp + 0x50) | 0))); // 8478d7: fld dword ptr [esp + 0x50]
        R.st[0] = R.st[0] * 0.6700000166893005; // 8478db: fmul dword ptr [0x96f980]
        R.m.wf32(((esp + 0x50) | 0) >>> 0, R.st[0]); R.fpop(); // 8478e1: fstp dword ptr [esp + 0x50]
        { pc = 310; continue; } // 8478e5: jmp 0x847966
      case 297: // 8478e7
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8478e7, R); }
        fr = (m.u8((esp + 0x64 /*loc9c*/) >>> 0) & 0x10) & 0xff; fk = 8; // 8478e7: test byte ptr [esp + 0x64], 0x10
        if (fr === 0) { pc = 300; continue; } // 8478ec: je 0x847909
        { pc = 298; continue; }
      case 298: // 8478ee
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8478ee, R); }
        R.fpush(R.f64(((esp + 0xc) | 0))); // 8478ee: fld qword ptr [esp + 0xc]
        R.st[0] = R.st[0] * 0.02; // 8478f2: fmul qword ptr [0x968a98]
        fr = (esi & esi) | 0; fk = 10; // 8478f8: test esi, esi
        R.m.wf64(((esp + 0xc) | 0) >>> 0, R.st[0]); R.fpop(); // 8478fa: fstp qword ptr [esp + 0xc]
        if (fr === 0) { pc = 304; continue; } // 8478fe: je 0x84792b
        { pc = 299; continue; }
      case 299: // 847900
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x847900, R); }
        eax = m.s32((esi) >>> 0); // 847900: mov eax, dword ptr [esi]
        eax = (eax & -65281) | ((((((eax >>> 8) & 0xff) | 0x80) & 0xff) & 0xff) << 8); // 847902: or ah, 0x80
        m.w32((esi) >>> 0, eax); // 847905: mov dword ptr [esi], eax
        { pc = 304; continue; } // 847907: jmp 0x84792b
      case 300: // 847909
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x847909, R); }
        edx = m.s32((ebp + 0x8 /*arg0*/) >>> 0); // 847909: mov edx, dword ptr [ebp + 8]
        R.fpush(R.f64(((esp + 0xc) | 0))); // 84790c: fld qword ptr [esp + 0xc]
        eax = m.s32((edx + 0x61 /*staff.player*/) >>> 0); // 847910: mov eax, dword ptr [edx + 0x61]
        fa = m.u8((eax + 0xf /*player.posGk*/) >>> 0); fb = 0x14; fk = 0; // 847913: cmp byte ptr [eax + 0xf], 0x14
        if (fa !== fb) { pc = 302; continue; } // 847917: jne 0x847921
        { pc = 301; continue; }
      case 301: // 847919
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x847919, R); }
        R.st[0] = R.st[0] * 0.1; // 847919: fmul qword ptr [0x967880]
        { pc = 303; continue; } // 84791f: jmp 0x847927
      case 302: // 847921
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x847921, R); }
        R.st[0] = R.st[0] * 0.15; // 847921: fmul qword ptr [0x968f20]
        { pc = 303; continue; }
      case 303: // 847927
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x847927, R); }
        R.m.wf64(((esp + 0xc) | 0) >>> 0, R.st[0]); R.fpop(); // 847927: fstp qword ptr [esp + 0xc]
        { pc = 304; continue; }
      case 304: // 84792b
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x84792b, R); }
        fa = (ecx & 0xff); fb = 0x20; fk = 0; // 84792b: cmp cl, 0x20
        if (((fa) << 24 >> 24) >= ((fb) << 24 >> 24)) { pc = 307; continue; } // 84792e: jge 0x847948
        { pc = 305; continue; }
      case 305: // 847930
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x847930, R); }
        ecx = m.s32((ebp + 0x8 /*arg0*/) >>> 0); // 847930: mov ecx, dword ptr [ebp + 8]
        eax = (eax & -256) | (((m.u8((ecx + 0x22 /*staff.caps*/) >>> 0)) & 0xff) << 0); // 847933: mov al, byte ptr [ecx + 0x22]
        fr = ((eax & 0xff) & (eax & 0xff)) & 0xff; fk = 8; // 847936: test al, al
        if (fr === 0) { pc = 307; continue; } // 847938: je 0x847948
        { pc = 306; continue; }
      case 306: // 84793a
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x84793a, R); }
        R.fpush(R.f64(((esp + 0xc) | 0))); // 84793a: fld qword ptr [esp + 0xc]
        R.st[0] = R.st[0] * 0.25; // 84793e: fmul qword ptr [0x9689e0]
        R.m.wf64(((esp + 0xc) | 0) >>> 0, R.st[0]); R.fpop(); // 847944: fstp qword ptr [esp + 0xc]
        { pc = 307; continue; }
      case 307: // 847948
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x847948, R); }
        R.fpush(R.f32(((esp + 0x50) | 0))); // 847948: fld dword ptr [esp + 0x50]
        R.st[0] = R.st[0] * 0.5; // 84794c: fmul dword ptr [0x968f18]
        R.m.wf32(((esp + 0x50) | 0) >>> 0, R.st[0]); R.fpop(); // 847952: fstp dword ptr [esp + 0x50]
        { pc = 310; continue; } // 847956: jmp 0x847966
      case 308: // 847958
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x847958, R); }
        R.fpush(R.f64(((esp + 0xc) | 0))); // 847958: fld qword ptr [esp + 0xc]
        R.st[0] = R.st[0] * 0.002; // 84795c: fmul qword ptr [0x969048]
        { pc = 309; continue; }
      case 309: // 847962
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x847962, R); }
        R.m.wf64(((esp + 0xc) | 0) >>> 0, R.st[0]); R.fpop(); // 847962: fstp qword ptr [esp + 0xc]
        { pc = 310; continue; }
      case 310: // 847966
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x847966, R); }
        edx = m.s32((edi + 0x53) >>> 0); // 847966: mov edx, dword ptr [edi + 0x53]
        eax = (eax & -256) | (((m.u8((edx + 0x7e) >>> 0)) & 0xff) << 0); // 847969: mov al, byte ptr [edx + 0x7e]
        fa = (eax & 0xff); fb = 0x1; fk = 0; // 84796c: cmp al, 1
        if (((fa) << 24 >> 24) < ((fb) << 24 >> 24)) { pc = 312; continue; } // 84796e: jl 0x847974
        { pc = 311; continue; }
      case 311: // 847970
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x847970, R); }
        fa = (eax & 0xff); fb = 0x3; fk = 0; // 847970: cmp al, 3
        if (((fa) << 24 >> 24) <= ((fb) << 24 >> 24)) { pc = 313; continue; } // 847972: jle 0x847976
        { pc = 312; continue; }
      case 312: // 847974
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x847974, R); }
        eax = (eax & -256) | (((0x3) & 0xff) << 0); // 847974: mov al, 3
        { pc = 313; continue; }
      case 313: // 847976
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x847976, R); }
        { const p = ((eax << 24) >> 24) * (((eax & 0xff)) << 24 >> 24); eax = (eax & -65536) | (p & 0xffff); } // 847976: imul al
        m.w8((esp + 0x57 /*loca9*/) >>> 0, (eax & 0xff)); // 847978: mov byte ptr [esp + 0x57], al
        eax = m.s32((edi + 0x69) >>> 0); // 84797c: mov eax, dword ptr [edi + 0x69]
        fr = (eax & eax) | 0; fk = 10; // 84797f: test eax, eax
        if (fr === 0) { pc = 320; continue; } // 847981: je 0x847a07
        { pc = 314; continue; }
      case 314: // 847987
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x847987, R); }
        eax = m.s32((eax + 0x38) >>> 0); // 847987: mov eax, dword ptr [eax + 0x38]
        fr = (eax & eax) | 0; fk = 10; // 84798a: test eax, eax
        if (fr === 0) { pc = 320; continue; } // 84798c: je 0x847a07
        { pc = 315; continue; }
      case 315: // 84798e
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x84798e, R); }
        eax = (eax & -256) | (((m.u8((eax + 0x33) >>> 0)) & 0xff) << 0); // 84798e: mov al, byte ptr [eax + 0x33]
        fr = ((eax & 0xff) & (eax & 0xff)) & 0xff; fk = 8; // 847991: test al, al
        if (fr !== 0) { pc = 317; continue; } // 847993: jne 0x8479ab
        { pc = 316; continue; }
      case 316: // 847995
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x847995, R); }
        eax = m.s32((ebp + 0xc /*arg1*/) >>> 0); // 847995: mov eax, dword ptr [ebp + 0xc]
        edi = (edi & -65536) | (((m.u16((eax + 0x80 /*club+0x80*/) >>> 0)) & 0xffff) << 0); // 847998: mov di, word ptr [eax + 0x80]
        esi = ((((edi & 0xffff)) << 16 >> 16)) | 0; // 84799f: movsx esi, di
        eax = esi; // 8479a2: mov eax, esi
        edx = eax >> 31; // 8479a4: cdq
        eax = ((eax - edx) | 0) | 0; // 8479a5: sub eax, edx
        eax = (eax >> 1) | 0; // 8479a7: sar eax, 1
        { pc = 321; continue; } // 8479a9: jmp 0x847a27
      case 317: // 8479ab
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8479ab, R); }
        ebx = m.s32((ebp + 0xc /*arg1*/) >>> 0); // 8479ab: mov ebx, dword ptr [ebp + 0xc]
        ecx = ((((eax & 0xff)) << 24 >> 24)) | 0; // 8479ae: movsx ecx, al
        edi = (edi & -65536) | (((m.u16((ebx + 0x80 /*club+0x80*/) >>> 0)) & 0xffff) << 0); // 8479b1: mov di, word ptr [ebx + 0x80]
        eax = -2004318071; // 8479b8: mov eax, 0x88888889
        esi = ((((edi & 0xffff)) << 16 >> 16)) | 0; // 8479bd: movsx esi, di
        ecx = (Math.imul(esi, ecx)) | 0; // 8479c0: imul ecx, esi
        { const p = BigInt(eax) * BigInt(ecx); eax = Number(BigInt.asIntN(32, p)); edx = Number(BigInt.asIntN(32, p >> 32n));  } // 8479c3: imul ecx
        edx = ((edx + ecx) | 0) | 0; // 8479c5: add edx, ecx
        m.w32((esp + 0x58 /*loca8*/) >>> 0, esi); // 8479c7: mov dword ptr [esp + 0x58], esi
        R.fpush(R.m.s32(((esp + 0x58) | 0) >>> 0)); // 8479cb: fild dword ptr [esp + 0x58]
        edx = (edx >> 3) | 0; // 8479cf: sar edx, 3
        ecx = edx; // 8479d2: mov ecx, edx
        R.st[0] = R.st[0] * 0.2857142857142857; // 8479d4: fmul qword ptr [0x96d5e0]
        ecx = ((ecx >>> 31) | 0) | 0; // 8479da: shr ecx, 0x1f
        edx = ((edx + ecx) | 0) | 0; // 8479dd: add edx, ecx
        m.w32((esp + 0x1c /*loce4*/) >>> 0, edx); // 8479df: mov dword ptr [esp + 0x1c], edx
        R.fpush(R.m.s32(((esp + 0x1c) | 0) >>> 0)); // 8479e3: fild dword ptr [esp + 0x1c]
        R.m.wf64(((esp + 0x1c) | 0) >>> 0, R.st[0]); R.fpop(); // 8479e7: fstp qword ptr [esp + 0x1c]
        R.fcom(R.st[0], R.f64(((esp + 0x1c) | 0))); // 8479eb: fcom qword ptr [esp + 0x1c]
        eax = (eax & -65536) | R.sw(); // 8479ef: fnstsw ax
        fr = (((eax >>> 8) & 0xff) & 0x41) & 0xff; fk = 8; // 8479f1: test ah, 0x41
        if (fr === 0) { pc = 319; continue; } // 8479f4: je 0x8479fc
        { pc = 318; continue; }
      case 318: // 8479f6
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8479f6, R); }
        R.fpop(); // 8479f6: fstp st(0)
        R.fpush(R.f64(((esp + 0x1c) | 0))); // 8479f8: fld qword ptr [esp + 0x1c]
        { pc = 319; continue; }
      case 319: // 8479fc
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8479fc, R); }
        R.ftol(); eax = R.eax; edx = R.edx; // 8479fc: call 0x945640
        m.w32((esp + 0x34 /*loccc*/) >>> 0, eax); // 847a01: mov dword ptr [esp + 0x34], eax
        { pc = 322; continue; } // 847a05: jmp 0x847a2e
      case 320: // 847a07
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x847a07, R); }
        edx = m.s32((ebp + 0xc /*arg1*/) >>> 0); // 847a07: mov edx, dword ptr [ebp + 0xc]
        edi = (edi & -65536) | (((m.u16((edx + 0x80 /*club+0x80*/) >>> 0)) & 0xffff) << 0); // 847a0a: mov di, word ptr [edx + 0x80]
        esi = ((((edi & 0xffff)) << 16 >> 16)) | 0; // 847a11: movsx esi, di
        m.w32((esp + 0x58 /*loca8*/) >>> 0, esi); // 847a14: mov dword ptr [esp + 0x58], esi
        R.fpush(R.m.s32(((esp + 0x58) | 0) >>> 0)); // 847a18: fild dword ptr [esp + 0x58]
        R.st[0] = R.st[0] * 0.2857142857142857; // 847a1c: fmul qword ptr [0x96d5e0]
        R.ftol(); eax = R.eax; edx = R.edx; // 847a22: call 0x945640
        { pc = 321; continue; }
      case 321: // 847a27
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x847a27, R); }
        ebx = m.s32((ebp + 0xc /*arg1*/) >>> 0); // 847a27: mov ebx, dword ptr [ebp + 0xc]
        m.w32((esp + 0x34 /*loccc*/) >>> 0, eax); // 847a2a: mov dword ptr [esp + 0x34], eax
        { pc = 322; continue; }
      case 322: // 847a2e
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x847a2e, R); }
        eax = m.s32((ebx + 0x57 /*club+0x57*/) >>> 0); // 847a2e: mov eax, dword ptr [ebx + 0x57]
        fr = (eax & eax) | 0; fk = 10; // 847a31: test eax, eax
        if (fr === 0) { pc = 331; continue; } // 847a33: je 0x847a9a
        { pc = 323; continue; }
      case 323: // 847a35
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x847a35, R); }
        fa = (edi & 0xffff); fb = 0x1d4c; fk = 1; // 847a35: cmp di, 0x1d4c
        if (((fa) << 16 >> 16) < ((fb) << 16 >> 16)) { pc = 328; continue; } // 847a3a: jl 0x847a65
        { pc = 324; continue; }
      case 324: // 847a3c
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x847a3c, R); }
        fa = m.s32((ebx + 0x73 /*club.crowd*/) >>> 0); fb = 0x88b8; fk = 2; // 847a3c: cmp dword ptr [ebx + 0x73], 0x88b8
        if (fa <= fb) { pc = 328; continue; } // 847a43: jle 0x847a65
        { pc = 325; continue; }
      case 325: // 847a45
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x847a45, R); }
        eax = (((m.u16((eax + 0x69) >>> 0)) << 16 >> 16)) | 0; // 847a45: movsx eax, word ptr [eax + 0x69]
        ecx = (((eax + eax * 2) | 0)) | 0; // 847a49: lea ecx, [eax + eax*2]
        eax = (((eax + ecx * 8) | 0)) | 0; // 847a4c: lea eax, [eax + ecx*8]
        eax = (((eax + eax * 4) | 0)) | 0; // 847a4f: lea eax, [eax + eax*4]
        eax = (eax << 2) | 0; // 847a52: shl eax, 2
        fa = eax; fb = esi; fk = 2; // 847a55: cmp eax, esi
        if (fa <= fb) { pc = 327; continue; } // 847a57: jle 0x847a5f
        { pc = 326; continue; }
      case 326: // 847a59
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x847a59, R); }
        m.w32((esp + 0x68 /*loc98*/) >>> 0, eax); // 847a59: mov dword ptr [esp + 0x68], eax
        { pc = 332; continue; } // 847a5d: jmp 0x847a9e
      case 327: // 847a5f
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x847a5f, R); }
        m.w32((esp + 0x68 /*loc98*/) >>> 0, esi); // 847a5f: mov dword ptr [esp + 0x68], esi
        { pc = 332; continue; } // 847a63: jmp 0x847a9e
      case 328: // 847a65
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x847a65, R); }
        ecx = (((m.u16((eax + 0x69) >>> 0)) << 16 >> 16)) | 0; // 847a65: movsx ecx, word ptr [eax + 0x69]
        eax = esi; // 847a69: mov eax, esi
        edx = eax >> 31; // 847a6b: cdq
        eax = ((eax - edx) | 0) | 0; // 847a6c: sub eax, edx
        edx = eax; // 847a6e: mov edx, eax
        eax = (((ecx + ecx * 2) | 0)) | 0; // 847a70: lea eax, [ecx + ecx*2]
        edx = (edx >> 1) | 0; // 847a73: sar edx, 1
        eax = (((ecx + eax * 8) | 0)) | 0; // 847a75: lea eax, [ecx + eax*8]
        eax = (((eax + eax * 4) | 0)) | 0; // 847a78: lea eax, [eax + eax*4]
        edx = (((edx + eax * 2) | 0)) | 0; // 847a7b: lea edx, [edx + eax*2]
        eax = (((ecx + ecx * 2) | 0)) | 0; // 847a7e: lea eax, [ecx + ecx*2]
        eax = (((ecx + eax * 8) | 0)) | 0; // 847a81: lea eax, [ecx + eax*8]
        eax = (((eax + eax * 4) | 0)) | 0; // 847a84: lea eax, [eax + eax*4]
        eax = (eax << 2) | 0; // 847a87: shl eax, 2
        fa = eax; fb = edx; fk = 2; // 847a8a: cmp eax, edx
        if (fa <= fb) { pc = 330; continue; } // 847a8c: jle 0x847a94
        { pc = 329; continue; }
      case 329: // 847a8e
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x847a8e, R); }
        m.w32((esp + 0x68 /*loc98*/) >>> 0, eax); // 847a8e: mov dword ptr [esp + 0x68], eax
        { pc = 332; continue; } // 847a92: jmp 0x847a9e
      case 330: // 847a94
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x847a94, R); }
        m.w32((esp + 0x68 /*loc98*/) >>> 0, edx); // 847a94: mov dword ptr [esp + 0x68], edx
        { pc = 332; continue; } // 847a98: jmp 0x847a9e
      case 331: // 847a9a
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x847a9a, R); }
        m.w32((esp + 0x68 /*loc98*/) >>> 0, edi); // 847a9a: mov dword ptr [esp + 0x68], edi
        { pc = 332; continue; }
      case 332: // 847a9e
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x847a9e, R); }
        eax = m.s32((ebx + 0x1db /*club.euro*/) >>> 0); // 847a9e: mov eax, dword ptr [ebx + 0x1db]
        fa = eax; fb = -1; fk = 2; // 847aa4: cmp eax, -1
        if (fa <= fb) { pc = 335; continue; } // 847aa7: jle 0x847ab8
        { pc = 333; continue; }
      case 333: // 847aa9
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x847aa9, R); }
        fa = eax; fb = m.s32(0x9cf6f8); fk = 2; // 847aa9: cmp eax, dword ptr [0x9cf6f8]
        if (fa !== fb) { pc = 336; continue; } // 847aaf: jne 0x847acf
        { pc = 334; continue; }
      case 334: // 847ab1
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x847ab1, R); }
        fa = (edi & 0xffff); fb = 0x1388; fk = 1; // 847ab1: cmp di, 0x1388
        if (((fa) << 16 >> 16) < ((fb) << 16 >> 16)) { pc = 336; continue; } // 847ab6: jl 0x847acf
        { pc = 335; continue; }
      case 335: // 847ab8
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x847ab8, R); }
        eax = m.s32((ebx /*club.id*/) >>> 0); // 847ab8: mov eax, dword ptr [ebx]
        edx = m.s32(0xae2d14); // 847aba: mov edx, dword ptr [0xae2d14]
        ecx = (((eax + eax * 2) | 0)) | 0; // 847ac0: lea ecx, [eax + eax*2]
        eax = m.s32((edx + ecx * 2) >>> 0); // 847ac3: mov eax, dword ptr [edx + ecx*2]
        fa = eax; fb = -1; fk = 2; // 847ac6: cmp eax, -1
        if (fa <= fb) { pc = 345; continue; } // 847ac9: jle 0x847b5c
        { pc = 336; continue; }
      case 336: // 847acf
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x847acf, R); }
        ecx = (((eax + eax * 2) | 0)) | 0; // 847acf: lea ecx, [eax + eax*2]
        ecx = (((ecx + ecx * 8) | 0)) | 0; // 847ad2: lea ecx, [ecx + ecx*8]
        ecx = (ecx << 2) | 0; // 847ad5: shl ecx, 2
        ecx = ((ecx - eax) | 0) | 0; // 847ad8: sub ecx, eax
        eax = m.s32(0xae23d0); // 847ada: mov eax, dword ptr [0xae23d0]
        ecx = ((ecx + eax) | 0) | 0; // 847adf: add ecx, eax
        fr = (ecx & ecx) | 0; fk = 10; // 847ae1: test ecx, ecx
        m.w32((esp + 0x80 /*loc80*/) >>> 0, ecx); // 847ae3: mov dword ptr [esp + 0x80], ecx
        if (fr === 0) { pc = 345; continue; } // 847aea: je 0x847b5c
        { pc = 337; continue; }
      case 337: // 847aec
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x847aec, R); }
        eax = m.s32((ecx) >>> 0); // 847aec: mov eax, dword ptr [ecx]
        edx = m.s32(0x9cf6e8); // 847aee: mov edx, dword ptr [0x9cf6e8]
        fa = eax; fb = edx; fk = 2; // 847af4: cmp eax, edx
        if (fa !== fb) { pc = 339; continue; } // 847af6: jne 0x847aff
        { pc = 338; continue; }
      case 338: // 847af8
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x847af8, R); }
        esi = 0x3a98; // 847af8: mov esi, 0x3a98
        { pc = 340; continue; } // 847afd: jmp 0x847b08
      case 339: // 847aff
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x847aff, R); }
        esi = (esi & -65536) | (((m.u16((ecx + 0x69) >>> 0)) & 0xffff) << 0); // 847aff: mov si, word ptr [ecx + 0x69]
        esi = (esi & -65536) | (((Math.imul((((esi & 0xffff)) << 16 >> 16), 0x258) & 0xffff) & 0xffff) << 0); // 847b03: imul si, si, 0x258
        { pc = 340; continue; }
      case 340: // 847b08
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x847b08, R); }
        ecx = m.s32(0xadadfc); // 847b08: mov ecx, dword ptr [0xadadfc]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ebx); // 847b0e: push ebx
        m.w32((esp + 0x70 /*loc94*/) >>> 0, esi); // 847b0f: mov dword ptr [esp + 0x70], esi
        edx = m.s32((ecx + eax * 4) >>> 0); // 847b13: mov edx, dword ptr [ecx + eax*4]
        ecx = m.s32((edx + 0x8) >>> 0); // 847b16: mov ecx, dword ptr [edx + 8]
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x4a4850, CV7); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 847b19: call 0x4a4850
        fr = (eax & eax) | 0; fk = 10; // 847b1e: test eax, eax
        if (fr === 0) { pc = 348; continue; } // 847b20: je 0x847b8d
        { pc = 341; continue; }
      case 341: // 847b22
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x847b22, R); }
        ecx = (ecx & -256) | (((m.u8((eax + 0x4) >>> 0)) & 0xff) << 0); // 847b22: mov cl, byte ptr [eax + 4]
        fr = ((ecx & 0xff) & (ecx & 0xff)) & 0xff; fk = 8; // 847b25: test cl, cl
        if (fr !== 0) { pc = 348; continue; } // 847b27: jne 0x847b8d
        { pc = 342; continue; }
      case 342: // 847b29
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x847b29, R); }
        eax = (eax & -256) | (((m.u8((eax + 0x72) >>> 0)) & 0xff) << 0); // 847b29: mov al, byte ptr [eax + 0x72]
        fa = (eax & 0xff); fb = 0x1; fk = 0; // 847b2c: cmp al, 1
        if (fa < fb) { pc = 348; continue; } // 847b2e: jb 0x847b8d
        { pc = 343; continue; }
      case 343: // 847b30
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x847b30, R); }
        fa = (eax & 0xff); fb = 0x10; fk = 0; // 847b30: cmp al, 0x10
        if (fa > fb) { pc = 348; continue; } // 847b32: ja 0x847b8d
        { pc = 344; continue; }
      case 344: // 847b34
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x847b34, R); }
        eax = (eax & 0xff) | 0; // 847b34: and eax, 0xff
        m.w32((esp + 0x1c /*loce4*/) >>> 0, eax); // 847b39: mov dword ptr [esp + 0x1c], eax
        R.fpush(R.m.s32(((esp + 0x1c) | 0) >>> 0)); // 847b3d: fild dword ptr [esp + 0x1c]
        eax = ((((esi & 0xffff)) << 16 >> 16)) | 0; // 847b41: movsx eax, si
        R.st[0] = R.st[0] * 0.02; // 847b44: fmul qword ptr [0x968a98]
        m.w32((esp + 0x1c /*loce4*/) >>> 0, eax); // 847b4a: mov dword ptr [esp + 0x1c], eax
        R.st[0] = 1.32 - R.st[0]; // 847b4e: fsubr qword ptr [0x96af38]
        R.fpush(R.m.s32(((esp + 0x1c) | 0) >>> 0)); // 847b54: fild dword ptr [esp + 0x1c]
        R.st[1] = R.st[1] * R.st[0]; R.fpop(); // 847b58: fmulp st(1)
        { pc = 347; continue; } // 847b5a: jmp 0x847b84
      case 345: // 847b5c
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x847b5c, R); }
        ecx = (((m.u16((esp + 0x68 /*loc98*/) >>> 0)) << 16 >> 16)) | 0; // 847b5c: movsx ecx, word ptr [esp + 0x68]
        m.w32((esp + 0x1c /*loce4*/) >>> 0, ecx); // 847b61: mov dword ptr [esp + 0x1c], ecx
        R.fpush(R.m.s32(((esp + 0x1c) | 0) >>> 0)); // 847b65: fild dword ptr [esp + 0x1c]
        R.st[0] = R.st[0] * 0.8; // 847b69: fmul qword ptr [0x9689b0]
        R.fcom(R.st[0], 7000.0); // 847b6f: fcom qword ptr [0x96d470]
        eax = (eax & -65536) | R.sw(); // 847b75: fnstsw ax
        fr = (((eax >>> 8) & 0xff) & 0x1) & 0xff; fk = 8; // 847b77: test ah, 1
        if (fr !== 0) { pc = 347; continue; } // 847b7a: jne 0x847b84
        { pc = 346; continue; }
      case 346: // 847b7c
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x847b7c, R); }
        R.fpop(); // 847b7c: fstp st(0)
        R.fpush(7000.0); // 847b7e: fld qword ptr [0x96d470]
        { pc = 347; continue; }
      case 347: // 847b84
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x847b84, R); }
        R.ftol(); eax = R.eax; edx = R.edx; // 847b84: call 0x945640
        m.w32((esp + 0x6c /*loc94*/) >>> 0, eax); // 847b89: mov dword ptr [esp + 0x6c], eax
        { pc = 348; continue; }
      case 348: // 847b8d
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x847b8d, R); }
        eax = m.s32((ebx + 0xcf /*club.manager*/) >>> 0); // 847b8d: mov eax, dword ptr [ebx + 0xcf]
        fr = (eax & eax) | 0; fk = 10; // 847b93: test eax, eax
        if (fr !== 0) { pc = 350; continue; } // 847b95: jne 0x847b9e
        { pc = 349; continue; }
      case 349: // 847b97
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x847b97, R); }
        edi = 0; // 847b97: xor edi, edi
        { pc = 362; break out; } // 847b99: jmp 0x847ccb
      case 350: // 847b9e
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x847b9e, R); }
        ecx = m.s32((eax + 0x69 /*staff.nonPlayer*/) >>> 0); // 847b9e: mov ecx, dword ptr [eax + 0x69]
        fr = (ecx & ecx) | 0; fk = 10; // 847ba1: test ecx, ecx
        if (fr !== 0) { pc = 352; continue; } // 847ba3: jne 0x847bac
        { pc = 351; continue; }
      case 351: // 847ba5
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x847ba5, R); }
        edi = 0; // 847ba5: xor edi, edi
        { pc = 362; break out; } // 847ba7: jmp 0x847ccb
      case 352: // 847bac
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x847bac, R); }
        edx = m.s32((ebp + 0x8 /*arg0*/) >>> 0); // 847bac: mov edx, dword ptr [ebp + 8]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x1); // 847baf: push 1
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edx); // 847bb1: push edx
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 847bb2: push eax
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x5407e0, CV3); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 847bb3: call 0x5407e0
        ecx = m.s32(0xb67a44); // 847bb8: mov ecx, dword ptr [0xb67a44]
        esp = ((esp + 0xc) | 0) | 0; // 847bbe: add esp, 0xc
        fr = (ecx & ecx) | 0; fk = 10; // 847bc1: test ecx, ecx
        edi = eax; // 847bc3: mov edi, eax
        if (fr === 0) { pc = 362; break out; } // 847bc5: je 0x847ccb
        { pc = 353; continue; }
      case 353: // 847bcb
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x847bcb, R); }
        fr = (ebx & ebx) | 0; fk = 10; // 847bcb: test ebx, ebx
        if (fr !== 0) { pc = 355; continue; } // 847bcd: jne 0x847bd7
        { pc = 354; continue; }
      case 354: // 847bcf
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x847bcf, R); }
        ecx = 0; // 847bcf: xor ecx, ecx
        edx = 0; // 847bd1: xor edx, edx
        eax = 0; // 847bd3: xor eax, eax
        { pc = 356; continue; } // 847bd5: jmp 0x847bf0
      case 355: // 847bd7
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x847bd7, R); }
        eax = m.s32((ebx /*club.id*/) >>> 0); // 847bd7: mov eax, dword ptr [ebx]
        ecx = m.s32((ecx) >>> 0); // 847bd9: mov ecx, dword ptr [ecx]
        edx = (((eax + eax * 8) | 0)) | 0; // 847bdb: lea edx, [eax + eax*8]
        eax = (((eax + edx * 8) | 0)) | 0; // 847bde: lea eax, [eax + edx*8]
        edx = (edx & -65536) | (((m.u16((eax + ecx + 0x8) >>> 0)) & 0xffff) << 0); // 847be1: mov dx, word ptr [eax + ecx + 8]
        eax = ((eax + ecx) | 0) | 0; // 847be6: add eax, ecx
        ecx = (ecx & -65536) | (((m.u16((eax + 0x6) >>> 0)) & 0xffff) << 0); // 847be8: mov cx, word ptr [eax + 6]
        eax = (eax & -65536) | (((m.u16((eax + 0xa) >>> 0)) & 0xffff) << 0); // 847bec: mov ax, word ptr [eax + 0xa]
        { pc = 356; continue; }
      case 356: // 847bf0
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x847bf0, R); }
        eax = ((((eax & 0xffff)) << 16 >> 16)) | 0; // 847bf0: movsx eax, ax
        edx = ((((edx & 0xffff)) << 16 >> 16)) | 0; // 847bf3: movsx edx, dx
        m.w32((esp + 0x1c /*loce4*/) >>> 0, eax); // 847bf6: mov dword ptr [esp + 0x1c], eax
        R.fpush(R.m.s32(((esp + 0x1c) | 0) >>> 0)); // 847bfa: fild dword ptr [esp + 0x1c]
        m.w32((esp + 0x1c /*loce4*/) >>> 0, edx); // 847bfe: mov dword ptr [esp + 0x1c], edx
        R.fpush(R.m.s32(((esp + 0x1c) | 0) >>> 0)); // 847c02: fild dword ptr [esp + 0x1c]
        eax = ((((ecx & 0xffff)) << 16 >> 16)) | 0; // 847c06: movsx eax, cx
        R.st[1] = R.st[1] + R.st[0]; R.fpop(); // 847c09: faddp st(1)
        m.w32((esp + 0x1c /*loce4*/) >>> 0, eax); // 847c0b: mov dword ptr [esp + 0x1c], eax
        R.st[0] = R.st[0] * 0.25; // 847c0f: fmul qword ptr [0x9689e0]
        R.fpush(R.m.s32(((esp + 0x1c) | 0) >>> 0)); // 847c15: fild dword ptr [esp + 0x1c]
        R.st[0] = R.st[0] * 0.5; // 847c19: fmul qword ptr [0x968968]
        R.st[1] = R.st[1] + R.st[0]; R.fpop(); // 847c1f: faddp st(1)
        R.ftol(); eax = R.eax; edx = R.edx; // 847c21: call 0x945640
        fa = (eax & 0xffff); fb = 0x1388; fk = 1; // 847c26: cmp ax, 0x1388
        if (((fa) << 16 >> 16) >= ((fb) << 16 >> 16)) { pc = 359; continue; } // 847c2a: jge 0x847c79
        { pc = 357; continue; }
      case 357: // 847c2c
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x847c2c, R); }
        ecx = ((((eax & 0xffff)) << 16 >> 16)) | 0; // 847c2c: movsx ecx, ax
        m.w32((esp + 0x1c /*loce4*/) >>> 0, ecx); // 847c2f: mov dword ptr [esp + 0x1c], ecx
        R.fpush(R.m.s32(((esp + 0x1c) | 0) >>> 0)); // 847c33: fild dword ptr [esp + 0x1c]
        edx = ((((edi & 0xffff)) << 16 >> 16)) | 0; // 847c37: movsx edx, di
        R.st[0] = R.st[0] * 0.0008; // 847c3a: fmul qword ptr [0x96a618]
        m.w32((esp + 0x1c /*loce4*/) >>> 0, edx); // 847c40: mov dword ptr [esp + 0x1c], edx
        R.st[0] = 5.0 - R.st[0]; // 847c44: fsubr qword ptr [0x9688a0]
        R.fpush(R.m.s32(((esp + 0x1c) | 0) >>> 0)); // 847c4a: fild dword ptr [esp + 0x1c]
        R.fpush(R.st[0]); // 847c4e: fld st(0)
        R.st[0] = R.st[0] / R.st[2]; // 847c50: fdiv st(2)
        R.m.wf64(((esp + 0x1c) | 0) >>> 0, R.st[0]); R.fpop(); // 847c52: fstp qword ptr [esp + 0x1c]
        { const t = R.st[0]; R.st[0] = R.st[1]; R.st[1] = t; } // 847c56: fxch st(1)
        R.st[0] = R.st[0] * 1000.0; // 847c58: fmul qword ptr [0x968908]
        R.st[0] = R.st[1] - R.st[0]; // 847c5e: fsubr st(1)
        { const t = R.st[0]; R.st[0] = R.st[1]; R.st[1] = t; } // 847c60: fxch st(1)
        R.fpop(); // 847c62: fstp st(0)
        R.fpush(R.f64(((esp + 0x1c) | 0))); // 847c64: fld qword ptr [esp + 0x1c]
        R.fcom(R.st[0], R.st[1]); R.fpop(); // 847c68: fcomp st(1)
        eax = (eax & -65536) | R.sw(); // 847c6a: fnstsw ax
        fr = (((eax >>> 8) & 0xff) & 0x41) & 0xff; fk = 8; // 847c6c: test ah, 0x41
        if (fr !== 0) { pc = 361; continue; } // 847c6f: jne 0x847cc4
        { pc = 358; continue; }
      case 358: // 847c71
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x847c71, R); }
        R.fpop(); // 847c71: fstp st(0)
        R.fpush(R.f64(((esp + 0x1c) | 0))); // 847c73: fld qword ptr [esp + 0x1c]
        { pc = 361; continue; } // 847c77: jmp 0x847cc4
      case 359: // 847c79
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x847c79, R); }
        eax = ((((eax & 0xffff)) << 16 >> 16)) | 0; // 847c79: movsx eax, ax
        m.w32((esp + 0x1c /*loce4*/) >>> 0, eax); // 847c7c: mov dword ptr [esp + 0x1c], eax
        R.fpush(R.m.s32(((esp + 0x1c) | 0) >>> 0)); // 847c80: fild dword ptr [esp + 0x1c]
        ecx = ((((edi & 0xffff)) << 16 >> 16)) | 0; // 847c84: movsx ecx, di
        R.st[0] = R.st[0] * 0.0001; // 847c87: fmul qword ptr [0x96a5c0]
        m.w32((esp + 0x1c /*loce4*/) >>> 0, ecx); // 847c8d: mov dword ptr [esp + 0x1c], ecx
        R.st[0] = R.st[0] + 0.5; // 847c91: fadd qword ptr [0x968968]
        R.fpush(R.m.s32(((esp + 0x1c) | 0) >>> 0)); // 847c97: fild dword ptr [esp + 0x1c]
        R.fpush(R.st[1]); // 847c9b: fld st(1)
        R.st[0] = R.st[0] * R.st[1]; // 847c9d: fmul st(1)
        R.m.wf64(((esp + 0x1c) | 0) >>> 0, R.st[0]); R.fpop(); // 847c9f: fstp qword ptr [esp + 0x1c]
        { const t = R.st[0]; R.st[0] = R.st[1]; R.st[1] = t; } // 847ca3: fxch st(1)
        R.st[0] = R.st[0] * 1000.0; // 847ca5: fmul qword ptr [0x968908]
        R.st[0] = R.st[0] + R.st[1]; // 847cab: fadd st(1)
        { const t = R.st[0]; R.st[0] = R.st[1]; R.st[1] = t; } // 847cad: fxch st(1)
        R.fpop(); // 847caf: fstp st(0)
        R.fpush(R.f64(((esp + 0x1c) | 0))); // 847cb1: fld qword ptr [esp + 0x1c]
        R.fcom(R.st[0], R.st[1]); R.fpop(); // 847cb5: fcomp st(1)
        eax = (eax & -65536) | R.sw(); // 847cb7: fnstsw ax
        fr = (((eax >>> 8) & 0xff) & 0x1) & 0xff; fk = 8; // 847cb9: test ah, 1
        if (fr === 0) { pc = 361; continue; } // 847cbc: je 0x847cc4
        { pc = 360; continue; }
      case 360: // 847cbe
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x847cbe, R); }
        R.fpop(); // 847cbe: fstp st(0)
        R.fpush(R.f64(((esp + 0x1c) | 0))); // 847cc0: fld qword ptr [esp + 0x1c]
        { pc = 361; continue; }
      case 361: // 847cc4
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x847cc4, R); }
        R.ftol(); eax = R.eax; edx = R.edx; // 847cc4: call 0x945640
        edi = eax; // 847cc9: mov edi, eax
        { pc = 362; break out; }
      default: throw new Error(`f_846920: blok ${pc}`);
    }
  }
  R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.lk = fk; R.la = fa; R.lb = fb; R.lr = fr;
  return pc;
}
function f_846920_3(R: X86, pc: number): number {
  const m = R.m;
  let eax = R.eax, ebx = R.ebx, ecx = R.ecx, edx = R.edx, esi = R.esi, edi = R.edi, ebp = R.ebp, esp = R.esp;
  let fk = R.lk, fa = R.la, fb = R.lb, fr = R.lr;
  out: for (;;) {
    switch (pc) {
      case 362: // 847ccb
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x847ccb, R); }
        ecx = m.s32(0xae2a38); // 847ccb: mov ecx, dword ptr [0xae2a38]
        esi = (esi & -65536) | (((m.u16((ebx + 0x80 /*club+0x80*/) >>> 0)) & 0xffff) << 0); // 847cd1: mov si, word ptr [ebx + 0x80]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ebx); // 847cd8: push ebx
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x5a0590, CV7); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 847cd9: call 0x5a0590
        fr = (eax & eax) | 0; fk = 10; // 847cde: test eax, eax
        if (fr === 0) { pc = 371; continue; } // 847ce0: je 0x847d6c
        { pc = 363; continue; }
      case 363: // 847ce6
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x847ce6, R); }
        fa = m.u8((esp + 0x57 /*loca9*/) >>> 0); fb = 0x1; fk = 0; // 847ce6: cmp byte ptr [esp + 0x57], 1
        if (fa !== fb) { pc = 371; continue; } // 847ceb: jne 0x847d6c
        { pc = 364; continue; }
      case 364: // 847ced
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x847ced, R); }
        ecx = eax; // 847ced: mov ecx, eax
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x5986b0, CV0); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 847cef: call 0x5986b0
        eax = ((((eax & 0xff)) << 24 >> 24)) | 0; // 847cf4: movsx eax, al
        fb = (CC(2, fk, fa, fb, fr)) ? 1 : 0; fr = (eax - 1) | 0; fk = 18; eax = (fr) | 0; // 847cf7: dec eax
        if (fr === 0) { pc = 368; continue; } // 847cf8: je 0x847d32
        { pc = 365; continue; }
      case 365: // 847cfa
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x847cfa, R); }
        fb = (CC(2, fk, fa, fb, fr)) ? 1 : 0; fr = (eax - 1) | 0; fk = 18; eax = (fr) | 0; // 847cfa: dec eax
        if (fr !== 0) { pc = 371; continue; } // 847cfb: jne 0x847d6c
        { pc = 366; continue; }
      case 366: // 847cfd
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x847cfd, R); }
        eax = ((((esi & 0xffff)) << 16 >> 16)) | 0; // 847cfd: movsx eax, si
        m.w32((esp + 0x58 /*loca8*/) >>> 0, eax); // 847d00: mov dword ptr [esp + 0x58], eax
        eax = ((eax + 0x5dc) | 0) | 0; // 847d04: add eax, 0x5dc
        R.fpush(R.m.s32(((esp + 0x58) | 0) >>> 0)); // 847d09: fild dword ptr [esp + 0x58]
        m.w32((esp + 0x1c /*loce4*/) >>> 0, eax); // 847d0d: mov dword ptr [esp + 0x1c], eax
        R.st[0] = R.st[0] * 1.5; // 847d11: fmul qword ptr [0x968940]
        R.fpush(R.m.s32(((esp + 0x1c) | 0) >>> 0)); // 847d17: fild dword ptr [esp + 0x1c]
        R.m.wf64(((esp + 0x1c) | 0) >>> 0, R.st[0]); R.fpop(); // 847d1b: fstp qword ptr [esp + 0x1c]
        R.fcom(R.st[0], R.f64(((esp + 0x1c) | 0))); // 847d1f: fcom qword ptr [esp + 0x1c]
        eax = (eax & -65536) | R.sw(); // 847d23: fnstsw ax
        fr = (((eax >>> 8) & 0xff) & 0x41) & 0xff; fk = 8; // 847d25: test ah, 0x41
        if (fr === 0) { pc = 370; continue; } // 847d28: je 0x847d65
        { pc = 367; continue; }
      case 367: // 847d2a
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x847d2a, R); }
        R.fpop(); // 847d2a: fstp st(0)
        R.fpush(R.f64(((esp + 0x1c) | 0))); // 847d2c: fld qword ptr [esp + 0x1c]
        { pc = 370; continue; } // 847d30: jmp 0x847d65
      case 368: // 847d32
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x847d32, R); }
        eax = ((((esi & 0xffff)) << 16 >> 16)) | 0; // 847d32: movsx eax, si
        m.w32((esp + 0x58 /*loca8*/) >>> 0, eax); // 847d35: mov dword ptr [esp + 0x58], eax
        eax = ((eax + 0x2ee) | 0) | 0; // 847d39: add eax, 0x2ee
        R.fpush(R.m.s32(((esp + 0x58) | 0) >>> 0)); // 847d3e: fild dword ptr [esp + 0x58]
        m.w32((esp + 0x1c /*loce4*/) >>> 0, eax); // 847d42: mov dword ptr [esp + 0x1c], eax
        R.st[0] = R.st[0] * 1.25; // 847d46: fmul qword ptr [0x968928]
        R.fpush(R.m.s32(((esp + 0x1c) | 0) >>> 0)); // 847d4c: fild dword ptr [esp + 0x1c]
        R.m.wf64(((esp + 0x1c) | 0) >>> 0, R.st[0]); R.fpop(); // 847d50: fstp qword ptr [esp + 0x1c]
        R.fcom(R.st[0], R.f64(((esp + 0x1c) | 0))); // 847d54: fcom qword ptr [esp + 0x1c]
        eax = (eax & -65536) | R.sw(); // 847d58: fnstsw ax
        fr = (((eax >>> 8) & 0xff) & 0x41) & 0xff; fk = 8; // 847d5a: test ah, 0x41
        if (fr === 0) { pc = 370; continue; } // 847d5d: je 0x847d65
        { pc = 369; continue; }
      case 369: // 847d5f
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x847d5f, R); }
        R.fpop(); // 847d5f: fstp st(0)
        R.fpush(R.f64(((esp + 0x1c) | 0))); // 847d61: fld qword ptr [esp + 0x1c]
        { pc = 370; continue; }
      case 370: // 847d65
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x847d65, R); }
        R.ftol(); eax = R.eax; edx = R.edx; // 847d65: call 0x945640
        esi = eax; // 847d6a: mov esi, eax
        { pc = 371; continue; }
      case 371: // 847d6c
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x847d6c, R); }
        eax = m.s32((ebx /*club.id*/) >>> 0); // 847d6c: mov eax, dword ptr [ebx]
        edx = (((eax + eax * 8) | 0)) | 0; // 847d6e: lea edx, [eax + eax*8]
        eax = m.s32((esp + 0x24 /*locdc*/) >>> 0); // 847d71: mov eax, dword ptr [esp + 0x24]
        ecx = m.s32((eax + 0xdc) >>> 0); // 847d75: mov ecx, dword ptr [eax + 0xdc]
        eax = (eax & -65536) | (((m.u16((edx + ecx + 0x5) >>> 0)) & 0xffff) << 0); // 847d7b: mov ax, word ptr [edx + ecx + 5]
        fa = (esi & 0xffff); fb = (eax & 0xffff); fk = 1; // 847d80: cmp si, ax
        if (((fa) << 16 >> 16) <= ((fb) << 16 >> 16)) { pc = 373; continue; } // 847d83: jle 0x847d87
        { pc = 372; continue; }
      case 372: // 847d85
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x847d85, R); }
        eax = esi; // 847d85: mov eax, esi
        { pc = 373; continue; }
      case 373: // 847d87
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x847d87, R); }
        edx = ((((esi & 0xffff)) << 16 >> 16)) | 0; // 847d87: movsx edx, si
        m.w32((esp + 0x1c /*loce4*/) >>> 0, edx); // 847d8a: mov dword ptr [esp + 0x1c], edx
        R.fpush(R.m.s32(((esp + 0x1c) | 0) >>> 0)); // 847d8e: fild dword ptr [esp + 0x1c]
        eax = ((((eax & 0xffff)) << 16 >> 16)) | 0; // 847d92: movsx eax, ax
        R.st[0] = R.st[0] * 0.65; // 847d95: fmul qword ptr [0x96a5d0]
        m.w32((esp + 0x1c /*loce4*/) >>> 0, eax); // 847d9b: mov dword ptr [esp + 0x1c], eax
        R.fpush(R.m.s32(((esp + 0x1c) | 0) >>> 0)); // 847d9f: fild dword ptr [esp + 0x1c]
        R.st[0] = R.st[0] * 0.35; // 847da3: fmul qword ptr [0x969510]
        R.st[1] = R.st[1] + R.st[0]; R.fpop(); // 847da9: faddp st(1)
        R.ftol(); eax = R.eax; edx = R.edx; // 847dab: call 0x945640
        R.fpush(R.f32(((esp + 0x50) | 0))); // 847db0: fld dword ptr [esp + 0x50]
        R.st[0] = R.st[0] + R.f32(((esp + 0x7c) | 0)); // 847db4: fadd dword ptr [esp + 0x7c]
        ecx = eax; // 847db8: mov ecx, eax
        R.st[0] = R.st[0] + R.f32(((esp + 0x5c) | 0)); // 847dba: fadd dword ptr [esp + 0x5c]
        R.st[0] = R.st[0] + 2.0; // 847dbe: fadd dword ptr [0x9689a8]
        R.m.wf32(((esp + 0x58) | 0) >>> 0, R.st[0]); // 847dc4: fst dword ptr [esp + 0x58]
        R.fcom(R.st[0], 0.0); R.fpop(); // 847dc8: fcomp qword ptr [0x9689a0]
        eax = (eax & -65536) | R.sw(); // 847dce: fnstsw ax
        fr = (((eax >>> 8) & 0xff) & 0x41) & 0xff; fk = 8; // 847dd0: test ah, 0x41
        if (fr === 0) { pc = 375; continue; } // 847dd3: je 0x847ddd
        { pc = 374; continue; }
      case 374: // 847dd5
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x847dd5, R); }
        m.w32((esp + 0x58 /*loca8*/) >>> 0, 0x3f000000); // 847dd5: mov dword ptr [esp + 0x58], 0x3f000000
        { pc = 375; continue; }
      case 375: // 847ddd
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x847ddd, R); }
        edx = (((m.u16((esp + 0x6c /*loc94*/) >>> 0)) << 16 >> 16)) | 0; // 847ddd: movsx edx, word ptr [esp + 0x6c]
        eax = (((m.u16((esp + 0x68 /*loc98*/) >>> 0)) << 16 >> 16)) | 0; // 847de2: movsx eax, word ptr [esp + 0x68]
        m.w32((esp + 0x1c /*loce4*/) >>> 0, edx); // 847de7: mov dword ptr [esp + 0x1c], edx
        R.fpush(R.m.s32(((esp + 0x1c) | 0) >>> 0)); // 847deb: fild dword ptr [esp + 0x1c]
        edx = (((m.u16((esp + 0x34 /*loccc*/) >>> 0)) << 16 >> 16)) | 0; // 847def: movsx edx, word ptr [esp + 0x34]
        R.st[0] = R.st[0] * R.f32(((esp + 0x50) | 0)); // 847df4: fmul dword ptr [esp + 0x50]
        m.w32((esp + 0x1c /*loce4*/) >>> 0, eax); // 847df8: mov dword ptr [esp + 0x1c], eax
        R.fpush(R.m.s32(((esp + 0x1c) | 0) >>> 0)); // 847dfc: fild dword ptr [esp + 0x1c]
        m.w32((esp + 0x1c /*loce4*/) >>> 0, edx); // 847e00: mov dword ptr [esp + 0x1c], edx
        eax = ((((ecx & 0xffff)) << 16 >> 16)) | 0; // 847e04: movsx eax, cx
        R.st[0] = R.st[0] * R.f32(((esp + 0x7c) | 0)); // 847e07: fmul dword ptr [esp + 0x7c]
        ecx = ((((edi & 0xffff)) << 16 >> 16)) | 0; // 847e0b: movsx ecx, di
        R.st[1] = R.st[1] + R.st[0]; R.fpop(); // 847e0e: faddp st(1)
        R.fpush(R.m.s32(((esp + 0x1c) | 0) >>> 0)); // 847e10: fild dword ptr [esp + 0x1c]
        m.w32((esp + 0x1c /*loce4*/) >>> 0, eax); // 847e14: mov dword ptr [esp + 0x1c], eax
        R.st[0] = R.st[0] * R.f32(((esp + 0x5c) | 0)); // 847e18: fmul dword ptr [esp + 0x5c]
        R.st[1] = R.st[1] + R.st[0]; R.fpop(); // 847e1c: faddp st(1)
        R.st[0] = R.st[0] + R.m.s32(((esp + 0x1c) | 0) >>> 0); // 847e1e: fiadd dword ptr [esp + 0x1c]
        m.w32((esp + 0x1c /*loce4*/) >>> 0, ecx); // 847e22: mov dword ptr [esp + 0x1c], ecx
        R.st[0] = R.st[0] + R.m.s32(((esp + 0x1c) | 0) >>> 0); // 847e26: fiadd dword ptr [esp + 0x1c]
        R.st[0] = R.st[0] / R.f32(((esp + 0x58) | 0)); // 847e2a: fdiv dword ptr [esp + 0x58]
        R.ftol(); eax = R.eax; edx = R.edx; // 847e2e: call 0x945640
        ecx = (ecx & -256) | (((m.u8((ebx + 0x64 /*club+0x64*/) >>> 0)) & 0xff) << 0); // 847e33: mov cl, byte ptr [ebx + 0x64]
        fa = (ecx & 0xff); fb = 0x1; fk = 0; // 847e36: cmp cl, 1
        if (fa === fb) { pc = 384; continue; } // 847e39: je 0x847e7f
        { pc = 376; continue; }
      case 376: // 847e3b
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x847e3b, R); }
        edx = m.s32((esp + 0x3c /*locc4*/) >>> 0); // 847e3b: mov edx, dword ptr [esp + 0x3c]
        fr = (edx & edx) | 0; fk = 10; // 847e3f: test edx, edx
        if (fr === 0) { pc = 379; continue; } // 847e41: je 0x847e52
        { pc = 377; continue; }
      case 377: // 847e43
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x847e43, R); }
        fr = (m.u8((edx + 0x45) >>> 0) & 0x10) & 0xff; fk = 8; // 847e43: test byte ptr [edx + 0x45], 0x10
        if (fr === 0) { pc = 379; continue; } // 847e47: je 0x847e52
        { pc = 378; continue; }
      case 378: // 847e49
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x847e49, R); }
        edx = m.s32((ebp + 0x8 /*arg0*/) >>> 0); // 847e49: mov edx, dword ptr [ebp + 8]
        fa = m.u8((edx + 0x22 /*staff.caps*/) >>> 0); fb = 0x0; fk = 0; // 847e4c: cmp byte ptr [edx + 0x22], 0
        if (fa === fb) { pc = 381; continue; } // 847e50: je 0x847e66
        { pc = 379; continue; }
      case 379: // 847e52
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x847e52, R); }
        eax = ((((eax & 0xffff)) << 16 >> 16)) | 0; // 847e52: movsx eax, ax
        esi = (((eax + -0x7d0) | 0)) | 0; // 847e55: lea esi, [eax - 0x7d0]
        edx = eax >> 31; // 847e5b: cdq
        eax = ((eax - edx) | 0) | 0; // 847e5c: sub eax, edx
        eax = (eax >> 1) | 0; // 847e5e: sar eax, 1
        fa = eax; fb = esi; fk = 2; // 847e60: cmp eax, esi
        if (fa < fb) { pc = 381; continue; } // 847e62: jl 0x847e66
        { pc = 380; continue; }
      case 380: // 847e64
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x847e64, R); }
        eax = esi; // 847e64: mov eax, esi
        { pc = 381; continue; }
      case 381: // 847e66
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x847e66, R); }
        fa = (ecx & 0xff); fb = 0x3; fk = 0; // 847e66: cmp cl, 3
        if (fa !== fb) { pc = 384; continue; } // 847e69: jne 0x847e7f
        { pc = 382; continue; }
      case 382: // 847e6b
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x847e6b, R); }
        eax = ((((eax & 0xffff)) << 16 >> 16)) | 0; // 847e6b: movsx eax, ax
        ecx = (((eax + -0x7d0) | 0)) | 0; // 847e6e: lea ecx, [eax - 0x7d0]
        edx = eax >> 31; // 847e74: cdq
        eax = ((eax - edx) | 0) | 0; // 847e75: sub eax, edx
        eax = (eax >> 1) | 0; // 847e77: sar eax, 1
        fa = eax; fb = ecx; fk = 2; // 847e79: cmp eax, ecx
        if (fa < fb) { pc = 384; continue; } // 847e7b: jl 0x847e7f
        { pc = 383; continue; }
      case 383: // 847e7d
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x847e7d, R); }
        eax = ecx; // 847e7d: mov eax, ecx
        { pc = 384; continue; }
      case 384: // 847e7f
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x847e7f, R); }
        eax = ((((eax & 0xffff)) << 16 >> 16)) | 0; // 847e7f: movsx eax, ax
        m.w32((esp + 0x1c /*loce4*/) >>> 0, eax); // 847e82: mov dword ptr [esp + 0x1c], eax
        R.fpush(R.m.s32(((esp + 0x1c) | 0) >>> 0)); // 847e86: fild dword ptr [esp + 0x1c]
        R.st[0] = R.st[0] * 1.5; // 847e8a: fmul qword ptr [0x968940]
        R.st[0] = R.st[0] - 5000.0; // 847e90: fsub qword ptr [0x9688e8]
        R.ftol(); eax = R.eax; edx = R.edx; // 847e96: call 0x945640
        ecx = eax; // 847e9b: mov ecx, eax
        eax = m.s32((ebx + 0x53 /*club.nation*/) >>> 0); // 847e9d: mov eax, dword ptr [ebx + 0x53]
        fr = (eax & eax) | 0; fk = 10; // 847ea0: test eax, eax
        m.w32((esp + 0x1c /*loce4*/) >>> 0, ecx); // 847ea2: mov dword ptr [esp + 0x1c], ecx
        if (fr === 0) { pc = 394; continue; } // 847ea6: je 0x847f82
        { pc = 385; continue; }
      case 385: // 847eac
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x847eac, R); }
        ecx = ((((ecx & 0xffff)) << 16 >> 16)) | 0; // 847eac: movsx ecx, cx
        ecx = ((ecx + 0x1388) | 0) | 0; // 847eaf: add ecx, 0x1388
        edx = (edx & -256) | (((m.u8((eax + 0x77 /*nation.language*/) >>> 0)) & 0xff) << 0); // 847eb5: mov dl, byte ptr [eax + 0x77]
        m.w32((esp + 0x34 /*loccc*/) >>> 0, ecx); // 847eb8: mov dword ptr [esp + 0x34], ecx
        esi = m.s32((ebp + 0x8 /*arg0*/) >>> 0); // 847ebc: mov esi, dword ptr [ebp + 8]
        R.fpush(R.m.s32(((esp + 0x34) | 0) >>> 0)); // 847ebf: fild dword ptr [esp + 0x34]
        ecx = m.s32(0xb74350); // 847ec3: mov ecx, dword ptr [0xb74350]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x1); // 847ec9: push 1
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edx); // 847ecb: push edx
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ebx); // 847ecc: push ebx
        R.fpush(R.st[0]); // 847ecd: fld st(0)
        R.st[0] = R.st[0] * 6.666666666666667e-05; // 847ecf: fmul qword ptr [0x968d78]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, esi); // 847ed5: push esi
        R.st[0] = R.st[0] * R.st[1]; // 847ed6: fmul st(1)
        R.m.wf64(((esp + 0x7c) | 0) >>> 0, R.st[0]); R.fpop(); // 847ed8: fstp qword ptr [esp + 0x7c]
        R.fpop(); // 847edc: fstp st(0)
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x7c6830, CV8); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 847ede: call 0x7c6830
        eax = ((((eax & 0xff)) << 24 >> 24)) | 0; // 847ee3: movsx eax, al
        m.w32((esp + 0x34 /*loccc*/) >>> 0, eax); // 847ee6: mov dword ptr [esp + 0x34], eax
        eax = (eax & -256) | (((m.u8((esp + 0x1b /*loce5*/) >>> 0)) & 0xff) << 0); // 847eea: mov al, byte ptr [esp + 0x1b]
        R.fpush(R.m.s32(((esp + 0x34) | 0) >>> 0)); // 847eee: fild dword ptr [esp + 0x34]
        fa = (eax & 0xff); fb = 0x12; fk = 0; // 847ef2: cmp al, 0x12
        R.m.wf64(((esp + 0x34) | 0) >>> 0, R.st[0]); R.fpop(); // 847ef4: fstp qword ptr [esp + 0x34]
        if (((fa) << 24 >> 24) >= ((fb) << 24 >> 24)) { pc = 388; continue; } // 847ef8: jge 0x847f1f
        { pc = 386; continue; }
      case 386: // 847efa
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x847efa, R); }
        R.fpush(R.f64(((esp + 0x34) | 0))); // 847efa: fld qword ptr [esp + 0x34]
        R.fcom(R.st[0], 5.0); R.fpop(); // 847efe: fcomp qword ptr [0x9688a0]
        eax = (eax & -65536) | R.sw(); // 847f04: fnstsw ax
        fr = (((eax >>> 8) & 0xff) & 0x1) & 0xff; fk = 8; // 847f06: test ah, 1
        if (fr === 0) { pc = 388; continue; } // 847f09: je 0x847f1f
        { pc = 387; continue; }
      case 387: // 847f0b
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x847f0b, R); }
        ecx = m.s32((esi + 0x1a) >>> 0); // 847f0b: mov ecx, dword ptr [esi + 0x1a]
        edx = m.s32((ebx + 0x53 /*club.nation*/) >>> 0); // 847f0e: mov edx, dword ptr [ebx + 0x53]
        eax = m.s32((ecx + 0x71) >>> 0); // 847f11: mov eax, dword ptr [ecx + 0x71]
        ecx = m.s32((edx + 0x71 /*nation.continent*/) >>> 0); // 847f14: mov ecx, dword ptr [edx + 0x71]
        fa = eax; fb = ecx; fk = 2; // 847f17: cmp eax, ecx
        if (fa !== fb) { pc = 39; break out; } // 847f19: jne 0x846c70
        { pc = 388; continue; }
      case 388: // 847f1f
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x847f1f, R); }
        R.fpush(R.f64(((esp + 0x34) | 0))); // 847f1f: fld qword ptr [esp + 0x34]
        R.st[0] = R.st[0] * 0.1; // 847f23: fmul qword ptr [0x967880]
        R.fpush(R.f64(((esp + 0x34) | 0))); // 847f29: fld qword ptr [esp + 0x34]
        R.st[0] = R.st[0] * 200.0; // 847f2d: fmul qword ptr [0x96a648]
        R.st[0] = 12000.0 - R.st[0]; // 847f33: fsubr qword ptr [0x96f938]
        R.st[0] = R.f64(((esp + 0x6c) | 0)) / R.st[0]; // 847f39: fdivr qword ptr [esp + 0x6c]
        R.m.wf64(((esp + 0x34) | 0) >>> 0, R.st[0]); R.fpop(); // 847f3d: fstp qword ptr [esp + 0x34]
        R.fcom(R.st[0], R.f64(((esp + 0x34) | 0))); // 847f41: fcom qword ptr [esp + 0x34]
        eax = (eax & -65536) | R.sw(); // 847f45: fnstsw ax
        fr = (((eax >>> 8) & 0xff) & 0x41) & 0xff; fk = 8; // 847f47: test ah, 0x41
        if (fr === 0) { pc = 390; continue; } // 847f4a: je 0x847f52
        { pc = 389; continue; }
      case 389: // 847f4c
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x847f4c, R); }
        R.fpop(); // 847f4c: fstp st(0)
        R.fpush(R.f64(((esp + 0x34) | 0))); // 847f4e: fld qword ptr [esp + 0x34]
        { pc = 390; continue; }
      case 390: // 847f52
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x847f52, R); }
        R.st[0] = R.st[0] + 0.2; // 847f52: fadd qword ptr [0x968918]
        esi = m.s32((ebp + 0x1c /*arg5*/) >>> 0); // 847f58: mov esi, dword ptr [ebp + 0x1c]
        fr = (esi & esi) | 0; fk = 10; // 847f5b: test esi, esi
        R.fpush(R.st[0]); // 847f5d: fld st(0)
        R.st[0] = R.st[0] * R.f64(((esp + 0xc) | 0)); // 847f5f: fmul qword ptr [esp + 0xc]
        R.m.wf64(((esp + 0xc) | 0) >>> 0, R.st[0]); R.fpop(); // 847f63: fstp qword ptr [esp + 0xc]
        if (fr === 0) { pc = 393; continue; } // 847f67: je 0x847f7e
        { pc = 391; continue; }
      case 391: // 847f69
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x847f69, R); }
        R.fcom(R.st[0], 0.6); R.fpop(); // 847f69: fcomp qword ptr [0x968e48]
        eax = (eax & -65536) | R.sw(); // 847f6f: fnstsw ax
        fr = (((eax >>> 8) & 0xff) & 0x1) & 0xff; fk = 8; // 847f71: test ah, 1
        if (fr === 0) { pc = 395; continue; } // 847f74: je 0x847f85
        { pc = 392; continue; }
      case 392: // 847f76
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x847f76, R); }
        m.w32((esi) >>> 0, m.s32((esi) >>> 0) | 0x10000); // 847f76: or dword ptr [esi], 0x10000
        { pc = 395; continue; } // 847f7c: jmp 0x847f85
      case 393: // 847f7e
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x847f7e, R); }
        R.fpop(); // 847f7e: fstp st(0)
        { pc = 395; continue; } // 847f80: jmp 0x847f85
      case 394: // 847f82
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x847f82, R); }
        esi = m.s32((ebp + 0x1c /*arg5*/) >>> 0); // 847f82: mov esi, dword ptr [ebp + 0x1c]
        { pc = 395; continue; }
      case 395: // 847f85
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x847f85, R); }
        edi = m.s32((ebp + 0x8 /*arg0*/) >>> 0); // 847f85: mov edi, dword ptr [ebp + 8]
        eax = m.s32((edi + 0x39 /*staff.club*/) >>> 0); // 847f88: mov eax, dword ptr [edi + 0x39]
        fr = (eax & eax) | 0; fk = 10; // 847f8b: test eax, eax
        if (fr === 0) { pc = 432; continue; } // 847f8d: je 0x848129
        { pc = 396; continue; }
      case 396: // 847f93
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x847f93, R); }
        ecx = m.s32((eax + 0x53 /*club.nation*/) >>> 0); // 847f93: mov ecx, dword ptr [eax + 0x53]
        eax = m.s32((ebx + 0x53 /*club.nation*/) >>> 0); // 847f96: mov eax, dword ptr [ebx + 0x53]
        fa = ecx; fb = eax; fk = 2; // 847f99: cmp ecx, eax
        if (fa !== fb) { pc = 432; continue; } // 847f9b: jne 0x848129
        { pc = 397; continue; }
      case 397: // 847fa1
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x847fa1, R); }
        eax = (eax & -256) | (((m.u8((ebp + 0x14 /*arg3*/) >>> 0)) & 0xff) << 0); // 847fa1: mov al, byte ptr [ebp + 0x14]
        fr = ((eax & 0xff) & (eax & 0xff)) & 0xff; fk = 8; // 847fa4: test al, al
        if (fr === 0) { pc = 485; break out; } // 847fa6: je 0x848498
        { pc = 398; continue; }
      case 398: // 847fac
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x847fac, R); }
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x0); // 847fac: push 0
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edi); // 847fae: push edi
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x544590, CV4); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 847faf: call 0x544590
        esp = ((esp + 0x8) | 0) | 0; // 847fb4: add esp, 8
        fr = (eax & eax) | 0; fk = 10; // 847fb7: test eax, eax
        if (fr === 0) { pc = 410; continue; } // 847fb9: je 0x848004
        { pc = 399; continue; }
      case 399: // 847fbb
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x847fbb, R); }
        fa = m.u8((edi + 0x18 /*staff.age*/) >>> 0); fb = 0x18; fk = 0; // 847fbb: cmp byte ptr [edi + 0x18], 0x18
        if (((fa) << 24 >> 24) >= ((fb) << 24 >> 24)) { pc = 410; continue; } // 847fbf: jge 0x848004
        { pc = 400; continue; }
      case 400: // 847fc1
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x847fc1, R); }
        eax = m.s32((edi + 0x61 /*staff.player*/) >>> 0); // 847fc1: mov eax, dword ptr [edi + 0x61]
        fr = (eax & eax) | 0; fk = 10; // 847fc4: test eax, eax
        if (fr === 0) { pc = 410; continue; } // 847fc6: je 0x848004
        { pc = 401; continue; }
      case 401: // 847fc8
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x847fc8, R); }
        fa = m.u16((eax + 0xb /*player.repHome*/) >>> 0); fb = 0x109a; fk = 1; // 847fc8: cmp word ptr [eax + 0xb], 0x109a
        if (((fa) << 16 >> 16) >= ((fb) << 16 >> 16)) { pc = 410; continue; } // 847fce: jge 0x848004
        { pc = 402; continue; }
      case 402: // 847fd0
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x847fd0, R); }
        fa = m.u8((edi + 0x5b /*staff.professionalism*/) >>> 0); fb = 0xf; fk = 0; // 847fd0: cmp byte ptr [edi + 0x5b], 0xf
        if (((fa) << 24 >> 24) <= ((fb) << 24 >> 24)) { pc = 410; continue; } // 847fd4: jle 0x848004
        { pc = 403; continue; }
      case 403: // 847fd6
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x847fd6, R); }
        fa = m.u8((edi + 0x5a /*staff.pressure*/) >>> 0); fb = 0xa; fk = 0; // 847fd6: cmp byte ptr [edi + 0x5a], 0xa
        if (((fa) << 24 >> 24) <= ((fb) << 24 >> 24)) { pc = 410; continue; } // 847fda: jle 0x848004
        { pc = 404; continue; }
      case 404: // 847fdc
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x847fdc, R); }
        eax = m.s32((esp + 0x3c /*locc4*/) >>> 0); // 847fdc: mov eax, dword ptr [esp + 0x3c]
        fr = (eax & eax) | 0; fk = 10; // 847fe0: test eax, eax
        if (fr === 0) { pc = 410; continue; } // 847fe2: je 0x848004
        { pc = 405; continue; }
      case 405: // 847fe4
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x847fe4, R); }
        eax = (eax & -256) | (((m.u8((esp + 0x1a /*loce6*/) >>> 0)) & 0xff) << 0); // 847fe4: mov al, byte ptr [esp + 0x1a]
        fa = (eax & 0xff); fb = 0x4; fk = 0; // 847fe8: cmp al, 4
        if (fa === fb) { pc = 410; continue; } // 847fea: je 0x848004
        { pc = 406; continue; }
      case 406: // 847fec
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x847fec, R); }
        fa = (eax & 0xff); fb = 0x1; fk = 0; // 847fec: cmp al, 1
        if (fa === fb) { pc = 410; continue; } // 847fee: je 0x848004
        { pc = 407; continue; }
      case 407: // 847ff0
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x847ff0, R); }
        fa = (eax & 0xff); fb = 0x2; fk = 0; // 847ff0: cmp al, 2
        if (fa === fb) { pc = 410; continue; } // 847ff2: je 0x848004
        { pc = 408; continue; }
      case 408: // 847ff4
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x847ff4, R); }
        fa = (eax & 0xff); fb = 0x3; fk = 0; // 847ff4: cmp al, 3
        if (fa === fb) { pc = 410; continue; } // 847ff6: je 0x848004
        { pc = 409; continue; }
      case 409: // 847ff8
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x847ff8, R); }
        R.fpush(R.f64(((esp + 0xc) | 0))); // 847ff8: fld qword ptr [esp + 0xc]
        R.st[0] = R.st[0] * 2.5; // 847ffc: fmul qword ptr [0x968e18]
        { pc = 411; continue; } // 848002: jmp 0x848008
      case 410: // 848004
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x848004, R); }
        R.fpush(R.f64(((esp + 0xc) | 0))); // 848004: fld qword ptr [esp + 0xc]
        { pc = 411; continue; }
      case 411: // 848008
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x848008, R); }
        edx = m.s32((esp + 0x30 /*locd0*/) >>> 0); // 848008: mov edx, dword ptr [esp + 0x30]
        fr = (edx & edx) | 0; fk = 10; // 84800c: test edx, edx
        if (fr === 0) { pc = 418; continue; } // 84800e: je 0x848041
        { pc = 412; continue; }
      case 412: // 848010
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x848010, R); }
        eax = m.s32((ebx + 0x53 /*club.nation*/) >>> 0); // 848010: mov eax, dword ptr [ebx + 0x53]
        fr = (eax & eax) | 0; fk = 10; // 848013: test eax, eax
        if (fr === 0) { pc = 418; continue; } // 848015: je 0x848041
        { pc = 413; continue; }
      case 413: // 848017
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x848017, R); }
        eax = m.s32((eax /*nation.id*/) >>> 0); // 848017: mov eax, dword ptr [eax]
        ecx = m.s32(0x9cf360); // 848019: mov ecx, dword ptr [0x9cf360]
        fa = eax; fb = ecx; fk = 2; // 84801f: cmp eax, ecx
        if (fa !== fb) { pc = 418; continue; } // 848021: jne 0x848041
        { pc = 414; continue; }
      case 414: // 848023
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x848023, R); }
        fa = m.u8((edi + 0x18 /*staff.age*/) >>> 0); fb = 0x18; fk = 0; // 848023: cmp byte ptr [edi + 0x18], 0x18
        if (((fa) << 24 >> 24) >= ((fb) << 24 >> 24)) { pc = 418; continue; } // 848027: jge 0x848041
        { pc = 415; continue; }
      case 415: // 848029
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x848029, R); }
        eax = m.s32((edx + 0x57) >>> 0); // 848029: mov eax, dword ptr [edx + 0x57]
        fr = (eax & eax) | 0; fk = 10; // 84802c: test eax, eax
        if (fr === 0) { pc = 418; continue; } // 84802e: je 0x848041
        { pc = 416; continue; }
      case 416: // 848030
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x848030, R); }
        ecx = m.s32((eax) >>> 0); // 848030: mov ecx, dword ptr [eax]
        eax = m.s32(0x9cf570); // 848032: mov eax, dword ptr [0x9cf570]
        fa = ecx; fb = eax; fk = 2; // 848037: cmp ecx, eax
        if (fa !== fb) { pc = 418; continue; } // 848039: jne 0x848041
        { pc = 417; continue; }
      case 417: // 84803b
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x84803b, R); }
        R.st[0] = R.st[0] * 3.0; // 84803b: fmul qword ptr [0x968930]
        { pc = 418; continue; }
      case 418: // 848041
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x848041, R); }
        fr = (ebx & ebx) | 0; fk = 10; // 848041: test ebx, ebx
        if (fr === 0) { pc = 449; continue; } // 848043: je 0x84822a
        { pc = 419; continue; }
      case 419: // 848049
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x848049, R); }
        eax = m.s32((ebx + 0x69 /*club.stadium*/) >>> 0); // 848049: mov eax, dword ptr [ebx + 0x69]
        fr = (eax & eax) | 0; fk = 10; // 84804c: test eax, eax
        if (fr === 0) { pc = 449; continue; } // 84804e: je 0x84822a
        { pc = 420; continue; }
      case 420: // 848054
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x848054, R); }
        ecx = m.s32((eax + 0x38 /*stadium.city*/) >>> 0); // 848054: mov ecx, dword ptr [eax + 0x38]
        fr = (ecx & ecx) | 0; fk = 10; // 848057: test ecx, ecx
        if (fr === 0) { pc = 449; continue; } // 848059: je 0x84822a
        { pc = 421; continue; }
      case 421: // 84805f
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x84805f, R); }
        fr = (edx & edx) | 0; fk = 10; // 84805f: test edx, edx
        if (fr === 0) { pc = 449; continue; } // 848061: je 0x84822a
        { pc = 422; continue; }
      case 422: // 848067
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x848067, R); }
        eax = m.s32((edx + 0x69) >>> 0); // 848067: mov eax, dword ptr [edx + 0x69]
        fr = (eax & eax) | 0; fk = 10; // 84806a: test eax, eax
        if (fr === 0) { pc = 449; continue; } // 84806c: je 0x84822a
        { pc = 423; continue; }
      case 423: // 848072
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x848072, R); }
        eax = m.s32((eax + 0x38) >>> 0); // 848072: mov eax, dword ptr [eax + 0x38]
        fr = (eax & eax) | 0; fk = 10; // 848075: test eax, eax
        if (fr === 0) { pc = 449; continue; } // 848077: je 0x84822a
        { pc = 424; continue; }
      case 424: // 84807d
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x84807d, R); }
        R.fpush(R.f64(((ecx + 0x2b) | 0))); // 84807d: fld qword ptr [ecx + 0x2b]
        R.st[0] = R.st[0] - R.f64(((eax + 0x2b) | 0)); // 848080: fsub qword ptr [eax + 0x2b]
        R.fpush(R.f64(((ecx + 0x23) | 0))); // 848083: fld qword ptr [ecx + 0x23]
        R.st[0] = R.st[0] - R.f64(((eax + 0x23) | 0)); // 848086: fsub qword ptr [eax + 0x23]
        R.fpush(R.st[0]); // 848089: fld st(0)
        R.st[0] = R.st[0] * R.st[1]; // 84808b: fmul st(1)
        R.fpush(R.st[2]); // 84808d: fld st(2)
        R.st[0] = R.st[0] * R.st[3]; // 84808f: fmul st(3)
        R.st[1] = R.st[1] + R.st[0]; R.fpop(); // 848091: faddp st(1)
        R.st[0] = Math.sqrt(R.st[0]); // 848093: fsqrt
        R.st[0] = R.st[0] * 55.0; // 848095: fmul qword ptr [0x96d1b8]
        R.st[2] = R.st[0]; R.fpop(); // 84809b: fstp st(2)
        R.fpop(); // 84809d: fstp st(0)
        R.fcom(R.st[0], 40.0); // 84809f: fcom qword ptr [0x968e30]
        eax = (eax & -65536) | R.sw(); // 8480a5: fnstsw ax
        fr = (((eax >>> 8) & 0xff) & 0x1) & 0xff; fk = 8; // 8480a7: test ah, 1
        if (fr === 0) { pc = 427; continue; } // 8480aa: je 0x8480cb
        { pc = 425; continue; }
      case 425: // 8480ac
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8480ac, R); }
        R.fpop(); // 8480ac: fstp st(0)
        R.st[0] = R.st[0] * 2.9; // 8480ae: fmul qword ptr [0x96f978]
        fr = (esi & esi) | 0; fk = 10; // 8480b4: test esi, esi
        R.m.wf64(((esp + 0xc) | 0) >>> 0, R.st[0]); R.fpop(); // 8480b6: fstp qword ptr [esp + 0xc]
        if (fr === 0) { pc = 495; break out; } // 8480ba: je 0x848532
        { pc = 426; continue; }
      case 426: // 8480c0
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8480c0, R); }
        m.w32((esi) >>> 0, m.s32((esi) >>> 0) | 0x20000); // 8480c0: or dword ptr [esi], 0x20000
        { pc = 495; break out; } // 8480c6: jmp 0x848532
      case 427: // 8480cb
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8480cb, R); }
        R.fcom(R.st[0], 80.0); // 8480cb: fcom qword ptr [0x96d6e0]
        eax = (eax & -65536) | R.sw(); // 8480d1: fnstsw ax
        fr = (((eax >>> 8) & 0xff) & 0x1) & 0xff; fk = 8; // 8480d3: test ah, 1
        if (fr === 0) { pc = 431; continue; } // 8480d6: je 0x848118
        { pc = 428; continue; }
      case 428: // 8480d8
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8480d8, R); }
        R.st[0] = R.st[0] * 0.04; // 8480d8: fmul qword ptr [0x968a90]
        fr = (esi & esi) | 0; fk = 10; // 8480de: test esi, esi
        R.st[0] = 4.5 - R.st[0]; // 8480e0: fsubr qword ptr [0x96afa0]
        R.m.wf64(((esp + 0x44) | 0) >>> 0, R.st[0]); // 8480e6: fst qword ptr [esp + 0x44]
        R.st[0] = R.st[0] * R.st[1]; // 8480ea: fmul st(1)
        R.m.wf64(((esp + 0xc) | 0) >>> 0, R.st[0]); R.fpop(); // 8480ec: fstp qword ptr [esp + 0xc]
        R.fpop(); // 8480f0: fstp st(0)
        if (fr === 0) { pc = 495; break out; } // 8480f2: je 0x848532
        { pc = 429; continue; }
      case 429: // 8480f8
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8480f8, R); }
        R.fpush(R.f64(((esp + 0x44) | 0))); // 8480f8: fld qword ptr [esp + 0x44]
        R.fcom(R.st[0], 1.6); R.fpop(); // 8480fc: fcomp qword ptr [0x969018]
        eax = (eax & -65536) | R.sw(); // 848102: fnstsw ax
        fr = (((eax >>> 8) & 0xff) & 0x41) & 0xff; fk = 8; // 848104: test ah, 0x41
        if (fr !== 0) { pc = 495; break out; } // 848107: jne 0x848532
        { pc = 430; continue; }
      case 430: // 84810d
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x84810d, R); }
        m.w32((esi) >>> 0, m.s32((esi) >>> 0) | 0x20000); // 84810d: or dword ptr [esi], 0x20000
        { pc = 495; break out; } // 848113: jmp 0x848532
      case 431: // 848118
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x848118, R); }
        R.fpop(); // 848118: fstp st(0)
        R.st[0] = R.st[0] * 1.3; // 84811a: fmul qword ptr [0x968de8]
        R.m.wf64(((esp + 0xc) | 0) >>> 0, R.st[0]); R.fpop(); // 848120: fstp qword ptr [esp + 0xc]
        { pc = 495; break out; } // 848124: jmp 0x848532
      case 432: // 848129
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x848129, R); }
        eax = m.s32((ebx + 0x53 /*club.nation*/) >>> 0); // 848129: mov eax, dword ptr [ebx + 0x53]
        fr = (eax & eax) | 0; fk = 10; // 84812c: test eax, eax
        if (fr === 0) { pc = 450; continue; } // 84812e: je 0x848239
        { pc = 433; continue; }
      case 433: // 848134
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x848134, R); }
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x1); // 848134: push 1
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 848136: push eax
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edi); // 848137: push edi
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x53d980, CV3); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 848138: call 0x53d980
        esp = ((esp + 0xc) | 0) | 0; // 84813d: add esp, 0xc
        fr = (eax & eax) | 0; fk = 10; // 848140: test eax, eax
        if (fr !== 0) { pc = 450; continue; } // 848142: jne 0x848239
        { pc = 434; continue; }
      case 434: // 848148
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x848148, R); }
        eax = (eax & -256) | (((m.u8((ebp + 0x14 /*arg3*/) >>> 0)) & 0xff) << 0); // 848148: mov al, byte ptr [ebp + 0x14]
        fr = ((eax & 0xff) & (eax & 0xff)) & 0xff; fk = 8; // 84814b: test al, al
        if (fr === 0) { pc = 485; break out; } // 84814d: je 0x848498
        { pc = 435; continue; }
      case 435: // 848153
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x848153, R); }
        edx = m.s32((esp + 0x30 /*locd0*/) >>> 0); // 848153: mov edx, dword ptr [esp + 0x30]
        fr = (edx & edx) | 0; fk = 10; // 848157: test edx, edx
        if (fr === 0) { pc = 495; break out; } // 848159: je 0x848532
        { pc = 436; continue; }
      case 436: // 84815f
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x84815f, R); }
        eax = m.s32((ebx + 0x69 /*club.stadium*/) >>> 0); // 84815f: mov eax, dword ptr [ebx + 0x69]
        fr = (eax & eax) | 0; fk = 10; // 848162: test eax, eax
        if (fr === 0) { pc = 448; continue; } // 848164: je 0x848226
        { pc = 437; continue; }
      case 437: // 84816a
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x84816a, R); }
        ecx = m.s32((eax + 0x38 /*stadium.city*/) >>> 0); // 84816a: mov ecx, dword ptr [eax + 0x38]
        fr = (ecx & ecx) | 0; fk = 10; // 84816d: test ecx, ecx
        if (fr === 0) { pc = 448; continue; } // 84816f: je 0x848226
        { pc = 438; continue; }
      case 438: // 848175
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x848175, R); }
        eax = m.s32((edx + 0x69) >>> 0); // 848175: mov eax, dword ptr [edx + 0x69]
        fr = (eax & eax) | 0; fk = 10; // 848178: test eax, eax
        if (fr === 0) { pc = 448; continue; } // 84817a: je 0x848226
        { pc = 439; continue; }
      case 439: // 848180
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x848180, R); }
        eax = m.s32((eax + 0x38) >>> 0); // 848180: mov eax, dword ptr [eax + 0x38]
        fr = (eax & eax) | 0; fk = 10; // 848183: test eax, eax
        if (fr === 0) { pc = 448; continue; } // 848185: je 0x848226
        { pc = 440; continue; }
      case 440: // 84818b
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x84818b, R); }
        R.fpush(R.f64(((ecx + 0x2b) | 0))); // 84818b: fld qword ptr [ecx + 0x2b]
        R.st[0] = R.st[0] - R.f64(((eax + 0x2b) | 0)); // 84818e: fsub qword ptr [eax + 0x2b]
        R.fpush(R.f64(((ecx + 0x23) | 0))); // 848191: fld qword ptr [ecx + 0x23]
        R.st[0] = R.st[0] - R.f64(((eax + 0x23) | 0)); // 848194: fsub qword ptr [eax + 0x23]
        R.fpush(R.st[0]); // 848197: fld st(0)
        R.st[0] = R.st[0] * R.st[1]; // 848199: fmul st(1)
        R.fpush(R.st[2]); // 84819b: fld st(2)
        R.st[0] = R.st[0] * R.st[3]; // 84819d: fmul st(3)
        R.st[1] = R.st[1] + R.st[0]; R.fpop(); // 84819f: faddp st(1)
        R.st[0] = Math.sqrt(R.st[0]); // 8481a1: fsqrt
        R.st[0] = R.st[0] * 55.0; // 8481a3: fmul qword ptr [0x96d1b8]
        R.st[2] = R.st[0]; R.fpop(); // 8481a9: fstp st(2)
        R.fpop(); // 8481ab: fstp st(0)
        R.fcom(R.st[0], 40.0); // 8481ad: fcom qword ptr [0x968e30]
        eax = (eax & -65536) | R.sw(); // 8481b3: fnstsw ax
        fr = (((eax >>> 8) & 0xff) & 0x1) & 0xff; fk = 8; // 8481b5: test ah, 1
        if (fr === 0) { pc = 443; continue; } // 8481b8: je 0x8481dd
        { pc = 441; continue; }
      case 441: // 8481ba
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8481ba, R); }
        R.fpop(); // 8481ba: fstp st(0)
        R.fpush(R.f64(((esp + 0xc) | 0))); // 8481bc: fld qword ptr [esp + 0xc]
        R.st[0] = R.st[0] * 2.9; // 8481c0: fmul qword ptr [0x96f978]
        fr = (esi & esi) | 0; fk = 10; // 8481c6: test esi, esi
        R.m.wf64(((esp + 0xc) | 0) >>> 0, R.st[0]); R.fpop(); // 8481c8: fstp qword ptr [esp + 0xc]
        if (fr === 0) { pc = 495; break out; } // 8481cc: je 0x848532
        { pc = 442; continue; }
      case 442: // 8481d2
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8481d2, R); }
        m.w32((esi) >>> 0, m.s32((esi) >>> 0) | 0x20000); // 8481d2: or dword ptr [esi], 0x20000
        { pc = 495; break out; } // 8481d8: jmp 0x848532
      case 443: // 8481dd
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8481dd, R); }
        R.fcom(R.st[0], 80.0); // 8481dd: fcom qword ptr [0x96d6e0]
        eax = (eax & -65536) | R.sw(); // 8481e3: fnstsw ax
        fr = (((eax >>> 8) & 0xff) & 0x1) & 0xff; fk = 8; // 8481e5: test ah, 1
        if (fr === 0) { pc = 447; continue; } // 8481e8: je 0x848224
        { pc = 444; continue; }
      case 444: // 8481ea
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8481ea, R); }
        R.st[0] = R.st[0] * 0.04; // 8481ea: fmul qword ptr [0x968a90]
        fr = (esi & esi) | 0; fk = 10; // 8481f0: test esi, esi
        R.st[0] = 4.5 - R.st[0]; // 8481f2: fsubr qword ptr [0x96afa0]
        R.fpush(R.st[0]); // 8481f8: fld st(0)
        R.st[0] = R.st[0] * R.f64(((esp + 0xc) | 0)); // 8481fa: fmul qword ptr [esp + 0xc]
        R.m.wf64(((esp + 0xc) | 0) >>> 0, R.st[0]); R.fpop(); // 8481fe: fstp qword ptr [esp + 0xc]
        if (fr === 0) { pc = 494; break out; } // 848202: je 0x848530
        { pc = 445; continue; }
      case 445: // 848208
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x848208, R); }
        R.fcom(R.st[0], 1.6); R.fpop(); // 848208: fcomp qword ptr [0x969018]
        eax = (eax & -65536) | R.sw(); // 84820e: fnstsw ax
        fr = (((eax >>> 8) & 0xff) & 0x41) & 0xff; fk = 8; // 848210: test ah, 0x41
        if (fr !== 0) { pc = 495; break out; } // 848213: jne 0x848532
        { pc = 446; continue; }
      case 446: // 848219
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x848219, R); }
        m.w32((esi) >>> 0, m.s32((esi) >>> 0) | 0x20000); // 848219: or dword ptr [esi], 0x20000
        { pc = 495; break out; } // 84821f: jmp 0x848532
      case 447: // 848224
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x848224, R); }
        R.fpop(); // 848224: fstp st(0)
        { pc = 448; continue; }
      case 448: // 848226
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x848226, R); }
        R.fpush(R.f64(((esp + 0xc) | 0))); // 848226: fld qword ptr [esp + 0xc]
        { pc = 449; continue; }
      case 449: // 84822a
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x84822a, R); }
        R.st[0] = R.st[0] * 1.3; // 84822a: fmul qword ptr [0x968de8]
        R.m.wf64(((esp + 0xc) | 0) >>> 0, R.st[0]); R.fpop(); // 848230: fstp qword ptr [esp + 0xc]
        { pc = 495; break out; } // 848234: jmp 0x848532
      case 450: // 848239
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x848239, R); }
        eax = m.s32((ebx + 0xcf /*club.manager*/) >>> 0); // 848239: mov eax, dword ptr [ebx + 0xcf]
        fr = (eax & eax) | 0; fk = 10; // 84823f: test eax, eax
        if (fr === 0) { pc = 468; continue; } // 848241: je 0x848376
        { pc = 451; continue; }
      case 451: // 848247
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x848247, R); }
        eax = m.s32((eax + 0x1a /*staff.nation*/) >>> 0); // 848247: mov eax, dword ptr [eax + 0x1a]
        fr = (eax & eax) | 0; fk = 10; // 84824a: test eax, eax
        if (fr === 0) { pc = 468; continue; } // 84824c: je 0x848376
        { pc = 452; continue; }
      case 452: // 848252
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x848252, R); }
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x1); // 848252: push 1
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 848254: push eax
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edi); // 848255: push edi
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x53d980, CV3); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 848256: call 0x53d980
        esp = ((esp + 0xc) | 0) | 0; // 84825b: add esp, 0xc
        fr = (eax & eax) | 0; fk = 10; // 84825e: test eax, eax
        if (fr !== 0) { pc = 468; continue; } // 848260: jne 0x848376
        { pc = 453; continue; }
      case 453: // 848266
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x848266, R); }
        eax = m.s32((ebx + 0x53 /*club.nation*/) >>> 0); // 848266: mov eax, dword ptr [ebx + 0x53]
        fr = (eax & eax) | 0; fk = 10; // 848269: test eax, eax
        if (fr === 0) { pc = 456; continue; } // 84826b: je 0x848286
        { pc = 454; continue; }
      case 454: // 84826d
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x84826d, R); }
        edx = m.s32((eax /*nation.id*/) >>> 0); // 84826d: mov edx, dword ptr [eax]
        eax = m.s32(0x9cf314); // 84826f: mov eax, dword ptr [0x9cf314]
        fa = edx; fb = eax; fk = 2; // 848274: cmp edx, eax
        if (fa !== fb) { pc = 456; continue; } // 848276: jne 0x848286
        { pc = 455; continue; }
      case 455: // 848278
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x848278, R); }
        R.fpush(R.f64(((esp + 0xc) | 0))); // 848278: fld qword ptr [esp + 0xc]
        R.st[0] = R.st[0] * 0.75; // 84827c: fmul qword ptr [0x969040]
        R.m.wf64(((esp + 0xc) | 0) >>> 0, R.st[0]); R.fpop(); // 848282: fstp qword ptr [esp + 0xc]
        { pc = 456; continue; }
      case 456: // 848286
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x848286, R); }
        eax = (eax & -256) | (((m.u8((ebp + 0x14 /*arg3*/) >>> 0)) & 0xff) << 0); // 848286: mov al, byte ptr [ebp + 0x14]
        fr = ((eax & 0xff) & (eax & 0xff)) & 0xff; fk = 8; // 848289: test al, al
        if (fr === 0) { pc = 458; continue; } // 84828b: je 0x84829c
        { pc = 457; continue; }
      case 457: // 84828d
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x84828d, R); }
        R.fpush(R.f64(((esp + 0xc) | 0))); // 84828d: fld qword ptr [esp + 0xc]
        R.st[0] = R.st[0] * 0.45; // 848291: fmul qword ptr [0x96a6a8]
        { pc = 473; continue; } // 848297: jmp 0x8483a7
      case 458: // 84829c
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x84829c, R); }
        eax = m.s32((esp + 0x44 /*locbc*/) >>> 0); // 84829c: mov eax, dword ptr [esp + 0x44]
        eax = ((eax + -2) | 0) | 0; // 8482a0: add eax, -2
        fa = eax; fb = 0x4; fk = 2; // 8482a3: cmp eax, 4
        if ((fa >>> 0) > (fb >>> 0)) { pc = 485; break out; } // 8482a6: ja 0x848498
        { pc = 459; continue; }
      case 459: // 8482ac
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8482ac, R); }
        pc = JT_8482ac[eax >>> 0]; if (!(pc >= 0) || PCH[pc] !== 3) break out; continue; // 8482ac: jmp dword ptr [eax*4 + 0x849c90]
      case 460: // 8482b3
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8482b3, R); }
        R.fpush(R.f64(((esp + 0xc) | 0))); // 8482b3: fld qword ptr [esp + 0xc]
        R.st[0] = R.st[0] * 0.5; // 8482b7: fmul qword ptr [0x968968]
        fr = (esi & esi) | 0; fk = 10; // 8482bd: test esi, esi
        R.m.wf64(((esp + 0xc) | 0) >>> 0, R.st[0]); R.fpop(); // 8482bf: fstp qword ptr [esp + 0xc]
        if (fr === 0) { pc = 485; break out; } // 8482c3: je 0x848498
        { pc = 461; continue; }
      case 461: // 8482c9
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8482c9, R); }
        { pc = 484; break out; } // 8482c9: jmp 0x848492
      case 462: // 8482ce
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8482ce, R); }
        R.fpush(R.f64(((esp + 0xc) | 0))); // 8482ce: fld qword ptr [esp + 0xc]
        R.st[0] = R.st[0] * 0.4; // 8482d2: fmul qword ptr [0x968e00]
        fr = (esi & esi) | 0; fk = 10; // 8482d8: test esi, esi
        R.m.wf64(((esp + 0xc) | 0) >>> 0, R.st[0]); R.fpop(); // 8482da: fstp qword ptr [esp + 0xc]
        if (fr === 0) { pc = 485; break out; } // 8482de: je 0x848498
        { pc = 463; continue; }
      case 463: // 8482e4
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8482e4, R); }
        { pc = 484; break out; } // 8482e4: jmp 0x848492
      case 464: // 8482e9
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8482e9, R); }
        ecx = (((m.u8((edi + 0x56 /*staff+0x56*/) >>> 0)) << 24 >> 24)) | 0; // 8482e9: movsx ecx, byte ptr [edi + 0x56]
        edx = (((m.u8((edi + 0x57) >>> 0)) << 24 >> 24)) | 0; // 8482ed: movsx edx, byte ptr [edi + 0x57]
        m.w32((esp + 0x44 /*locbc*/) >>> 0, ecx); // 8482f1: mov dword ptr [esp + 0x44], ecx
        R.fpush(R.m.s32(((esp + 0x44) | 0) >>> 0)); // 8482f5: fild dword ptr [esp + 0x44]
        m.w32((esp + 0x44 /*locbc*/) >>> 0, edx); // 8482f9: mov dword ptr [esp + 0x44], edx
        R.st[0] = R.st[0] * 0.005; // 8482fd: fmul qword ptr [0x968ef0]
        R.fpush(R.m.s32(((esp + 0x44) | 0) >>> 0)); // 848303: fild dword ptr [esp + 0x44]
        R.st[0] = R.st[0] * 0.02; // 848307: fmul qword ptr [0x968a98]
        R.st[1] = R.st[1] + R.st[0]; R.fpop(); // 84830d: faddp st(1)
        R.st[0] = R.st[0] + 0.8; // 84830f: fadd qword ptr [0x9689b0]
        R.st[0] = R.st[0] * R.f64(((esp + 0xc) | 0)); // 848315: fmul qword ptr [esp + 0xc]
        R.m.wf64(((esp + 0xc) | 0) >>> 0, R.st[0]); R.fpop(); // 848319: fstp qword ptr [esp + 0xc]
        { pc = 485; break out; } // 84831d: jmp 0x848498
      case 465: // 848322
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x848322, R); }
        eax = (((m.u8((edi + 0x56 /*staff+0x56*/) >>> 0)) << 24 >> 24)) | 0; // 848322: movsx eax, byte ptr [edi + 0x56]
        ecx = (((m.u8((edi + 0x57) >>> 0)) << 24 >> 24)) | 0; // 848326: movsx ecx, byte ptr [edi + 0x57]
        m.w32((esp + 0x44 /*locbc*/) >>> 0, eax); // 84832a: mov dword ptr [esp + 0x44], eax
        R.fpush(R.m.s32(((esp + 0x44) | 0) >>> 0)); // 84832e: fild dword ptr [esp + 0x44]
        m.w32((esp + 0x44 /*locbc*/) >>> 0, ecx); // 848332: mov dword ptr [esp + 0x44], ecx
        R.st[0] = R.st[0] * 0.005; // 848336: fmul qword ptr [0x968ef0]
        R.fpush(R.m.s32(((esp + 0x44) | 0) >>> 0)); // 84833c: fild dword ptr [esp + 0x44]
        R.st[0] = R.st[0] * 0.02; // 848340: fmul qword ptr [0x968a98]
        R.st[1] = R.st[1] + R.st[0]; R.fpop(); // 848346: faddp st(1)
        R.st[0] = R.st[0] + 0.7; // 848348: fadd qword ptr [0x968e40]
        R.st[0] = R.st[0] * R.f64(((esp + 0xc) | 0)); // 84834e: fmul qword ptr [esp + 0xc]
        R.m.wf64(((esp + 0xc) | 0) >>> 0, R.st[0]); R.fpop(); // 848352: fstp qword ptr [esp + 0xc]
        { pc = 485; break out; } // 848356: jmp 0x848498
      case 466: // 84835b
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x84835b, R); }
        R.fpush(R.f64(((esp + 0xc) | 0))); // 84835b: fld qword ptr [esp + 0xc]
        R.st[0] = R.st[0] * 0.2; // 84835f: fmul qword ptr [0x968918]
        fr = (esi & esi) | 0; fk = 10; // 848365: test esi, esi
        R.m.wf64(((esp + 0xc) | 0) >>> 0, R.st[0]); R.fpop(); // 848367: fstp qword ptr [esp + 0xc]
        if (fr === 0) { pc = 485; break out; } // 84836b: je 0x848498
        { pc = 467; continue; }
      case 467: // 848371
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x848371, R); }
        { pc = 484; break out; } // 848371: jmp 0x848492
      case 468: // 848376
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x848376, R); }
        eax = m.s32((ebx + 0x53 /*club.nation*/) >>> 0); // 848376: mov eax, dword ptr [ebx + 0x53]
        fr = (eax & eax) | 0; fk = 10; // 848379: test eax, eax
        if (fr === 0) { pc = 471; continue; } // 84837b: je 0x848396
        { pc = 469; continue; }
      case 469: // 84837d
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x84837d, R); }
        edx = m.s32((eax /*nation.id*/) >>> 0); // 84837d: mov edx, dword ptr [eax]
        eax = m.s32(0x9cf314); // 84837f: mov eax, dword ptr [0x9cf314]
        fa = edx; fb = eax; fk = 2; // 848384: cmp edx, eax
        if (fa !== fb) { pc = 471; continue; } // 848386: jne 0x848396
        { pc = 470; continue; }
      case 470: // 848388
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x848388, R); }
        R.fpush(R.f64(((esp + 0xc) | 0))); // 848388: fld qword ptr [esp + 0xc]
        R.st[0] = R.st[0] * 0.75; // 84838c: fmul qword ptr [0x969040]
        R.m.wf64(((esp + 0xc) | 0) >>> 0, R.st[0]); R.fpop(); // 848392: fstp qword ptr [esp + 0xc]
        { pc = 471; continue; }
      case 471: // 848396
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x848396, R); }
        eax = (eax & -256) | (((m.u8((ebp + 0x14 /*arg3*/) >>> 0)) & 0xff) << 0); // 848396: mov al, byte ptr [ebp + 0x14]
        fr = ((eax & 0xff) & (eax & 0xff)) & 0xff; fk = 8; // 848399: test al, al
        if (fr === 0) { pc = 475; break out; } // 84839b: je 0x8483be
        { pc = 472; continue; }
      case 472: // 84839d
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x84839d, R); }
        R.fpush(R.f64(((esp + 0xc) | 0))); // 84839d: fld qword ptr [esp + 0xc]
        R.st[0] = R.st[0] * 0.08; // 8483a1: fmul qword ptr [0x968920]
        { pc = 473; continue; }
      case 473: // 8483a7
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8483a7, R); }
        R.m.wf64(((esp + 0xc) | 0) >>> 0, R.st[0]); R.fpop(); // 8483a7: fstp qword ptr [esp + 0xc]
        fr = (esi & esi) | 0; fk = 10; // 8483ab: test esi, esi
        if (fr === 0) { pc = 495; break out; } // 8483ad: je 0x848532
        { pc = 474; break out; }
      default: throw new Error(`f_846920: blok ${pc}`);
    }
  }
  R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.lk = fk; R.la = fa; R.lb = fb; R.lr = fr;
  return pc;
}
function f_846920_4(R: X86, pc: number): number {
  const m = R.m;
  let eax = R.eax, ebx = R.ebx, ecx = R.ecx, edx = R.edx, esi = R.esi, edi = R.edi, ebp = R.ebp, esp = R.esp;
  let fk = R.lk, fa = R.la, fb = R.lb, fr = R.lr;
  out: for (;;) {
    switch (pc) {
      case 474: // 8483b3
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8483b3, R); }
        m.w32((esi) >>> 0, m.s32((esi) >>> 0) | 0x40000); // 8483b3: or dword ptr [esi], 0x40000
        { pc = 495; continue; } // 8483b9: jmp 0x848532
      case 475: // 8483be
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8483be, R); }
        eax = m.s32((esp + 0x44 /*locbc*/) >>> 0); // 8483be: mov eax, dword ptr [esp + 0x44]
        eax = ((eax + -2) | 0) | 0; // 8483c2: add eax, -2
        fa = eax; fb = 0x4; fk = 2; // 8483c5: cmp eax, 4
        if ((fa >>> 0) > (fb >>> 0)) { pc = 485; continue; } // 8483c8: ja 0x848498
        { pc = 476; continue; }
      case 476: // 8483ce
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8483ce, R); }
        pc = JT_8483ce[eax >>> 0]; if (!(pc >= 0) || PCH[pc] !== 4) break out; continue; // 8483ce: jmp dword ptr [eax*4 + 0x849ca4]
      case 477: // 8483d5
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8483d5, R); }
        ecx = (((m.u8((edi + 0x56 /*staff+0x56*/) >>> 0)) << 24 >> 24)) | 0; // 8483d5: movsx ecx, byte ptr [edi + 0x56]
        edx = (((m.u8((edi + 0x57) >>> 0)) << 24 >> 24)) | 0; // 8483d9: movsx edx, byte ptr [edi + 0x57]
        m.w32((esp + 0x44 /*locbc*/) >>> 0, ecx); // 8483dd: mov dword ptr [esp + 0x44], ecx
        R.fpush(R.m.s32(((esp + 0x44) | 0) >>> 0)); // 8483e1: fild dword ptr [esp + 0x44]
        m.w32((esp + 0x44 /*locbc*/) >>> 0, edx); // 8483e5: mov dword ptr [esp + 0x44], edx
        R.fpush(R.m.s32(((esp + 0x44) | 0) >>> 0)); // 8483e9: fild dword ptr [esp + 0x44]
        R.st[1] = R.st[1] + R.st[0]; R.fpop(); // 8483ed: faddp st(1)
        R.st[0] = R.st[0] * 0.01; // 8483ef: fmul qword ptr [0x967898]
        R.st[0] = R.st[0] + 0.7; // 8483f5: fadd qword ptr [0x968e40]
        R.st[0] = R.st[0] * R.f64(((esp + 0xc) | 0)); // 8483fb: fmul qword ptr [esp + 0xc]
        R.m.wf64(((esp + 0xc) | 0) >>> 0, R.st[0]); R.fpop(); // 8483ff: fstp qword ptr [esp + 0xc]
        { pc = 485; continue; } // 848403: jmp 0x848498
      case 478: // 848408
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x848408, R); }
        R.fpush(R.f64(((esp + 0xc) | 0))); // 848408: fld qword ptr [esp + 0xc]
        R.st[0] = R.st[0] * 0.25; // 84840c: fmul qword ptr [0x9689e0]
        fr = (esi & esi) | 0; fk = 10; // 848412: test esi, esi
        R.m.wf64(((esp + 0xc) | 0) >>> 0, R.st[0]); R.fpop(); // 848414: fstp qword ptr [esp + 0xc]
        if (fr === 0) { pc = 485; continue; } // 848418: je 0x848498
        { pc = 479; continue; }
      case 479: // 84841a
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x84841a, R); }
        { pc = 484; continue; } // 84841a: jmp 0x848492
      case 480: // 84841c
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x84841c, R); }
        eax = (((m.u8((edi + 0x56 /*staff+0x56*/) >>> 0)) << 24 >> 24)) | 0; // 84841c: movsx eax, byte ptr [edi + 0x56]
        ecx = (((m.u8((edi + 0x57) >>> 0)) << 24 >> 24)) | 0; // 848420: movsx ecx, byte ptr [edi + 0x57]
        m.w32((esp + 0x44 /*locbc*/) >>> 0, eax); // 848424: mov dword ptr [esp + 0x44], eax
        R.fpush(R.m.s32(((esp + 0x44) | 0) >>> 0)); // 848428: fild dword ptr [esp + 0x44]
        m.w32((esp + 0x44 /*locbc*/) >>> 0, ecx); // 84842c: mov dword ptr [esp + 0x44], ecx
        R.fpush(R.m.s32(((esp + 0x44) | 0) >>> 0)); // 848430: fild dword ptr [esp + 0x44]
        fr = (esi & esi) | 0; fk = 10; // 848434: test esi, esi
        R.st[1] = R.st[1] + R.st[0]; R.fpop(); // 848436: faddp st(1)
        R.st[0] = R.st[0] * 0.004; // 848438: fmul qword ptr [0x968d60]
        R.st[0] = R.st[0] + 0.25; // 84843e: fadd qword ptr [0x9689e0]
        R.st[0] = R.st[0] * R.f64(((esp + 0xc) | 0)); // 848444: fmul qword ptr [esp + 0xc]
        R.m.wf64(((esp + 0xc) | 0) >>> 0, R.st[0]); R.fpop(); // 848448: fstp qword ptr [esp + 0xc]
        if (fr === 0) { pc = 485; continue; } // 84844c: je 0x848498
        { pc = 481; continue; }
      case 481: // 84844e
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x84844e, R); }
        { pc = 484; continue; } // 84844e: jmp 0x848492
      case 482: // 848450
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x848450, R); }
        edx = (((m.u8((edi + 0x56 /*staff+0x56*/) >>> 0)) << 24 >> 24)) | 0; // 848450: movsx edx, byte ptr [edi + 0x56]
        eax = (((m.u8((edi + 0x57) >>> 0)) << 24 >> 24)) | 0; // 848454: movsx eax, byte ptr [edi + 0x57]
        m.w32((esp + 0x44 /*locbc*/) >>> 0, edx); // 848458: mov dword ptr [esp + 0x44], edx
        R.fpush(R.m.s32(((esp + 0x44) | 0) >>> 0)); // 84845c: fild dword ptr [esp + 0x44]
        m.w32((esp + 0x44 /*locbc*/) >>> 0, eax); // 848460: mov dword ptr [esp + 0x44], eax
        R.fpush(R.m.s32(((esp + 0x44) | 0) >>> 0)); // 848464: fild dword ptr [esp + 0x44]
        R.st[1] = R.st[1] + R.st[0]; R.fpop(); // 848468: faddp st(1)
        R.st[0] = R.st[0] * 0.01; // 84846a: fmul qword ptr [0x967898]
        R.st[0] = R.st[0] + 0.6; // 848470: fadd qword ptr [0x968e48]
        R.st[0] = R.st[0] * R.f64(((esp + 0xc) | 0)); // 848476: fmul qword ptr [esp + 0xc]
        R.m.wf64(((esp + 0xc) | 0) >>> 0, R.st[0]); R.fpop(); // 84847a: fstp qword ptr [esp + 0xc]
        { pc = 485; continue; } // 84847e: jmp 0x848498
      case 483: // 848480
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x848480, R); }
        R.fpush(R.f64(((esp + 0xc) | 0))); // 848480: fld qword ptr [esp + 0xc]
        R.st[0] = R.st[0] * 0.025; // 848484: fmul qword ptr [0x967878]
        fr = (esi & esi) | 0; fk = 10; // 84848a: test esi, esi
        R.m.wf64(((esp + 0xc) | 0) >>> 0, R.st[0]); R.fpop(); // 84848c: fstp qword ptr [esp + 0xc]
        if (fr === 0) { pc = 485; continue; } // 848490: je 0x848498
        { pc = 484; continue; }
      case 484: // 848492
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x848492, R); }
        m.w32((esi) >>> 0, m.s32((esi) >>> 0) | 0x80000); // 848492: or dword ptr [esi], 0x80000
        { pc = 485; continue; }
      case 485: // 848498
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x848498, R); }
        eax = m.s32((esp + 0x3c /*locc4*/) >>> 0); // 848498: mov eax, dword ptr [esp + 0x3c]
        fr = (eax & eax) | 0; fk = 10; // 84849c: test eax, eax
        if (fr === 0) { pc = 487; continue; } // 84849e: je 0x8484a7
        { pc = 486; continue; }
      case 486: // 8484a0
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8484a0, R); }
        ecx = (ecx & -256) | (((m.u8((eax + 0x49) >>> 0)) & 0xff) << 0); // 8484a0: mov cl, byte ptr [eax + 0x49]
        fr = ((ecx & 0xff) & (ecx & 0xff)) & 0xff; fk = 8; // 8484a3: test cl, cl
        if (fr !== 0) { pc = 488; continue; } // 8484a5: jne 0x8484ba
        { pc = 487; continue; }
      case 487: // 8484a7
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8484a7, R); }
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x0); // 8484a7: push 0
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edi); // 8484a9: push edi
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x5444a0, CV4); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 8484aa: call 0x5444a0
        esp = ((esp + 0x8) | 0) | 0; // 8484af: add esp, 8
        fr = (eax & eax) | 0; fk = 10; // 8484b2: test eax, eax
        if (fr === 0) { pc = 511; continue; } // 8484b4: je 0x84862e
        { pc = 488; continue; }
      case 488: // 8484ba
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8484ba, R); }
        R.fpush(R.f64(((esp + 0xc) | 0))); // 8484ba: fld qword ptr [esp + 0xc]
        R.st[0] = R.st[0] * 2.5; // 8484be: fmul qword ptr [0x968e18]
        R.m.wf64(((esp + 0xc) | 0) >>> 0, R.st[0]); // 8484c4: fst qword ptr [esp + 0xc]
        R.fcom(R.st[0], 2.0); R.fpop(); // 8484c8: fcomp qword ptr [0x968950]
        eax = (eax & -65536) | R.sw(); // 8484ce: fnstsw ax
        fr = (((eax >>> 8) & 0xff) & 0x1) & 0xff; fk = 8; // 8484d0: test ah, 1
        if (fr === 0) { pc = 511; continue; } // 8484d3: je 0x84862e
        { pc = 489; continue; }
      case 489: // 8484d9
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8484d9, R); }
        eax = (eax & -65536) | (((m.u16((ebx + 0x80 /*club+0x80*/) >>> 0)) & 0xffff) << 0); // 8484d9: mov ax, word ptr [ebx + 0x80]
        fa = (eax & 0xffff); fb = 0x1a5e; fk = 1; // 8484e0: cmp ax, 0x1a5e
        if (((fa) << 16 >> 16) > ((fb) << 16 >> 16)) { pc = 491; continue; } // 8484e4: jg 0x8484f7
        { pc = 490; continue; }
      case 490: // 8484e6
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8484e6, R); }
        ecx = m.s32((esp + 0x30 /*locd0*/) >>> 0); // 8484e6: mov ecx, dword ptr [esp + 0x30]
        fa = (eax & 0xffff); fb = m.u16((ecx + 0x80) >>> 0); fk = 1; // 8484ea: cmp ax, word ptr [ecx + 0x80]
        if (((fa) << 16 >> 16) <= ((fb) << 16 >> 16)) { pc = 511; continue; } // 8484f1: jle 0x84862e
        { pc = 491; continue; }
      case 491: // 8484f7
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8484f7, R); }
        R.fpush(R.f64(((esp + 0xc) | 0))); // 8484f7: fld qword ptr [esp + 0xc]
        R.st[0] = R.st[0] + 1.0; // 8484fb: fadd qword ptr [0x967890]
        R.fpush(2.0); // 848501: fld qword ptr [0x968950]
        R.fcom(R.st[0], R.st[1]); R.fpop(); // 848507: fcomp st(1)
        eax = (eax & -65536) | R.sw(); // 848509: fnstsw ax
        fr = (((eax >>> 8) & 0xff) & 0x1) & 0xff; fk = 8; // 84850b: test ah, 1
        if (fr === 0) { pc = 493; continue; } // 84850e: je 0x848527
        { pc = 492; continue; }
      case 492: // 848510
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x848510, R); }
        R.fpop(); // 848510: fstp st(0)
        m.w32((esp + 0xc /*locf4*/) >>> 0, 0x0); // 848512: mov dword ptr [esp + 0xc], 0
        m.w32((esp + 0x10 /*locf0*/) >>> 0, 0x40000000); // 84851a: mov dword ptr [esp + 0x10], 0x40000000
        { pc = 511; continue; } // 848522: jmp 0x84862e
      case 493: // 848527
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x848527, R); }
        R.m.wf64(((esp + 0xc) | 0) >>> 0, R.st[0]); R.fpop(); // 848527: fstp qword ptr [esp + 0xc]
        { pc = 511; continue; } // 84852b: jmp 0x84862e
      case 494: // 848530
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x848530, R); }
        R.fpop(); // 848530: fstp st(0)
        { pc = 495; continue; }
      case 495: // 848532
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x848532, R); }
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x0); // 848532: push 0
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edi); // 848534: push edi
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x544590, CV4); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 848535: call 0x544590
        esp = ((esp + 0x8) | 0) | 0; // 84853a: add esp, 8
        fr = (eax & eax) | 0; fk = 10; // 84853d: test eax, eax
        if (fr === 0) { pc = 497; continue; } // 84853f: je 0x848562
        { pc = 496; continue; }
      case 496: // 848541
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x848541, R); }
        edx = (((m.u8((esp + 0x43 /*locbd*/) >>> 0)) << 24 >> 24)) | 0; // 848541: movsx edx, byte ptr [esp + 0x43]
        m.w32((esp + 0x44 /*locbc*/) >>> 0, edx); // 848546: mov dword ptr [esp + 0x44], edx
        R.fpush(R.m.s32(((esp + 0x44) | 0) >>> 0)); // 84854a: fild dword ptr [esp + 0x44]
        R.st[0] = R.st[0] * 0.01; // 84854e: fmul qword ptr [0x967898]
        R.st[0] = 1.5 - R.st[0]; // 848554: fsubr qword ptr [0x968940]
        R.st[0] = R.st[0] * R.f64(((esp + 0xc) | 0)); // 84855a: fmul qword ptr [esp + 0xc]
        R.m.wf64(((esp + 0xc) | 0) >>> 0, R.st[0]); R.fpop(); // 84855e: fstp qword ptr [esp + 0xc]
        { pc = 497; continue; }
      case 497: // 848562
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x848562, R); }
        eax = (((m.u8((esp + 0x43 /*locbd*/) >>> 0)) << 24 >> 24)) | 0; // 848562: movsx eax, byte ptr [esp + 0x43]
        m.w32((esp + 0x44 /*locbc*/) >>> 0, eax); // 848567: mov dword ptr [esp + 0x44], eax
        R.fpush(R.m.s32(((esp + 0x44) | 0) >>> 0)); // 84856b: fild dword ptr [esp + 0x44]
        R.st[0] = R.st[0] * 0.015; // 84856f: fmul qword ptr [0x96d370]
        R.st[0] = 1.0 - R.st[0]; // 848575: fsubr qword ptr [0x967890]
        R.fcom(R.st[0], 0.1); // 84857b: fcom qword ptr [0x967880]
        eax = (eax & -65536) | R.sw(); // 848581: fnstsw ax
        fr = (((eax >>> 8) & 0xff) & 0x1) & 0xff; fk = 8; // 848583: test ah, 1
        if (fr === 0) { pc = 499; continue; } // 848586: je 0x848590
        { pc = 498; continue; }
      case 498: // 848588
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x848588, R); }
        R.fpop(); // 848588: fstp st(0)
        R.fpush(0.1); // 84858a: fld qword ptr [0x967880]
        { pc = 499; continue; }
      case 499: // 848590
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x848590, R); }
        R.fpush(R.st[0]); // 848590: fld st(0)
        R.st[0] = R.st[0] * R.f64(((esp + 0xc) | 0)); // 848592: fmul qword ptr [esp + 0xc]
        fr = (esi & esi) | 0; fk = 10; // 848596: test esi, esi
        R.m.wf64(((esp + 0xc) | 0) >>> 0, R.st[0]); R.fpop(); // 848598: fstp qword ptr [esp + 0xc]
        if (fr === 0) { pc = 502; continue; } // 84859c: je 0x8485b3
        { pc = 500; continue; }
      case 500: // 84859e
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x84859e, R); }
        R.fcom(R.st[0], 0.6); R.fpop(); // 84859e: fcomp qword ptr [0x968e48]
        eax = (eax & -65536) | R.sw(); // 8485a4: fnstsw ax
        fr = (((eax >>> 8) & 0xff) & 0x1) & 0xff; fk = 8; // 8485a6: test ah, 1
        if (fr === 0) { pc = 503; continue; } // 8485a9: je 0x8485b5
        { pc = 501; continue; }
      case 501: // 8485ab
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8485ab, R); }
        m.w32((esi) >>> 0, m.s32((esi) >>> 0) | 0x40000); // 8485ab: or dword ptr [esi], 0x40000
        { pc = 503; continue; } // 8485b1: jmp 0x8485b5
      case 502: // 8485b3
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8485b3, R); }
        R.fpop(); // 8485b3: fstp st(0)
        { pc = 503; continue; }
      case 503: // 8485b5
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8485b5, R); }
        ecx = m.s32((edi + 0x61) >>> 0); // 8485b5: mov ecx, dword ptr [edi + 0x61]
        fa = m.u8((ecx + 0xf) >>> 0); fb = 0x14; fk = 0; // 8485b8: cmp byte ptr [ecx + 0xf], 0x14
        if (fa !== fb) { pc = 505; continue; } // 8485bc: jne 0x8485d4
        { pc = 504; continue; }
      case 504: // 8485be
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8485be, R); }
        edx = (((m.u8((esp + 0x1b /*loce5*/) >>> 0)) << 24 >> 24)) | 0; // 8485be: movsx edx, byte ptr [esp + 0x1b]
        eax = 0x21; // 8485c3: mov eax, 0x21
        eax = ((eax - edx) | 0) | 0; // 8485c8: sub eax, edx
        m.w32((esp + 0x44 /*locbc*/) >>> 0, eax); // 8485ca: mov dword ptr [esp + 0x44], eax
        R.fpush(R.m.s32(((esp + 0x44) | 0) >>> 0)); // 8485ce: fild dword ptr [esp + 0x44]
        { pc = 507; continue; } // 8485d2: jmp 0x8485fb
      case 505: // 8485d4
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8485d4, R); }
        ecx = (((m.u8((esp + 0x1b /*loce5*/) >>> 0)) << 24 >> 24)) | 0; // 8485d4: movsx ecx, byte ptr [esp + 0x1b]
        edx = 0x1c; // 8485d9: mov edx, 0x1c
        edx = ((edx - ecx) | 0) | 0; // 8485de: sub edx, ecx
        m.w32((esp + 0x44 /*locbc*/) >>> 0, edx); // 8485e0: mov dword ptr [esp + 0x44], edx
        R.fpush(R.m.s32(((esp + 0x44) | 0) >>> 0)); // 8485e4: fild dword ptr [esp + 0x44]
        R.fcom(R.st[0], 0.0); // 8485e8: fcom qword ptr [0x9689a0]
        eax = (eax & -65536) | R.sw(); // 8485ee: fnstsw ax
        fr = (((eax >>> 8) & 0xff) & 0x1) & 0xff; fk = 8; // 8485f0: test ah, 1
        if (fr === 0) { pc = 507; continue; } // 8485f3: je 0x8485fb
        { pc = 506; continue; }
      case 506: // 8485f5
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8485f5, R); }
        R.st[0] = R.st[0] * 0.4; // 8485f5: fmul qword ptr [0x968e00]
        { pc = 507; continue; }
      case 507: // 8485fb
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8485fb, R); }
        R.st[0] = Math.abs(R.st[0]); // 8485fb: fabs
        R.st[0] = R.st[0] * 0.08333333333333333; // 8485fd: fmul qword ptr [0x968f00]
        fr = (esi & esi) | 0; fk = 10; // 848603: test esi, esi
        R.st[0] = R.st[0] + 0.25; // 848605: fadd qword ptr [0x9689e0]
        R.fpush(R.st[0]); // 84860b: fld st(0)
        R.st[0] = R.st[0] * R.f64(((esp + 0xc) | 0)); // 84860d: fmul qword ptr [esp + 0xc]
        R.m.wf64(((esp + 0xc) | 0) >>> 0, R.st[0]); R.fpop(); // 848611: fstp qword ptr [esp + 0xc]
        if (fr === 0) { pc = 510; continue; } // 848615: je 0x84862c
        { pc = 508; continue; }
      case 508: // 848617
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x848617, R); }
        R.fcom(R.st[0], 0.6); R.fpop(); // 848617: fcomp qword ptr [0x968e48]
        eax = (eax & -65536) | R.sw(); // 84861d: fnstsw ax
        fr = (((eax >>> 8) & 0xff) & 0x1) & 0xff; fk = 8; // 84861f: test ah, 1
        if (fr === 0) { pc = 511; continue; } // 848622: je 0x84862e
        { pc = 509; continue; }
      case 509: // 848624
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x848624, R); }
        m.w32((esi) >>> 0, m.s32((esi) >>> 0) | 0x40000); // 848624: or dword ptr [esi], 0x40000
        { pc = 511; continue; } // 84862a: jmp 0x84862e
      case 510: // 84862c
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x84862c, R); }
        R.fpop(); // 84862c: fstp st(0)
        { pc = 511; continue; }
      case 511: // 84862e
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x84862e, R); }
        eax = m.s32((esp + 0x30 /*locd0*/) >>> 0); // 84862e: mov eax, dword ptr [esp + 0x30]
        fr = (eax & eax) | 0; fk = 10; // 848632: test eax, eax
        if (fr !== 0) { pc = 513; continue; } // 848634: jne 0x848649
        { pc = 512; continue; }
      case 512: // 848636
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x848636, R); }
        R.fpush(R.f64(((esp + 0xc) | 0))); // 848636: fld qword ptr [esp + 0xc]
        R.st[0] = R.st[0] * 1.75; // 84863a: fmul qword ptr [0x968f98]
        R.m.wf64(((esp + 0xc) | 0) >>> 0, R.st[0]); R.fpop(); // 848640: fstp qword ptr [esp + 0xc]
        { pc = 568; continue; } // 848644: jmp 0x8488eb
      case 513: // 848649
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x848649, R); }
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x0); // 848649: push 0
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edi); // 84864b: push edi
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x544520, CV4); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 84864c: call 0x544520
        esp = ((esp + 0x8) | 0) | 0; // 848651: add esp, 8
        fr = (eax & eax) | 0; fk = 10; // 848654: test eax, eax
        if (fr !== 0) { pc = 567; continue; } // 848656: jne 0x8488df
        { pc = 514; continue; }
      case 514: // 84865c
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x84865c, R); }
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 84865c: push eax
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edi); // 84865d: push edi
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x544590, CV4); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 84865e: call 0x544590
        esp = ((esp + 0x8) | 0) | 0; // 848663: add esp, 8
        fr = (eax & eax) | 0; fk = 10; // 848666: test eax, eax
        if (fr !== 0) { pc = 567; continue; } // 848668: jne 0x8488df
        { pc = 515; continue; }
      case 515: // 84866e
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x84866e, R); }
        esi = m.s32((esp + 0x3c /*locc4*/) >>> 0); // 84866e: mov esi, dword ptr [esp + 0x3c]
        fr = (esi & esi) | 0; fk = 10; // 848672: test esi, esi
        if (fr === 0) { pc = 517; continue; } // 848674: je 0x848681
        { pc = 516; continue; }
      case 516: // 848676
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x848676, R); }
        eax = (eax & -256) | (((m.u8((esi + 0x49) >>> 0)) & 0xff) << 0); // 848676: mov al, byte ptr [esi + 0x49]
        fr = ((eax & 0xff) & (eax & 0xff)) & 0xff; fk = 8; // 848679: test al, al
        if (fr !== 0) { pc = 567; continue; } // 84867b: jne 0x8488df
        { pc = 517; continue; }
      case 517: // 848681
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x848681, R); }
        ecx = (ecx & -65536) | (((m.u16((edi + 0x40) >>> 0)) & 0xffff) << 0); // 848681: mov cx, word ptr [edi + 0x40]
        eax = 0; // 848685: xor eax, eax
        eax = (eax & -65536) | (((m.u16(0xae2c92)) & 0xffff) << 0); // 848687: mov ax, word ptr [0xae2c92]
        edx = (edx & -65536) | (((m.u16((edi + 0x3e) >>> 0)) & 0xffff) << 0); // 84868d: mov dx, word ptr [edi + 0x3e]
        ecx = (ecx & 0xffff) | 0; // 848691: and ecx, 0xffff
        eax = ((eax - ecx) | 0) | 0; // 848697: sub eax, ecx
        edx = ((((edx & 0xffff)) << 16 >> 16)) | 0; // 848699: movsx edx, dx
        ecx = (((eax + eax * 8) | 0)) | 0; // 84869c: lea ecx, [eax + eax*8]
        eax = (((eax + ecx * 8) | 0)) | 0; // 84869f: lea eax, [eax + ecx*8]
        ecx = (((eax + eax * 4) | 0)) | 0; // 8486a2: lea ecx, [eax + eax*4]
        eax = (((m.u16(0xae2c90 /*TODAY*/)) << 16 >> 16)) | 0; // 8486a5: movsx eax, word ptr [0xae2c90]
        ecx = ((ecx - edx) | 0) | 0; // 8486ac: sub ecx, edx
        ecx = ((ecx + eax) | 0) | 0; // 8486ae: add ecx, eax
        eax = (eax & -256) | (((m.u8((ebp + 0x14 /*arg3*/) >>> 0)) & 0xff) << 0); // 8486b0: mov al, byte ptr [ebp + 0x14]
        fr = ((eax & 0xff) & (eax & 0xff)) & 0xff; fk = 8; // 8486b3: test al, al
        if (fr === 0) { pc = 519; continue; } // 8486b5: je 0x8486d8
        { pc = 518; continue; }
      case 518: // 8486b7
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8486b7, R); }
        edx = (((m.u8((esp + 0x43 /*locbd*/) >>> 0)) << 24 >> 24)) | 0; // 8486b7: movsx edx, byte ptr [esp + 0x43]
        eax = 0x66666667; // 8486bc: mov eax, 0x66666667
        { const p = BigInt(eax) * BigInt(edx); eax = Number(BigInt.asIntN(32, p)); edx = Number(BigInt.asIntN(32, p >> 32n));  } // 8486c1: imul edx
        edx = (edx >> 1) | 0; // 8486c3: sar edx, 1
        eax = edx; // 8486c5: mov eax, edx
        eax = ((eax >>> 31) | 0) | 0; // 8486c7: shr eax, 0x1f
        edx = ((edx + eax) | 0) | 0; // 8486ca: add edx, eax
        eax = 0x14; // 8486cc: mov eax, 0x14
        eax = ((eax - edx) | 0) | 0; // 8486d1: sub eax, edx
        eax = (Math.imul(ecx, eax)) | 0; // 8486d3: imul eax, ecx
        { pc = 524; continue; } // 8486d6: jmp 0x84870b
      case 519: // 8486d8
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8486d8, R); }
        eax = m.s32((esi + 0x45) >>> 0); // 8486d8: mov eax, dword ptr [esi + 0x45]
        fr = (eax & eax) | 0; fk = 10; // 8486db: test eax, eax
        if (fr !== 0) { pc = 521; continue; } // 8486dd: jne 0x8486f1
        { pc = 520; continue; }
      case 520: // 8486df
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8486df, R); }
        edx = (((m.u8((edi + 0x59) >>> 0)) << 24 >> 24)) | 0; // 8486df: movsx edx, byte ptr [edi + 0x59]
        edx = ((edx + 0x8) | 0) | 0; // 8486e3: add edx, 8
        edx = (Math.imul(edx, 0xf)) | 0; // 8486e6: imul edx, edx, 0xf
        fa = ecx; fb = edx; fk = 2; // 8486e9: cmp ecx, edx
        if (fa < fb) { pc = 39; break out; } // 8486eb: jl 0x846c70
        { pc = 521; continue; }
      case 521: // 8486f1
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8486f1, R); }
        eax = (((ecx + ecx * 4) | 0)) | 0; // 8486f1: lea eax, [ecx + ecx*4]
        ecx = (((m.u8((edi + 0x59) >>> 0)) << 24 >> 24)) | 0; // 8486f4: movsx ecx, byte ptr [edi + 0x59]
        ecx = ((ecx + 0xa) | 0) | 0; // 8486f8: add ecx, 0xa
        eax = (eax << 2) | 0; // 8486fb: shl eax, 2
        fa = ecx; fb = 0x1; fk = 2; // 8486fe: cmp ecx, 1
        if (fa >= fb) { pc = 523; continue; } // 848701: jge 0x848708
        { pc = 522; continue; }
      case 522: // 848703
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x848703, R); }
        ecx = 0x1; // 848703: mov ecx, 1
        { pc = 523; continue; }
      case 523: // 848708
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x848708, R); }
        edx = eax >> 31; // 848708: cdq
        { const d = ecx; if (d === 0) throw new Error("idiv 0"); if (edx === eax >> 31 && !(eax === -2147483648 && d === -1)) { const q = (eax / d) | 0; edx = (eax - Math.imul(q, d)) | 0; eax = q; } else { const n = (BigInt(edx) << 32n) | BigInt(eax >>> 0); const D = BigInt(d); eax = Number(BigInt.asIntN(32, n / D)); edx = Number(BigInt.asIntN(32, n % D)); } } // 848709: idiv ecx
        { pc = 524; continue; }
      case 524: // 84870b
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x84870b, R); }
        fr = (eax & eax) | 0; fk = 10; // 84870b: test eax, eax
        m.w32((esp + 0x34 /*loccc*/) >>> 0, eax); // 84870d: mov dword ptr [esp + 0x34], eax
        if (((fr) | 0) < 0) { pc = 39; break out; } // 848711: jl 0x846c70
        { pc = 525; continue; }
      case 525: // 848717
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x848717, R); }
        fa = eax; fb = 0x190; fk = 2; // 848717: cmp eax, 0x190
        if (fa <= fb) { pc = 527; continue; } // 84871c: jle 0x84873c
        { pc = 526; continue; }
      case 526: // 84871e
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x84871e, R); }
        m.w32((esp + 0x34 /*loccc*/) >>> 0, 0x190); // 84871e: mov dword ptr [esp + 0x34], 0x190
        R.fpush(R.m.s32(((esp + 0x34) | 0) >>> 0)); // 848726: fild dword ptr [esp + 0x34]
        R.st[0] = R.st[0] * 0.0025; // 84872a: fmul qword ptr [0x969028]
        R.m.wf64(((esp + 0x84) | 0) >>> 0, R.st[0]); R.fpop(); // 848730: fstp qword ptr [esp + 0x84]
        { pc = 567; continue; } // 848737: jmp 0x8488df
      case 527: // 84873c
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x84873c, R); }
        fr = (eax & eax) | 0; fk = 10; // 84873c: test eax, eax
        if (fr === 0) { pc = 39; break out; } // 84873e: je 0x846c70
        { pc = 528; continue; }
      case 528: // 848744
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x848744, R); }
        R.fpush(R.m.s32(((esp + 0x34) | 0) >>> 0)); // 848744: fild dword ptr [esp + 0x34]
        R.st[0] = R.st[0] * 0.0025; // 848748: fmul qword ptr [0x969028]
        R.m.wf64(((esp + 0x84) | 0) >>> 0, R.st[0]); R.fpop(); // 84874e: fstp qword ptr [esp + 0x84]
        { pc = 567; continue; } // 848755: jmp 0x8488df
      case 529: // 84875a
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x84875a, R); }
        eax = m.s32((ebp + 0xc /*arg1*/) >>> 0); // 84875a: mov eax, dword ptr [ebp + 0xc]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 84875d: push eax
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x600a50, CV6); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 84875e: call 0x600a50
        esp = ((esp + 0x14) | 0) | 0; // 848763: add esp, 0x14
        fr = (eax & eax) | 0; fk = 10; // 848766: test eax, eax
        if (fr === 0) { pc = 549; continue; } // 848768: je 0x848821
        { pc = 530; continue; }
      case 530: // 84876e
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x84876e, R); }
        ecx = (((esp + 0x44) | 0)) | 0; // 84876e: lea ecx, [esp + 0x44]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x96); // 848772: push 0x96
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ecx); // 848777: push ecx
        ecx = 0xae2c90; // 848778: mov ecx, 0xae2c90
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x54c8e0, CV1); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 84877d: call 0x54c8e0
        edx = m.s32((eax) >>> 0); // 848782: mov edx, dword ptr [eax]
        eax = m.s32((eax + 0x4) >>> 0); // 848784: mov eax, dword ptr [eax + 4]
        ecx = m.s32((ebp + 0xc /*arg1*/) >>> 0); // 848787: mov ecx, dword ptr [ebp + 0xc]
        m.w32((esp + 0x20 /*loce0*/) >>> 0, eax); // 84878a: mov dword ptr [esp + 0x20], eax
        m.w32((esp + 0x1c /*loce4*/) >>> 0, edx); // 84878e: mov dword ptr [esp + 0x1c], edx
        esi = (esi & -65536) | (((m.u16((esp + 0x1e /*loce2*/) >>> 0)) & 0xffff) << 0); // 848792: mov si, word ptr [esp + 0x1e]
        eax = m.s32((ecx + 0xcf /*club.manager*/) >>> 0); // 848797: mov eax, dword ptr [ecx + 0xcf]
        ecx = (ecx & -65536) | (((m.u16((eax + 0x40 /*staff+0x40*/) >>> 0)) & 0xffff) << 0); // 84879d: mov cx, word ptr [eax + 0x40]
        eax = ((eax + 0x3e) | 0) | 0; // 8487a1: add eax, 0x3e
        fa = (esi & 0xffff); fb = (ecx & 0xffff); fk = 1; // 8487a4: cmp si, cx
        if (fa > fb) { pc = 533; continue; } // 8487a7: ja 0x8487b9
        { pc = 531; continue; }
      case 531: // 8487a9
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8487a9, R); }
        if (fa < fb) { pc = 549; continue; } // 8487a9: jb 0x848821
        { pc = 532; continue; }
      case 532: // 8487ab
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8487ab, R); }
        ecx = 0; // 8487ab: xor ecx, ecx
        fa = (edx & 0xffff); fb = m.u16((eax) >>> 0); fk = 1; // 8487ad: cmp dx, word ptr [eax]
        ecx = (ecx & -256) | ((((((fa) << 16 >> 16) > ((fb) << 16 >> 16)) ? 1 : 0) & 0xff) << 0); // 8487b0: setg cl
        eax = ecx; // 8487b3: mov eax, ecx
        fr = (eax & eax) | 0; fk = 10; // 8487b5: test eax, eax
        if (fr === 0) { pc = 549; continue; } // 8487b7: je 0x848821
        { pc = 533; continue; }
      case 533: // 8487b9
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8487b9, R); }
        ecx = m.s32((ebp + 0x8 /*arg0*/) >>> 0); // 8487b9: mov ecx, dword ptr [ebp + 8]
        edx = (edx & -256) | (((0xce) & 0xff) << 0); // 8487bc: mov dl, 0xce
        eax = (eax & -256) | (((m.u8((ecx + 0x59 /*staff.loyalty*/) >>> 0)) & 0xff) << 0); // 8487be: mov al, byte ptr [ecx + 0x59]
        edx = (edx & -256) | (((((edx & 0xff) - (eax & 0xff)) & 0xff) & 0xff) << 0); // 8487c1: sub dl, al
        eax = (eax & -256) | (((m.u8((esp + 0x43 /*locbd*/) >>> 0)) & 0xff) << 0); // 8487c3: mov al, byte ptr [esp + 0x43]
        fa = (eax & 0xff); fb = (edx & 0xff); fk = 0; // 8487c7: cmp al, dl
        if (((fa) << 24 >> 24) >= ((fb) << 24 >> 24)) { pc = 537; continue; } // 8487c9: jge 0x8487dd
        { pc = 534; continue; }
      case 534: // 8487cb
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8487cb, R); }
        fa = (ebx & 0xff); fb = 0x5; fk = 0; // 8487cb: cmp bl, 5
        if (fa === fb) { pc = 537; continue; } // 8487ce: je 0x8487dd
        { pc = 535; continue; }
      case 535: // 8487d0
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8487d0, R); }
        fa = (ebx & 0xff); fb = 0x6; fk = 0; // 8487d0: cmp bl, 6
        if (fa === fb) { pc = 537; continue; } // 8487d3: je 0x8487dd
        { pc = 536; continue; }
      case 536: // 8487d5
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8487d5, R); }
        ebx = (ebx & -256) | (((0x7) & 0xff) << 0); // 8487d5: mov bl, 7
        m.w8((esp + 0x1a /*loce6*/) >>> 0, (ebx & 0xff)); // 8487d7: mov byte ptr [esp + 0x1a], bl
        { pc = 550; continue; } // 8487db: jmp 0x848824
      case 537: // 8487dd
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8487dd, R); }
        eax = (eax & -256) | (((m.u8((esp + 0x43 /*locbd*/) >>> 0)) & 0xff) << 0); // 8487dd: mov al, byte ptr [esp + 0x43]
        fr = ((eax & 0xff) & (eax & 0xff)) & 0xff; fk = 8; // 8487e1: test al, al
        if (!(((fr) & 0x80) !== 0)) { pc = 540; continue; } // 8487e3: jge 0x8487f2
        { pc = 538; continue; }
      case 538: // 8487e5
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8487e5, R); }
        fa = (ebx & 0xff); fb = 0x4; fk = 0; // 8487e5: cmp bl, 4
        if (((fa) << 24 >> 24) >= ((fb) << 24 >> 24)) { pc = 546; continue; } // 8487e8: jge 0x84880e
        { pc = 539; continue; }
      case 539: // 8487ea
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8487ea, R); }
        ebx = (ebx & -256) | (((0x4) & 0xff) << 0); // 8487ea: mov bl, 4
        m.w8((esp + 0x1a /*loce6*/) >>> 0, (ebx & 0xff)); // 8487ec: mov byte ptr [esp + 0x1a], bl
        { pc = 550; continue; } // 8487f0: jmp 0x848824
      case 540: // 8487f2
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8487f2, R); }
        fa = (eax & 0xff); fb = 0x32; fk = 0; // 8487f2: cmp al, 0x32
        if (((fa) << 24 >> 24) >= ((fb) << 24 >> 24)) { pc = 543; continue; } // 8487f4: jge 0x848803
        { pc = 541; continue; }
      case 541: // 8487f6
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8487f6, R); }
        fa = (ebx & 0xff); fb = 0x3; fk = 0; // 8487f6: cmp bl, 3
        if (((fa) << 24 >> 24) >= ((fb) << 24 >> 24)) { pc = 546; continue; } // 8487f9: jge 0x84880e
        { pc = 542; continue; }
      case 542: // 8487fb
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8487fb, R); }
        ebx = (ebx & -256) | (((0x3) & 0xff) << 0); // 8487fb: mov bl, 3
        m.w8((esp + 0x1a /*loce6*/) >>> 0, (ebx & 0xff)); // 8487fd: mov byte ptr [esp + 0x1a], bl
        { pc = 550; continue; } // 848801: jmp 0x848824
      case 543: // 848803
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x848803, R); }
        fa = (eax & 0xff); fb = 0x4b; fk = 0; // 848803: cmp al, 0x4b
        if (((fa) << 24 >> 24) >= ((fb) << 24 >> 24)) { pc = 547; continue; } // 848805: jge 0x848814
        { pc = 544; continue; }
      case 544: // 848807
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x848807, R); }
        fa = (ebx & 0xff); fb = 0x2; fk = 0; // 848807: cmp bl, 2
        if (((fa) << 24 >> 24) >= ((fb) << 24 >> 24)) { pc = 546; continue; } // 84880a: jge 0x84880e
        { pc = 545; continue; }
      case 545: // 84880c
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x84880c, R); }
        ebx = (ebx & -256) | (((0x2) & 0xff) << 0); // 84880c: mov bl, 2
        { pc = 546; continue; }
      case 546: // 84880e
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x84880e, R); }
        m.w8((esp + 0x1a /*loce6*/) >>> 0, (ebx & 0xff)); // 84880e: mov byte ptr [esp + 0x1a], bl
        { pc = 550; continue; } // 848812: jmp 0x848824
      case 547: // 848814
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x848814, R); }
        fa = (ebx & 0xff); fb = 0x1; fk = 0; // 848814: cmp bl, 1
        if (((fa) << 24 >> 24) >= ((fb) << 24 >> 24)) { pc = 546; continue; } // 848817: jge 0x84880e
        { pc = 548; continue; }
      case 548: // 848819
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x848819, R); }
        ebx = (ebx & -256) | (((0x1) & 0xff) << 0); // 848819: mov bl, 1
        m.w8((esp + 0x1a /*loce6*/) >>> 0, (ebx & 0xff)); // 84881b: mov byte ptr [esp + 0x1a], bl
        { pc = 550; continue; } // 84881f: jmp 0x848824
      case 549: // 848821
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x848821, R); }
        ecx = m.s32((ebp + 0x8 /*arg0*/) >>> 0); // 848821: mov ecx, dword ptr [ebp + 8]
        { pc = 550; continue; }
      case 550: // 848824
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x848824, R); }
        eax = ((((ebx & 0xff)) << 24 >> 24)) | 0; // 848824: movsx eax, bl
        eax = ((eax - 1) | 0) | 0; // 848827: dec eax
        fa = eax; fb = 0x6; fk = 2; // 848828: cmp eax, 6
        if ((fa >>> 0) > (fb >>> 0)) { pc = 566; continue; } // 84882b: ja 0x8488dc
        { pc = 551; continue; }
      case 551: // 848831
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x848831, R); }
        pc = JT_848831[eax >>> 0]; if (!(pc >= 0) || PCH[pc] !== 4) break out; continue; // 848831: jmp dword ptr [eax*4 + 0x849cb8]
      case 552: // 848838
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x848838, R); }
        R.fpush(R.f64(((esp + 0xc) | 0))); // 848838: fld qword ptr [esp + 0xc]
        R.st[0] = R.st[0] * 1.2; // 84883c: fmul qword ptr [0x968978]
        { pc = 565; continue; } // 848842: jmp 0x8488d8
      case 553: // 848847
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x848847, R); }
        R.fpush(R.f64(((esp + 0xc) | 0))); // 848847: fld qword ptr [esp + 0xc]
        R.st[0] = R.st[0] * 0.85; // 84884b: fmul qword ptr [0x969520]
        eax = (eax & -256) | (((m.u8((esp + 0x1b /*loce5*/) >>> 0)) & 0xff) << 0); // 848851: mov al, byte ptr [esp + 0x1b]
        fa = (eax & 0xff); fb = 0x17; fk = 0; // 848855: cmp al, 0x17
        R.m.wf64(((esp + 0xc) | 0) >>> 0, R.st[0]); R.fpop(); // 848857: fstp qword ptr [esp + 0xc]
        if (((fa) << 24 >> 24) <= ((fb) << 24 >> 24)) { pc = 557; continue; } // 84885b: jle 0x848883
        { pc = 554; continue; }
      case 554: // 84885d
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x84885d, R); }
        fa = (eax & 0xff); fb = 0x20; fk = 0; // 84885d: cmp al, 0x20
        if (((fa) << 24 >> 24) >= ((fb) << 24 >> 24)) { pc = 566; continue; } // 84885f: jge 0x8488dc
        { pc = 555; continue; }
      case 555: // 848861
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x848861, R); }
        R.fpush(R.f64(((esp + 0xc) | 0))); // 848861: fld qword ptr [esp + 0xc]
        R.st[0] = R.st[0] * 0.5; // 848865: fmul qword ptr [0x968968]
        R.m.wf64(((esp + 0xc) | 0) >>> 0, R.st[0]); R.fpop(); // 84886b: fstp qword ptr [esp + 0xc]
        { pc = 557; continue; } // 84886f: jmp 0x848883
      case 556: // 848871
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x848871, R); }
        R.fpush(R.f64(((esp + 0xc) | 0))); // 848871: fld qword ptr [esp + 0xc]
        R.st[0] = R.st[0] * 0.75; // 848875: fmul qword ptr [0x969040]
        eax = (eax & -256) | (((m.u8((esp + 0x1b /*loce5*/) >>> 0)) & 0xff) << 0); // 84887b: mov al, byte ptr [esp + 0x1b]
        R.m.wf64(((esp + 0xc) | 0) >>> 0, R.st[0]); R.fpop(); // 84887f: fstp qword ptr [esp + 0xc]
        { pc = 557; continue; }
      case 557: // 848883
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x848883, R); }
        fa = (eax & 0xff); fb = 0x20; fk = 0; // 848883: cmp al, 0x20
        if (((fa) << 24 >> 24) >= ((fb) << 24 >> 24)) { pc = 566; continue; } // 848885: jge 0x8488dc
        { pc = 558; continue; }
      case 558: // 848887
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x848887, R); }
        eax = (eax & -256) | (((m.u8((ecx + 0x22) >>> 0)) & 0xff) << 0); // 848887: mov al, byte ptr [ecx + 0x22]
        fr = ((eax & 0xff) & (eax & 0xff)) & 0xff; fk = 8; // 84888a: test al, al
        if (fr === 0) { pc = 566; continue; } // 84888c: je 0x8488dc
        { pc = 559; continue; }
      case 559: // 84888e
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x84888e, R); }
        R.fpush(R.f64(((esp + 0xc) | 0))); // 84888e: fld qword ptr [esp + 0xc]
        R.st[0] = R.st[0] * 0.5; // 848892: fmul qword ptr [0x968968]
        { pc = 565; continue; } // 848898: jmp 0x8488d8
      case 560: // 84889a
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x84889a, R); }
        R.fpush(R.f64(((esp + 0xc) | 0))); // 84889a: fld qword ptr [esp + 0xc]
        R.st[0] = R.st[0] * 0.9; // 84889e: fmul qword ptr [0x9689d8]
        { pc = 565; continue; } // 8488a4: jmp 0x8488d8
      case 561: // 8488a6
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8488a6, R); }
        R.fpush(R.f64(((esp + 0xc) | 0))); // 8488a6: fld qword ptr [esp + 0xc]
        R.st[0] = R.st[0] * 0.7; // 8488aa: fmul qword ptr [0x968e40]
        fa = m.u8((esp + 0x1b /*loce5*/) >>> 0); fb = 0x20; fk = 0; // 8488b0: cmp byte ptr [esp + 0x1b], 0x20
        R.m.wf64(((esp + 0xc) | 0) >>> 0, R.st[0]); R.fpop(); // 8488b5: fstp qword ptr [esp + 0xc]
        if (((fa) << 24 >> 24) >= ((fb) << 24 >> 24)) { pc = 566; continue; } // 8488b9: jge 0x8488dc
        { pc = 562; continue; }
      case 562: // 8488bb
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8488bb, R); }
        eax = (eax & -256) | (((m.u8((ecx + 0x22) >>> 0)) & 0xff) << 0); // 8488bb: mov al, byte ptr [ecx + 0x22]
        fr = ((eax & 0xff) & (eax & 0xff)) & 0xff; fk = 8; // 8488be: test al, al
        if (fr === 0) { pc = 566; continue; } // 8488c0: je 0x8488dc
        { pc = 563; continue; }
      case 563: // 8488c2
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8488c2, R); }
        R.fpush(R.f64(((esp + 0xc) | 0))); // 8488c2: fld qword ptr [esp + 0xc]
        R.st[0] = R.st[0] * 0.25; // 8488c6: fmul qword ptr [0x9689e0]
        { pc = 565; continue; } // 8488cc: jmp 0x8488d8
      case 564: // 8488ce
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8488ce, R); }
        R.fpush(R.f64(((esp + 0xc) | 0))); // 8488ce: fld qword ptr [esp + 0xc]
        R.st[0] = R.st[0] * 0.01; // 8488d2: fmul qword ptr [0x967898]
        { pc = 565; continue; }
      case 565: // 8488d8
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8488d8, R); }
        R.m.wf64(((esp + 0xc) | 0) >>> 0, R.st[0]); R.fpop(); // 8488d8: fstp qword ptr [esp + 0xc]
        { pc = 566; continue; }
      case 566: // 8488dc
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8488dc, R); }
        edi = m.s32((ebp + 0x8 /*arg0*/) >>> 0); // 8488dc: mov edi, dword ptr [ebp + 8]
        { pc = 567; continue; }
      case 567: // 8488df
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8488df, R); }
        ecx = m.s32((esp + 0x30 /*locd0*/) >>> 0); // 8488df: mov ecx, dword ptr [esp + 0x30]
        fr = (ecx & ecx) | 0; fk = 10; // 8488e3: test ecx, ecx
        if (fr !== 0) { pc = 580; continue; } // 8488e5: jne 0x84899d
        { pc = 568; continue; }
      case 568: // 8488eb
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8488eb, R); }
        eax = m.s32((edi + 0x1a) >>> 0); // 8488eb: mov eax, dword ptr [edi + 0x1a]
        eax = (eax & -256) | (((m.u8((eax + 0x7e) >>> 0)) & 0xff) << 0); // 8488ee: mov al, byte ptr [eax + 0x7e]
        fa = (eax & 0xff); fb = 0x1; fk = 0; // 8488f1: cmp al, 1
        if (((fa) << 24 >> 24) < ((fb) << 24 >> 24)) { pc = 570; continue; } // 8488f3: jl 0x8488f9
        { pc = 569; continue; }
      case 569: // 8488f5
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8488f5, R); }
        fa = (eax & 0xff); fb = 0x3; fk = 0; // 8488f5: cmp al, 3
        if (((fa) << 24 >> 24) <= ((fb) << 24 >> 24)) { pc = 571; continue; } // 8488f7: jle 0x8488fb
        { pc = 570; continue; }
      case 570: // 8488f9
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8488f9, R); }
        eax = (eax & -256) | (((0x3) & 0xff) << 0); // 8488f9: mov al, 3
        { pc = 571; continue; }
      case 571: // 8488fb
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8488fb, R); }
        { const p = ((eax << 24) >> 24) * (((eax & 0xff)) << 24 >> 24); eax = (eax & -65536) | (p & 0xffff); } // 8488fb: imul al
        m.w8((esp + 0x56 /*locaa*/) >>> 0, (eax & 0xff)); // 8488fd: mov byte ptr [esp + 0x56], al
        eax = m.s32((edi + 0x61) >>> 0); // 848901: mov eax, dword ptr [edi + 0x61]
        ecx = (((m.u16((eax + 0xd) >>> 0)) << 16 >> 16)) | 0; // 848904: movsx ecx, word ptr [eax + 0xd]
        edx = (((m.u16((eax + 0xb) >>> 0)) << 16 >> 16)) | 0; // 848908: movsx edx, word ptr [eax + 0xb]
        eax = (((m.u16((eax + 0x9) >>> 0)) << 16 >> 16)) | 0; // 84890c: movsx eax, word ptr [eax + 9]
        ecx = ((ecx + edx) | 0) | 0; // 848910: add ecx, edx
        ecx = ((ecx + eax) | 0) | 0; // 848912: add ecx, eax
        eax = 0x55555556; // 848914: mov eax, 0x55555556
        { const p = BigInt(eax) * BigInt(ecx); eax = Number(BigInt.asIntN(32, p)); edx = Number(BigInt.asIntN(32, p >> 32n));  } // 848919: imul ecx
        ecx = edx; // 84891b: mov ecx, edx
        ecx = ((ecx >>> 31) | 0) | 0; // 84891d: shr ecx, 0x1f
        edx = ((edx + ecx) | 0) | 0; // 848920: add edx, ecx
        edx = ((((edx & 0xffff)) << 16 >> 16)) | 0; // 848922: movsx edx, dx
        m.w32((esp + 0x24 /*locdc*/) >>> 0, edx); // 848925: mov dword ptr [esp + 0x24], edx
        R.fpush(R.m.s32(((esp + 0x24) | 0) >>> 0)); // 848929: fild dword ptr [esp + 0x24]
        R.st[0] = R.st[0] * 1.5; // 84892d: fmul qword ptr [0x968940]
        R.st[0] = R.st[0] - 5000.0; // 848933: fsub qword ptr [0x9688e8]
        R.ftol(); eax = R.eax; edx = R.edx; // 848939: call 0x945640
        esi = m.s32((ebp + 0x8 /*arg0*/) >>> 0); // 84893e: mov esi, dword ptr [ebp + 8]
        ebx = eax; // 848941: mov ebx, eax
        { pc = 572; continue; }
      case 572: // 848943
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x848943, R); }
        edi = m.s32((ebp + 0xc /*arg1*/) >>> 0); // 848943: mov edi, dword ptr [ebp + 0xc]
        { pc = 573; continue; }
      case 573: // 848946
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x848946, R); }
        fa = edi; fb = m.s32((esp + 0x30 /*locd0*/) >>> 0); fk = 2; // 848946: cmp edi, dword ptr [esp + 0x30]
        if (fa === fb) { pc = 818; break out; } // 84894a: je 0x8497c2
        { pc = 574; continue; }
      case 574: // 848950
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x848950, R); }
        eax = m.s32((edi + 0x57) >>> 0); // 848950: mov eax, dword ptr [edi + 0x57]
        fr = (eax & eax) | 0; fk = 10; // 848953: test eax, eax
        if (fr === 0) { pc = 668; break out; } // 848955: je 0x84900c
        { pc = 575; continue; }
      case 575: // 84895b
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x84895b, R); }
        edx = m.s32((eax) >>> 0); // 84895b: mov edx, dword ptr [eax]
        eax = m.s32(0x9cf764); // 84895d: mov eax, dword ptr [0x9cf764]
        fa = edx; fb = eax; fk = 2; // 848962: cmp edx, eax
        if (fa === fb) { pc = 668; break out; } // 848964: je 0x84900c
        { pc = 576; continue; }
      case 576: // 84896a
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x84896a, R); }
        fa = m.s32((esi + 0x39) >>> 0); fb = edi; fk = 2; // 84896a: cmp dword ptr [esi + 0x39], edi
        if (fa !== fb) { pc = 670; break out; } // 84896d: jne 0x84901a
        { pc = 577; continue; }
      case 577: // 848973
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x848973, R); }
        eax = m.s32((esi + 0x61) >>> 0); // 848973: mov eax, dword ptr [esi + 0x61]
        fr = (eax & eax) | 0; fk = 10; // 848976: test eax, eax
        if (fr === 0) { pc = 670; break out; } // 848978: je 0x84901a
        { pc = 578; continue; }
      case 578: // 84897e
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x84897e, R); }
        eax = (eax & -256) | (((m.u8((eax + 0x45) >>> 0)) & 0xff) << 0); // 84897e: mov al, byte ptr [eax + 0x45]
        fa = (eax & 0xff); fb = 0xa; fk = 0; // 848981: cmp al, 0xa
        if (((fa) << 24 >> 24) <= ((fb) << 24 >> 24)) { pc = 670; break out; } // 848983: jle 0x84901a
        { pc = 579; continue; }
      case 579: // 848989
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x848989, R); }
        eax = ((((eax & 0xff)) << 24 >> 24)) | 0; // 848989: movsx eax, al
        m.w32((esp + 0x24 /*locdc*/) >>> 0, eax); // 84898c: mov dword ptr [esp + 0x24], eax
        R.fpush(R.m.s32(((esp + 0x24) | 0) >>> 0)); // 848990: fild dword ptr [esp + 0x24]
        R.st[0] = R.st[0] * R.f64(((esp + 0xc) | 0)); // 848994: fmul qword ptr [esp + 0xc]
        { pc = 669; break out; } // 848998: jmp 0x849010
      case 580: // 84899d
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x84899d, R); }
        eax = m.s32((ecx + 0x53) >>> 0); // 84899d: mov eax, dword ptr [ecx + 0x53]
        fr = (eax & eax) | 0; fk = 10; // 8489a0: test eax, eax
        if (fr === 0) { pc = 583; continue; } // 8489a2: je 0x8489af
        { pc = 581; continue; }
      case 581: // 8489a4
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8489a4, R); }
        eax = (eax & -256) | (((m.u8((eax + 0x7e) >>> 0)) & 0xff) << 0); // 8489a4: mov al, byte ptr [eax + 0x7e]
        fa = (eax & 0xff); fb = 0x1; fk = 0; // 8489a7: cmp al, 1
        if (((fa) << 24 >> 24) < ((fb) << 24 >> 24)) { pc = 583; continue; } // 8489a9: jl 0x8489af
        { pc = 582; continue; }
      case 582: // 8489ab
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8489ab, R); }
        fa = (eax & 0xff); fb = 0x3; fk = 0; // 8489ab: cmp al, 3
        if (((fa) << 24 >> 24) <= ((fb) << 24 >> 24)) { pc = 584; continue; } // 8489ad: jle 0x8489b1
        { pc = 583; continue; }
      case 583: // 8489af
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8489af, R); }
        eax = (eax & -256) | (((0x3) & 0xff) << 0); // 8489af: mov al, 3
        { pc = 584; continue; }
      case 584: // 8489b1
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8489b1, R); }
        { const p = ((eax << 24) >> 24) * (((eax & 0xff)) << 24 >> 24); eax = (eax & -65536) | (p & 0xffff); } // 8489b1: imul al
        m.w8((esp + 0x56 /*locaa*/) >>> 0, (eax & 0xff)); // 8489b3: mov byte ptr [esp + 0x56], al
        eax = m.s32((ecx + 0x69) >>> 0); // 8489b7: mov eax, dword ptr [ecx + 0x69]
        fr = (eax & eax) | 0; fk = 10; // 8489ba: test eax, eax
        if (fr === 0) { pc = 591; continue; } // 8489bc: je 0x848a44
        { pc = 585; continue; }
      case 585: // 8489c2
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8489c2, R); }
        eax = m.s32((eax + 0x38) >>> 0); // 8489c2: mov eax, dword ptr [eax + 0x38]
        fr = (eax & eax) | 0; fk = 10; // 8489c5: test eax, eax
        if (fr === 0) { pc = 591; continue; } // 8489c7: je 0x848a44
        { pc = 586; continue; }
      case 586: // 8489c9
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8489c9, R); }
        eax = (eax & -256) | (((m.u8((eax + 0x33) >>> 0)) & 0xff) << 0); // 8489c9: mov al, byte ptr [eax + 0x33]
        fr = ((eax & 0xff) & (eax & 0xff)) & 0xff; fk = 8; // 8489cc: test al, al
        if (fr !== 0) { pc = 588; continue; } // 8489ce: jne 0x8489e7
        { pc = 587; continue; }
      case 587: // 8489d0
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8489d0, R); }
        eax = m.s32((esp + 0x30 /*locd0*/) >>> 0); // 8489d0: mov eax, dword ptr [esp + 0x30]
        edi = (edi & -65536) | (((m.u16((eax + 0x80) >>> 0)) & 0xffff) << 0); // 8489d4: mov di, word ptr [eax + 0x80]
        esi = ((((edi & 0xffff)) << 16 >> 16)) | 0; // 8489db: movsx esi, di
        eax = esi; // 8489de: mov eax, esi
        edx = eax >> 31; // 8489e0: cdq
        eax = ((eax - edx) | 0) | 0; // 8489e1: sub eax, edx
        eax = (eax >> 1) | 0; // 8489e3: sar eax, 1
        { pc = 592; continue; } // 8489e5: jmp 0x848a65
      case 588: // 8489e7
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8489e7, R); }
        ebx = m.s32((esp + 0x30 /*locd0*/) >>> 0); // 8489e7: mov ebx, dword ptr [esp + 0x30]
        ecx = ((((eax & 0xff)) << 24 >> 24)) | 0; // 8489eb: movsx ecx, al
        edi = (edi & -65536) | (((m.u16((ebx + 0x80) >>> 0)) & 0xffff) << 0); // 8489ee: mov di, word ptr [ebx + 0x80]
        eax = -2004318071; // 8489f5: mov eax, 0x88888889
        esi = ((((edi & 0xffff)) << 16 >> 16)) | 0; // 8489fa: movsx esi, di
        ecx = (Math.imul(esi, ecx)) | 0; // 8489fd: imul ecx, esi
        { const p = BigInt(eax) * BigInt(ecx); eax = Number(BigInt.asIntN(32, p)); edx = Number(BigInt.asIntN(32, p >> 32n));  } // 848a00: imul ecx
        edx = ((edx + ecx) | 0) | 0; // 848a02: add edx, ecx
        m.w32((esp + 0x34 /*loccc*/) >>> 0, esi); // 848a04: mov dword ptr [esp + 0x34], esi
        R.fpush(R.m.s32(((esp + 0x34) | 0) >>> 0)); // 848a08: fild dword ptr [esp + 0x34]
        edx = (edx >> 3) | 0; // 848a0c: sar edx, 3
        ecx = edx; // 848a0f: mov ecx, edx
        R.st[0] = R.st[0] * 0.2857142857142857; // 848a11: fmul qword ptr [0x96d5e0]
        ecx = ((ecx >>> 31) | 0) | 0; // 848a17: shr ecx, 0x1f
        edx = ((edx + ecx) | 0) | 0; // 848a1a: add edx, ecx
        m.w32((esp + 0x44 /*locbc*/) >>> 0, edx); // 848a1c: mov dword ptr [esp + 0x44], edx
        R.fpush(R.m.s32(((esp + 0x44) | 0) >>> 0)); // 848a20: fild dword ptr [esp + 0x44]
        R.m.wf64(((esp + 0x44) | 0) >>> 0, R.st[0]); R.fpop(); // 848a24: fstp qword ptr [esp + 0x44]
        R.fcom(R.st[0], R.f64(((esp + 0x44) | 0))); // 848a28: fcom qword ptr [esp + 0x44]
        eax = (eax & -65536) | R.sw(); // 848a2c: fnstsw ax
        fr = (((eax >>> 8) & 0xff) & 0x41) & 0xff; fk = 8; // 848a2e: test ah, 0x41
        if (fr === 0) { pc = 590; continue; } // 848a31: je 0x848a39
        { pc = 589; continue; }
      case 589: // 848a33
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x848a33, R); }
        R.fpop(); // 848a33: fstp st(0)
        R.fpush(R.f64(((esp + 0x44) | 0))); // 848a35: fld qword ptr [esp + 0x44]
        { pc = 590; continue; }
      case 590: // 848a39
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x848a39, R); }
        R.ftol(); eax = R.eax; edx = R.edx; // 848a39: call 0x945640
        m.w32((esp + 0x44 /*locbc*/) >>> 0, eax); // 848a3e: mov dword ptr [esp + 0x44], eax
        { pc = 593; continue; } // 848a42: jmp 0x848a6d
      case 591: // 848a44
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x848a44, R); }
        edx = m.s32((esp + 0x30 /*locd0*/) >>> 0); // 848a44: mov edx, dword ptr [esp + 0x30]
        edi = (edi & -65536) | (((m.u16((edx + 0x80) >>> 0)) & 0xffff) << 0); // 848a48: mov di, word ptr [edx + 0x80]
        esi = ((((edi & 0xffff)) << 16 >> 16)) | 0; // 848a4f: movsx esi, di
        m.w32((esp + 0x34 /*loccc*/) >>> 0, esi); // 848a52: mov dword ptr [esp + 0x34], esi
        R.fpush(R.m.s32(((esp + 0x34) | 0) >>> 0)); // 848a56: fild dword ptr [esp + 0x34]
        R.st[0] = R.st[0] * 0.2857142857142857; // 848a5a: fmul qword ptr [0x96d5e0]
        R.ftol(); eax = R.eax; edx = R.edx; // 848a60: call 0x945640
        { pc = 592; continue; }
      case 592: // 848a65
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x848a65, R); }
        ebx = m.s32((esp + 0x30 /*locd0*/) >>> 0); // 848a65: mov ebx, dword ptr [esp + 0x30]
        m.w32((esp + 0x44 /*locbc*/) >>> 0, eax); // 848a69: mov dword ptr [esp + 0x44], eax
        { pc = 593; continue; }
      case 593: // 848a6d
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x848a6d, R); }
        eax = m.s32((ebx + 0x57) >>> 0); // 848a6d: mov eax, dword ptr [ebx + 0x57]
        fr = (eax & eax) | 0; fk = 10; // 848a70: test eax, eax
        if (fr === 0) { pc = 601; break out; } // 848a72: je 0x848ad3
        { pc = 594; continue; }
      case 594: // 848a74
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x848a74, R); }
        fa = (edi & 0xffff); fb = 0x1d4c; fk = 1; // 848a74: cmp di, 0x1d4c
        if (((fa) << 16 >> 16) < ((fb) << 16 >> 16)) { pc = 599; break out; } // 848a79: jl 0x848aa0
        { pc = 595; continue; }
      case 595: // 848a7b
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x848a7b, R); }
        fa = m.s32((ebx + 0x73) >>> 0); fb = 0x88b8; fk = 2; // 848a7b: cmp dword ptr [ebx + 0x73], 0x88b8
        if (fa <= fb) { pc = 599; break out; } // 848a82: jle 0x848aa0
        { pc = 596; break out; }
      default: throw new Error(`f_846920: blok ${pc}`);
    }
  }
  R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.lk = fk; R.la = fa; R.lb = fb; R.lr = fr;
  return pc;
}
function f_846920_5(R: X86, pc: number): number {
  const m = R.m;
  let eax = R.eax, ebx = R.ebx, ecx = R.ecx, edx = R.edx, esi = R.esi, edi = R.edi, ebp = R.ebp, esp = R.esp;
  let fk = R.lk, fa = R.la, fb = R.lb, fr = R.lr;
  out: for (;;) {
    switch (pc) {
      case 596: // 848a84
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x848a84, R); }
        eax = (((m.u16((eax + 0x69) >>> 0)) << 16 >> 16)) | 0; // 848a84: movsx eax, word ptr [eax + 0x69]
        ecx = (((eax + eax * 2) | 0)) | 0; // 848a88: lea ecx, [eax + eax*2]
        eax = (((eax + ecx * 8) | 0)) | 0; // 848a8b: lea eax, [eax + ecx*8]
        eax = (((eax + eax * 4) | 0)) | 0; // 848a8e: lea eax, [eax + eax*4]
        eax = (eax << 2) | 0; // 848a91: shl eax, 2
        fa = eax; fb = esi; fk = 2; // 848a94: cmp eax, esi
        if (fa <= fb) { pc = 598; continue; } // 848a96: jle 0x848a9c
        { pc = 597; continue; }
      case 597: // 848a98
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x848a98, R); }
        edx = eax; // 848a98: mov edx, eax
        { pc = 602; continue; } // 848a9a: jmp 0x848ad5
      case 598: // 848a9c
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x848a9c, R); }
        edx = esi; // 848a9c: mov edx, esi
        { pc = 602; continue; } // 848a9e: jmp 0x848ad5
      case 599: // 848aa0
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x848aa0, R); }
        ecx = (((m.u16((eax + 0x69) >>> 0)) << 16 >> 16)) | 0; // 848aa0: movsx ecx, word ptr [eax + 0x69]
        edx = (((ecx + ecx * 2) | 0)) | 0; // 848aa4: lea edx, [ecx + ecx*2]
        eax = (((ecx + edx * 8) | 0)) | 0; // 848aa7: lea eax, [ecx + edx*8]
        edx = (((eax + eax * 4) | 0)) | 0; // 848aaa: lea edx, [eax + eax*4]
        eax = esi; // 848aad: mov eax, esi
        m.w32((esp + 0x34 /*loccc*/) >>> 0, edx); // 848aaf: mov dword ptr [esp + 0x34], edx
        edx = eax >> 31; // 848ab3: cdq
        eax = ((eax - edx) | 0) | 0; // 848ab4: sub eax, edx
        edx = m.s32((esp + 0x34 /*loccc*/) >>> 0); // 848ab6: mov edx, dword ptr [esp + 0x34]
        eax = (eax >> 1) | 0; // 848aba: sar eax, 1
        edx = (((eax + edx * 2) | 0)) | 0; // 848abc: lea edx, [eax + edx*2]
        eax = (((ecx + ecx * 2) | 0)) | 0; // 848abf: lea eax, [ecx + ecx*2]
        eax = (((ecx + eax * 8) | 0)) | 0; // 848ac2: lea eax, [ecx + eax*8]
        eax = (((eax + eax * 4) | 0)) | 0; // 848ac5: lea eax, [eax + eax*4]
        eax = (eax << 2) | 0; // 848ac8: shl eax, 2
        fa = eax; fb = edx; fk = 2; // 848acb: cmp eax, edx
        if (fa <= fb) { pc = 602; continue; } // 848acd: jle 0x848ad5
        { pc = 600; continue; }
      case 600: // 848acf
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x848acf, R); }
        edx = eax; // 848acf: mov edx, eax
        { pc = 602; continue; } // 848ad1: jmp 0x848ad5
      case 601: // 848ad3
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x848ad3, R); }
        edx = edi; // 848ad3: mov edx, edi
        { pc = 602; continue; }
      case 602: // 848ad5
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x848ad5, R); }
        eax = m.s32((ebx + 0x1db) >>> 0); // 848ad5: mov eax, dword ptr [ebx + 0x1db]
        m.w32((esp + 0x6c /*loc94*/) >>> 0, edx); // 848adb: mov dword ptr [esp + 0x6c], edx
        fa = eax; fb = -1; fk = 2; // 848adf: cmp eax, -1
        if (fa <= fb) { pc = 605; continue; } // 848ae2: jle 0x848af3
        { pc = 603; continue; }
      case 603: // 848ae4
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x848ae4, R); }
        fa = eax; fb = m.s32(0x9cf6f8); fk = 2; // 848ae4: cmp eax, dword ptr [0x9cf6f8]
        if (fa !== fb) { pc = 606; continue; } // 848aea: jne 0x848b09
        { pc = 604; continue; }
      case 604: // 848aec
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x848aec, R); }
        fa = (edi & 0xffff); fb = 0x1388; fk = 1; // 848aec: cmp di, 0x1388
        if (((fa) << 16 >> 16) < ((fb) << 16 >> 16)) { pc = 606; continue; } // 848af1: jl 0x848b09
        { pc = 605; continue; }
      case 605: // 848af3
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x848af3, R); }
        eax = m.s32((ebx) >>> 0); // 848af3: mov eax, dword ptr [ebx]
        ecx = (((eax + eax * 2) | 0)) | 0; // 848af5: lea ecx, [eax + eax*2]
        eax = m.s32(0xae2d14); // 848af8: mov eax, dword ptr [0xae2d14]
        eax = m.s32((eax + ecx * 2) >>> 0); // 848afd: mov eax, dword ptr [eax + ecx*2]
        fa = eax; fb = -1; fk = 2; // 848b00: cmp eax, -1
        if (fa <= fb) { pc = 615; continue; } // 848b03: jle 0x848b9e
        { pc = 606; continue; }
      case 606: // 848b09
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x848b09, R); }
        ecx = (((eax + eax * 2) | 0)) | 0; // 848b09: lea ecx, [eax + eax*2]
        ecx = (((ecx + ecx * 8) | 0)) | 0; // 848b0c: lea ecx, [ecx + ecx*8]
        ecx = (ecx << 2) | 0; // 848b0f: shl ecx, 2
        ecx = ((ecx - eax) | 0) | 0; // 848b12: sub ecx, eax
        eax = m.s32(0xae23d0); // 848b14: mov eax, dword ptr [0xae23d0]
        ecx = ((ecx + eax) | 0) | 0; // 848b19: add ecx, eax
        fr = (ecx & ecx) | 0; fk = 10; // 848b1b: test ecx, ecx
        m.w32((esp + 0x78 /*loc88*/) >>> 0, ecx); // 848b1d: mov dword ptr [esp + 0x78], ecx
        if (fr === 0) { pc = 615; continue; } // 848b21: je 0x848b9e
        { pc = 607; continue; }
      case 607: // 848b23
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x848b23, R); }
        eax = m.s32((ecx) >>> 0); // 848b23: mov eax, dword ptr [ecx]
        ecx = m.s32(0x9cf6e8); // 848b25: mov ecx, dword ptr [0x9cf6e8]
        fa = eax; fb = ecx; fk = 2; // 848b2b: cmp eax, ecx
        if (fa !== fb) { pc = 609; continue; } // 848b2d: jne 0x848b36
        { pc = 608; continue; }
      case 608: // 848b2f
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x848b2f, R); }
        ebx = 0x3a98; // 848b2f: mov ebx, 0x3a98
        { pc = 610; continue; } // 848b34: jmp 0x848b43
      case 609: // 848b36
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x848b36, R); }
        ecx = m.s32((esp + 0x78 /*loc88*/) >>> 0); // 848b36: mov ecx, dword ptr [esp + 0x78]
        ebx = (ebx & -65536) | (((m.u16((ecx + 0x69) >>> 0)) & 0xffff) << 0); // 848b3a: mov bx, word ptr [ecx + 0x69]
        ebx = (ebx & -65536) | (((Math.imul((((ebx & 0xffff)) << 16 >> 16), 0x258) & 0xffff) & 0xffff) << 0); // 848b3e: imul bx, bx, 0x258
        { pc = 610; continue; }
      case 610: // 848b43
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x848b43, R); }
        edx = m.s32(0xadadfc); // 848b43: mov edx, dword ptr [0xadadfc]
        edi = m.s32((esp + 0x30 /*locd0*/) >>> 0); // 848b49: mov edi, dword ptr [esp + 0x30]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edi); // 848b4d: push edi
        eax = m.s32((edx + eax * 4) >>> 0); // 848b4e: mov eax, dword ptr [edx + eax*4]
        ecx = m.s32((eax + 0x8) >>> 0); // 848b51: mov ecx, dword ptr [eax + 8]
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x4a4850, CV7); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 848b54: call 0x4a4850
        fr = (eax & eax) | 0; fk = 10; // 848b59: test eax, eax
        if (fr === 0) { pc = 618; continue; } // 848b5b: je 0x848bcf
        { pc = 611; continue; }
      case 611: // 848b5d
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x848b5d, R); }
        ecx = (ecx & -256) | (((m.u8((eax + 0x4) >>> 0)) & 0xff) << 0); // 848b5d: mov cl, byte ptr [eax + 4]
        fr = ((ecx & 0xff) & (ecx & 0xff)) & 0xff; fk = 8; // 848b60: test cl, cl
        if (fr !== 0) { pc = 618; continue; } // 848b62: jne 0x848bcf
        { pc = 612; continue; }
      case 612: // 848b64
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x848b64, R); }
        eax = (eax & -256) | (((m.u8((eax + 0x72) >>> 0)) & 0xff) << 0); // 848b64: mov al, byte ptr [eax + 0x72]
        fa = (eax & 0xff); fb = 0x1; fk = 0; // 848b67: cmp al, 1
        if (fa < fb) { pc = 618; continue; } // 848b69: jb 0x848bcf
        { pc = 613; continue; }
      case 613: // 848b6b
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x848b6b, R); }
        fa = (eax & 0xff); fb = 0x10; fk = 0; // 848b6b: cmp al, 0x10
        if (fa > fb) { pc = 618; continue; } // 848b6d: ja 0x848bcf
        { pc = 614; continue; }
      case 614: // 848b6f
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x848b6f, R); }
        eax = (eax & 0xff) | 0; // 848b6f: and eax, 0xff
        m.w32((esp + 0x34 /*loccc*/) >>> 0, eax); // 848b74: mov dword ptr [esp + 0x34], eax
        R.fpush(R.m.s32(((esp + 0x34) | 0) >>> 0)); // 848b78: fild dword ptr [esp + 0x34]
        ecx = ((((ebx & 0xffff)) << 16 >> 16)) | 0; // 848b7c: movsx ecx, bx
        R.st[0] = R.st[0] * 0.02; // 848b7f: fmul qword ptr [0x968a98]
        m.w32((esp + 0x34 /*loccc*/) >>> 0, ecx); // 848b85: mov dword ptr [esp + 0x34], ecx
        R.st[0] = 1.32 - R.st[0]; // 848b89: fsubr qword ptr [0x96af38]
        R.fpush(R.m.s32(((esp + 0x34) | 0) >>> 0)); // 848b8f: fild dword ptr [esp + 0x34]
        R.st[1] = R.st[1] * R.st[0]; R.fpop(); // 848b93: fmulp st(1)
        R.ftol(); eax = R.eax; edx = R.edx; // 848b95: call 0x945640
        ebx = eax; // 848b9a: mov ebx, eax
        { pc = 618; continue; } // 848b9c: jmp 0x848bcf
      case 615: // 848b9e
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x848b9e, R); }
        edx = ((((edx & 0xffff)) << 16 >> 16)) | 0; // 848b9e: movsx edx, dx
        m.w32((esp + 0x34 /*loccc*/) >>> 0, edx); // 848ba1: mov dword ptr [esp + 0x34], edx
        R.fpush(R.m.s32(((esp + 0x34) | 0) >>> 0)); // 848ba5: fild dword ptr [esp + 0x34]
        R.st[0] = R.st[0] * 0.8; // 848ba9: fmul qword ptr [0x9689b0]
        R.fcom(R.st[0], 7000.0); // 848baf: fcom qword ptr [0x96d470]
        eax = (eax & -65536) | R.sw(); // 848bb5: fnstsw ax
        fr = (((eax >>> 8) & 0xff) & 0x1) & 0xff; fk = 8; // 848bb7: test ah, 1
        if (fr !== 0) { pc = 617; continue; } // 848bba: jne 0x848bc4
        { pc = 616; continue; }
      case 616: // 848bbc
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x848bbc, R); }
        R.fpop(); // 848bbc: fstp st(0)
        R.fpush(7000.0); // 848bbe: fld qword ptr [0x96d470]
        { pc = 617; continue; }
      case 617: // 848bc4
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x848bc4, R); }
        R.ftol(); eax = R.eax; edx = R.edx; // 848bc4: call 0x945640
        edi = m.s32((esp + 0x30 /*locd0*/) >>> 0); // 848bc9: mov edi, dword ptr [esp + 0x30]
        ebx = eax; // 848bcd: mov ebx, eax
        { pc = 618; continue; }
      case 618: // 848bcf
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x848bcf, R); }
        eax = m.s32((edi + 0xcf) >>> 0); // 848bcf: mov eax, dword ptr [edi + 0xcf]
        fr = (eax & eax) | 0; fk = 10; // 848bd5: test eax, eax
        if (fr !== 0) { pc = 620; continue; } // 848bd7: jne 0x848bf1
        { pc = 619; continue; }
      case 619: // 848bd9
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x848bd9, R); }
        eax = (((m.u16((esp + 0x6c /*loc94*/) >>> 0)) << 16 >> 16)) | 0; // 848bd9: movsx eax, word ptr [esp + 0x6c]
        m.w32((esp + 0x34 /*loccc*/) >>> 0, eax); // 848bde: mov dword ptr [esp + 0x34], eax
        R.fpush(R.m.s32(((esp + 0x34) | 0) >>> 0)); // 848be2: fild dword ptr [esp + 0x34]
        R.st[0] = R.st[0] * 0.75; // 848be6: fmul qword ptr [0x969040]
        { pc = 628; continue; } // 848bec: jmp 0x848d0c
      case 620: // 848bf1
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x848bf1, R); }
        eax = m.s32((eax + 0x69) >>> 0); // 848bf1: mov eax, dword ptr [eax + 0x69]
        fr = (eax & eax) | 0; fk = 10; // 848bf4: test eax, eax
        if (fr !== 0) { pc = 622; continue; } // 848bf6: jne 0x848c10
        { pc = 621; continue; }
      case 621: // 848bf8
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x848bf8, R); }
        ecx = (((m.u16((esp + 0x6c /*loc94*/) >>> 0)) << 16 >> 16)) | 0; // 848bf8: movsx ecx, word ptr [esp + 0x6c]
        m.w32((esp + 0x34 /*loccc*/) >>> 0, ecx); // 848bfd: mov dword ptr [esp + 0x34], ecx
        R.fpush(R.m.s32(((esp + 0x34) | 0) >>> 0)); // 848c01: fild dword ptr [esp + 0x34]
        R.st[0] = R.st[0] * 0.75; // 848c05: fmul qword ptr [0x969040]
        { pc = 628; continue; } // 848c0b: jmp 0x848d0c
      case 622: // 848c10
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x848c10, R); }
        ecx = m.s32(0xb67a44); // 848c10: mov ecx, dword ptr [0xb67a44]
        esi = (esi & -65536) | (((m.u16((eax + 0xa) >>> 0)) & 0xffff) << 0); // 848c16: mov si, word ptr [eax + 0xa]
        fr = (ecx & ecx) | 0; fk = 10; // 848c1a: test ecx, ecx
        if (fr === 0) { pc = 629; continue; } // 848c1c: je 0x848d13
        { pc = 623; continue; }
      case 623: // 848c22
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x848c22, R); }
        eax = m.s32((edi) >>> 0); // 848c22: mov eax, dword ptr [edi]
        ecx = m.s32((ecx) >>> 0); // 848c24: mov ecx, dword ptr [ecx]
        edx = (((eax + eax * 8) | 0)) | 0; // 848c26: lea edx, [eax + eax*8]
        eax = (((eax + edx * 8) | 0)) | 0; // 848c29: lea eax, [eax + edx*8]
        edx = (edx & -65536) | (((m.u16((eax + ecx + 0x8) >>> 0)) & 0xffff) << 0); // 848c2c: mov dx, word ptr [eax + ecx + 8]
        eax = ((eax + ecx) | 0) | 0; // 848c31: add eax, ecx
        edx = ((((edx & 0xffff)) << 16 >> 16)) | 0; // 848c33: movsx edx, dx
        ecx = (ecx & -65536) | (((m.u16((eax + 0x6) >>> 0)) & 0xffff) << 0); // 848c36: mov cx, word ptr [eax + 6]
        eax = (((m.u16((eax + 0xa) >>> 0)) << 16 >> 16)) | 0; // 848c3a: movsx eax, word ptr [eax + 0xa]
        m.w32((esp + 0x34 /*loccc*/) >>> 0, eax); // 848c3e: mov dword ptr [esp + 0x34], eax
        R.fpush(R.m.s32(((esp + 0x34) | 0) >>> 0)); // 848c42: fild dword ptr [esp + 0x34]
        m.w32((esp + 0x34 /*loccc*/) >>> 0, edx); // 848c46: mov dword ptr [esp + 0x34], edx
        R.fpush(R.m.s32(((esp + 0x34) | 0) >>> 0)); // 848c4a: fild dword ptr [esp + 0x34]
        eax = ((((ecx & 0xffff)) << 16 >> 16)) | 0; // 848c4e: movsx eax, cx
        R.st[1] = R.st[1] + R.st[0]; R.fpop(); // 848c51: faddp st(1)
        m.w32((esp + 0x34 /*loccc*/) >>> 0, eax); // 848c53: mov dword ptr [esp + 0x34], eax
        R.st[0] = R.st[0] * 0.25; // 848c57: fmul qword ptr [0x9689e0]
        R.fpush(R.m.s32(((esp + 0x34) | 0) >>> 0)); // 848c5d: fild dword ptr [esp + 0x34]
        R.st[0] = R.st[0] * 0.5; // 848c61: fmul qword ptr [0x968968]
        R.st[1] = R.st[1] + R.st[0]; R.fpop(); // 848c67: faddp st(1)
        R.ftol(); eax = R.eax; edx = R.edx; // 848c69: call 0x945640
        fa = (eax & 0xffff); fb = 0x1388; fk = 1; // 848c6e: cmp ax, 0x1388
        if (((fa) << 16 >> 16) >= ((fb) << 16 >> 16)) { pc = 626; continue; } // 848c72: jge 0x848cc1
        { pc = 624; continue; }
      case 624: // 848c74
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x848c74, R); }
        ecx = ((((eax & 0xffff)) << 16 >> 16)) | 0; // 848c74: movsx ecx, ax
        m.w32((esp + 0x34 /*loccc*/) >>> 0, ecx); // 848c77: mov dword ptr [esp + 0x34], ecx
        R.fpush(R.m.s32(((esp + 0x34) | 0) >>> 0)); // 848c7b: fild dword ptr [esp + 0x34]
        edx = ((((esi & 0xffff)) << 16 >> 16)) | 0; // 848c7f: movsx edx, si
        R.st[0] = R.st[0] * 0.0008; // 848c82: fmul qword ptr [0x96a618]
        m.w32((esp + 0x34 /*loccc*/) >>> 0, edx); // 848c88: mov dword ptr [esp + 0x34], edx
        R.st[0] = 5.0 - R.st[0]; // 848c8c: fsubr qword ptr [0x9688a0]
        R.fpush(R.m.s32(((esp + 0x34) | 0) >>> 0)); // 848c92: fild dword ptr [esp + 0x34]
        R.fpush(R.st[0]); // 848c96: fld st(0)
        R.st[0] = R.st[0] / R.st[2]; // 848c98: fdiv st(2)
        R.m.wf64(((esp + 0x34) | 0) >>> 0, R.st[0]); R.fpop(); // 848c9a: fstp qword ptr [esp + 0x34]
        { const t = R.st[0]; R.st[0] = R.st[1]; R.st[1] = t; } // 848c9e: fxch st(1)
        R.st[0] = R.st[0] * 1000.0; // 848ca0: fmul qword ptr [0x968908]
        R.st[0] = R.st[1] - R.st[0]; // 848ca6: fsubr st(1)
        { const t = R.st[0]; R.st[0] = R.st[1]; R.st[1] = t; } // 848ca8: fxch st(1)
        R.fpop(); // 848caa: fstp st(0)
        R.fpush(R.f64(((esp + 0x34) | 0))); // 848cac: fld qword ptr [esp + 0x34]
        R.fcom(R.st[0], R.st[1]); R.fpop(); // 848cb0: fcomp st(1)
        eax = (eax & -65536) | R.sw(); // 848cb2: fnstsw ax
        fr = (((eax >>> 8) & 0xff) & 0x41) & 0xff; fk = 8; // 848cb4: test ah, 0x41
        if (fr !== 0) { pc = 628; continue; } // 848cb7: jne 0x848d0c
        { pc = 625; continue; }
      case 625: // 848cb9
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x848cb9, R); }
        R.fpop(); // 848cb9: fstp st(0)
        R.fpush(R.f64(((esp + 0x34) | 0))); // 848cbb: fld qword ptr [esp + 0x34]
        { pc = 628; continue; } // 848cbf: jmp 0x848d0c
      case 626: // 848cc1
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x848cc1, R); }
        eax = ((((eax & 0xffff)) << 16 >> 16)) | 0; // 848cc1: movsx eax, ax
        m.w32((esp + 0x34 /*loccc*/) >>> 0, eax); // 848cc4: mov dword ptr [esp + 0x34], eax
        R.fpush(R.m.s32(((esp + 0x34) | 0) >>> 0)); // 848cc8: fild dword ptr [esp + 0x34]
        ecx = ((((esi & 0xffff)) << 16 >> 16)) | 0; // 848ccc: movsx ecx, si
        R.st[0] = R.st[0] * 0.0001; // 848ccf: fmul qword ptr [0x96a5c0]
        m.w32((esp + 0x34 /*loccc*/) >>> 0, ecx); // 848cd5: mov dword ptr [esp + 0x34], ecx
        R.st[0] = R.st[0] + 0.5; // 848cd9: fadd qword ptr [0x968968]
        R.fpush(R.m.s32(((esp + 0x34) | 0) >>> 0)); // 848cdf: fild dword ptr [esp + 0x34]
        R.fpush(R.st[0]); // 848ce3: fld st(0)
        R.st[0] = R.st[0] * R.st[2]; // 848ce5: fmul st(2)
        R.m.wf64(((esp + 0x34) | 0) >>> 0, R.st[0]); R.fpop(); // 848ce7: fstp qword ptr [esp + 0x34]
        { const t = R.st[0]; R.st[0] = R.st[1]; R.st[1] = t; } // 848ceb: fxch st(1)
        R.st[0] = R.st[0] * 1000.0; // 848ced: fmul qword ptr [0x968908]
        R.st[0] = R.st[0] + R.st[1]; // 848cf3: fadd st(1)
        { const t = R.st[0]; R.st[0] = R.st[1]; R.st[1] = t; } // 848cf5: fxch st(1)
        R.fpop(); // 848cf7: fstp st(0)
        R.fpush(R.f64(((esp + 0x34) | 0))); // 848cf9: fld qword ptr [esp + 0x34]
        R.fcom(R.st[0], R.st[1]); R.fpop(); // 848cfd: fcomp st(1)
        eax = (eax & -65536) | R.sw(); // 848cff: fnstsw ax
        fr = (((eax >>> 8) & 0xff) & 0x1) & 0xff; fk = 8; // 848d01: test ah, 1
        if (fr === 0) { pc = 628; continue; } // 848d04: je 0x848d0c
        { pc = 627; continue; }
      case 627: // 848d06
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x848d06, R); }
        R.fpop(); // 848d06: fstp st(0)
        R.fpush(R.f64(((esp + 0x34) | 0))); // 848d08: fld qword ptr [esp + 0x34]
        { pc = 628; continue; }
      case 628: // 848d0c
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x848d0c, R); }
        R.ftol(); eax = R.eax; edx = R.edx; // 848d0c: call 0x945640
        esi = eax; // 848d11: mov esi, eax
        { pc = 629; continue; }
      case 629: // 848d13
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x848d13, R); }
        eax = m.s32((esp + 0x30 /*locd0*/) >>> 0); // 848d13: mov eax, dword ptr [esp + 0x30]
        ecx = m.s32(0xae2a38); // 848d17: mov ecx, dword ptr [0xae2a38]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 848d1d: push eax
        edi = (edi & -65536) | (((m.u16((eax + 0x80) >>> 0)) & 0xffff) << 0); // 848d1e: mov di, word ptr [eax + 0x80]
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x5a0590, CV7); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 848d25: call 0x5a0590
        fr = (eax & eax) | 0; fk = 10; // 848d2a: test eax, eax
        if (fr === 0) { pc = 644; continue; } // 848d2c: je 0x848df6
        { pc = 630; continue; }
      case 630: // 848d32
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x848d32, R); }
        fa = m.u8((esp + 0x56 /*locaa*/) >>> 0); fb = 0x1; fk = 0; // 848d32: cmp byte ptr [esp + 0x56], 1
        if (fa !== fb) { pc = 644; continue; } // 848d37: jne 0x848df6
        { pc = 631; continue; }
      case 631: // 848d3d
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x848d3d, R); }
        ecx = m.s32((esp + 0x3c /*locc4*/) >>> 0); // 848d3d: mov ecx, dword ptr [esp + 0x3c]
        fr = (ecx & ecx) | 0; fk = 10; // 848d41: test ecx, ecx
        if (fr === 0) { pc = 644; continue; } // 848d43: je 0x848df6
        { pc = 632; continue; }
      case 632: // 848d49
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x848d49, R); }
        edx = ecx; // 848d49: mov edx, ecx
        ecx = m.s32((edx + 0x45) >>> 0); // 848d4b: mov ecx, dword ptr [edx + 0x45]
        fr = (ecx & ecx) | 0; fk = 10; // 848d4e: test ecx, ecx
        if (fr !== 0) { pc = 644; continue; } // 848d50: jne 0x848df6
        { pc = 633; continue; }
      case 633: // 848d56
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x848d56, R); }
        ecx = eax; // 848d56: mov ecx, eax
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x5986b0, CV0); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 848d58: call 0x5986b0
        fa = (eax & 0xff); fb = 0xfe; fk = 0; // 848d5d: cmp al, 0xfe
        if (fa === fb) { pc = 642; continue; } // 848d5f: je 0x848de9
        { pc = 634; continue; }
      case 634: // 848d65
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x848d65, R); }
        fa = (eax & 0xff); fb = 0x1; fk = 0; // 848d65: cmp al, 1
        if (fa === fb) { pc = 639; continue; } // 848d67: je 0x848dad
        { pc = 635; continue; }
      case 635: // 848d69
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x848d69, R); }
        fa = (eax & 0xff); fb = 0x2; fk = 0; // 848d69: cmp al, 2
        if (fa !== fb) { pc = 644; continue; } // 848d6b: jne 0x848df6
        { pc = 636; continue; }
      case 636: // 848d71
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x848d71, R); }
        eax = ((((edi & 0xffff)) << 16 >> 16)) | 0; // 848d71: movsx eax, di
        m.w32((esp + 0x34 /*loccc*/) >>> 0, eax); // 848d74: mov dword ptr [esp + 0x34], eax
        eax = ((eax + 0x5dc) | 0) | 0; // 848d78: add eax, 0x5dc
        R.fpush(R.m.s32(((esp + 0x34) | 0) >>> 0)); // 848d7d: fild dword ptr [esp + 0x34]
        m.w32((esp + 0x34 /*loccc*/) >>> 0, eax); // 848d81: mov dword ptr [esp + 0x34], eax
        R.st[0] = R.st[0] * 1.5; // 848d85: fmul qword ptr [0x968940]
        R.fpush(R.m.s32(((esp + 0x34) | 0) >>> 0)); // 848d8b: fild dword ptr [esp + 0x34]
        R.m.wf64(((esp + 0x34) | 0) >>> 0, R.st[0]); R.fpop(); // 848d8f: fstp qword ptr [esp + 0x34]
        R.fcom(R.st[0], R.f64(((esp + 0x34) | 0))); // 848d93: fcom qword ptr [esp + 0x34]
        eax = (eax & -65536) | R.sw(); // 848d97: fnstsw ax
        fr = (((eax >>> 8) & 0xff) & 0x41) & 0xff; fk = 8; // 848d99: test ah, 0x41
        if (fr === 0) { pc = 638; continue; } // 848d9c: je 0x848da4
        { pc = 637; continue; }
      case 637: // 848d9e
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x848d9e, R); }
        R.fpop(); // 848d9e: fstp st(0)
        R.fpush(R.f64(((esp + 0x34) | 0))); // 848da0: fld qword ptr [esp + 0x34]
        { pc = 638; continue; }
      case 638: // 848da4
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x848da4, R); }
        R.ftol(); eax = R.eax; edx = R.edx; // 848da4: call 0x945640
        edi = eax; // 848da9: mov edi, eax
        { pc = 644; continue; } // 848dab: jmp 0x848df6
      case 639: // 848dad
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x848dad, R); }
        eax = ((((edi & 0xffff)) << 16 >> 16)) | 0; // 848dad: movsx eax, di
        m.w32((esp + 0x34 /*loccc*/) >>> 0, eax); // 848db0: mov dword ptr [esp + 0x34], eax
        eax = ((eax + 0x2ee) | 0) | 0; // 848db4: add eax, 0x2ee
        R.fpush(R.m.s32(((esp + 0x34) | 0) >>> 0)); // 848db9: fild dword ptr [esp + 0x34]
        m.w32((esp + 0x34 /*loccc*/) >>> 0, eax); // 848dbd: mov dword ptr [esp + 0x34], eax
        R.st[0] = R.st[0] * 1.25; // 848dc1: fmul qword ptr [0x968928]
        R.fpush(R.m.s32(((esp + 0x34) | 0) >>> 0)); // 848dc7: fild dword ptr [esp + 0x34]
        R.m.wf64(((esp + 0x34) | 0) >>> 0, R.st[0]); R.fpop(); // 848dcb: fstp qword ptr [esp + 0x34]
        R.fcom(R.st[0], R.f64(((esp + 0x34) | 0))); // 848dcf: fcom qword ptr [esp + 0x34]
        eax = (eax & -65536) | R.sw(); // 848dd3: fnstsw ax
        fr = (((eax >>> 8) & 0xff) & 0x41) & 0xff; fk = 8; // 848dd5: test ah, 0x41
        if (fr === 0) { pc = 641; continue; } // 848dd8: je 0x848de0
        { pc = 640; continue; }
      case 640: // 848dda
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x848dda, R); }
        R.fpop(); // 848dda: fstp st(0)
        R.fpush(R.f64(((esp + 0x34) | 0))); // 848ddc: fld qword ptr [esp + 0x34]
        { pc = 641; continue; }
      case 641: // 848de0
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x848de0, R); }
        R.ftol(); eax = R.eax; edx = R.edx; // 848de0: call 0x945640
        edi = eax; // 848de5: mov edi, eax
        { pc = 644; continue; } // 848de7: jmp 0x848df6
      case 642: // 848de9
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x848de9, R); }
        eax = m.s32((ebp + 0x1c /*arg5*/) >>> 0); // 848de9: mov eax, dword ptr [ebp + 0x1c]
        fr = (eax & eax) | 0; fk = 10; // 848dec: test eax, eax
        if (fr === 0) { pc = 644; continue; } // 848dee: je 0x848df6
        { pc = 643; continue; }
      case 643: // 848df0
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x848df0, R); }
        m.w32((eax) >>> 0, m.s32((eax) >>> 0) | 0x40000000); // 848df0: or dword ptr [eax], 0x40000000
        { pc = 644; continue; }
      case 644: // 848df6
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x848df6, R); }
        eax = m.s32((esp + 0x30 /*locd0*/) >>> 0); // 848df6: mov eax, dword ptr [esp + 0x30]
        edx = m.s32((esp + 0x24 /*locdc*/) >>> 0); // 848dfa: mov edx, dword ptr [esp + 0x24]
        eax = m.s32((eax) >>> 0); // 848dfe: mov eax, dword ptr [eax]
        ecx = (((eax + eax * 8) | 0)) | 0; // 848e00: lea ecx, [eax + eax*8]
        eax = m.s32((edx + 0xdc) >>> 0); // 848e03: mov eax, dword ptr [edx + 0xdc]
        eax = (eax & -65536) | (((m.u16((ecx + eax + 0x5) >>> 0)) & 0xffff) << 0); // 848e09: mov ax, word ptr [ecx + eax + 5]
        fa = (edi & 0xffff); fb = (eax & 0xffff); fk = 1; // 848e0e: cmp di, ax
        if (((fa) << 16 >> 16) <= ((fb) << 16 >> 16)) { pc = 646; continue; } // 848e11: jle 0x848e15
        { pc = 645; continue; }
      case 645: // 848e13
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x848e13, R); }
        eax = edi; // 848e13: mov eax, edi
        { pc = 646; continue; }
      case 646: // 848e15
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x848e15, R); }
        ecx = ((((edi & 0xffff)) << 16 >> 16)) | 0; // 848e15: movsx ecx, di
        m.w32((esp + 0x24 /*locdc*/) >>> 0, ecx); // 848e18: mov dword ptr [esp + 0x24], ecx
        R.fpush(R.m.s32(((esp + 0x24) | 0) >>> 0)); // 848e1c: fild dword ptr [esp + 0x24]
        edx = ((((eax & 0xffff)) << 16 >> 16)) | 0; // 848e20: movsx edx, ax
        R.st[0] = R.st[0] * 0.65; // 848e23: fmul qword ptr [0x96a5d0]
        m.w32((esp + 0x24 /*locdc*/) >>> 0, edx); // 848e29: mov dword ptr [esp + 0x24], edx
        R.fpush(R.m.s32(((esp + 0x24) | 0) >>> 0)); // 848e2d: fild dword ptr [esp + 0x24]
        R.st[0] = R.st[0] * 0.35; // 848e31: fmul qword ptr [0x969510]
        R.st[1] = R.st[1] + R.st[0]; R.fpop(); // 848e37: faddp st(1)
        R.ftol(); eax = R.eax; edx = R.edx; // 848e39: call 0x945640
        edx = (((m.u16((esp + 0x6c /*loc94*/) >>> 0)) << 16 >> 16)) | 0; // 848e3e: movsx edx, word ptr [esp + 0x6c]
        ecx = ((((ebx & 0xffff)) << 16 >> 16)) | 0; // 848e43: movsx ecx, bx
        m.w32((esp + 0x24 /*locdc*/) >>> 0, ecx); // 848e46: mov dword ptr [esp + 0x24], ecx
        R.fpush(R.m.s32(((esp + 0x24) | 0) >>> 0)); // 848e4a: fild dword ptr [esp + 0x24]
        ecx = (((m.u16((esp + 0x44 /*locbc*/) >>> 0)) << 16 >> 16)) | 0; // 848e4e: movsx ecx, word ptr [esp + 0x44]
        R.st[0] = R.st[0] * R.f32(((esp + 0x50) | 0)); // 848e53: fmul dword ptr [esp + 0x50]
        m.w32((esp + 0x24 /*locdc*/) >>> 0, edx); // 848e57: mov dword ptr [esp + 0x24], edx
        R.fpush(R.m.s32(((esp + 0x24) | 0) >>> 0)); // 848e5b: fild dword ptr [esp + 0x24]
        m.w32((esp + 0x24 /*locdc*/) >>> 0, ecx); // 848e5f: mov dword ptr [esp + 0x24], ecx
        edx = ((((eax & 0xffff)) << 16 >> 16)) | 0; // 848e63: movsx edx, ax
        R.st[0] = R.st[0] * R.f32(((esp + 0x7c) | 0)); // 848e66: fmul dword ptr [esp + 0x7c]
        eax = ((((esi & 0xffff)) << 16 >> 16)) | 0; // 848e6a: movsx eax, si
        R.st[1] = R.st[1] + R.st[0]; R.fpop(); // 848e6d: faddp st(1)
        R.fpush(R.m.s32(((esp + 0x24) | 0) >>> 0)); // 848e6f: fild dword ptr [esp + 0x24]
        m.w32((esp + 0x24 /*locdc*/) >>> 0, edx); // 848e73: mov dword ptr [esp + 0x24], edx
        R.st[0] = R.st[0] * R.f32(((esp + 0x5c) | 0)); // 848e77: fmul dword ptr [esp + 0x5c]
        R.st[1] = R.st[1] + R.st[0]; R.fpop(); // 848e7b: faddp st(1)
        R.st[0] = R.st[0] + R.m.s32(((esp + 0x24) | 0) >>> 0); // 848e7d: fiadd dword ptr [esp + 0x24]
        m.w32((esp + 0x24 /*locdc*/) >>> 0, eax); // 848e81: mov dword ptr [esp + 0x24], eax
        R.st[0] = R.st[0] + R.m.s32(((esp + 0x24) | 0) >>> 0); // 848e85: fiadd dword ptr [esp + 0x24]
        R.st[0] = R.st[0] / R.f32(((esp + 0x58) | 0)); // 848e89: fdiv dword ptr [esp + 0x58]
        R.ftol(); eax = R.eax; edx = R.edx; // 848e8d: call 0x945640
        edi = eax; // 848e92: mov edi, eax
        eax = (eax & -256) | (((m.u8((ebp + 0x14 /*arg3*/) >>> 0)) & 0xff) << 0); // 848e94: mov al, byte ptr [ebp + 0x14]
        fr = ((eax & 0xff) & (eax & 0xff)) & 0xff; fk = 8; // 848e97: test al, al
        if (fr !== 0) { pc = 649; continue; } // 848e99: jne 0x848ec5
        { pc = 647; continue; }
      case 647: // 848e9b
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x848e9b, R); }
        ecx = m.s32((ebp + 0x8 /*arg0*/) >>> 0); // 848e9b: mov ecx, dword ptr [ebp + 8]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x0); // 848e9e: push 0
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ecx); // 848ea0: push ecx
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x5444a0, CV4); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 848ea1: call 0x5444a0
        esp = ((esp + 0x8) | 0) | 0; // 848ea6: add esp, 8
        fr = (eax & eax) | 0; fk = 10; // 848ea9: test eax, eax
        if (fr === 0) { pc = 649; continue; } // 848eab: je 0x848ec5
        { pc = 648; continue; }
      case 648: // 848ead
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x848ead, R); }
        edx = ((((edi & 0xffff)) << 16 >> 16)) | 0; // 848ead: movsx edx, di
        m.w32((esp + 0x24 /*locdc*/) >>> 0, edx); // 848eb0: mov dword ptr [esp + 0x24], edx
        R.fpush(R.m.s32(((esp + 0x24) | 0) >>> 0)); // 848eb4: fild dword ptr [esp + 0x24]
        R.st[0] = R.st[0] * 0.9; // 848eb8: fmul qword ptr [0x9689d8]
        R.ftol(); eax = R.eax; edx = R.edx; // 848ebe: call 0x945640
        edi = eax; // 848ec3: mov edi, eax
        { pc = 649; continue; }
      case 649: // 848ec5
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x848ec5, R); }
        ebx = m.s32((esp + 0x30 /*locd0*/) >>> 0); // 848ec5: mov ebx, dword ptr [esp + 0x30]
        ecx = (ecx & -256) | (((m.u8((ebx + 0x64) >>> 0)) & 0xff) << 0); // 848ec9: mov cl, byte ptr [ebx + 0x64]
        fa = (ecx & 0xff); fb = 0x1; fk = 0; // 848ecc: cmp cl, 1
        if (fa === fb) { pc = 660; continue; } // 848ecf: je 0x848f1d
        { pc = 650; continue; }
      case 650: // 848ed1
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x848ed1, R); }
        eax = m.s32((esp + 0x3c /*locc4*/) >>> 0); // 848ed1: mov eax, dword ptr [esp + 0x3c]
        fr = (eax & eax) | 0; fk = 10; // 848ed5: test eax, eax
        if (fr === 0) { pc = 654; continue; } // 848ed7: je 0x848eeb
        { pc = 651; continue; }
      case 651: // 848ed9
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x848ed9, R); }
        fr = (m.u8((eax + 0x45) >>> 0) & 0x10) & 0xff; fk = 8; // 848ed9: test byte ptr [eax + 0x45], 0x10
        if (fr === 0) { pc = 654; continue; } // 848edd: je 0x848eeb
        { pc = 652; continue; }
      case 652: // 848edf
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x848edf, R); }
        esi = m.s32((ebp + 0x8 /*arg0*/) >>> 0); // 848edf: mov esi, dword ptr [ebp + 8]
        eax = (eax & -256) | (((m.u8((esi + 0x22 /*staff.caps*/) >>> 0)) & 0xff) << 0); // 848ee2: mov al, byte ptr [esi + 0x22]
        fr = ((eax & 0xff) & (eax & 0xff)) & 0xff; fk = 8; // 848ee5: test al, al
        if (fr === 0) { pc = 657; continue; } // 848ee7: je 0x848f02
        { pc = 653; continue; }
      case 653: // 848ee9
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x848ee9, R); }
        { pc = 655; continue; } // 848ee9: jmp 0x848eee
      case 654: // 848eeb
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x848eeb, R); }
        esi = m.s32((ebp + 0x8 /*arg0*/) >>> 0); // 848eeb: mov esi, dword ptr [ebp + 8]
        { pc = 655; continue; }
      case 655: // 848eee
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x848eee, R); }
        eax = ((((edi & 0xffff)) << 16 >> 16)) | 0; // 848eee: movsx eax, di
        edi = (((eax + -0x7d0) | 0)) | 0; // 848ef1: lea edi, [eax - 0x7d0]
        edx = eax >> 31; // 848ef7: cdq
        eax = ((eax - edx) | 0) | 0; // 848ef8: sub eax, edx
        eax = (eax >> 1) | 0; // 848efa: sar eax, 1
        fa = eax; fb = edi; fk = 2; // 848efc: cmp eax, edi
        if (fa >= fb) { pc = 657; continue; } // 848efe: jge 0x848f02
        { pc = 656; continue; }
      case 656: // 848f00
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x848f00, R); }
        edi = eax; // 848f00: mov edi, eax
        { pc = 657; continue; }
      case 657: // 848f02
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x848f02, R); }
        fa = (ecx & 0xff); fb = 0x3; fk = 0; // 848f02: cmp cl, 3
        if (fa !== fb) { pc = 661; continue; } // 848f05: jne 0x848f20
        { pc = 658; continue; }
      case 658: // 848f07
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x848f07, R); }
        eax = ((((edi & 0xffff)) << 16 >> 16)) | 0; // 848f07: movsx eax, di
        edi = (((eax + -0x7d0) | 0)) | 0; // 848f0a: lea edi, [eax - 0x7d0]
        edx = eax >> 31; // 848f10: cdq
        eax = ((eax - edx) | 0) | 0; // 848f11: sub eax, edx
        eax = (eax >> 1) | 0; // 848f13: sar eax, 1
        fa = eax; fb = edi; fk = 2; // 848f15: cmp eax, edi
        if (fa >= fb) { pc = 661; continue; } // 848f17: jge 0x848f20
        { pc = 659; continue; }
      case 659: // 848f19
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x848f19, R); }
        edi = eax; // 848f19: mov edi, eax
        { pc = 661; continue; } // 848f1b: jmp 0x848f20
      case 660: // 848f1d
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x848f1d, R); }
        esi = m.s32((ebp + 0x8 /*arg0*/) >>> 0); // 848f1d: mov esi, dword ptr [ebp + 8]
        { pc = 661; continue; }
      case 661: // 848f20
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x848f20, R); }
        ecx = m.s32(0xae1050 /*CONTRACT_MANAGER*/); // 848f20: mov ecx, dword ptr [0xae1050]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ebx); // 848f26: push ebx
        esp = (esp - 4) | 0; m.w32(esp >>> 0, esi); // 848f27: push esi
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x4cbb60, CV1); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 848f28: call 0x4cbb60
        fa = (eax & 0xff); fb = 0x3; fk = 0; // 848f2d: cmp al, 3
        if (fa !== fb) { pc = 663; continue; } // 848f2f: jne 0x848f49
        { pc = 662; continue; }
      case 662: // 848f31
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x848f31, R); }
        eax = ((((edi & 0xffff)) << 16 >> 16)) | 0; // 848f31: movsx eax, di
        m.w32((esp + 0x24 /*locdc*/) >>> 0, eax); // 848f34: mov dword ptr [esp + 0x24], eax
        R.fpush(R.m.s32(((esp + 0x24) | 0) >>> 0)); // 848f38: fild dword ptr [esp + 0x24]
        R.st[0] = R.st[0] * 0.7; // 848f3c: fmul qword ptr [0x968e40]
        R.ftol(); eax = R.eax; edx = R.edx; // 848f42: call 0x945640
        edi = eax; // 848f47: mov edi, eax
        { pc = 663; continue; }
      case 663: // 848f49
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x848f49, R); }
        ecx = ((((edi & 0xffff)) << 16 >> 16)) | 0; // 848f49: movsx ecx, di
        m.w32((esp + 0x24 /*locdc*/) >>> 0, ecx); // 848f4c: mov dword ptr [esp + 0x24], ecx
        R.fpush(R.m.s32(((esp + 0x24) | 0) >>> 0)); // 848f50: fild dword ptr [esp + 0x24]
        R.st[0] = R.st[0] * 1.5; // 848f54: fmul qword ptr [0x968940]
        R.st[0] = R.st[0] - 5000.0; // 848f5a: fsub qword ptr [0x9688e8]
        R.ftol(); eax = R.eax; edx = R.edx; // 848f60: call 0x945640
        edx = m.s32((esp + 0x30 /*locd0*/) >>> 0); // 848f65: mov edx, dword ptr [esp + 0x30]
        ebx = eax; // 848f69: mov ebx, eax
        eax = m.s32((edx + 0x53) >>> 0); // 848f6b: mov eax, dword ptr [edx + 0x53]
        fr = (eax & eax) | 0; fk = 10; // 848f6e: test eax, eax
        if (fr === 0) { pc = 572; break out; } // 848f70: je 0x848943
        { pc = 664; continue; }
      case 664: // 848f76
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x848f76, R); }
        edi = m.s32((ebp + 0xc /*arg1*/) >>> 0); // 848f76: mov edi, dword ptr [ebp + 0xc]
        ecx = edx; // 848f79: mov ecx, edx
        fa = edi; fb = ecx; fk = 2; // 848f7b: cmp edi, ecx
        if (fa === fb) { pc = 818; break out; } // 848f7d: je 0x8497c2
        { pc = 665; continue; }
      case 665: // 848f83
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x848f83, R); }
        ecx = ((((ebx & 0xffff)) << 16 >> 16)) | 0; // 848f83: movsx ecx, bx
        ecx = ((ecx + 0x1388) | 0) | 0; // 848f86: add ecx, 0x1388
        edx = (edx & -256) | (((m.u8((eax + 0x77) >>> 0)) & 0xff) << 0); // 848f8c: mov dl, byte ptr [eax + 0x77]
        m.w32((esp + 0x24 /*locdc*/) >>> 0, ecx); // 848f8f: mov dword ptr [esp + 0x24], ecx
        eax = m.s32((esp + 0x30 /*locd0*/) >>> 0); // 848f93: mov eax, dword ptr [esp + 0x30]
        R.fpush(R.m.s32(((esp + 0x24) | 0) >>> 0)); // 848f97: fild dword ptr [esp + 0x24]
        ecx = m.s32(0xb74350); // 848f9b: mov ecx, dword ptr [0xb74350]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x1); // 848fa1: push 1
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edx); // 848fa3: push edx
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 848fa4: push eax
        R.fpush(R.st[0]); // 848fa5: fld st(0)
        R.st[0] = R.st[0] * 6.666666666666667e-05; // 848fa7: fmul qword ptr [0x968d78]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, esi); // 848fad: push esi
        R.st[0] = R.st[0] * R.st[1]; // 848fae: fmul st(1)
        R.m.wf64(((esp + 0x6c) | 0) >>> 0, R.st[0]); R.fpop(); // 848fb0: fstp qword ptr [esp + 0x6c]
        R.fpop(); // 848fb4: fstp st(0)
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x7c6830, CV8); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 848fb6: call 0x7c6830
        ecx = ((((eax & 0xff)) << 24 >> 24)) | 0; // 848fbb: movsx ecx, al
        m.w32((esp + 0x24 /*locdc*/) >>> 0, ecx); // 848fbe: mov dword ptr [esp + 0x24], ecx
        R.fpush(R.m.s32(((esp + 0x24) | 0) >>> 0)); // 848fc2: fild dword ptr [esp + 0x24]
        R.m.wf64(((esp + 0x24) | 0) >>> 0, R.st[0]); // 848fc6: fst qword ptr [esp + 0x24]
        R.st[0] = R.st[0] * 0.1; // 848fca: fmul qword ptr [0x967880]
        R.fpush(R.f64(((esp + 0x24) | 0))); // 848fd0: fld qword ptr [esp + 0x24]
        R.st[0] = R.st[0] * 200.0; // 848fd4: fmul qword ptr [0x96a648]
        R.st[0] = 12000.0 - R.st[0]; // 848fda: fsubr qword ptr [0x96f938]
        R.st[0] = R.f64(((esp + 0x5c) | 0)) / R.st[0]; // 848fe0: fdivr qword ptr [esp + 0x5c]
        R.m.wf64(((esp + 0x24) | 0) >>> 0, R.st[0]); R.fpop(); // 848fe4: fstp qword ptr [esp + 0x24]
        R.fcom(R.st[0], R.f64(((esp + 0x24) | 0))); // 848fe8: fcom qword ptr [esp + 0x24]
        eax = (eax & -65536) | R.sw(); // 848fec: fnstsw ax
        fr = (((eax >>> 8) & 0xff) & 0x41) & 0xff; fk = 8; // 848fee: test ah, 0x41
        if (fr === 0) { pc = 667; continue; } // 848ff1: je 0x848ff9
        { pc = 666; continue; }
      case 666: // 848ff3
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x848ff3, R); }
        R.fpop(); // 848ff3: fstp st(0)
        R.fpush(R.f64(((esp + 0x24) | 0))); // 848ff5: fld qword ptr [esp + 0x24]
        { pc = 667; continue; }
      case 667: // 848ff9
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x848ff9, R); }
        R.st[0] = R.st[0] + 0.2; // 848ff9: fadd qword ptr [0x968918]
        R.st[0] = R.f64(((esp + 0xc) | 0)) / R.st[0]; // 848fff: fdivr qword ptr [esp + 0xc]
        R.m.wf64(((esp + 0xc) | 0) >>> 0, R.st[0]); R.fpop(); // 849003: fstp qword ptr [esp + 0xc]
        { pc = 573; break out; } // 849007: jmp 0x848946
      case 668: // 84900c
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x84900c, R); }
        R.fpush(R.f64(((esp + 0xc) | 0))); // 84900c: fld qword ptr [esp + 0xc]
        { pc = 669; continue; }
      case 669: // 849010
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x849010, R); }
        R.st[0] = R.st[0] * 0.1; // 849010: fmul qword ptr [0x967880]
        R.m.wf64(((esp + 0xc) | 0) >>> 0, R.st[0]); R.fpop(); // 849016: fstp qword ptr [esp + 0xc]
        { pc = 670; continue; }
      case 670: // 84901a
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x84901a, R); }
        eax = m.s32((esi + 0x61) >>> 0); // 84901a: mov eax, dword ptr [esi + 0x61]
        ecx = (((m.u16((eax + 0xd) >>> 0)) << 16 >> 16)) | 0; // 84901d: movsx ecx, word ptr [eax + 0xd]
        edx = (((m.u16((eax + 0xb) >>> 0)) << 16 >> 16)) | 0; // 849021: movsx edx, word ptr [eax + 0xb]
        eax = (((m.u16((eax + 0x9) >>> 0)) << 16 >> 16)) | 0; // 849025: movsx eax, word ptr [eax + 9]
        ecx = ((ecx + edx) | 0) | 0; // 849029: add ecx, edx
        ecx = ((ecx + eax) | 0) | 0; // 84902b: add ecx, eax
        eax = 0x55555556; // 84902d: mov eax, 0x55555556
        { const p = BigInt(eax) * BigInt(ecx); eax = Number(BigInt.asIntN(32, p)); edx = Number(BigInt.asIntN(32, p >> 32n));  } // 849032: imul ecx
        eax = (((m.u16((edi + 0x80) >>> 0)) << 16 >> 16)) | 0; // 849034: movsx eax, word ptr [edi + 0x80]
        ecx = edx; // 84903b: mov ecx, edx
        ecx = ((ecx >>> 31) | 0) | 0; // 84903d: shr ecx, 0x1f
        edx = ((edx + ecx) | 0) | 0; // 849040: add edx, ecx
        eax = ((eax - edx) | 0) | 0; // 849042: sub eax, edx
        m.w32((esp + 0x24 /*locdc*/) >>> 0, eax); // 849044: mov dword ptr [esp + 0x24], eax
        eax = (eax & -256) | (((m.u8((ebp + 0x14 /*arg3*/) >>> 0)) & 0xff) << 0); // 849048: mov al, byte ptr [ebp + 0x14]
        R.fpush(R.m.s32(((esp + 0x24) | 0) >>> 0)); // 84904b: fild dword ptr [esp + 0x24]
        fr = ((eax & 0xff) & (eax & 0xff)) & 0xff; fk = 8; // 84904f: test al, al
        R.st[0] = R.st[0] * 0.000125; // 849051: fmul qword ptr [0x96a6b8]
        R.st[0] = R.st[0] + 1.0; // 849057: fadd qword ptr [0x967890]
        R.m.wf64(((esp + 0x5c) | 0) >>> 0, R.st[0]); R.fpop(); // 84905d: fstp qword ptr [esp + 0x5c]
        if (fr === 0) { pc = 689; break out; } // 849061: je 0x849147
        { pc = 671; continue; }
      case 671: // 849067
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x849067, R); }
        eax = m.s32((esp + 0x3c /*locc4*/) >>> 0); // 849067: mov eax, dword ptr [esp + 0x3c]
        fr = (eax & eax) | 0; fk = 10; // 84906b: test eax, eax
        if (fr === 0) { pc = 673; continue; } // 84906d: je 0x849075
        { pc = 672; continue; }
      case 672: // 84906f
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x84906f, R); }
        fr = (m.u8((eax + 0x45) >>> 0) & 0x10) & 0xff; fk = 8; // 84906f: test byte ptr [eax + 0x45], 0x10
        if (fr !== 0) { pc = 674; continue; } // 849073: jne 0x849088
        { pc = 673; continue; }
      case 673: // 849075
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x849075, R); }
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x0); // 849075: push 0
        esp = (esp - 4) | 0; m.w32(esp >>> 0, esi); // 849077: push esi
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x544590, CV4); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 849078: call 0x544590
        esp = ((esp + 0x8) | 0) | 0; // 84907d: add esp, 8
        fr = (eax & eax) | 0; fk = 10; // 849080: test eax, eax
        if (fr === 0) { pc = 689; break out; } // 849082: je 0x849147
        { pc = 674; continue; }
      case 674: // 849088
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x849088, R); }
        ecx = m.s32((esi + 0x61) >>> 0); // 849088: mov ecx, dword ptr [esi + 0x61]
        eax = (((m.u16((ecx + 0x5) >>> 0)) << 16 >> 16)) | 0; // 84908b: movsx eax, word ptr [ecx + 5]
        edx = (((eax + eax * 2) | 0)) | 0; // 84908f: lea edx, [eax + eax*2]
        eax = (((eax + edx * 8) | 0)) | 0; // 849092: lea eax, [eax + edx*8]
        edx = m.s32((esp + 0x30 /*locd0*/) >>> 0); // 849095: mov edx, dword ptr [esp + 0x30]
        eax = (eax << 1) | 0; // 849099: shl eax, 1
        edx = (((m.u16((edx + 0x80) >>> 0)) << 16 >> 16)) | 0; // 84909b: movsx edx, word ptr [edx + 0x80]
        fa = eax; fb = edx; fk = 2; // 8490a2: cmp eax, edx
        if (fa >= fb) { pc = 689; break out; } // 8490a4: jge 0x849147
        { pc = 675; continue; }
      case 675: // 8490aa
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8490aa, R); }
        eax = (eax & -256) | (((m.u8((esi + 0x22) >>> 0)) & 0xff) << 0); // 8490aa: mov al, byte ptr [esi + 0x22]
        fr = ((eax & 0xff) & (eax & 0xff)) & 0xff; fk = 8; // 8490ad: test al, al
        if (fr !== 0) { pc = 689; break out; } // 8490af: jne 0x849147
        { pc = 676; continue; }
      case 676: // 8490b5
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8490b5, R); }
        eax = (eax & -256) | (((m.u8((esp + 0x1b /*loce5*/) >>> 0)) & 0xff) << 0); // 8490b5: mov al, byte ptr [esp + 0x1b]
        fa = (eax & 0xff); fb = 0x18; fk = 0; // 8490b9: cmp al, 0x18
        if (((fa) << 24 >> 24) < ((fb) << 24 >> 24)) { pc = 678; continue; } // 8490bb: jl 0x8490c5
        { pc = 677; continue; }
      case 677: // 8490bd
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8490bd, R); }
        fa = (eax & 0xff); fb = 0x20; fk = 0; // 8490bd: cmp al, 0x20
        if (((fa) << 24 >> 24) <= ((fb) << 24 >> 24)) { pc = 689; break out; } // 8490bf: jle 0x849147
        { pc = 678; continue; }
      case 678: // 8490c5
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8490c5, R); }
        fa = m.u16((edi + 0x80) >>> 0); fb = 0xdac; fk = 1; // 8490c5: cmp word ptr [edi + 0x80], 0xdac
        if (((fa) << 16 >> 16) <= ((fb) << 16 >> 16)) { pc = 689; break out; } // 8490ce: jle 0x849147
        { pc = 679; continue; }
      case 679: // 8490d0
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8490d0, R); }
        fa = m.u16((ecx + 0xb) >>> 0); fb = 0x157c; fk = 1; // 8490d0: cmp word ptr [ecx + 0xb], 0x157c
        if (((fa) << 16 >> 16) >= ((fb) << 16 >> 16)) { pc = 689; break out; } // 8490d6: jge 0x849147
        { pc = 680; continue; }
      case 680: // 8490d8
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8490d8, R); }
        edx = m.s32((edi + 0x53) >>> 0); // 8490d8: mov edx, dword ptr [edi + 0x53]
        fr = (edx & edx) | 0; fk = 10; // 8490db: test edx, edx
        if (fr === 0) { pc = 689; break out; } // 8490dd: je 0x849147
        { pc = 681; continue; }
      case 681: // 8490df
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8490df, R); }
        eax = m.s32((edi + 0x57) >>> 0); // 8490df: mov eax, dword ptr [edi + 0x57]
        fr = (eax & eax) | 0; fk = 10; // 8490e2: test eax, eax
        if (fr === 0) { pc = 689; break out; } // 8490e4: je 0x849147
        { pc = 682; continue; }
      case 682: // 8490e6
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8490e6, R); }
        ecx = m.s32((esp + 0x30 /*locd0*/) >>> 0); // 8490e6: mov ecx, dword ptr [esp + 0x30]
        ecx = m.s32((ecx + 0x57) >>> 0); // 8490ea: mov ecx, dword ptr [ecx + 0x57]
        fr = (ecx & ecx) | 0; fk = 10; // 8490ed: test ecx, ecx
        if (fr === 0) { pc = 689; break out; } // 8490ef: je 0x849147
        { pc = 683; continue; }
      case 683: // 8490f1
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8490f1, R); }
        eax = (eax & -65536) | (((m.u16((eax + 0x69) >>> 0)) & 0xffff) << 0); // 8490f1: mov ax, word ptr [eax + 0x69]
        fa = (eax & 0xffff); fb = 0x6; fk = 1; // 8490f5: cmp ax, 6
        if (((fa) << 16 >> 16) > ((fb) << 16 >> 16)) { pc = 685; continue; } // 8490f9: jg 0x849109
        { pc = 684; continue; }
      case 684: // 8490fb
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8490fb, R); }
        ecx = (((m.u16((ecx + 0x69) >>> 0)) << 16 >> 16)) | 0; // 8490fb: movsx ecx, word ptr [ecx + 0x69]
        eax = ((((eax & 0xffff)) << 16 >> 16)) | 0; // 8490ff: movsx eax, ax
        ecx = ((ecx - 0x3) | 0) | 0; // 849102: sub ecx, 3
        fa = eax; fb = ecx; fk = 2; // 849105: cmp eax, ecx
        if (fa <= fb) { pc = 689; break out; } // 849107: jle 0x849147
        { pc = 685; continue; }
      case 685: // 849109
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x849109, R); }
        ecx = m.s32((esp + 0x30 /*locd0*/) >>> 0); // 849109: mov ecx, dword ptr [esp + 0x30]
        ecx = m.s32((ecx + 0x53) >>> 0); // 84910d: mov ecx, dword ptr [ecx + 0x53]
        fr = (ecx & ecx) | 0; fk = 10; // 849110: test ecx, ecx
        if (fr === 0) { pc = 689; break out; } // 849112: je 0x849147
        { pc = 686; continue; }
      case 686: // 849114
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x849114, R); }
        eax = (eax & -256) | (((m.u8((edx + 0x85) >>> 0)) & 0xff) << 0); // 849114: mov al, byte ptr [edx + 0x85]
        fa = (eax & 0xff); fb = 0xa; fk = 0; // 84911a: cmp al, 0xa
        if (((fa) << 24 >> 24) >= ((fb) << 24 >> 24)) { pc = 688; break out; } // 84911c: jge 0x849126
        { pc = 687; continue; }
      case 687: // 84911e
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x84911e, R); }
        fa = (eax & 0xff); fb = m.u8((ecx + 0x85) >>> 0); fk = 0; // 84911e: cmp al, byte ptr [ecx + 0x85]
        if (((fa) << 24 >> 24) < ((fb) << 24 >> 24)) { pc = 689; break out; } // 849124: jl 0x849147
        { pc = 688; break out; }
      default: throw new Error(`f_846920: blok ${pc}`);
    }
  }
  R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.lk = fk; R.la = fa; R.lb = fb; R.lr = fr;
  return pc;
}
function f_846920_6(R: X86, pc: number): number {
  const m = R.m;
  let eax = R.eax, ebx = R.ebx, ecx = R.ecx, edx = R.edx, esi = R.esi, edi = R.edi, ebp = R.ebp, esp = R.esp;
  let fk = R.lk, fa = R.la, fb = R.lb, fr = R.lr;
  out: for (;;) {
    switch (pc) {
      case 688: // 849126
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x849126, R); }
        esi = m.s32((esp + 0x1c /*loce4*/) >>> 0); // 849126: mov esi, dword ptr [esp + 0x1c]
        ecx = ((((esi & 0xffff)) << 16 >> 16)) | 0; // 84912a: movsx ecx, si
        edx = ((((ebx & 0xffff)) << 16 >> 16)) | 0; // 84912d: movsx edx, bx
        eax = ecx; // 849130: mov eax, ecx
        eax = ((eax - edx) | 0) | 0; // 849132: sub eax, edx
        m.w32((esp + 0x24 /*locdc*/) >>> 0, eax); // 849134: mov dword ptr [esp + 0x24], eax
        R.fpush(R.m.s32(((esp + 0x24) | 0) >>> 0)); // 849138: fild dword ptr [esp + 0x24]
        R.st[0] = R.st[0] * 0.5; // 84913c: fmul qword ptr [0x968968]
        { pc = 722; continue; } // 849142: jmp 0x849346
      case 689: // 849147
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x849147, R); }
        eax = m.s32((esp + 0x3c /*locc4*/) >>> 0); // 849147: mov eax, dword ptr [esp + 0x3c]
        fr = (eax & eax) | 0; fk = 10; // 84914b: test eax, eax
        if (fr === 0) { pc = 694; continue; } // 84914d: je 0x849186
        { pc = 690; continue; }
      case 690: // 84914f
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x84914f, R); }
        fr = (m.u8((eax + 0x45) >>> 0) & 0x10) & 0xff; fk = 8; // 84914f: test byte ptr [eax + 0x45], 0x10
        if (fr === 0) { pc = 694; continue; } // 849153: je 0x849186
        { pc = 691; continue; }
      case 691: // 849155
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x849155, R); }
        esi = m.s32((esp + 0x1c /*loce4*/) >>> 0); // 849155: mov esi, dword ptr [esp + 0x1c]
        fa = (esi & 0xffff); fb = (ebx & 0xffff); fk = 1; // 849159: cmp si, bx
        if (((fa) << 16 >> 16) >= ((fb) << 16 >> 16)) { pc = 696; continue; } // 84915c: jge 0x84918d
        { pc = 692; continue; }
      case 692: // 84915e
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x84915e, R); }
        edx = ((((ebx & 0xffff)) << 16 >> 16)) | 0; // 84915e: movsx edx, bx
        ecx = ((((esi & 0xffff)) << 16 >> 16)) | 0; // 849161: movsx ecx, si
        eax = edx; // 849164: mov eax, edx
        eax = ((eax - ecx) | 0) | 0; // 849166: sub eax, ecx
        fa = eax; fb = 0x1388; fk = 2; // 849168: cmp eax, 0x1388
        m.w32((esp + 0x24 /*locdc*/) >>> 0, eax); // 84916d: mov dword ptr [esp + 0x24], eax
        if (fa >= fb) { pc = 695; continue; } // 849171: jge 0x84918a
        { pc = 693; continue; }
      case 693: // 849173
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x849173, R); }
        R.fpush(R.m.s32(((esp + 0x24) | 0) >>> 0)); // 849173: fild dword ptr [esp + 0x24]
        R.fpush(R.st[0]); // 849177: fld st(0)
        R.st[0] = R.st[0] * -0.0002; // 849179: fmul qword ptr [0x96f970]
        R.st[1] = R.st[1] * R.st[0]; R.fpop(); // 84917f: fmulp st(1)
        { pc = 722; continue; } // 849181: jmp 0x849346
      case 694: // 849186
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x849186, R); }
        esi = m.s32((esp + 0x1c /*loce4*/) >>> 0); // 849186: mov esi, dword ptr [esp + 0x1c]
        { pc = 695; continue; }
      case 695: // 84918a
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x84918a, R); }
        fa = (esi & 0xffff); fb = (ebx & 0xffff); fk = 1; // 84918a: cmp si, bx
        { pc = 696; continue; }
      case 696: // 84918d
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x84918d, R); }
        if (CC(14, fk, fa, fb, fr)) { pc = 701; continue; } // 84918d: jle 0x8491ee
        { pc = 697; continue; }
      case 697: // 84918f
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x84918f, R); }
        eax = m.s32((esp + 0x3c /*locc4*/) >>> 0); // 84918f: mov eax, dword ptr [esp + 0x3c]
        fr = (eax & eax) | 0; fk = 10; // 849193: test eax, eax
        if (fr === 0) { pc = 700; continue; } // 849195: je 0x8491ba
        { pc = 698; continue; }
      case 698: // 849197
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x849197, R); }
        fr = (m.u8((eax + 0x45) >>> 0) & 0x1) & 0xff; fk = 8; // 849197: test byte ptr [eax + 0x45], 1
        if (fr === 0) { pc = 700; continue; } // 84919b: je 0x8491ba
        { pc = 699; continue; }
      case 699: // 84919d
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x84919d, R); }
        ecx = ((((esi & 0xffff)) << 16 >> 16)) | 0; // 84919d: movsx ecx, si
        edx = ((((ebx & 0xffff)) << 16 >> 16)) | 0; // 8491a0: movsx edx, bx
        eax = ecx; // 8491a3: mov eax, ecx
        eax = ((eax - edx) | 0) | 0; // 8491a5: sub eax, edx
        m.w32((esp + 0x24 /*locdc*/) >>> 0, eax); // 8491a7: mov dword ptr [esp + 0x24], eax
        R.fpush(R.m.s32(((esp + 0x24) | 0) >>> 0)); // 8491ab: fild dword ptr [esp + 0x24]
        R.st[0] = R.st[0] * 2.5; // 8491af: fmul qword ptr [0x968e18]
        { pc = 722; continue; } // 8491b5: jmp 0x849346
      case 700: // 8491ba
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8491ba, R); }
        eax = m.s32((ebp + 0x8 /*arg0*/) >>> 0); // 8491ba: mov eax, dword ptr [ebp + 8]
        ecx = ((((esi & 0xffff)) << 16 >> 16)) | 0; // 8491bd: movsx ecx, si
        eax = (((m.u8((eax + 0x57 /*staff.ambition*/) >>> 0)) << 24 >> 24)) | 0; // 8491c0: movsx eax, byte ptr [eax + 0x57]
        m.w32((esp + 0x24 /*locdc*/) >>> 0, eax); // 8491c4: mov dword ptr [esp + 0x24], eax
        eax = ecx; // 8491c8: mov eax, ecx
        R.fpush(R.m.s32(((esp + 0x24) | 0) >>> 0)); // 8491ca: fild dword ptr [esp + 0x24]
        edx = ((((ebx & 0xffff)) << 16 >> 16)) | 0; // 8491ce: movsx edx, bx
        R.st[0] = R.st[0] * 0.08771929824561403; // 8491d1: fmul qword ptr [0x96f930]
        eax = ((eax - edx) | 0) | 0; // 8491d7: sub eax, edx
        m.w32((esp + 0x24 /*locdc*/) >>> 0, eax); // 8491d9: mov dword ptr [esp + 0x24], eax
        R.st[0] = R.st[0] + 0.75; // 8491dd: fadd qword ptr [0x969040]
        R.fpush(R.m.s32(((esp + 0x24) | 0) >>> 0)); // 8491e3: fild dword ptr [esp + 0x24]
        R.st[1] = R.st[1] * R.st[0]; R.fpop(); // 8491e7: fmulp st(1)
        { pc = 722; continue; } // 8491e9: jmp 0x849346
      case 701: // 8491ee
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8491ee, R); }
        fa = m.u8((ebp + 0x18 /*arg4*/) >>> 0); fb = 0x3; fk = 0; // 8491ee: cmp byte ptr [ebp + 0x18], 3
        if (((fa) << 24 >> 24) <= ((fb) << 24 >> 24)) { pc = 703; continue; } // 8491f2: jle 0x849211
        { pc = 702; continue; }
      case 702: // 8491f4
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8491f4, R); }
        ecx = ((((esi & 0xffff)) << 16 >> 16)) | 0; // 8491f4: movsx ecx, si
        edx = ((((ebx & 0xffff)) << 16 >> 16)) | 0; // 8491f7: movsx edx, bx
        eax = ecx; // 8491fa: mov eax, ecx
        eax = ((eax - edx) | 0) | 0; // 8491fc: sub eax, edx
        m.w32((esp + 0x24 /*locdc*/) >>> 0, eax); // 8491fe: mov dword ptr [esp + 0x24], eax
        R.fpush(R.m.s32(((esp + 0x24) | 0) >>> 0)); // 849202: fild dword ptr [esp + 0x24]
        R.st[0] = R.st[0] * 1.5; // 849206: fmul qword ptr [0x968940]
        { pc = 722; continue; } // 84920c: jmp 0x849346
      case 703: // 849211
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x849211, R); }
        R.fpush(R.f64(((esp + 0xc) | 0))); // 849211: fld qword ptr [esp + 0xc]
        R.fcom(R.st[0], 10.0); R.fpop(); // 849215: fcomp qword ptr [0x9688b0]
        eax = (eax & -65536) | R.sw(); // 84921b: fnstsw ax
        fr = (((eax >>> 8) & 0xff) & 0x41) & 0xff; fk = 8; // 84921d: test ah, 0x41
        if (fr !== 0) { pc = 721; continue; } // 849220: jne 0x849334
        { pc = 704; continue; }
      case 704: // 849226
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x849226, R); }
        fa = (ebx & 0xffff); fb = 0x1b58; fk = 1; // 849226: cmp bx, 0x1b58
        if (((fa) << 16 >> 16) <= ((fb) << 16 >> 16)) { pc = 715; continue; } // 84922b: jle 0x8492e0
        { pc = 705; continue; }
      case 705: // 849231
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x849231, R); }
        fa = (esi & 0xffff); fb = 0x7d0; fk = 1; // 849231: cmp si, 0x7d0
        if (((fa) << 16 >> 16) >= ((fb) << 16 >> 16)) { pc = 715; continue; } // 849236: jge 0x8492e0
        { pc = 706; continue; }
      case 706: // 84923c
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x84923c, R); }
        eax = (eax & -256) | (((m.u8((ebp + 0x14 /*arg3*/) >>> 0)) & 0xff) << 0); // 84923c: mov al, byte ptr [ebp + 0x14]
        fr = ((eax & 0xff) & (eax & 0xff)) & 0xff; fk = 8; // 84923f: test al, al
        if (fr === 0) { pc = 715; continue; } // 849241: je 0x8492e0
        { pc = 707; continue; }
      case 707: // 849247
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x849247, R); }
        ecx = ((((ebx & 0xffff)) << 16 >> 16)) | 0; // 849247: movsx ecx, bx
        edx = ((((esi & 0xffff)) << 16 >> 16)) | 0; // 84924a: movsx edx, si
        ecx = ((ecx - edx) | 0) | 0; // 84924d: sub ecx, edx
        m.w32((esp + 0x24 /*locdc*/) >>> 0, ecx); // 84924f: mov dword ptr [esp + 0x24], ecx
        R.fpush(R.m.s32(((esp + 0x24) | 0) >>> 0)); // 849253: fild dword ptr [esp + 0x24]
        R.st[0] = R.st[0] * 0.00019999999494757503; // 849257: fmul dword ptr [0x96f968]
        R.st[0] = 2.0 - R.st[0]; // 84925d: fsubr dword ptr [0x9689a8]
        R.fpush(R.f64(((esp + 0xc) | 0))); // 849263: fld qword ptr [esp + 0xc]
        R.fcom(R.st[0], 50.0); R.fpop(); // 849267: fcomp qword ptr [0x968ff8]
        eax = (eax & -65536) | R.sw(); // 84926d: fnstsw ax
        fr = (((eax >>> 8) & 0xff) & 0x1) & 0xff; fk = 8; // 84926f: test ah, 1
        if (fr === 0) { pc = 709; continue; } // 849272: je 0x84927a
        { pc = 708; continue; }
      case 708: // 849274
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x849274, R); }
        R.fpush(R.f64(((esp + 0xc) | 0))); // 849274: fld qword ptr [esp + 0xc]
        { pc = 710; continue; } // 849278: jmp 0x849280
      case 709: // 84927a
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x84927a, R); }
        R.fpush(50.0); // 84927a: fld qword ptr [0x968ff8]
        { pc = 710; continue; }
      case 710: // 849280
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x849280, R); }
        R.fpush(R.st[1]); // 849280: fld st(1)
        R.st[0] = R.st[0] * R.st[1]; // 849282: fmul st(1)
        R.fpush(10.0); // 849284: fld qword ptr [0x9688b0]
        R.fcom(R.st[0], R.st[1]); R.fpop(); R.fpop(); // 84928a: fcompp
        eax = (eax & -65536) | R.sw(); // 84928c: fnstsw ax
        fr = (((eax >>> 8) & 0xff) & 0x41) & 0xff; fk = 8; // 84928e: test ah, 0x41
        R.fpop(); // 849291: fstp st(0)
        if (fr !== 0) { pc = 712; continue; } // 849293: jne 0x8492a5
        { pc = 711; continue; }
      case 711: // 849295
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x849295, R); }
        R.fpop(); // 849295: fstp st(0)
        R.fpush(10.0); // 849297: fld qword ptr [0x9688b0]
        R.st[0] = R.st[0] * 0.01; // 84929d: fmul qword ptr [0x967898]
        { pc = 716; continue; } // 8492a3: jmp 0x8492ea
      case 712: // 8492a5
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8492a5, R); }
        R.fpush(R.f64(((esp + 0xc) | 0))); // 8492a5: fld qword ptr [esp + 0xc]
        R.fcom(R.st[0], 50.0); R.fpop(); // 8492a9: fcomp qword ptr [0x968ff8]
        eax = (eax & -65536) | R.sw(); // 8492af: fnstsw ax
        fr = (((eax >>> 8) & 0xff) & 0x1) & 0xff; fk = 8; // 8492b1: test ah, 1
        if (fr === 0) { pc = 714; continue; } // 8492b4: je 0x8492ca
        { pc = 713; continue; }
      case 713: // 8492b6
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8492b6, R); }
        R.fpush(R.f64(((esp + 0xc) | 0))); // 8492b6: fld qword ptr [esp + 0xc]
        { const t = R.st[0]; R.st[0] = R.st[1]; R.st[1] = t; } // 8492ba: fxch st(1)
        R.st[0] = R.st[0] * R.st[1]; // 8492bc: fmul st(1)
        { const t = R.st[0]; R.st[0] = R.st[1]; R.st[1] = t; } // 8492be: fxch st(1)
        R.fpop(); // 8492c0: fstp st(0)
        R.st[0] = R.st[0] * 0.01; // 8492c2: fmul qword ptr [0x967898]
        { pc = 716; continue; } // 8492c8: jmp 0x8492ea
      case 714: // 8492ca
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8492ca, R); }
        R.fpush(50.0); // 8492ca: fld qword ptr [0x968ff8]
        { const t = R.st[0]; R.st[0] = R.st[1]; R.st[1] = t; } // 8492d0: fxch st(1)
        R.st[0] = R.st[0] * R.st[1]; // 8492d2: fmul st(1)
        { const t = R.st[0]; R.st[0] = R.st[1]; R.st[1] = t; } // 8492d4: fxch st(1)
        R.fpop(); // 8492d6: fstp st(0)
        R.st[0] = R.st[0] * 0.01; // 8492d8: fmul qword ptr [0x967898]
        { pc = 716; continue; } // 8492de: jmp 0x8492ea
      case 715: // 8492e0
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8492e0, R); }
        R.fpush(R.f64(((esp + 0xc) | 0))); // 8492e0: fld qword ptr [esp + 0xc]
        R.st[0] = R.st[0] * 0.01; // 8492e4: fmul qword ptr [0x967898]
        { pc = 716; continue; }
      case 716: // 8492ea
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8492ea, R); }
        R.st[0] = 1.1 - R.st[0]; // 8492ea: fsubr qword ptr [0x9689c0]
        R.fpush(R.st[0]); // 8492f0: fld st(0)
        R.fcom(R.st[0], 0.1); R.fpop(); // 8492f2: fcomp qword ptr [0x967880]
        eax = (eax & -65536) | R.sw(); // 8492f8: fnstsw ax
        fr = (((eax >>> 8) & 0xff) & 0x1) & 0xff; fk = 8; // 8492fa: test ah, 1
        if (fr === 0) { pc = 718; continue; } // 8492fd: je 0x849309
        { pc = 717; continue; }
      case 717: // 8492ff
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8492ff, R); }
        R.fpop(); // 8492ff: fstp st(0)
        R.fpush(0.1); // 849301: fld qword ptr [0x967880]
        { pc = 720; continue; } // 849307: jmp 0x849320
      case 718: // 849309
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x849309, R); }
        R.fpush(R.st[0]); // 849309: fld st(0)
        R.fcom(R.st[0], 1.0); R.fpop(); // 84930b: fcomp qword ptr [0x967890]
        eax = (eax & -65536) | R.sw(); // 849311: fnstsw ax
        fr = (((eax >>> 8) & 0xff) & 0x41) & 0xff; fk = 8; // 849313: test ah, 0x41
        if (fr !== 0) { pc = 720; continue; } // 849316: jne 0x849320
        { pc = 719; continue; }
      case 719: // 849318
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x849318, R); }
        R.fpop(); // 849318: fstp st(0)
        R.fpush(1.0); // 84931a: fld qword ptr [0x967890]
        { pc = 720; continue; }
      case 720: // 849320
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x849320, R); }
        ecx = ((((esi & 0xffff)) << 16 >> 16)) | 0; // 849320: movsx ecx, si
        edx = ((((ebx & 0xffff)) << 16 >> 16)) | 0; // 849323: movsx edx, bx
        eax = ecx; // 849326: mov eax, ecx
        eax = ((eax - edx) | 0) | 0; // 849328: sub eax, edx
        m.w32((esp + 0x24 /*locdc*/) >>> 0, eax); // 84932a: mov dword ptr [esp + 0x24], eax
        R.st[0] = R.st[0] * R.m.s32(((esp + 0x24) | 0) >>> 0); // 84932e: fimul dword ptr [esp + 0x24]
        { pc = 722; continue; } // 849332: jmp 0x849346
      case 721: // 849334
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x849334, R); }
        ecx = ((((esi & 0xffff)) << 16 >> 16)) | 0; // 849334: movsx ecx, si
        edx = ((((ebx & 0xffff)) << 16 >> 16)) | 0; // 849337: movsx edx, bx
        eax = ecx; // 84933a: mov eax, ecx
        eax = ((eax - edx) | 0) | 0; // 84933c: sub eax, edx
        m.w32((esp + 0x24 /*locdc*/) >>> 0, eax); // 84933e: mov dword ptr [esp + 0x24], eax
        R.fpush(R.m.s32(((esp + 0x24) | 0) >>> 0)); // 849342: fild dword ptr [esp + 0x24]
        { pc = 722; continue; }
      case 722: // 849346
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x849346, R); }
        R.fcom(R.st[0], 0.0); // 849346: fcom qword ptr [0x9689a0]
        eax = (eax & -65536) | R.sw(); // 84934c: fnstsw ax
        fr = (((eax >>> 8) & 0xff) & 0x41) & 0xff; fk = 8; // 84934e: test ah, 0x41
        if (fr !== 0) { pc = 730; continue; } // 849351: jne 0x8493c7
        { pc = 723; continue; }
      case 723: // 849353
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x849353, R); }
        R.fpush(R.f64(((esp + 0x84) | 0))); // 849353: fld qword ptr [esp + 0x84]
        R.fcom(R.st[0], 1.0); R.fpop(); // 84935a: fcomp qword ptr [0x967890]
        eax = (eax & -65536) | R.sw(); // 849360: fnstsw ax
        fr = (((eax >>> 8) & 0xff) & 0x1) & 0xff; fk = 8; // 849362: test ah, 1
        if (fr === 0) { pc = 730; continue; } // 849365: je 0x8493c7
        { pc = 724; continue; }
      case 724: // 849367
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x849367, R); }
        R.fpush(R.st[0]); // 849367: fld st(0)
        R.st[0] = R.st[0] * 0.02; // 849369: fmul qword ptr [0x968a98]
        R.fpush(100.0); // 84936f: fld qword ptr [0x9688a8]
        R.fcom(R.st[0], R.st[1]); R.fpop(); // 849375: fcomp st(1)
        eax = (eax & -65536) | R.sw(); // 849377: fnstsw ax
        fr = (((eax >>> 8) & 0xff) & 0x1) & 0xff; fk = 8; // 849379: test ah, 1
        if (fr === 0) { pc = 726; continue; } // 84937c: je 0x849386
        { pc = 725; continue; }
      case 725: // 84937e
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x84937e, R); }
        R.fpop(); // 84937e: fstp st(0)
        R.fpush(100.0); // 849380: fld qword ptr [0x9688a8]
        { pc = 726; continue; }
      case 726: // 849386
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x849386, R); }
        R.fpush(100.0); // 849386: fld qword ptr [0x9688a8]
        R.st[0] = R.st[0] - R.st[1]; // 84938c: fsub st(1)
        edi = m.s32((ebp + 0x1c /*arg5*/) >>> 0); // 84938e: mov edi, dword ptr [ebp + 0x1c]
        fr = (edi & edi) | 0; fk = 10; // 849391: test edi, edi
        R.st[0] = R.st[0] * R.f64(((esp + 0x84) | 0)); // 849393: fmul qword ptr [esp + 0x84]
        R.st[1] = R.st[1] + R.st[0]; R.fpop(); // 84939a: faddp st(1)
        R.st[0] = R.st[0] * 0.01; // 84939c: fmul qword ptr [0x967898]
        R.fpush(R.f64(((esp + 0xc) | 0))); // 8493a2: fld qword ptr [esp + 0xc]
        R.st[0] = R.st[0] * R.st[1]; // 8493a6: fmul st(1)
        R.m.wf64(((esp + 0xc) | 0) >>> 0, R.st[0]); R.fpop(); // 8493a8: fstp qword ptr [esp + 0xc]
        if (fr === 0) { pc = 729; continue; } // 8493ac: je 0x8493c3
        { pc = 727; continue; }
      case 727: // 8493ae
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8493ae, R); }
        R.fcom(R.st[0], 0.6); R.fpop(); // 8493ae: fcomp qword ptr [0x968e48]
        eax = (eax & -65536) | R.sw(); // 8493b4: fnstsw ax
        fr = (((eax >>> 8) & 0xff) & 0x1) & 0xff; fk = 8; // 8493b6: test ah, 1
        if (fr === 0) { pc = 731; continue; } // 8493b9: je 0x8493ca
        { pc = 728; continue; }
      case 728: // 8493bb
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8493bb, R); }
        m.w32((edi) >>> 0, m.s32((edi) >>> 0) | 0x100000); // 8493bb: or dword ptr [edi], 0x100000
        { pc = 731; continue; } // 8493c1: jmp 0x8493ca
      case 729: // 8493c3
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8493c3, R); }
        R.fpop(); // 8493c3: fstp st(0)
        { pc = 731; continue; } // 8493c5: jmp 0x8493ca
      case 730: // 8493c7
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8493c7, R); }
        edi = m.s32((ebp + 0x1c /*arg5*/) >>> 0); // 8493c7: mov edi, dword ptr [ebp + 0x1c]
        { pc = 731; continue; }
      case 731: // 8493ca
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8493ca, R); }
        R.st[0] = R.st[0] * 0.00016129032258064516; // 8493ca: fmul qword ptr [0x96f960]
        R.st[0] = R.st[0] + 1.0; // 8493d0: fadd qword ptr [0x967890]
        R.m.wf64(((esp + 0x24) | 0) >>> 0, R.st[0]); // 8493d6: fst qword ptr [esp + 0x24]
        R.fcom(R.st[0], 0.001); R.fpop(); // 8493da: fcomp qword ptr [0x96a350]
        eax = (eax & -65536) | R.sw(); // 8493e0: fnstsw ax
        fr = (((eax >>> 8) & 0xff) & 0x1) & 0xff; fk = 8; // 8493e2: test ah, 1
        if (fr === 0) { pc = 733; continue; } // 8493e5: je 0x8493f7
        { pc = 732; continue; }
      case 732: // 8493e7
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8493e7, R); }
        m.w32((esp + 0x24 /*locdc*/) >>> 0, -755914244); // 8493e7: mov dword ptr [esp + 0x24], 0xd2f1a9fc
        m.w32((esp + 0x28 /*locd8*/) >>> 0, 0x3f50624d); // 8493ef: mov dword ptr [esp + 0x28], 0x3f50624d
        { pc = 733; continue; }
      case 733: // 8493f7
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8493f7, R); }
        eax = m.s32((esp + 0x3c /*locc4*/) >>> 0); // 8493f7: mov eax, dword ptr [esp + 0x3c]
        fr = (eax & eax) | 0; fk = 10; // 8493fb: test eax, eax
        if (fr === 0) { pc = 736; continue; } // 8493fd: je 0x849413
        { pc = 734; continue; }
      case 734: // 8493ff
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8493ff, R); }
        fr = (m.u8((eax + 0x46) >>> 0) & 0x1) & 0xff; fk = 8; // 8493ff: test byte ptr [eax + 0x46], 1
        if (fr === 0) { pc = 736; continue; } // 849403: je 0x849413
        { pc = 735; continue; }
      case 735: // 849405
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x849405, R); }
        R.fpush(R.f64(((esp + 0x24) | 0))); // 849405: fld qword ptr [esp + 0x24]
        R.st[0] = R.st[0] * 1.5; // 849409: fmul qword ptr [0x968940]
        R.m.wf64(((esp + 0x24) | 0) >>> 0, R.st[0]); R.fpop(); // 84940f: fstp qword ptr [esp + 0x24]
        { pc = 736; continue; }
      case 736: // 849413
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x849413, R); }
        R.fpush(R.f64(((esp + 0x24) | 0))); // 849413: fld qword ptr [esp + 0x24]
        R.st[0] = R.st[0] * R.f64(((esp + 0xc) | 0)); // 849417: fmul qword ptr [esp + 0xc]
        fr = (edi & edi) | 0; fk = 10; // 84941b: test edi, edi
        if (fr === 0) { pc = 760; continue; } // 84941d: je 0x8494fb
        { pc = 737; continue; }
      case 737: // 849423
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x849423, R); }
        R.fpush(R.f64(((esp + 0x24) | 0))); // 849423: fld qword ptr [esp + 0x24]
        R.fcom(R.st[0], 0.6); R.fpop(); // 849427: fcomp qword ptr [0x968e48]
        eax = (eax & -65536) | R.sw(); // 84942d: fnstsw ax
        fr = (((eax >>> 8) & 0xff) & 0x1) & 0xff; fk = 8; // 84942f: test ah, 1
        if (fr === 0) { pc = 748; continue; } // 849432: je 0x849491
        { pc = 738; continue; }
      case 738: // 849434
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x849434, R); }
        R.fpush(R.f32(((esp + 0x50) | 0))); // 849434: fld dword ptr [esp + 0x50]
        R.fcom(R.st[0], 1.2); R.fpop(); // 849438: fcomp qword ptr [0x968978]
        eax = (eax & -65536) | R.sw(); // 84943e: fnstsw ax
        fr = (((eax >>> 8) & 0xff) & 0x41) & 0xff; fk = 8; // 849440: test ah, 0x41
        if (fr !== 0) { pc = 747; continue; } // 849443: jne 0x849488
        { pc = 739; continue; }
      case 739: // 849445
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x849445, R); }
        eax = m.s32((esp + 0x78 /*loc88*/) >>> 0); // 849445: mov eax, dword ptr [esp + 0x78]
        fr = (eax & eax) | 0; fk = 10; // 849449: test eax, eax
        if (fr === 0) { pc = 747; continue; } // 84944b: je 0x849488
        { pc = 740; continue; }
      case 740: // 84944d
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x84944d, R); }
        eax = m.s32((esp + 0x80 /*loc80*/) >>> 0); // 84944d: mov eax, dword ptr [esp + 0x80]
        fr = (eax & eax) | 0; fk = 10; // 849454: test eax, eax
        if (fr !== 0) { pc = 747; continue; } // 849456: jne 0x849488
        { pc = 741; continue; }
      case 741: // 849458
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x849458, R); }
        R.fcom(R.st[0], 1.25); // 849458: fcom qword ptr [0x968928]
        eax = (eax & -65536) | R.sw(); // 84945e: fnstsw ax
        fr = (((eax >>> 8) & 0xff) & 0x41) & 0xff; fk = 8; // 849460: test ah, 0x41
        if (fr !== 0) { pc = 747; continue; } // 849463: jne 0x849488
        { pc = 742; continue; }
      case 742: // 849465
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x849465, R); }
        eax = (eax & -256) | (((m.u8((esp + 0x1a /*loce6*/) >>> 0)) & 0xff) << 0); // 849465: mov al, byte ptr [esp + 0x1a]
        fa = (eax & 0xff); fb = 0x4; fk = 0; // 849469: cmp al, 4
        if (((fa) << 24 >> 24) >= ((fb) << 24 >> 24)) { pc = 747; continue; } // 84946b: jge 0x849488
        { pc = 743; continue; }
      case 743: // 84946d
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x84946d, R); }
        fr = ((eax & 0xff) & (eax & 0xff)) & 0xff; fk = 8; // 84946d: test al, al
        if ((fr === 0 || ((fr) & 0x80) !== 0)) { pc = 747; continue; } // 84946f: jle 0x849488
        { pc = 744; continue; }
      case 744: // 849471
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x849471, R); }
        eax = m.s32((esp + 0x3c /*locc4*/) >>> 0); // 849471: mov eax, dword ptr [esp + 0x3c]
        fr = (eax & eax) | 0; fk = 10; // 849475: test eax, eax
        if (fr === 0) { pc = 746; continue; } // 849477: je 0x84947f
        { pc = 745; continue; }
      case 745: // 849479
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x849479, R); }
        fa = m.u8((eax + 0x49) >>> 0); fb = 0x0; fk = 0; // 849479: cmp byte ptr [eax + 0x49], 0
        if (fa !== fb) { pc = 747; continue; } // 84947d: jne 0x849488
        { pc = 746; continue; }
      case 746: // 84947f
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x84947f, R); }
        eax = m.s32((edi) >>> 0); // 84947f: mov eax, dword ptr [edi]
        eax = (eax | 0x400000) | 0; // 849481: or eax, 0x400000
        { pc = 759; continue; } // 849486: jmp 0x8494f9
      case 747: // 849488
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x849488, R); }
        eax = m.s32((edi) >>> 0); // 849488: mov eax, dword ptr [edi]
        eax = (eax | 0x800000) | 0; // 84948a: or eax, 0x800000
        { pc = 759; continue; } // 84948f: jmp 0x8494f9
      case 748: // 849491
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x849491, R); }
        R.fpush(R.f64(((esp + 0x24) | 0))); // 849491: fld qword ptr [esp + 0x24]
        R.fcom(R.st[0], 1.5); R.fpop(); // 849495: fcomp qword ptr [0x968940]
        eax = (eax & -65536) | R.sw(); // 84949b: fnstsw ax
        fr = (((eax >>> 8) & 0xff) & 0x41) & 0xff; fk = 8; // 84949d: test ah, 0x41
        if (fr !== 0) { pc = 760; continue; } // 8494a0: jne 0x8494fb
        { pc = 749; continue; }
      case 749: // 8494a2
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8494a2, R); }
        R.fpush(R.f32(((esp + 0x50) | 0))); // 8494a2: fld dword ptr [esp + 0x50]
        R.fcom(R.st[0], 1.2); R.fpop(); // 8494a6: fcomp qword ptr [0x968978]
        eax = (eax & -65536) | R.sw(); // 8494ac: fnstsw ax
        fr = (((eax >>> 8) & 0xff) & 0x41) & 0xff; fk = 8; // 8494ae: test ah, 0x41
        if (fr !== 0) { pc = 760; continue; } // 8494b1: jne 0x8494fb
        { pc = 750; continue; }
      case 750: // 8494b3
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8494b3, R); }
        eax = m.s32((esp + 0x78 /*loc88*/) >>> 0); // 8494b3: mov eax, dword ptr [esp + 0x78]
        fr = (eax & eax) | 0; fk = 10; // 8494b7: test eax, eax
        if (fr !== 0) { pc = 760; continue; } // 8494b9: jne 0x8494fb
        { pc = 751; continue; }
      case 751: // 8494bb
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8494bb, R); }
        eax = m.s32((esp + 0x80 /*loc80*/) >>> 0); // 8494bb: mov eax, dword ptr [esp + 0x80]
        fr = (eax & eax) | 0; fk = 10; // 8494c2: test eax, eax
        if (fr === 0) { pc = 760; continue; } // 8494c4: je 0x8494fb
        { pc = 752; continue; }
      case 752: // 8494c6
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8494c6, R); }
        eax = m.s32((esp + 0x30 /*locd0*/) >>> 0); // 8494c6: mov eax, dword ptr [esp + 0x30]
        fr = (eax & eax) | 0; fk = 10; // 8494ca: test eax, eax
        if (fr === 0) { pc = 754; continue; } // 8494cc: je 0x8494d9
        { pc = 753; continue; }
      case 753: // 8494ce
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8494ce, R); }
        fa = m.u16((eax + 0x80) >>> 0); fb = 0x1d4c; fk = 1; // 8494ce: cmp word ptr [eax + 0x80], 0x1d4c
        if (((fa) << 16 >> 16) >= ((fb) << 16 >> 16)) { pc = 760; continue; } // 8494d7: jge 0x8494fb
        { pc = 754; continue; }
      case 754: // 8494d9
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8494d9, R); }
        eax = (eax & -256) | (((m.u8((ebp + 0x18 /*arg4*/) >>> 0)) & 0xff) << 0); // 8494d9: mov al, byte ptr [ebp + 0x18]
        fa = (eax & 0xff); fb = 0x4; fk = 0; // 8494dc: cmp al, 4
        if (((fa) << 24 >> 24) >= ((fb) << 24 >> 24)) { pc = 760; continue; } // 8494de: jge 0x8494fb
        { pc = 755; continue; }
      case 755: // 8494e0
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8494e0, R); }
        fr = ((eax & 0xff) & (eax & 0xff)) & 0xff; fk = 8; // 8494e0: test al, al
        if ((fr === 0 || ((fr) & 0x80) !== 0)) { pc = 760; continue; } // 8494e2: jle 0x8494fb
        { pc = 756; continue; }
      case 756: // 8494e4
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8494e4, R); }
        eax = m.s32((esp + 0x3c /*locc4*/) >>> 0); // 8494e4: mov eax, dword ptr [esp + 0x3c]
        fr = (eax & eax) | 0; fk = 10; // 8494e8: test eax, eax
        if (fr === 0) { pc = 758; continue; } // 8494ea: je 0x8494f2
        { pc = 757; continue; }
      case 757: // 8494ec
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8494ec, R); }
        fa = m.u8((eax + 0x49) >>> 0); fb = 0x0; fk = 0; // 8494ec: cmp byte ptr [eax + 0x49], 0
        if (fa !== fb) { pc = 760; continue; } // 8494f0: jne 0x8494fb
        { pc = 758; continue; }
      case 758: // 8494f2
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8494f2, R); }
        eax = m.s32((edi) >>> 0); // 8494f2: mov eax, dword ptr [edi]
        eax = (eax | 0x200000) | 0; // 8494f4: or eax, 0x200000
        { pc = 759; continue; }
      case 759: // 8494f9
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8494f9, R); }
        m.w32((edi) >>> 0, eax); // 8494f9: mov dword ptr [edi], eax
        { pc = 760; continue; }
      case 760: // 8494fb
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8494fb, R); }
        eax = (eax & -256) | (((m.u8((ebp + 0x14 /*arg3*/) >>> 0)) & 0xff) << 0); // 8494fb: mov al, byte ptr [ebp + 0x14]
        fr = ((eax & 0xff) & (eax & 0xff)) & 0xff; fk = 8; // 8494fe: test al, al
        if (fr !== 0) { pc = 762; continue; } // 849500: jne 0x849506
        { pc = 761; continue; }
      case 761: // 849502
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x849502, R); }
        R.st[0] = R.st[0] * R.f64(((esp + 0x24) | 0)); // 849502: fmul qword ptr [esp + 0x24]
        { pc = 762; continue; }
      case 762: // 849506
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x849506, R); }
        eax = m.s32((esp + 0x3c /*locc4*/) >>> 0); // 849506: mov eax, dword ptr [esp + 0x3c]
        fr = (eax & eax) | 0; fk = 10; // 84950a: test eax, eax
        if (fr === 0) { pc = 786; continue; } // 84950c: je 0x8495f8
        { pc = 763; continue; }
      case 763: // 849512
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x849512, R); }
        fr = (m.u8((eax + 0x45) >>> 0) & 0x1) & 0xff; fk = 8; // 849512: test byte ptr [eax + 0x45], 1
        if (fr === 0) { pc = 786; continue; } // 849516: je 0x8495f8
        { pc = 764; continue; }
      case 764: // 84951c
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x84951c, R); }
        R.st[0] = R.st[0] * R.f64(((esp + 0x24) | 0)); // 84951c: fmul qword ptr [esp + 0x24]
        fr = (edi & edi) | 0; fk = 10; // 849520: test edi, edi
        if (fr === 0) { pc = 786; continue; } // 849522: je 0x8495f8
        { pc = 765; continue; }
      case 765: // 849528
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x849528, R); }
        R.fpush(R.f64(((esp + 0x24) | 0))); // 849528: fld qword ptr [esp + 0x24]
        R.fcom(R.st[0], 0.8); R.fpop(); // 84952c: fcomp qword ptr [0x9689b0]
        eax = (eax & -65536) | R.sw(); // 849532: fnstsw ax
        fr = (((eax >>> 8) & 0xff) & 0x1) & 0xff; fk = 8; // 849534: test ah, 1
        if (fr === 0) { pc = 775; continue; } // 849537: je 0x849592
        { pc = 766; continue; }
      case 766: // 849539
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x849539, R); }
        R.fpush(R.f32(((esp + 0x50) | 0))); // 849539: fld dword ptr [esp + 0x50]
        R.fcom(R.st[0], 1.2); R.fpop(); // 84953d: fcomp qword ptr [0x968978]
        eax = (eax & -65536) | R.sw(); // 849543: fnstsw ax
        fr = (((eax >>> 8) & 0xff) & 0x41) & 0xff; fk = 8; // 849545: test ah, 0x41
        if (fr !== 0) { pc = 774; continue; } // 849548: jne 0x849589
        { pc = 767; continue; }
      case 767: // 84954a
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x84954a, R); }
        eax = m.s32((esp + 0x78 /*loc88*/) >>> 0); // 84954a: mov eax, dword ptr [esp + 0x78]
        fr = (eax & eax) | 0; fk = 10; // 84954e: test eax, eax
        if (fr === 0) { pc = 774; continue; } // 849550: je 0x849589
        { pc = 768; continue; }
      case 768: // 849552
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x849552, R); }
        eax = m.s32((esp + 0x80 /*loc80*/) >>> 0); // 849552: mov eax, dword ptr [esp + 0x80]
        fr = (eax & eax) | 0; fk = 10; // 849559: test eax, eax
        if (fr !== 0) { pc = 774; continue; } // 84955b: jne 0x849589
        { pc = 769; continue; }
      case 769: // 84955d
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x84955d, R); }
        R.fcom(R.st[0], 1.25); // 84955d: fcom qword ptr [0x968928]
        eax = (eax & -65536) | R.sw(); // 849563: fnstsw ax
        fr = (((eax >>> 8) & 0xff) & 0x41) & 0xff; fk = 8; // 849565: test ah, 0x41
        if (fr !== 0) { pc = 774; continue; } // 849568: jne 0x849589
        { pc = 770; continue; }
      case 770: // 84956a
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x84956a, R); }
        eax = (eax & -256) | (((m.u8((esp + 0x1a /*loce6*/) >>> 0)) & 0xff) << 0); // 84956a: mov al, byte ptr [esp + 0x1a]
        fa = (eax & 0xff); fb = 0x4; fk = 0; // 84956e: cmp al, 4
        if (((fa) << 24 >> 24) >= ((fb) << 24 >> 24)) { pc = 774; continue; } // 849570: jge 0x849589
        { pc = 771; continue; }
      case 771: // 849572
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x849572, R); }
        fr = ((eax & 0xff) & (eax & 0xff)) & 0xff; fk = 8; // 849572: test al, al
        if ((fr === 0 || ((fr) & 0x80) !== 0)) { pc = 774; continue; } // 849574: jle 0x849589
        { pc = 772; continue; }
      case 772: // 849576
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x849576, R); }
        eax = m.s32((esp + 0x3c /*locc4*/) >>> 0); // 849576: mov eax, dword ptr [esp + 0x3c]
        fa = m.u8((eax + 0x49) >>> 0); fb = 0x0; fk = 0; // 84957a: cmp byte ptr [eax + 0x49], 0
        if (fa !== fb) { pc = 774; continue; } // 84957e: jne 0x849589
        { pc = 773; continue; }
      case 773: // 849580
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x849580, R); }
        eax = m.s32((edi) >>> 0); // 849580: mov eax, dword ptr [edi]
        eax = (eax | 0x400000) | 0; // 849582: or eax, 0x400000
        { pc = 785; continue; } // 849587: jmp 0x8495f6
      case 774: // 849589
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x849589, R); }
        eax = m.s32((edi) >>> 0); // 849589: mov eax, dword ptr [edi]
        eax = (eax | 0x800000) | 0; // 84958b: or eax, 0x800000
        { pc = 785; continue; } // 849590: jmp 0x8495f6
      case 775: // 849592
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x849592, R); }
        R.fpush(R.f64(((esp + 0x24) | 0))); // 849592: fld qword ptr [esp + 0x24]
        R.fcom(R.st[0], 2.0); R.fpop(); // 849596: fcomp qword ptr [0x968950]
        eax = (eax & -65536) | R.sw(); // 84959c: fnstsw ax
        fr = (((eax >>> 8) & 0xff) & 0x41) & 0xff; fk = 8; // 84959e: test ah, 0x41
        if (fr !== 0) { pc = 786; continue; } // 8495a1: jne 0x8495f8
        { pc = 776; continue; }
      case 776: // 8495a3
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8495a3, R); }
        R.fpush(R.f32(((esp + 0x50) | 0))); // 8495a3: fld dword ptr [esp + 0x50]
        R.fcom(R.st[0], 1.2); R.fpop(); // 8495a7: fcomp qword ptr [0x968978]
        eax = (eax & -65536) | R.sw(); // 8495ad: fnstsw ax
        fr = (((eax >>> 8) & 0xff) & 0x41) & 0xff; fk = 8; // 8495af: test ah, 0x41
        if (fr !== 0) { pc = 786; continue; } // 8495b2: jne 0x8495f8
        { pc = 777; continue; }
      case 777: // 8495b4
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8495b4, R); }
        eax = m.s32((esp + 0x78 /*loc88*/) >>> 0); // 8495b4: mov eax, dword ptr [esp + 0x78]
        fr = (eax & eax) | 0; fk = 10; // 8495b8: test eax, eax
        if (fr !== 0) { pc = 786; continue; } // 8495ba: jne 0x8495f8
        { pc = 778; continue; }
      case 778: // 8495bc
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8495bc, R); }
        eax = m.s32((esp + 0x80 /*loc80*/) >>> 0); // 8495bc: mov eax, dword ptr [esp + 0x80]
        fr = (eax & eax) | 0; fk = 10; // 8495c3: test eax, eax
        if (fr === 0) { pc = 786; continue; } // 8495c5: je 0x8495f8
        { pc = 779; continue; }
      case 779: // 8495c7
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8495c7, R); }
        eax = m.s32((esp + 0x30 /*locd0*/) >>> 0); // 8495c7: mov eax, dword ptr [esp + 0x30]
        fr = (eax & eax) | 0; fk = 10; // 8495cb: test eax, eax
        if (fr === 0) { pc = 781; continue; } // 8495cd: je 0x8495da
        { pc = 780; continue; }
      case 780: // 8495cf
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8495cf, R); }
        fa = m.u16((eax + 0x80) >>> 0); fb = 0x1d4c; fk = 1; // 8495cf: cmp word ptr [eax + 0x80], 0x1d4c
        if (((fa) << 16 >> 16) >= ((fb) << 16 >> 16)) { pc = 786; continue; } // 8495d8: jge 0x8495f8
        { pc = 781; continue; }
      case 781: // 8495da
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8495da, R); }
        eax = (eax & -256) | (((m.u8((ebp + 0x18 /*arg4*/) >>> 0)) & 0xff) << 0); // 8495da: mov al, byte ptr [ebp + 0x18]
        fa = (eax & 0xff); fb = 0x4; fk = 0; // 8495dd: cmp al, 4
        if (((fa) << 24 >> 24) >= ((fb) << 24 >> 24)) { pc = 786; continue; } // 8495df: jge 0x8495f8
        { pc = 782; continue; }
      case 782: // 8495e1
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8495e1, R); }
        fr = ((eax & 0xff) & (eax & 0xff)) & 0xff; fk = 8; // 8495e1: test al, al
        if ((fr === 0 || ((fr) & 0x80) !== 0)) { pc = 786; continue; } // 8495e3: jle 0x8495f8
        { pc = 783; continue; }
      case 783: // 8495e5
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8495e5, R); }
        eax = m.s32((esp + 0x3c /*locc4*/) >>> 0); // 8495e5: mov eax, dword ptr [esp + 0x3c]
        fa = m.u8((eax + 0x49) >>> 0); fb = 0x0; fk = 0; // 8495e9: cmp byte ptr [eax + 0x49], 0
        if (fa !== fb) { pc = 786; continue; } // 8495ed: jne 0x8495f8
        { pc = 784; continue; }
      case 784: // 8495ef
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8495ef, R); }
        eax = m.s32((edi) >>> 0); // 8495ef: mov eax, dword ptr [edi]
        eax = (eax | 0x200000) | 0; // 8495f1: or eax, 0x200000
        { pc = 785; continue; }
      case 785: // 8495f6
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8495f6, R); }
        m.w32((edi) >>> 0, eax); // 8495f6: mov dword ptr [edi], eax
        { pc = 786; continue; }
      case 786: // 8495f8
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8495f8, R); }
        eax = (eax & -256) | (((m.u8((ebp + 0x14 /*arg3*/) >>> 0)) & 0xff) << 0); // 8495f8: mov al, byte ptr [ebp + 0x14]
        fr = ((eax & 0xff) & (eax & 0xff)) & 0xff; fk = 8; // 8495fb: test al, al
        if (fr === 0) { pc = 794; continue; } // 8495fd: je 0x849693
        { pc = 787; continue; }
      case 787: // 849603
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x849603, R); }
        eax = m.s32((ebp + 0x8 /*arg0*/) >>> 0); // 849603: mov eax, dword ptr [ebp + 8]
        eax = m.s32((eax + 0x61 /*staff.player*/) >>> 0); // 849606: mov eax, dword ptr [eax + 0x61]
        fa = m.u16((eax + 0xb /*player.repHome*/) >>> 0); fb = (ebx & 0xffff); fk = 1; // 849609: cmp word ptr [eax + 0xb], bx
        if (((fa) << 16 >> 16) <= ((fb) << 16 >> 16)) { pc = 791; continue; } // 84960d: jle 0x84964f
        { pc = 788; continue; }
      case 788: // 84960f
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x84960f, R); }
        fa = (ebx & 0xffff); fb = (esi & 0xffff); fk = 1; // 84960f: cmp bx, si
        if (((fa) << 16 >> 16) <= ((fb) << 16 >> 16)) { pc = 791; continue; } // 849612: jle 0x84964f
        { pc = 789; continue; }
      case 789: // 849614
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x849614, R); }
        ecx = ((ecx - edx) | 0) | 0; // 849614: sub ecx, edx
        m.w32((esp + 0x24 /*locdc*/) >>> 0, ecx); // 849616: mov dword ptr [esp + 0x24], ecx
        R.fpush(R.m.s32(((esp + 0x24) | 0) >>> 0)); // 84961a: fild dword ptr [esp + 0x24]
        R.st[0] = R.st[0] * 0.0002; // 84961e: fmul qword ptr [0x96a600]
        R.st[0] = R.st[0] + 1.0; // 849624: fadd qword ptr [0x967890]
        R.st[0] = R.st[0] * R.f64(((esp + 0x5c) | 0)); // 84962a: fmul qword ptr [esp + 0x5c]
        R.m.wf64(((esp + 0x5c) | 0) >>> 0, R.st[0]); // 84962e: fst qword ptr [esp + 0x5c]
        R.fcom(R.st[0], 0.1); R.fpop(); // 849632: fcomp qword ptr [0x967880]
        eax = (eax & -65536) | R.sw(); // 849638: fnstsw ax
        fr = (((eax >>> 8) & 0xff) & 0x1) & 0xff; fk = 8; // 84963a: test ah, 1
        if (fr === 0) { pc = 791; continue; } // 84963d: je 0x84964f
        { pc = 790; continue; }
      case 790: // 84963f
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x84963f, R); }
        m.w32((esp + 0x5c /*loca4*/) >>> 0, -1717986918); // 84963f: mov dword ptr [esp + 0x5c], 0x9999999a
        m.w32((esp + 0x60 /*loca0*/) >>> 0, 0x3fb99999); // 849647: mov dword ptr [esp + 0x60], 0x3fb99999
        { pc = 791; continue; }
      case 791: // 84964f
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x84964f, R); }
        ecx = (((m.u8((esp + 0x56 /*locaa*/) >>> 0)) << 24 >> 24)) | 0; // 84964f: movsx ecx, byte ptr [esp + 0x56]
        edx = (((m.u8((esp + 0x57 /*loca9*/) >>> 0)) << 24 >> 24)) | 0; // 849654: movsx edx, byte ptr [esp + 0x57]
        m.w32((esp + 0x24 /*locdc*/) >>> 0, ecx); // 849659: mov dword ptr [esp + 0x24], ecx
        R.fpush(R.m.s32(((esp + 0x24) | 0) >>> 0)); // 84965d: fild dword ptr [esp + 0x24]
        m.w32((esp + 0x24 /*locdc*/) >>> 0, edx); // 849661: mov dword ptr [esp + 0x24], edx
        R.fpush(R.m.s32(((esp + 0x24) | 0) >>> 0)); // 849665: fild dword ptr [esp + 0x24]
        fr = (edi & edi) | 0; fk = 10; // 849669: test edi, edi
        R.st[1] = R.st[1] / R.st[0]; R.fpop(); // 84966b: fdivp st(1)
        R.fpush(R.st[0]); // 84966d: fld st(0)
        R.st[2] = R.st[2] * R.st[0]; R.fpop(); // 84966f: fmulp st(2)
        if (fr === 0) { pc = 814; continue; } // 849671: je 0x849797
        { pc = 792; continue; }
      case 792: // 849677
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x849677, R); }
        R.fcom(R.st[0], 0.6); R.fpop(); // 849677: fcomp qword ptr [0x968e48]
        eax = (eax & -65536) | R.sw(); // 84967d: fnstsw ax
        fr = (((eax >>> 8) & 0xff) & 0x1) & 0xff; fk = 8; // 84967f: test ah, 1
        if (fr === 0) { pc = 815; continue; } // 849682: je 0x849799
        { pc = 793; continue; }
      case 793: // 849688
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x849688, R); }
        m.w32((edi) >>> 0, m.s32((edi) >>> 0) | 0x1000000); // 849688: or dword ptr [edi], 0x1000000
        { pc = 815; continue; } // 84968e: jmp 0x849799
      case 794: // 849693
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x849693, R); }
        esi = m.s32((esp + 0x30 /*locd0*/) >>> 0); // 849693: mov esi, dword ptr [esp + 0x30]
        fr = (esi & esi) | 0; fk = 10; // 849697: test esi, esi
        if (fr === 0) { pc = 815; continue; } // 849699: je 0x849799
        { pc = 795; continue; }
      case 795: // 84969f
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x84969f, R); }
        ecx = (ecx & -256) | (((m.u8((esp + 0x56 /*locaa*/) >>> 0)) & 0xff) << 0); // 84969f: mov cl, byte ptr [esp + 0x56]
        edx = (edx & -256) | (((m.u8((esp + 0x57 /*loca9*/) >>> 0)) & 0xff) << 0); // 8496a3: mov dl, byte ptr [esp + 0x57]
        fa = (ecx & 0xff); fb = (edx & 0xff); fk = 0; // 8496a7: cmp cl, dl
        if (fa === fb) { pc = 806; continue; } // 8496a9: je 0x849753
        { pc = 796; continue; }
      case 796: // 8496af
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8496af, R); }
        eax = m.s32((esp + 0x6c /*loc94*/) >>> 0); // 8496af: mov eax, dword ptr [esp + 0x6c]
        fa = (eax & 0xffff); fb = 0x1f4; fk = 1; // 8496b3: cmp ax, 0x1f4
        if (((fa) << 16 >> 16) <= ((fb) << 16 >> 16)) { pc = 798; continue; } // 8496b7: jle 0x8496c2
        { pc = 797; continue; }
      case 797: // 8496b9
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8496b9, R); }
        eax = ((((eax & 0xffff)) << 16 >> 16)) | 0; // 8496b9: movsx eax, ax
        m.w32((esp + 0x24 /*locdc*/) >>> 0, eax); // 8496bc: mov dword ptr [esp + 0x24], eax
        { pc = 799; continue; } // 8496c0: jmp 0x8496ca
      case 798: // 8496c2
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8496c2, R); }
        m.w32((esp + 0x24 /*locdc*/) >>> 0, 0x1f4); // 8496c2: mov dword ptr [esp + 0x24], 0x1f4
        { pc = 799; continue; }
      case 799: // 8496ca
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8496ca, R); }
        eax = (((m.u16((esp + 0x68 /*loc98*/) >>> 0)) << 16 >> 16)) | 0; // 8496ca: movsx eax, word ptr [esp + 0x68]
        ecx = ((((ecx & 0xff)) << 24 >> 24)) | 0; // 8496cf: movsx ecx, cl
        m.w32((esp + 0x1c /*loce4*/) >>> 0, ecx); // 8496d2: mov dword ptr [esp + 0x1c], ecx
        R.fpush(R.m.s32(((esp + 0x1c) | 0) >>> 0)); // 8496d6: fild dword ptr [esp + 0x1c]
        m.w32((esp + 0x1c /*loce4*/) >>> 0, eax); // 8496da: mov dword ptr [esp + 0x1c], eax
        R.fpush(R.m.s32(((esp + 0x1c) | 0) >>> 0)); // 8496de: fild dword ptr [esp + 0x1c]
        ecx = ((((edx & 0xff)) << 24 >> 24)) | 0; // 8496e2: movsx ecx, dl
        R.st[1] = R.st[1] * R.st[0]; R.fpop(); // 8496e5: fmulp st(1)
        R.fpush(R.m.s32(((esp + 0x24) | 0) >>> 0)); // 8496e7: fild dword ptr [esp + 0x24]
        m.w32((esp + 0x24 /*locdc*/) >>> 0, ecx); // 8496eb: mov dword ptr [esp + 0x24], ecx
        R.fpush(R.m.s32(((esp + 0x24) | 0) >>> 0)); // 8496ef: fild dword ptr [esp + 0x24]
        R.st[1] = R.st[1] * R.st[0]; R.fpop(); // 8496f3: fmulp st(1)
        R.st[1] = R.st[1] / R.st[0]; R.fpop(); // 8496f5: fdivp st(1)
        R.fpush(0.01); // 8496f7: fld qword ptr [0x967898]
        R.fcom(R.st[0], R.st[1]); R.fpop(); // 8496fd: fcomp st(1)
        eax = (eax & -65536) | R.sw(); // 8496ff: fnstsw ax
        fr = (((eax >>> 8) & 0xff) & 0x41) & 0xff; fk = 8; // 849701: test ah, 0x41
        if (fr !== 0) { pc = 801; continue; } // 849704: jne 0x849710
        { pc = 800; continue; }
      case 800: // 849706
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x849706, R); }
        R.fpop(); // 849706: fstp st(0)
        R.fpush(0.01); // 849708: fld qword ptr [0x967898]
        { pc = 803; continue; } // 84970e: jmp 0x849727
      case 801: // 849710
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x849710, R); }
        R.fpush(10.0); // 849710: fld qword ptr [0x9688b0]
        R.fcom(R.st[0], R.st[1]); R.fpop(); // 849716: fcomp st(1)
        eax = (eax & -65536) | R.sw(); // 849718: fnstsw ax
        fr = (((eax >>> 8) & 0xff) & 0x1) & 0xff; fk = 8; // 84971a: test ah, 1
        if (fr === 0) { pc = 803; continue; } // 84971d: je 0x849727
        { pc = 802; continue; }
      case 802: // 84971f
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x84971f, R); }
        R.fpop(); // 84971f: fstp st(0)
        R.fpush(10.0); // 849721: fld qword ptr [0x9688b0]
        { pc = 803; continue; }
      case 803: // 849727
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x849727, R); }
        eax = m.s32((ebp + 0xc /*arg1*/) >>> 0); // 849727: mov eax, dword ptr [ebp + 0xc]
        edx = m.s32((esi + 0x53) >>> 0); // 84972a: mov edx, dword ptr [esi + 0x53]
        R.fpush(R.st[0]); // 84972d: fld st(0)
        ecx = m.s32((eax + 0x53 /*club.nation*/) >>> 0); // 84972f: mov ecx, dword ptr [eax + 0x53]
        R.st[2] = R.st[2] * R.st[0]; R.fpop(); // 849732: fmulp st(2)
        eax = m.s32((ecx + 0x71 /*nation.continent*/) >>> 0); // 849734: mov eax, dword ptr [ecx + 0x71]
        ecx = m.s32((edx + 0x71) >>> 0); // 849737: mov ecx, dword ptr [edx + 0x71]
        fa = eax; fb = ecx; fk = 2; // 84973a: cmp eax, ecx
        if (fa === fb) { pc = 814; continue; } // 84973c: je 0x849797
        { pc = 804; continue; }
      case 804: // 84973e
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x84973e, R); }
        R.fcom(R.st[0], 1.0); R.fpop(); // 84973e: fcomp qword ptr [0x967890]
        eax = (eax & -65536) | R.sw(); // 849744: fnstsw ax
        fr = (((eax >>> 8) & 0xff) & 0x1) & 0xff; fk = 8; // 849746: test ah, 1
        if (fr === 0) { pc = 815; continue; } // 849749: je 0x849799
        { pc = 805; continue; }
      case 805: // 84974b
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x84974b, R); }
        R.st[0] = R.st[0] * 0.2; // 84974b: fmul qword ptr [0x968918]
        { pc = 812; continue; } // 849751: jmp 0x84978b
      case 806: // 849753
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x849753, R); }
        ecx = m.s32((ebp + 0x8 /*arg0*/) >>> 0); // 849753: mov ecx, dword ptr [ebp + 8]
        edx = m.s32((ecx + 0x1a /*staff.nation*/) >>> 0); // 849756: mov edx, dword ptr [ecx + 0x1a]
        eax = m.s32((edx + 0x71 /*nation.continent*/) >>> 0); // 849759: mov eax, dword ptr [edx + 0x71]
        fr = (eax & eax) | 0; fk = 10; // 84975c: test eax, eax
        if (fr === 0) { pc = 815; continue; } // 84975e: je 0x849799
        { pc = 807; continue; }
      case 807: // 849760
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x849760, R); }
        ecx = m.s32(0x9cfa10); // 849760: mov ecx, dword ptr [0x9cfa10]
        edx = m.s32((eax) >>> 0); // 849766: mov edx, dword ptr [eax]
        fa = edx; fb = ecx; fk = 2; // 849768: cmp edx, ecx
        if (fa !== fb) { pc = 815; continue; } // 84976a: jne 0x849799
        { pc = 808; continue; }
      case 808: // 84976c
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x84976c, R); }
        eax = m.s32((ebp + 0xc /*arg1*/) >>> 0); // 84976c: mov eax, dword ptr [ebp + 0xc]
        edx = m.s32((eax + 0x53 /*club.nation*/) >>> 0); // 84976f: mov edx, dword ptr [eax + 0x53]
        eax = m.s32((edx + 0x71 /*nation.continent*/) >>> 0); // 849772: mov eax, dword ptr [edx + 0x71]
        fr = (eax & eax) | 0; fk = 10; // 849775: test eax, eax
        if (fr === 0) { pc = 815; continue; } // 849777: je 0x849799
        { pc = 809; continue; }
      case 809: // 849779
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x849779, R); }
        fa = m.s32((eax) >>> 0); fb = ecx; fk = 2; // 849779: cmp dword ptr [eax], ecx
        if (fa === fb) { pc = 815; continue; } // 84977b: je 0x849799
        { pc = 810; continue; }
      case 810: // 84977d
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x84977d, R); }
        ecx = m.s32((esi + 0x53) >>> 0); // 84977d: mov ecx, dword ptr [esi + 0x53]
        fa = eax; fb = m.s32((ecx + 0x71) >>> 0); fk = 2; // 849780: cmp eax, dword ptr [ecx + 0x71]
        if (fa === fb) { pc = 815; continue; } // 849783: je 0x849799
        { pc = 811; continue; }
      case 811: // 849785
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x849785, R); }
        R.st[0] = R.st[0] * 0.4; // 849785: fmul qword ptr [0x968e00]
        { pc = 812; continue; }
      case 812: // 84978b
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x84978b, R); }
        fr = (edi & edi) | 0; fk = 10; // 84978b: test edi, edi
        if (fr === 0) { pc = 815; continue; } // 84978d: je 0x849799
        { pc = 813; continue; }
      case 813: // 84978f
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x84978f, R); }
        m.w32((edi) >>> 0, m.s32((edi) >>> 0) | 0x2000000); // 84978f: or dword ptr [edi], 0x2000000
        { pc = 815; continue; } // 849795: jmp 0x849799
      case 814: // 849797
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x849797, R); }
        R.fpop(); // 849797: fstp st(0)
        { pc = 815; continue; }
      case 815: // 849799
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x849799, R); }
        R.fpush(R.f64(((esp + 0x5c) | 0))); // 849799: fld qword ptr [esp + 0x5c]
        R.st[0] = R.st[0] * R.st[1]; // 84979d: fmul st(1)
        fr = (edi & edi) | 0; fk = 10; // 84979f: test edi, edi
        R.m.wf64(((esp + 0xc) | 0) >>> 0, R.st[0]); R.fpop(); // 8497a1: fstp qword ptr [esp + 0xc]
        R.fpop(); // 8497a5: fstp st(0)
        if (fr === 0) { pc = 819; break out; } // 8497a7: je 0x8497c5
        { pc = 816; continue; }
      case 816: // 8497a9
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8497a9, R); }
        R.fpush(R.f64(((esp + 0x5c) | 0))); // 8497a9: fld qword ptr [esp + 0x5c]
        R.fcom(R.st[0], 0.6); R.fpop(); // 8497ad: fcomp qword ptr [0x968e48]
        eax = (eax & -65536) | R.sw(); // 8497b3: fnstsw ax
        fr = (((eax >>> 8) & 0xff) & 0x1) & 0xff; fk = 8; // 8497b5: test ah, 1
        if (fr === 0) { pc = 819; break out; } // 8497b8: je 0x8497c5
        { pc = 817; continue; }
      case 817: // 8497ba
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8497ba, R); }
        m.w32((edi) >>> 0, m.s32((edi) >>> 0) | 0x800000); // 8497ba: or dword ptr [edi], 0x800000
        { pc = 819; break out; } // 8497c0: jmp 0x8497c5
      case 818: // 8497c2
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8497c2, R); }
        edi = m.s32((ebp + 0x1c /*arg5*/) >>> 0); // 8497c2: mov edi, dword ptr [ebp + 0x1c]
        { pc = 819; break out; }
      default: throw new Error(`f_846920: blok ${pc}`);
    }
  }
  R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.lk = fk; R.la = fa; R.lb = fb; R.lr = fr;
  return pc;
}
function f_846920_7(R: X86, pc: number): number {
  const m = R.m;
  let eax = R.eax, ebx = R.ebx, ecx = R.ecx, edx = R.edx, esi = R.esi, edi = R.edi, ebp = R.ebp, esp = R.esp;
  let fk = R.lk, fa = R.la, fb = R.lb, fr = R.lr;
  out: for (;;) {
    switch (pc) {
      case 819: // 8497c5
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8497c5, R); }
        eax = m.s32((esp + 0x30 /*locd0*/) >>> 0); // 8497c5: mov eax, dword ptr [esp + 0x30]
        fr = (eax & eax) | 0; fk = 10; // 8497c9: test eax, eax
        if (fr === 0) { pc = 837; continue; } // 8497cb: je 0x8498e9
        { pc = 820; continue; }
      case 820: // 8497d1
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8497d1, R); }
        edx = m.s32((ebp + 0xc /*arg1*/) >>> 0); // 8497d1: mov edx, dword ptr [ebp + 0xc]
        fa = eax; fb = edx; fk = 2; // 8497d4: cmp eax, edx
        if (fa === fb) { pc = 837; continue; } // 8497d6: je 0x8498e9
        { pc = 821; continue; }
      case 821: // 8497dc
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8497dc, R); }
        eax = m.s32((ebp + 0x8 /*arg0*/) >>> 0); // 8497dc: mov eax, dword ptr [ebp + 8]
        ecx = m.s32((eax + 0x61 /*staff.player*/) >>> 0); // 8497df: mov ecx, dword ptr [eax + 0x61]
        esi = (esi & -65536) | (((m.u16((ecx + 0x7 /*player.pa*/) >>> 0)) & 0xffff) << 0); // 8497e2: mov si, word ptr [ecx + 7]
        fa = (esi & 0xffff); fb = 0x82; fk = 1; // 8497e6: cmp si, 0x82
        if (((fa) << 16 >> 16) <= ((fb) << 16 >> 16)) { pc = 837; continue; } // 8497eb: jle 0x8498e9
        { pc = 822; continue; }
      case 822: // 8497f1
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8497f1, R); }
        ebx = m.s32((esp + 0x30 /*locd0*/) >>> 0); // 8497f1: mov ebx, dword ptr [esp + 0x30]
        eax = -2004318071; // 8497f5: mov eax, 0x88888889
        ecx = (((m.u16((ebx + 0x80) >>> 0)) << 16 >> 16)) | 0; // 8497fa: movsx ecx, word ptr [ebx + 0x80]
        { const p = BigInt(eax) * BigInt(ecx); eax = Number(BigInt.asIntN(32, p)); edx = Number(BigInt.asIntN(32, p >> 32n));  } // 849801: imul ecx
        edx = ((edx + ecx) | 0) | 0; // 849803: add edx, ecx
        edx = (edx >> 5) | 0; // 849805: sar edx, 5
        eax = edx; // 849808: mov eax, edx
        eax = ((eax >>> 31) | 0) | 0; // 84980a: shr eax, 0x1f
        ecx = ((((esi & 0xffff)) << 16 >> 16)) | 0; // 84980d: movsx ecx, si
        edx = ((edx + eax) | 0) | 0; // 849810: add edx, eax
        fa = ecx; fb = edx; fk = 2; // 849812: cmp ecx, edx
        if (fa <= fb) { pc = 837; continue; } // 849814: jle 0x8498e9
        { pc = 823; continue; }
      case 823: // 84981a
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x84981a, R); }
        fa = m.u8((esp + 0x1b /*loce5*/) >>> 0); fb = 0x1a; fk = 0; // 84981a: cmp byte ptr [esp + 0x1b], 0x1a
        if (((fa) << 24 >> 24) >= ((fb) << 24 >> 24)) { pc = 837; continue; } // 84981f: jge 0x8498e9
        { pc = 824; continue; }
      case 824: // 849825
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x849825, R); }
        edx = (((esp + 0x90) | 0)) | 0; // 849825: lea edx, [esp + 0x90]
        eax = (((esp + 0x98) | 0)) | 0; // 84982c: lea eax, [esp + 0x98]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edx); // 849833: push edx
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 849834: push eax
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ebx); // 849835: push ebx
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x669bd0, CV3); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 849836: call 0x669bd0
        esp = ((esp + 0xc) | 0) | 0; // 84983b: add esp, 0xc
        fr = (eax & eax) | 0; fk = 10; // 84983e: test eax, eax
        if (fr === 0) { pc = 837; continue; } // 849840: je 0x8498e9
        { pc = 825; continue; }
      case 825: // 849846
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x849846, R); }
        eax = (eax & -256) | (((m.u8((esp + 0x43 /*locbd*/) >>> 0)) & 0xff) << 0); // 849846: mov al, byte ptr [esp + 0x43]
        fr = ((eax & 0xff) & (eax & 0xff)) & 0xff; fk = 8; // 84984a: test al, al
        if ((fr === 0 || ((fr) & 0x80) !== 0)) { pc = 837; continue; } // 84984c: jle 0x8498e9
        { pc = 826; continue; }
      case 826: // 849852
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x849852, R); }
        edx = m.s32((esp + 0x3c /*locc4*/) >>> 0); // 849852: mov edx, dword ptr [esp + 0x3c]
        fr = (edx & edx) | 0; fk = 10; // 849856: test edx, edx
        if (fr === 0) { pc = 837; continue; } // 849858: je 0x8498e9
        { pc = 827; continue; }
      case 827: // 84985e
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x84985e, R); }
        eax = (eax & -65536) | (((m.u16((edx + 0x2f) >>> 0)) & 0xffff) << 0); // 84985e: mov ax, word ptr [edx + 0x2f]
        ecx = (ecx & -65536) | (((m.u16((esp + 0x92 /*loc6e*/) >>> 0)) & 0xffff) << 0); // 849862: mov cx, word ptr [esp + 0x92]
        fa = (ecx & 0xffff); fb = (eax & 0xffff); fk = 1; // 84986a: cmp cx, ax
        if (fa < fb) { pc = 830; continue; } // 84986d: jb 0x849886
        { pc = 828; continue; }
      case 828: // 84986f
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x84986f, R); }
        if (fa > fb) { pc = 837; continue; } // 84986f: ja 0x8498e9
        { pc = 829; continue; }
      case 829: // 849871
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x849871, R); }
        ecx = (ecx & -65536) | (((m.u16((esp + 0x90 /*loc70*/) >>> 0)) & 0xffff) << 0); // 849871: mov cx, word ptr [esp + 0x90]
        eax = 0; // 849879: xor eax, eax
        fa = (ecx & 0xffff); fb = m.u16((edx + 0x2d) >>> 0); fk = 1; // 84987b: cmp cx, word ptr [edx + 0x2d]
        eax = (eax & -256) | ((((((fa) << 16 >> 16) < ((fb) << 16 >> 16)) ? 1 : 0) & 0xff) << 0); // 84987f: setl al
        fr = (eax & eax) | 0; fk = 10; // 849882: test eax, eax
        if (fr === 0) { pc = 837; continue; } // 849884: je 0x8498e9
        { pc = 830; continue; }
      case 830: // 849886
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x849886, R); }
        eax = m.s32((edx + 0x45) >>> 0); // 849886: mov eax, dword ptr [edx + 0x45]
        fr = (eax & eax) | 0; fk = 10; // 849889: test eax, eax
        if (fr !== 0) { pc = 837; continue; } // 84988b: jne 0x8498e9
        { pc = 831; continue; }
      case 831: // 84988d
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x84988d, R); }
        eax = (eax & -256) | (((m.u8((edx + 0x49) >>> 0)) & 0xff) << 0); // 84988d: mov al, byte ptr [edx + 0x49]
        fr = ((eax & 0xff) & (eax & 0xff)) & 0xff; fk = 8; // 849890: test al, al
        if (fr !== 0) { pc = 837; continue; } // 849892: jne 0x8498e9
        { pc = 832; continue; }
      case 832: // 849894
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x849894, R); }
        edx = m.s32((ebp + 0xc /*arg1*/) >>> 0); // 849894: mov edx, dword ptr [ebp + 0xc]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x0); // 849897: push 0
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x0); // 849899: push 0
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x1); // 84989b: push 1
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x1); // 84989d: push 1
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edx); // 84989f: push edx
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x600a50, CV6); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 8498a0: call 0x600a50
        esp = ((esp + 0x14) | 0) | 0; // 8498a5: add esp, 0x14
        fr = (eax & eax) | 0; fk = 10; // 8498a8: test eax, eax
        if (fr === 0) { pc = 834; continue; } // 8498aa: je 0x8498b5
        { pc = 833; continue; }
      case 833: // 8498ac
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8498ac, R); }
        eax = m.s32((ebp + 0x8 /*arg0*/) >>> 0); // 8498ac: mov eax, dword ptr [ebp + 8]
        fa = m.u8((eax + 0x5a /*staff.pressure*/) >>> 0); fb = 0xf; fk = 0; // 8498af: cmp byte ptr [eax + 0x5a], 0xf
        if (((fa) << 24 >> 24) <= ((fb) << 24 >> 24)) { pc = 837; continue; } // 8498b3: jle 0x8498e9
        { pc = 834; continue; }
      case 834: // 8498b5
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8498b5, R); }
        ecx = m.s32(0xae2c94); // 8498b5: mov ecx, dword ptr [0xae2c94]
        edx = m.s32(0xae2c90 /*TODAY*/); // 8498bb: mov edx, dword ptr [0xae2c90]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ecx); // 8498c1: push ecx
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edx); // 8498c2: push edx
        ecx = (((esp + 0x98) | 0)) | 0; // 8498c3: lea ecx, [esp + 0x98]
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x54cdb0, CV1); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 8498ca: call 0x54cdb0
        fa = eax; fb = 0x96; fk = 2; // 8498cf: cmp eax, 0x96
        if (fa >= fb) { pc = 837; continue; } // 8498d4: jge 0x8498e9
        { pc = 835; continue; }
      case 835: // 8498d6
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8498d6, R); }
        fr = (edi & edi) | 0; fk = 10; // 8498d6: test edi, edi
        if (fr === 0) { pc = 39; break out; } // 8498d8: je 0x846c70
        { pc = 836; continue; }
      case 836: // 8498de
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8498de, R); }
        m.w32((edi) >>> 0, m.s32((edi) >>> 0) | -2147483648); // 8498de: or dword ptr [edi], 0x80000000
        { pc = 39; break out; } // 8498e4: jmp 0x846c70
      case 837: // 8498e9
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8498e9, R); }
        eax = m.s32((ebp + 0x10 /*arg2*/) >>> 0); // 8498e9: mov eax, dword ptr [ebp + 0x10]
        fr = (eax & eax) | 0; fk = 10; // 8498ec: test eax, eax
        if (fr === 0) { pc = 885; continue; } // 8498ee: je 0x849c3a
        { pc = 838; continue; }
      case 838: // 8498f4
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8498f4, R); }
        eax = (eax & -256) | (((m.u8((ebp + 0x14 /*arg3*/) >>> 0)) & 0xff) << 0); // 8498f4: mov al, byte ptr [ebp + 0x14]
        fr = ((eax & 0xff) & (eax & 0xff)) & 0xff; fk = 8; // 8498f7: test al, al
        if (fr !== 0) { pc = 885; continue; } // 8498f9: jne 0x849c3a
        { pc = 839; continue; }
      case 839: // 8498ff
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8498ff, R); }
        R.fpush(R.f64(((esp + 0xc) | 0))); // 8498ff: fld qword ptr [esp + 0xc]
        R.fcom(R.st[0], 1.75); R.fpop(); // 849903: fcomp qword ptr [0x968f98]
        eax = (eax & -65536) | R.sw(); // 849909: fnstsw ax
        fr = (((eax >>> 8) & 0xff) & 0x1) & 0xff; fk = 8; // 84990b: test ah, 1
        if (fr !== 0) { pc = 885; continue; } // 84990e: jne 0x849c3a
        { pc = 840; continue; }
      case 840: // 849914
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x849914, R); }
        ecx = (((esp + 0xa0) | 0)) | 0; // 849914: lea ecx, [esp + 0xa0]
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x85e410, CV0); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 84991b: call 0x85e410
        edi = m.s32((ebp + 0xc /*arg1*/) >>> 0); // 849920: mov edi, dword ptr [ebp + 0xc]
        ecx = m.s32(0xae2a38); // 849923: mov ecx, dword ptr [0xae2a38]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edi); // 849929: push edi
        m.w8((esp + 0xfc /*loc8*/) >>> 0, 0x2); // 84992a: mov byte ptr [esp + 0xfc], 2
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x5a0590, CV7); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 849932: call 0x5a0590
        esi = eax; // 849937: mov esi, eax
        fr = (esi & esi) | 0; fk = 10; // 849939: test esi, esi
        if (fr === 0) { pc = 39; break out; } // 84993b: je 0x846c70
        { pc = 841; continue; }
      case 841: // 849941
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x849941, R); }
        ebx = m.s32((ebp + 0x18 /*arg4*/) >>> 0); // 849941: mov ebx, dword ptr [ebp + 0x18]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x0); // 849944: push 0
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0xb); // 849946: push 0xb
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ebx); // 849948: push ebx
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x0); // 849949: push 0
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edi); // 84994b: push edi
        edi = m.s32((ebp + 0x8 /*arg0*/) >>> 0); // 84994c: mov edi, dword ptr [ebp + 8]
        ecx = (((esp + 0xb4) | 0)) | 0; // 84994f: lea ecx, [esp + 0xb4]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edi); // 849956: push edi
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x864550, CV9); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 849957: call 0x864550
        R.m.wf64(((esp + 0x44) | 0) >>> 0, R.st[0]); R.fpop(); // 84995c: fstp qword ptr [esp + 0x44]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ebx); // 849960: push ebx
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edi); // 849961: push edi
        ecx = esi; // 849962: mov ecx, esi
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x5968d0, CV1); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 849964: call 0x5968d0
        m.w32((esp + 0x24 /*locdc*/) >>> 0, eax); // 849969: mov dword ptr [esp + 0x24], eax
        m.w32((esp + 0x1c /*loce4*/) >>> 0, 0x0); // 84996d: mov dword ptr [esp + 0x1c], 0
        R.fpush(R.m.s32(((esp + 0x24) | 0) >>> 0)); // 849975: fild dword ptr [esp + 0x24]
        m.w32((esp + 0x20 /*loce0*/) >>> 0, 0x0); // 849979: mov dword ptr [esp + 0x20], 0
        R.m.wf64(((esp + 0x5c) | 0) >>> 0, R.st[0]); R.fpop(); // 849981: fstp qword ptr [esp + 0x5c]
        R.fpush(R.f64(((esp + 0xc) | 0))); // 849985: fld qword ptr [esp + 0xc]
        R.fpush(0.1); // 849989: fld qword ptr [0x967880]
        R.fcom(R.st[0], R.st[1]); R.fpop(); // 84998f: fcomp st(1)
        eax = (eax & -65536) | R.sw(); // 849991: fnstsw ax
        fr = (((eax >>> 8) & 0xff) & 0x41) & 0xff; fk = 8; // 849993: test ah, 0x41
        if (fr !== 0) { pc = 843; continue; } // 849996: jne 0x8499a0
        { pc = 842; continue; }
      case 842: // 849998
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x849998, R); }
        R.fpush(0.1); // 849998: fld qword ptr [0x967880]
        { pc = 844; continue; } // 84999e: jmp 0x8499a2
      case 843: // 8499a0
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8499a0, R); }
        R.fpush(R.st[0]); // 8499a0: fld st(0)
        { pc = 844; continue; }
      case 844: // 8499a2
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8499a2, R); }
        R.fpush(3.5); // 8499a2: fld qword ptr [0x968e38]
        R.st[0] = R.st[0] / R.st[1]; // 8499a8: fdiv st(1)
        R.m.wf64(((esp + 0x34) | 0) >>> 0, R.st[0]); R.fpop(); // 8499aa: fstp qword ptr [esp + 0x34]
        R.fpop(); // 8499ae: fstp st(0)
        R.fpush(R.f64(((esp + 0x34) | 0))); // 8499b0: fld qword ptr [esp + 0x34]
        R.fcom(R.st[0], 0.9); R.fpop(); // 8499b4: fcomp qword ptr [0x9689d8]
        eax = (eax & -65536) | R.sw(); // 8499ba: fnstsw ax
        fr = (((eax >>> 8) & 0xff) & 0x1) & 0xff; fk = 8; // 8499bc: test ah, 1
        if (fr === 0) { pc = 846; continue; } // 8499bf: je 0x8499d1
        { pc = 845; continue; }
      case 845: // 8499c1
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8499c1, R); }
        m.w32((esp + 0x34 /*loccc*/) >>> 0, -858993459); // 8499c1: mov dword ptr [esp + 0x34], 0xcccccccd
        m.w32((esp + 0x38 /*locc8*/) >>> 0, 0x3feccccc); // 8499c9: mov dword ptr [esp + 0x38], 0x3feccccc
        { pc = 846; continue; }
      case 846: // 8499d1
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8499d1, R); }
        R.fpush(R.f64(((esp + 0x34) | 0))); // 8499d1: fld qword ptr [esp + 0x34]
        R.st[0] = R.st[0] * R.f64(((esp + 0x44) | 0)); // 8499d5: fmul qword ptr [esp + 0x44]
        ebx = m.s32((esp + 0x3c /*locc4*/) >>> 0); // 8499d9: mov ebx, dword ptr [esp + 0x3c]
        fr = (ebx & ebx) | 0; fk = 10; // 8499dd: test ebx, ebx
        R.m.wf64(((esp + 0x44) | 0) >>> 0, R.st[0]); // 8499df: fst qword ptr [esp + 0x44]
        if (fr === 0) { pc = 860; continue; } // 8499e3: je 0x849ab3
        { pc = 847; continue; }
      case 847: // 8499e9
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8499e9, R); }
        esi = m.s32((esp + 0x64 /*loc9c*/) >>> 0); // 8499e9: mov esi, dword ptr [esp + 0x64]
        R.fpop(); // 8499ed: fstp st(0)
        fr = (esi & 0x100) | 0; fk = 10; // 8499ef: test esi, 0x100
        R.fpop(); // 8499f5: fstp st(0)
        if (fr === 0) { pc = 849; continue; } // 8499f7: je 0x849a09
        { pc = 848; continue; }
      case 848: // 8499f9
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8499f9, R); }
        m.w32((esp + 0x1c /*loce4*/) >>> 0, 0x0); // 8499f9: mov dword ptr [esp + 0x1c], 0
        m.w32((esp + 0x20 /*loce0*/) >>> 0, 0x40240000); // 849a01: mov dword ptr [esp + 0x20], 0x40240000
        { pc = 849; continue; }
      case 849: // 849a09
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x849a09, R); }
        eax = m.s32((esp + 0x30 /*locd0*/) >>> 0); // 849a09: mov eax, dword ptr [esp + 0x30]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 849a0d: push eax
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edi); // 849a0e: push edi
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x544520, CV4); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 849a0f: call 0x544520
        esp = ((esp + 0x8) | 0) | 0; // 849a14: add esp, 8
        fr = (eax & eax) | 0; fk = 10; // 849a17: test eax, eax
        if (fr === 0) { pc = 851; continue; } // 849a19: je 0x849a29
        { pc = 850; continue; }
      case 850: // 849a1b
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x849a1b, R); }
        R.fpush(R.f64(((esp + 0x1c) | 0))); // 849a1b: fld qword ptr [esp + 0x1c]
        R.st[0] = R.st[0] + 10.0; // 849a1f: fadd qword ptr [0x9688b0]
        R.m.wf64(((esp + 0x1c) | 0) >>> 0, R.st[0]); R.fpop(); // 849a25: fstp qword ptr [esp + 0x1c]
        { pc = 851; continue; }
      case 851: // 849a29
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x849a29, R); }
        eax = (eax & -256) | (((m.u8((ebx + 0x3d) >>> 0)) & 0xff) << 0); // 849a29: mov al, byte ptr [ebx + 0x3d]
        fr = ((eax & 0xff) & (eax & 0xff)) & 0xff; fk = 8; // 849a2c: test al, al
        if (!(((fr) & 0x80) !== 0)) { pc = 853; continue; } // 849a2e: jge 0x849a49
        { pc = 852; continue; }
      case 852: // 849a30
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x849a30, R); }
        ecx = ((((eax & 0xff)) << 24 >> 24)) | 0; // 849a30: movsx ecx, al
        m.w32((esp + 0x24 /*locdc*/) >>> 0, ecx); // 849a33: mov dword ptr [esp + 0x24], ecx
        R.fpush(R.m.s32(((esp + 0x24) | 0) >>> 0)); // 849a37: fild dword ptr [esp + 0x24]
        R.st[0] = R.st[0] * 0.2; // 849a3b: fmul qword ptr [0x968918]
        R.st[0] = R.f64(((esp + 0x1c) | 0)) - R.st[0]; // 849a41: fsubr qword ptr [esp + 0x1c]
        R.m.wf64(((esp + 0x1c) | 0) >>> 0, R.st[0]); R.fpop(); // 849a45: fstp qword ptr [esp + 0x1c]
        { pc = 853; continue; }
      case 853: // 849a49
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x849a49, R); }
        fr = (esi & esi) | 0; fk = 10; // 849a49: test esi, esi
        if (fr === 0) { pc = 855; continue; } // 849a4b: je 0x849a67
        { pc = 854; continue; }
      case 854: // 849a4d
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x849a4d, R); }
        edx = (((m.u8((ebx + 0x44) >>> 0)) << 24 >> 24)) | 0; // 849a4d: movsx edx, byte ptr [ebx + 0x44]
        m.w32((esp + 0x24 /*locdc*/) >>> 0, edx); // 849a51: mov dword ptr [esp + 0x24], edx
        R.fpush(R.m.s32(((esp + 0x24) | 0) >>> 0)); // 849a55: fild dword ptr [esp + 0x24]
        R.st[0] = R.st[0] * 0.2; // 849a59: fmul qword ptr [0x968918]
        R.st[0] = R.f64(((esp + 0x1c) | 0)) - R.st[0]; // 849a5f: fsubr qword ptr [esp + 0x1c]
        R.m.wf64(((esp + 0x1c) | 0) >>> 0, R.st[0]); R.fpop(); // 849a63: fstp qword ptr [esp + 0x1c]
        { pc = 855; continue; }
      case 855: // 849a67
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x849a67, R); }
        R.fpush(0.0); // 849a67: fld qword ptr [0x9689a0]
        R.fcom(R.st[0], R.f64(((esp + 0x1c) | 0))); R.fpop(); // 849a6d: fcomp qword ptr [esp + 0x1c]
        eax = (eax & -65536) | R.sw(); // 849a71: fnstsw ax
        fr = (((eax >>> 8) & 0xff) & 0x41) & 0xff; fk = 8; // 849a73: test ah, 0x41
        if (fr !== 0) { pc = 857; continue; } // 849a76: jne 0x849a8a
        { pc = 856; continue; }
      case 856: // 849a78
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x849a78, R); }
        m.w32((esp + 0x1c /*loce4*/) >>> 0, 0x0); // 849a78: mov dword ptr [esp + 0x1c], 0
        m.w32((esp + 0x20 /*loce0*/) >>> 0, 0x0); // 849a80: mov dword ptr [esp + 0x20], 0
        { pc = 859; continue; } // 849a88: jmp 0x849aab
      case 857: // 849a8a
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x849a8a, R); }
        R.fpush(20.0); // 849a8a: fld qword ptr [0x968ea8]
        R.fcom(R.st[0], R.f64(((esp + 0x1c) | 0))); R.fpop(); // 849a90: fcomp qword ptr [esp + 0x1c]
        eax = (eax & -65536) | R.sw(); // 849a94: fnstsw ax
        fr = (((eax >>> 8) & 0xff) & 0x1) & 0xff; fk = 8; // 849a96: test ah, 1
        if (fr === 0) { pc = 859; continue; } // 849a99: je 0x849aab
        { pc = 858; continue; }
      case 858: // 849a9b
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x849a9b, R); }
        m.w32((esp + 0x1c /*loce4*/) >>> 0, 0x0); // 849a9b: mov dword ptr [esp + 0x1c], 0
        m.w32((esp + 0x20 /*loce0*/) >>> 0, 0x40340000); // 849aa3: mov dword ptr [esp + 0x20], 0x40340000
        { pc = 859; continue; }
      case 859: // 849aab
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x849aab, R); }
        R.fpush(R.f64(((esp + 0xc) | 0))); // 849aab: fld qword ptr [esp + 0xc]
        R.fpush(R.f64(((esp + 0x44) | 0))); // 849aaf: fld qword ptr [esp + 0x44]
        { pc = 860; continue; }
      case 860: // 849ab3
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x849ab3, R); }
        R.fpush(R.st[0]); // 849ab3: fld st(0)
        R.st[0] = R.st[0] * 0.65; // 849ab5: fmul qword ptr [0x96a5d0]
        R.fcom(R.st[0], R.f64(((esp + 0x5c) | 0))); R.fpop(); // 849abb: fcomp qword ptr [esp + 0x5c]
        eax = (eax & -65536) | R.sw(); // 849abf: fnstsw ax
        fr = (((eax >>> 8) & 0xff) & 0x41) & 0xff; fk = 8; // 849ac1: test ah, 0x41
        if (fr !== 0) { pc = 862; continue; } // 849ac4: jne 0x849acf
        { pc = 861; continue; }
      case 861: // 849ac6
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x849ac6, R); }
        R.fpop(); // 849ac6: fstp st(0)
        R.fpop(); // 849ac8: fstp st(0)
        { pc = 39; break out; } // 849aca: jmp 0x846c70
      case 862: // 849acf
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x849acf, R); }
        R.fcom(R.st[0], R.f64(((esp + 0x5c) | 0))); // 849acf: fcom qword ptr [esp + 0x5c]
        eax = (eax & -65536) | R.sw(); // 849ad3: fnstsw ax
        fr = (((eax >>> 8) & 0xff) & 0x41) & 0xff; fk = 8; // 849ad5: test ah, 0x41
        if (fr !== 0) { pc = 866; continue; } // 849ad8: jne 0x849b15
        { pc = 863; continue; }
      case 863: // 849ada
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x849ada, R); }
        R.fpush(R.st[0]); // 849ada: fld st(0)
        R.st[0] = R.st[0] * 0.5; // 849adc: fmul qword ptr [0x968968]
        R.fpush(R.f64(((esp + 0x5c) | 0))); // 849ae2: fld qword ptr [esp + 0x5c]
        R.fcom(R.st[0], R.st[1]); R.fpop(); // 849ae6: fcomp st(1)
        eax = (eax & -65536) | R.sw(); // 849ae8: fnstsw ax
        fr = (((eax >>> 8) & 0xff) & 0x41) & 0xff; fk = 8; // 849aea: test ah, 0x41
        if (fr !== 0) { pc = 865; continue; } // 849aed: jne 0x849af5
        { pc = 864; continue; }
      case 864: // 849aef
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x849aef, R); }
        R.fpop(); // 849aef: fstp st(0)
        R.fpush(R.f64(((esp + 0x5c) | 0))); // 849af1: fld qword ptr [esp + 0x5c]
        { pc = 865; continue; }
      case 865: // 849af5
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x849af5, R); }
        R.fpush(20.0); // 849af5: fld qword ptr [0x968ea8]
        R.st[0] = R.st[0] - R.f64(((esp + 0x1c) | 0)); // 849afb: fsub qword ptr [esp + 0x1c]
        R.st[2] = R.st[2] * R.st[0]; R.fpop(); // 849aff: fmulp st(2)
        R.fpush(R.st[0]); // 849b01: fld st(0)
        R.st[0] = R.st[0] * R.f64(((esp + 0x1c) | 0)); // 849b03: fmul qword ptr [esp + 0x1c]
        R.st[2] = R.st[2] + R.st[0]; R.fpop(); // 849b07: faddp st(2)
        { const t = R.st[0]; R.st[0] = R.st[1]; R.st[1] = t; } // 849b09: fxch st(1)
        R.st[0] = R.st[0] * 0.05; // 849b0b: fmul qword ptr [0x967888]
        { const t = R.st[0]; R.st[0] = R.st[1]; R.st[1] = t; } // 849b11: fxch st(1)
        R.fpop(); // 849b13: fstp st(0)
        { pc = 866; continue; }
      case 866: // 849b15
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x849b15, R); }
        R.fcom(R.st[0], R.f64(((esp + 0x5c) | 0))); // 849b15: fcom qword ptr [esp + 0x5c]
        eax = (eax & -65536) | R.sw(); // 849b19: fnstsw ax
        fr = (((eax >>> 8) & 0xff) & 0x41) & 0xff; fk = 8; // 849b1b: test ah, 0x41
        if (fr !== 0) { pc = 871; continue; } // 849b1e: jne 0x849b65
        { pc = 867; continue; }
      case 867: // 849b20
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x849b20, R); }
        R.fcom(R.st[0], 0.0); // 849b20: fcom qword ptr [0x9689a0]
        eax = (eax & -65536) | R.sw(); // 849b26: fnstsw ax
        fr = (((eax >>> 8) & 0xff) & 0x41) & 0xff; fk = 8; // 849b28: test ah, 0x41
        if (fr !== 0) { pc = 871; continue; } // 849b2b: jne 0x849b65
        { pc = 868; continue; }
      case 868: // 849b2d
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x849b2d, R); }
        R.st[0] = R.f64(((esp + 0x5c) | 0)) / R.st[0]; // 849b2d: fdivr qword ptr [esp + 0x5c]
        R.fcom(R.st[0], 0.7); // 849b31: fcom qword ptr [0x968e40]
        eax = (eax & -65536) | R.sw(); // 849b37: fnstsw ax
        fr = (((eax >>> 8) & 0xff) & 0x1) & 0xff; fk = 8; // 849b39: test ah, 1
        if (fr === 0) { pc = 870; continue; } // 849b3c: je 0x849b5f
        { pc = 869; continue; }
      case 869: // 849b3e
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x849b3e, R); }
        R.fpop(); // 849b3e: fstp st(0)
        R.fpop(); // 849b40: fstp st(0)
        R.fpush(0.1); // 849b42: fld qword ptr [0x967880]
        ecx = m.s32((esp + 0xf0 /*loc10*/) >>> 0); // 849b48: mov ecx, dword ptr [esp + 0xf0]
        /* fs */ // 849b4f: mov dword ptr fs:[0], ecx
        edi = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 849b56: pop edi
        esi = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 849b57: pop esi
        ebx = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 849b58: pop ebx
        esp = ebp; // 849b59: mov esp, ebp
        ebp = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 849b5b: pop ebp
        R.retN = 6; R.rv = R.st[0]; pc = -1; break out; // 849b5c: ret 0x18
      case 870: // 849b5f
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x849b5f, R); }
        R.st[1] = R.st[1] * R.st[0]; R.fpop(); // 849b5f: fmulp st(1)
        R.fpush(R.f64(((esp + 0x5c) | 0))); // 849b61: fld qword ptr [esp + 0x5c]
        { pc = 871; continue; }
      case 871: // 849b65
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x849b65, R); }
        fr = (ebx & ebx) | 0; fk = 10; // 849b65: test ebx, ebx
        if (fr === 0) { pc = 880; continue; } // 849b67: je 0x849bcb
        { pc = 872; continue; }
      case 872: // 849b69
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x849b69, R); }
        R.fpush(R.m.s32(((ebx + 0xc) | 0) >>> 0)); // 849b69: fild dword ptr [ebx + 0xc]
        R.fcom(R.st[0], 10.0); // 849b6c: fcom qword ptr [0x9688b0]
        eax = (eax & -65536) | R.sw(); // 849b72: fnstsw ax
        fr = (((eax >>> 8) & 0xff) & 0x1) & 0xff; fk = 8; // 849b74: test ah, 1
        if (fr === 0) { pc = 874; continue; } // 849b77: je 0x849b81
        { pc = 873; continue; }
      case 873: // 849b79
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x849b79, R); }
        R.fpop(); // 849b79: fstp st(0)
        R.fpush(10.0); // 849b7b: fld qword ptr [0x9688b0]
        { pc = 874; continue; }
      case 874: // 849b81
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x849b81, R); }
        eax = m.s32((esp + 0x30 /*locd0*/) >>> 0); // 849b81: mov eax, dword ptr [esp + 0x30]
        ecx = m.s32((ebp + 0xc /*arg1*/) >>> 0); // 849b85: mov ecx, dword ptr [ebp + 0xc]
        fa = eax; fb = ecx; fk = 2; // 849b88: cmp eax, ecx
        if (fa !== fb) { pc = 876; continue; } // 849b8a: jne 0x849b90
        { pc = 875; continue; }
      case 875: // 849b8c
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x849b8c, R); }
        R.st[1] = R.st[0] / R.st[1]; R.fpop(); // 849b8c: fdivrp st(1)
        { pc = 877; continue; } // 849b8e: jmp 0x849b98
      case 876: // 849b90
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x849b90, R); }
        { const t = R.st[0]; R.st[0] = R.st[1]; R.st[1] = t; } // 849b90: fxch st(1)
        R.st[0] = R.st[0] / R.st[1]; // 849b92: fdiv st(1)
        { const t = R.st[0]; R.st[0] = R.st[1]; R.st[1] = t; } // 849b94: fxch st(1)
        R.fpop(); // 849b96: fstp st(0)
        { pc = 877; continue; }
      case 877: // 849b98
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x849b98, R); }
        R.fpush(0.1); // 849b98: fld qword ptr [0x967880]
        R.fcom(R.st[0], R.st[1]); R.fpop(); // 849b9e: fcomp st(1)
        eax = (eax & -65536) | R.sw(); // 849ba0: fnstsw ax
        fr = (((eax >>> 8) & 0xff) & 0x41) & 0xff; fk = 8; // 849ba2: test ah, 0x41
        if (fr !== 0) { pc = 881; continue; } // 849ba5: jne 0x849be4
        { pc = 878; continue; }
      case 878: // 849ba7
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x849ba7, R); }
        R.fpop(); // 849ba7: fstp st(0)
        R.fpush(0.1); // 849ba9: fld qword ptr [0x967880]
        { pc = 879; continue; }
      case 879: // 849baf
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x849baf, R); }
        R.fpush(20.0); // 849baf: fld qword ptr [0x968ea8]
        R.st[0] = R.st[0] - R.f64(((esp + 0x1c) | 0)); // 849bb5: fsub qword ptr [esp + 0x1c]
        R.st[0] = R.st[0] * R.st[1]; // 849bb9: fmul st(1)
        R.st[0] = R.st[0] + R.f64(((esp + 0x1c) | 0)); // 849bbb: fadd qword ptr [esp + 0x1c]
        R.st[0] = R.st[0] * 0.05; // 849bbf: fmul qword ptr [0x967888]
        R.st[0] = R.st[0] / R.f64(((esp + 0x34) | 0)); // 849bc5: fdiv qword ptr [esp + 0x34]
        R.st[2] = R.st[2] * R.st[0]; R.fpop(); // 849bc9: fmulp st(2)
        { pc = 880; continue; }
      case 880: // 849bcb
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x849bcb, R); }
        R.fpop(); // 849bcb: fstp st(0)
        ecx = m.s32((esp + 0xf0 /*loc10*/) >>> 0); // 849bcd: mov ecx, dword ptr [esp + 0xf0]
        /* fs */ // 849bd4: mov dword ptr fs:[0], ecx
        edi = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 849bdb: pop edi
        esi = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 849bdc: pop esi
        ebx = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 849bdd: pop ebx
        esp = ebp; // 849bde: mov esp, ebp
        ebp = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 849be0: pop ebp
        R.retN = 6; R.rv = R.st[0]; pc = -1; break out; // 849be1: ret 0x18
      case 881: // 849be4
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x849be4, R); }
        R.fpush(10.0); // 849be4: fld qword ptr [0x9688b0]
        R.fcom(R.st[0], R.st[1]); R.fpop(); // 849bea: fcomp st(1)
        eax = (eax & -65536) | R.sw(); // 849bec: fnstsw ax
        fr = (((eax >>> 8) & 0xff) & 0x1) & 0xff; fk = 8; // 849bee: test ah, 1
        if (fr === 0) { pc = 883; continue; } // 849bf1: je 0x849c14
        { pc = 882; continue; }
      case 882: // 849bf3
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x849bf3, R); }
        R.fpop(); // 849bf3: fstp st(0)
        R.fpush(10.0); // 849bf5: fld qword ptr [0x9688b0]
        R.st[1] = R.st[1] * R.st[0]; R.fpop(); // 849bfb: fmulp st(1)
        ecx = m.s32((esp + 0xf0 /*loc10*/) >>> 0); // 849bfd: mov ecx, dword ptr [esp + 0xf0]
        /* fs */ // 849c04: mov dword ptr fs:[0], ecx
        edi = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 849c0b: pop edi
        esi = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 849c0c: pop esi
        ebx = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 849c0d: pop ebx
        esp = ebp; // 849c0e: mov esp, ebp
        ebp = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 849c10: pop ebp
        R.retN = 6; R.rv = R.st[0]; pc = -1; break out; // 849c11: ret 0x18
      case 883: // 849c14
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x849c14, R); }
        R.fcom(R.st[0], 1.0); // 849c14: fcom qword ptr [0x967890]
        eax = (eax & -65536) | R.sw(); // 849c1a: fnstsw ax
        fr = (((eax >>> 8) & 0xff) & 0x1) & 0xff; fk = 8; // 849c1c: test ah, 1
        if (fr !== 0) { pc = 879; continue; } // 849c1f: jne 0x849baf
        { pc = 884; continue; }
      case 884: // 849c21
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x849c21, R); }
        R.st[1] = R.st[1] * R.st[0]; R.fpop(); // 849c21: fmulp st(1)
        ecx = m.s32((esp + 0xf0 /*loc10*/) >>> 0); // 849c23: mov ecx, dword ptr [esp + 0xf0]
        /* fs */ // 849c2a: mov dword ptr fs:[0], ecx
        edi = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 849c31: pop edi
        esi = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 849c32: pop esi
        ebx = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 849c33: pop ebx
        esp = ebp; // 849c34: mov esp, ebp
        ebp = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 849c36: pop ebp
        R.retN = 6; R.rv = R.st[0]; pc = -1; break out; // 849c37: ret 0x18
      case 885: // 849c3a
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x849c3a, R); }
        R.fpush(R.f64(((esp + 0xc) | 0))); // 849c3a: fld qword ptr [esp + 0xc]
        ecx = m.s32((esp + 0xf0 /*loc10*/) >>> 0); // 849c3e: mov ecx, dword ptr [esp + 0xf0]
        edi = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 849c45: pop edi
        esi = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 849c46: pop esi
        /* fs */ // 849c47: mov dword ptr fs:[0], ecx
        ebx = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 849c4e: pop ebx
        esp = ebp; // 849c4f: mov esp, ebp
        ebp = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 849c51: pop ebp
        R.retN = 6; R.rv = R.st[0]; pc = -1; break out; // 849c52: ret 0x18
      default: throw new Error(`f_846920: blok ${pc}`);
    }
  }
  R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.lk = fk; R.la = fa; R.lb = fb; R.lr = fr;
  return pc;
}

export function f_846920(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  R.lk = 20; R.lr = 0;
  const P = [f_846920_0, f_846920_1, f_846920_2, f_846920_3, f_846920_4, f_846920_5, f_846920_6, f_846920_7];
  let pc = 0;
  while (pc >= 0) pc = P[PCH[pc]](R, pc);
  if (pc !== -1) throw new Error(`f_846920: blok ${pc}`);
  return R.rv;
}
f_846920.shared = false;
