/* CM Reborn – differentiel funktionsoptager (fnreplay, 4/12-2026). KUN i den separate sporbinær ~/cm0102-engine/.bosman-fn
 * (bygget af scripts/fntrace/build.py fra en kopi af .bosman-ct). Ikke en del af Bosman Edition; læser kun hukommelsen.
 *
 * RECOMP_FN_TRACE="out=<fil.fnt> fns=83f3a0,69d1b0 mem=83f3a0 from=2001-07-14 to=2001-07-14 max=200000 stk=64"
 *   fns  funktionerne, hvis kald optages (skal være omsluttet i binæren: build.py's liste – se <binær>.fns)
 *   mem  delmængde af fns: hukommelsen (.data 0x967000–0xde7000 + bunken) som forskel ved indgang OG udgang (første gang = hele billedet)
 *   from/to  spildatoerne (inkl.; [0xae2c90] dag i året / [0xae2c92] år), max = højst så mange indgange, stk = bytes fra esp pr. ind/ud
 * Format (little endian; scripts/fntrace/fnt.ts læser det):
 *   "FNT1"
 *   'E' u32 adr, u32 seq, u16 dybde, s16 dag, s16 år, u8 tidspunkt, u32 retur, u32 ecx, u32 esp, u32 a[8], u16 n, n bytes fra esp
 *   'R' u32 retur, s32 n, s32 resultat           (random 0x90cfc0 inden for et optaget kald)
 *   'X' u32 adr, u32 seq, u32 eax, u32 edx, f64 st0, u16 n, n bytes fra indgangens esp
 *   'M' (u32 adr, u32 len, len bytes)* u32 0, u32 0 – ændrede bytes siden sidste 'M' (efter 'E'/'X' for mem-funktioner)
 */
#include "../rt.h"
#include "../rt_host.h"
#include <stdio.h>
#include <stdlib.h>
#include <string.h>

extern uint32_t (*win_random_hook)(uint32_t esp, uint32_t edi, uint32_t result);

static FILE *fn_f;
static int fn_init, fn_depth, fn_off;
static uint32_t fn_fns[64], fn_mem[64], fn_seq[64];
static int fn_nfns, fn_nmem;
static long fn_left = 200000;
static int fn_from = 0, fn_to = 0x7fffffff, fn_stk = 64;
static uint32_t (*fn_prev)(uint32_t esp, uint32_t edi, uint32_t result);

static int iso_key(const char *s)
{
    int y, m, d;
    if (sscanf(s, "%d-%d-%d", &y, &m, &d) != 3) return 0;
    static const int cum[12] = {0, 31, 59, 90, 120, 151, 181, 212, 243, 273, 304, 334};
    int leap = (y % 4 == 0 && (y % 100 != 0 || y % 400 == 0)) && m > 2;
    return y * 1000 + cum[m - 1] + d - 1 + leap;
}
static void parse_list(const char *v, uint32_t *out, int *n)
{
    while (*v && *v != ' ' && *v != ';' && *n < 64) {
        char *e; unsigned long x = strtoul(v, &e, 16);
        if (e == v) break;
        out[(*n)++] = (uint32_t)x; v = e; if (*v == ',') v++;
    }
}
static void fn_setup(void)
{
    if (fn_init) return;
    fn_init = 1;
    const char *s = getenv("RECOMP_FN_TRACE");
    if (!s || !*s) return;
    char out[1024] = "";
    while (*s) {
        while (*s == ' ' || *s == ';') s++;
        if (!*s) break;
        const char *eq = strchr(s, '=');
        if (!eq) break;
        size_t k = (size_t)(eq - s); const char *v = eq + 1;
        size_t vl = strcspn(v, " ;");
        if (k == 3 && !strncmp(s, "out", 3)) { size_t n = vl < sizeof out - 1 ? vl : sizeof out - 1; memcpy(out, v, n); out[n] = 0; }
        else if (k == 3 && !strncmp(s, "fns", 3)) parse_list(v, fn_fns, &fn_nfns);
        else if (k == 3 && !strncmp(s, "mem", 3)) parse_list(v, fn_mem, &fn_nmem);
        else if (k == 4 && !strncmp(s, "from", 4)) fn_from = iso_key(v);
        else if (k == 2 && !strncmp(s, "to", 2)) fn_to = iso_key(v);
        else if (k == 3 && !strncmp(s, "max", 3)) fn_left = atol(v);
        else if (k == 3 && !strncmp(s, "stk", 3)) fn_stk = atoi(v);
        s = v + vl;
    }
    if (!out[0] || !fn_nfns) return;
    fn_f = fopen(out, "wb");
    if (!fn_f) return;
    setvbuf(fn_f, NULL, _IOFBF, 1 << 22);
    fwrite("FNT1", 1, 4, fn_f);
}
static int idx_of(const uint32_t *l, int n, uint32_t a) { for (int i = 0; i < n; i++) if (l[i] == a) return i; return -1; }
static void w8(uint8_t v) { fputc(v, fn_f); }
static void w16(uint16_t v) { fwrite(&v, 2, 1, fn_f); }
static void w32(uint32_t v) { fwrite(&v, 4, 1, fn_f); }

/* skyggekopien til forskellene */
static uint8_t *sh_data, *sh_heap;
static uint32_t sh_heap_n;
#define D0 0x967000u
#define D1 0xde7000u
#define H0 0x70000000u
static void diff_region(uint32_t base, uint8_t *sh, uint32_t n)
{
    const uint8_t *m = g_mem + base;
    for (uint32_t p = 0; p < n; p += 4096) {
        uint32_t len = n - p < 4096 ? n - p : 4096;
        if (!memcmp(m + p, sh + p, len)) continue;
        uint32_t i = 0;
        while (i < len) {
            if (m[p + i] == sh[p + i]) { i++; continue; }
            uint32_t s0 = i, last = i;
            while (i < len && i - last <= 16) { if (m[p + i] != sh[p + i]) last = i; i++; }
            uint32_t e = last + 1;
            w32(base + p + s0); w32(e - s0); fwrite(m + p + s0, 1, e - s0, fn_f);
            i = e;
        }
        memcpy(sh + p, m + p, len);
    }
}
static void mem_record(void)
{
    if (!sh_data) sh_data = calloc(D1 - D0, 1);
    uint32_t hn = rt_heap_top() - H0;
    if (hn > sh_heap_n) { sh_heap = realloc(sh_heap, hn); memset(sh_heap + sh_heap_n, 0, hn - sh_heap_n); sh_heap_n = hn; }
    w8('M');
    diff_region(D0, sh_data, D1 - D0);
    diff_region(H0, sh_heap, hn);
    w32(0); w32(0);
}
static uint32_t fn_rand(uint32_t esp, uint32_t edi, uint32_t result)
{
    uint32_t r = fn_prev ? fn_prev(esp, edi, result) : result;
    if (fn_f && fn_depth > 0) { w8('R'); w32(rd32(g_mem, esp)); w32(rd32(g_mem, esp + 4)); w32(r); }
    return r;
}

/* indgang/udgang – også kaldt af sn_trace.c's sn_wrapped/sn_ext (de funktioner, sporkopien allerede omslutter) */
struct fn_frame { uint32_t adr, seq, esp; int on; };
static struct fn_frame fn_st[256];
static int fn_sp;
void fn_enter(uint32_t adr)
{
    fn_setup();
    struct fn_frame *fr = fn_sp < 256 ? &fn_st[fn_sp] : NULL;
    fn_sp++;
    if (!fr) return;
    fr->on = 0;
    if (!fn_f || fn_off) return;
    int i = idx_of(fn_fns, fn_nfns, adr);
    if (i < 0) return;
    int day = (int16_t)rd16(g_mem, 0xae2c90), year = (int16_t)rd16(g_mem, 0xae2c92), key = year * 1000 + day;
    if (key < fn_from || key > fn_to) return;
    if (fn_left-- <= 0) { fflush(fn_f); fn_off = 1; return; }
    if (win_random_hook != fn_rand) { fn_prev = win_random_hook; win_random_hook = fn_rand; }
    uint32_t esp = cpu.esp;
    fr->on = 1; fr->adr = adr; fr->seq = ++fn_seq[i]; fr->esp = esp;
    w8('E'); w32(adr); w32(fr->seq); w16((uint16_t)fn_depth); w16((uint16_t)day); w16((uint16_t)year); w8(rd8(g_mem, 0xae2c88));
    w32(rd32(g_mem, esp)); w32(cpu.ecx); w32(esp);
    for (int k = 0; k < 8; k++) w32(rt_arg(k));
    w16((uint16_t)fn_stk); fwrite(g_mem + esp, 1, (size_t)fn_stk, fn_f);
    if (idx_of(fn_mem, fn_nmem, adr) >= 0) mem_record();
    fn_depth++;
}
void fn_leave(uint32_t adr)
{
    fn_sp--;
    if (fn_sp >= 256 || fn_sp < 0) { if (fn_sp < 0) fn_sp = 0; return; }
    struct fn_frame *fr = &fn_st[fn_sp];
    if (!fr->on || fr->adr != adr) return;
    fr->on = 0; fn_depth--;
    if (!fn_f) return;
    double st0 = ST(0);
    w8('X'); w32(adr); w32(fr->seq); w32(cpu.eax); w32(cpu.edx); fwrite(&st0, 8, 1, fn_f);
    w16((uint16_t)fn_stk); fwrite(g_mem + fr->esp, 1, (size_t)fn_stk, fn_f);
    if (idx_of(fn_mem, fn_nmem, adr) >= 0) mem_record();
    if (fn_depth == 0) fflush(fn_f);
}
void fn_wrapped(uint32_t adr, void (*fn)(void)) { fn_enter(adr); fn(); fn_leave(adr); }
