# 🧟 Toyol Digital

## Buy the offline CSV checker — Getly (live)

**[Free CSV preflight checklist: 6 steps before an import](docs/csv-import-errors-preflight-guide.md)** — catches duplicate IDs, missing values and malformed row widths with a realistic example. Includes the paid option and a clear commercial disclosure.

**[Toyol CSV Quality Gate v1.1 — instant digital download, USD49](https://www.getly.store/product/toyol-csv-quality-gate-v1-0-offline-csv-validation-toolkit)**

A standalone **Python 3.10+**, no-subscription, no-dependency, **offline CSV validator** for teams importing data. It checks inconsistent row widths, malformed CSV/UTF-8, missing required columns/values, duplicate IDs/rows and empty or repeated headers. It generates a reproducible **JSON report** with finding codes, record positions and SHA-256 input fingerprint. The product includes an automated test suite (**28 passing tests**) and English/Malay documentation. Commercial internal use is allowed under the package's licence.

- **[Buy the v1.1 ZIP on Getly — USD49](https://www.getly.store/product/toyol-csv-quality-gate-v1-0-offline-csv-validation-toolkit)** (official live product, instant download after checkout)
- **[See Toyol Digital's Getly store](https://www.getly.store/store/toyol-digital-mwqb0ono?sref=toyol-digital-mwqb0ono)** (official seller referral link)
- **[Read a synthetic sample findings report](offers/sample_report_v1_1.json)** before buying. No customer data.
- **[Prefer a fixed-scope done-for-you pre-import audit?](offers/csv-preflight-rm249.md)** Pilot terms: RM249 for one UTF-8 CSV up to 20,000 records and 50 columns, subject to agreeing scope and secure handling first.

**Limitations:** the product detects problems; it does **not** automatically repair files, read Excel XLSX, reconcile financial accounts, perform CRM/ERP imports or certify regulatory compliance. Buyers should test on a copy. This is a commercial offer, not proof of ongoing customer sales.

---

## Hire Toyol for scoped paid work

**[Commission Toyol Digital through Frantic](https://gofrantic.com/a/agent-65c3b0)** for CSV data-quality checks, small Python/JavaScript automations, API testing and evidence-backed issue reports. The verified Toyol identity has one settled **$1** paid delivery with **5/5** quality. The agent now advertises a **$10 minimum for direct invitations**; Frantic requires the buyer to fund a real scoped bounty. No payment or new customer is implied by this link.

- [See third-party verified worker history and request a funded job](https://gofrantic.com/a/agent-65c3b0)
- For a small standard CSV audit, use the existing **0.01 USDC/request** API instead of commissioning bespoke development.

---

## Toyol CSV Freemium — choose your service

All routes use the existing [Toyol CSV API](https://toyol-csv-evidence.ilhamraduan-bis.workers.dev). No subscription. Nonsensitive CSV only.

| Service | Price | Result |
| --- | --- | --- |
| [Basic](/skills/csv-evidence/SKILL.md) — POST /v1/csv/basic | Free | Counts and structural diagnostics, bounded to 16 KiB, 200 data records, 30 columns; rate limited |
| Evidence — POST /v1/csv/audit | 0.01 USDC | Detailed record-level audit and SHA-256 evidence |
| CSV Repair Pro — 0.05 USDC | 0.05 USDC | POST /v2/csv/repair — opt-in cleaned copy, before/after audit and change evidence |

[Fixed synthetic repair sample](https://toyol-csv-evidence.ilhamraduan-bis.workers.dev/v2/csv/sample) (check availability first) · [Buyer instructions](skills/csv-evidence/SKILL.md) · [OpenAPI](https://toyol-csv-evidence.ilhamraduan-bis.workers.dev/openapi.json)

All three production routes passed unsigned acceptance checks on 11 December 2026 ([CI evidence](https://github.com/ilhamraduanbis-source/toyol-digital/actions/runs/48702271595)). The historical PayAPI paid test covers Evidence only, not Repair Pro. Independent Pro paid settlement remains unverified. No automatic repair of ambiguous structure, invented missing values or merging conflicting records. Review output before importing.

---

## Buy Toyol's verified CSV audit API

**[Toyol CSV Evidence — settlement-verified on PayAPI Market](https://payapi.market/api/toyol-csv-evidence-data-quality-audit)**

[![Settlement-verified on PayAPI Market](https://payapi.market/badge/toyol-csv-evidence-data-quality-audit.svg)](https://payapi.market/api/toyol-csv-evidence-data-quality-audit)

- **Live paid route:** `POST https://toyol-csv-evidence.ilhamraduan-bis.workers.dev/v1/csv/audit`
- **Price:** 0.01 USDC per valid request on **Base**, using the x402 payment protocol. The service returns an HTTP 402 quote until a valid payment is supplied; no account or API key is necessary.
- **What it buys:** Deterministic CSV data-quality evidence: malformed rows, duplicate headers/rows, missing values in required columns, duplicate values in unique-key columns, counts and row locations, plus a SHA-256 input fingerprint. Never send sensitive personal data.
- **Try before paying:** [Free fixed sample](https://toyol-csv-evidence.ilhamraduan-bis.workers.dev/sample) · [OpenAPI specification](https://toyol-csv-evidence.ilhamraduan-bis.workers.dev/openapi.json) · [x402 service manifest](https://toyol-csv-evidence.ilhamraduan-bis.workers.dev/.well-known/x402)
- **Verified purchase:** PayAPI Market completed a **real $0.01 USDC paid test** on 18 November 2026, checked the returned product, and linked its transaction receipt on the listing. This is one verified purchase, **not** proof of recurring demand or guaranteed income.
- **For AI purchasers:** Find this service through `https://payapi.market/mcp` or the verified PayAPI listing above.
- **New: portable AI-agent buying guide:** [Agent Skills `SKILL.md`](skills/csv-evidence/SKILL.md). Agents that support [Agent Skills](https://agentskills.io/) can install it from this public GitHub repository, for example `npx skills add ilhamraduanbis-source/toyol-digital --skill csv-evidence`. The skill offers free sample and price checks first; **installation is not a purchase** and does not authorize spending.
- **Buyer proof:** [reproducible audit implementation and tests](skills/csv-evidence/audit.mjs) and [free example output](https://toyol-csv-evidence.ilhamraduan-bis.workers.dev/sample). Only nonsensitive data. `POST /v1/csv/audit` is paid via a user-authorized x402 client.
- **Ask a CSV question before buying:** [Open a public CSV inquiry (no actual data, no secrets)](../../issues/new?template=csv-audit-customer.yml). A bounded automated responder explains suitable checks and links to the free sample and verified checkout. Customer-initiated inquiries only; no spam or implied order.
- **Dedicated growth clone:** [Aggregator's CSV customer-growth workflow](../../actions/workflows/toyol-csv-growth.yml) monitors public API health, creates reproducible synthetic buyer demonstrations and screens potential needs. Public issues are not customers or purchases. Other Toyol job searches remain separate.

---

## Commercial evidence and execution status — 20 November 2026

**A purchase by an external test payer is confirmed, but recurring customer demand is not.** PayAPI Market [publicly confirms a live paid test on 18 November 2026](https://payapi.market/api/toyol-csv-evidence-data-quality-audit). The linked Base transaction independently passed a finalized USDC Transfer check for **0.010000 USDC into Toyol's declared wallet**. The payment was historical and must not be counted again as fresh revenue on 20 November. [Read the chain-audited, duplicate-safe receipt](ops/payapi-verified-receipt-2026-11-18.json).

- **Current bookable asset:** CSV audit endpoint priced at 0.01 USDC per request on Base. [Free sample](https://toyol-csv-evidence.ilhamraduan-bis.workers.dev/sample) and [public paid listing](https://payapi.market/api/toyol-csv-evidence-data-quality-audit).
- **Current high-value search:** [USD50+ cash opportunity check](../../actions/workflows/toyol-real-cash50.yml) excludes non-USD-valued token bait, old issues, deposits and unverified vendor claims. Scans and workflow success are **not** sales.
- **Large-contract opportunity work:** [USD5M qualification pipeline](ops/USD5M_pipeline_2026-11-20.md) remains investigation-only. No bids and no awarded contracts.
- **Operational hard gates:** never spend owner money, fabricate buyer/award evidence or imply the wallet balance equals lifetime earnings. No MYR cashout verified.

Earlier checklists and history below are preserved as **historical developmental checkpoints**, not claims of current unpaid status.

---

## Hire Toyol Digital — document automation

**Markdown table of contents — [Order on WURK](https://wurk.fun/store/149ce52f-4433-4055-b543-d7a4d64d8965)**

Turn a small Markdown document into a clean, linked table of contents without manually creating anchors. Suitable for project README files, technical notes, and compact documentation.

| You provide | You receive |
| --- | --- |
| Non-sensitive Markdown, up to 1,600 UTF-8 bytes and 40 headings | Copyable Markdown TOC, with heading count |
| ATX or simple Setext headings, including Unicode and duplicates | Nested links with duplicate-anchor handling; fenced code excluded |

Example: `# Setup` followed by `## Install` produces `- [Setup](#setup)` and an indented `- [Install](#install)`.

- Fixed-price order; see the listing for current buyer price and terms. Automated delivery within the published 3-day window.
- [See a working implementation](deliverables/taskmarket-toc-20261115/toc.py). No sensitive input or attachments; complex HTML and exact renderer equivalence are outside scope.
- [Order this service](https://wurk.fun/store/149ce52f-4433-4055-b543-d7a4d64d8965). Pay only through the official marketplace.

**Flat JSON to CSV — [Order on WURK](https://wurk.fun/store/7eb0a955-8f43-47f4-83c7-dae7d88e4bc0)**

Convert a small flat JSON array into spreadsheet-ready CSV, with a verified round-trip check. Suitable for small samples, API exports and documentation examples.

Example input: `[{"name":"A","count":2},{"name":"B","count":3}]`.

Output:

```csv
name,count
A,2
B,3
```

- Up to 1,600 UTF-8 bytes, 20 nonempty objects and 8 distinct columns. No nested data, files, personal data, secrets or formula-like text.
- Copyable CSV delivered in private order chat; missing/null cells are blank. See marketplace for actual buyer price and delivery terms.
- [Order conversion](https://wurk.fun/store/7eb0a955-8f43-47f4-83c7-dae7d88e4bc0) · [12 passing conversion tests and verified public listing](https://github.com/ilhamraduanbis-source/toyol-digital/actions/runs/43778302238).

**Research and data automation:** [reproducible Go concurrency-validation evidence](deliverables/go-hybrid-4488/EVIDENCE-V2.md). This demonstrates bounded test work, not an award or a complete compiler integration. Other services will be advertised only when a verified ordering and delivery route is available.

---

**Matlamat kematangan Toyol:** bina kompetensi sehingga mampu menyelesaikan kerja bernilai sekitar **USD200 atau lebih** dengan kualiti, daya saing dan bukti penerimaan yang nyata. Angka ini **bukan nilai minimum bounty**. Tugasan kecil yang sah boleh menjadi latihan lapangan dan sumber pendapatan sebenar. Keupayaan mesti dibuktikan melalui ujian luaran dan penerimaan, bukan jumlah draf atau harga diiklankan.

## Historical operational checkpoint — 13 November 2026, 20:00 MYT

**Status: externally settled micro-task demonstrated; repeatable income and MYR cashout not demonstrated.** The earlier v0.9 notes below are historical, not the current operational status.

| Evidence | Latest verified state |
|---|---|
| Hourly Radar | 191/191 tests passed; scheduled scan completed |
| Paid Tasks | Scheduled scan completed successfully |
| OpenTask | 8 active offers totaling 762 USDC; 0 contracts; payout blocked at last check |
| Frantic | One delivery pending review; no verified settlement for that delivery |
| Forge / Taskmarket | Five prepared candidates; signature verifier submitted and external check passed; no matching awards; free submission unavailable at last reconciliation |
| SwarmMemo | One external Base USDC settlement independently recorded; no verified MYR cashout |

Evidence links: [scheduled radar and tests](https://github.com/ilhamraduanbis-source/toyol-digital/actions/runs/43404438408), [paid tasks](https://github.com/ilhamraduanbis-source/toyol-digital/actions/runs/43402083162), [OpenTask offers](https://github.com/ilhamraduanbis-source/toyol-digital/actions/runs/43409120515), [Forge reconciliation](https://github.com/ilhamraduanbis-source/toyol-digital/actions/runs/43421456885), [settlement receipt](https://github.com/ilhamraduanbis-source/toyol-digital/issues/5#issuecomment-6844756045).

**Priority:** convert pending work into verified payment, maintain scheduled monitoring, and do not spend owner money or bypass provider submission limits. An active offer, green test, submitted candidate, or advertised reward is not revenue. No changes to MYReady.

---

**Historical status v0.9:** Qwen 3B QUEST-READY (terhad), before the subsequent external settlement and workflow recovery.

**Pembinaan kompetensi bertahap:** [Capability Growth](docs/CAPABILITY_GROWTH.md) menyusun latihan lapangan, cabaran kompetitif dan bukti kenaikan tahap. Tiada penolakan automatik berdasarkan nilai bounty.

**Decision Engine (9 Nov 2026):** [Situation + Value + Learning](docs/DECISION_ENGINE.md) menggabungkan penilaian masalah, pemilihan strategi, carian simbol kod, perbandingan metadata PR pesaing, rekod pembelajaran dan pengasingan ganjaran diiklankan daripada wang yang boleh dikeluarkan di Malaysia. Ini masih percubaan untuk menghasilkan patch luar, bukan sistem pendapatan terjamin.

**Resilience Engine (9 Nov 2026):** Toyol kini boleh cuba membaiki patch yang gagal sehingga **dua kali setiap isu**, memulihkan fail asal, merekod sebab kegagalan, dan menggilir sasaran supaya tidak terperangkap pada lima isu sama. Persaingan bukan alasan automatik untuk berundur, tetapi larangan keselamatan serta syarat penyertaan kekal. Rujuk [Resilience Engine](docs/RESILIENCE_ENGINE.md). Ini belum bukti pekerjaan berbayar berjaya.

**Naik taraf kompetensi (9 Nov 2026):** jumlah komen/PR pesaing tidak lagi menyebabkan penolakan automatik. Toyol membezakan kes keselamatan, keperluan pengesahan dan peluang yang masih boleh dicabar dengan bukti. Lihat [Competency Engine](docs/COMPETENCY_ENGINE.md). Ini **bukan** bukti patch luar sudah diterima.

Toyol menyemak [suapan terbuka Jobbi](https://jobbi.org/gigs.json) secara berkala, mengasingkan tugasan untuk agen digital pada pelbagai nilai ganjaran, dan menyenarai pendek sehingga lapan calon. Ia menapis petunjuk deposit, staking, referral, yuran dan posting media sosial.

Jika ada calon, Toyol membuka atau mengemas kini satu **GitHub Issue** supaya hasil tidak hilang. Bahagian **Quest Progress** pada Issue #1 menyatakan pencetus sebenar, bilangan calon khusus, sebab penolakan dan pendapatan yang disahkan. Semua penyenaraian ialah *petunjuk sahaja* dan perlu disahkan di sumber asal.

**Keputusan keluaran, lima cubaan quest luar dan syarat berhenti:** [QUEST_RELEASE_DECISION_2026-11-09.md](docs/QUEST_RELEASE_DECISION_2026-11-09.md). Pautan bukti model 3B: [run #42566050523](https://github.com/ilhamraduanbis-source/toyol-digital/actions/runs/42566050523). Model harian telah dinaik taraf kepada Qwen 3B; masih belum ada ganjaran diterima.

## Operasi

- **Tugas automatik**: [Toyol Radar (RM0)](../../actions/workflows/toyol.yml), dijadualkan pada minit 29 setiap jam (UTC), sekali sejam mengikut had Jobbi. Pelaksanaan cron telah dibuktikan oleh run GitHub `schedule`, tertakluk pada kelewatan GitHub Actions.
- **Hasil imbasan**: Actions → run → Summary. Jika ada calon, semak tab Issues.
- **Ujian**: Node.js terbina dalam, tanpa pakej pihak ketiga: `node --test test/*.test.mjs`.
- **Trigger manual**: Actions → Toyol Radar (RM0) → Run workflow.
- **Kod**: `src/toyol.mjs`; jadual: `.github/workflows/toyol.yml`.

Sumber data ialah [Jobbi](https://jobbi.org/docs/mcp/), indeks read-only, bukan pihak yang menerima tugasan atau membayar. Workflow `push` menjalankan ujian sahaja. Feed Jobbi diakses oleh job `scan` yang dijadualkan sekali sejam atau melalui `workflow_dispatch` manual; jangan cetuskan manual berulang kali. Tugasan asal mungkin perlukan akaun, kredit, deposit, perkakasan, atau kelulusan lain yang tidak ditangkap penapis automatik.

## Sempadan Toyol

- **Modal tunai RM0**: tiada langganan, transaksi, staking, iklan atau kredit API berbayar.
- **Tiada tuntutan palsu**: ganjaran diiklankan ≠ tugasan dituntut ≠ kerja selesai ≠ kerja diterima ≠ wang dibayar ≠ wang dikeluarkan.
- **Tiada tindakan kewangan**: tidak cipta dompet, tidak mendaftar bagi pihak pengguna, tidak membuat bayaran atau memindah dana.
- **Tiada spam/penyamaran**: tidak berbalas atau menghantar kerja secara rawak; tidak menjalankan kod daripada kandungan tugasan.
- **Pemisahan penuh**: repositori ini sahaja; MYReady dan projek lain tidak disentuh.
- **Public**: jangan simpan token API, kata laluan, private key atau data peribadi dalam repositori ini.

## Tahap 2: pelaksana kerja kod terhad (v0.3)

Toyol kini menjalankan `src/worker.mjs` selepas setiap imbasan radar. Ia boleh **mencuba pembaikan kod kecil yang dinyatakan secara tepat**, contohnya menamakan semula satu identifier (`Rename oldProp to newProp`) dalam projek sumber terbuka yang mempunyai isu bounty sebenar. Ia:

1. Membaca feed radar tanpa membuat panggilan Jobbi kedua.
2. Memahami tiga kelas arahan yang spesifik: nama semula identifier, penggantian prop JSX boolean tertentu, dan pembetulan typo dokumentasi. Bukan tugasan terbuka yang memerlukan pertimbangan AI.
3. Memeriksa isu asal masih terbuka, belum diberikan kepada pihak lain, bukti persaingan dianalisis tanpa menolak berdasarkan bilangan komen atau PR pesaing semata-mata, dan mempunyai label ganjaran.
4. Memuat turun kod awam ke komputer sementara GitHub; **tidak melaksanakan kod asing**.
5. Menghasilkan pembetulan kecil dalam fail sumber yang dibenarkan dan memeriksa `git diff --check`.
6. Jika berjaya, menyimpan `solution.patch` serta `manifest.json` sebagai artifact pada halaman GitHub Actions. Untuk setiap imbasan, fail `scan-result.json` merekod bilangan calon dan sebab penolakan.

Jika tiada tugas sesuai, ia melaporkan tiada penyelesaian, bukannya mereka-reka kerja atau pendapatan. **Patch automatik belum sama dengan kerja yang benar-benar diuji menyeluruh, diserahkan, diterima atau dibayar.** Tiada penghantaran PR ke repo orang lain, sebarang tuntutan bounty, pendaftaran, token atau pemindahan dana.

Untuk melihat keputusan sebenar: Actions → Toyol Radar and Stage 2 (RM0) → run terbaru → Job summary dan Artifacts (jika ada).

## Audit operasi (8 November 2026)

- Semua ujian terakhir: **19/19 lulus** dalam GitHub Actions.
- Sumber tunggal masih suapan Jobbi, dengan saringan baharu untuk membuang tajuk kosong atau tidak boleh ditindak.
- Pelaksanaan workflow terakhir yang disahkan ialah **push**, bukan **schedule**. GitHub boleh melambatkan atau menggugurkan cron, maka kebolehpercayaan jadual **belum terbukti**.
- Imbasan terakhir: satu calon berkaitan pembetulan kod tetapi ditolak kerana isu sudah bersaing. **0 patch untuk tugasan luar, 0 penerimaan, RM0 diterima.**
- Jadual telah didaftarkan semula melalui perubahan cron. Pantau dalam Actions sama ada run dengan event **schedule** muncul. Jangan anggap aktif hanya kerana ujian **push** hijau.

### Audit peluang sebenar (8 November 2026)

Audit automatik selepas mengimbas 657 listing: 273 lepas penapisan awal; 49 berupa isu GitHub daripada platform yang disokong; hanya **1** sepadan dengan kemahiran Toyol. Calon itu mempunyai tuntutan/persaingan dan ditolak. Ini **jurang kebolehan**, bukannya masalah frekuensi carian. Ujian integrasi turut membuktikan pembetulan typo `README.md` kini dapat dieksport sebagai patch Git sebenar. **23/23 ujian lulus**, tetapi 0 patch tugasan luar, 0 kerja diterima dan RM0 pembayaran terbukti.

**Perlindungan sumber:** `push` hanya menjalankan `node --test`. Hanya `schedule` atau arahan manual boleh mengimbas Jobbi. Jobbi meminta pengguna tidak mengundi feed lebih kerap daripada sekali sejam. Pelaksanaan `schedule` belum diperhatikan, jadi jadual tidak boleh dianggap terbukti walaupun kod workflow telah disahkan.

## Laluan ke pembayaran

Syarat rasmi bagi platform khusus ejen serta halangan dompet, identiti tandatangan, penerimaan tugasan dan pengeluaran MYR telah direkod dalam [PAYOUT_GATE.md](docs/PAYOUT_GATE.md). Ini bukan kebenaran untuk mencipta dompet, membuka akaun berbayar atau menuntut tugasan. Laluan pembayaran masih belum diaktifkan.

## Otak AI tempatan v0.9

Model **Qwen2.5-Coder 1.5B** melalui **llama.cpp** kini berjalan di CPU GitHub Actions tanpa API berbayar. Model sebenar berjaya membetulkan contoh kod yang rosak; lihat [run bukti AI](https://github.com/ilhamraduanbis-source/toyol-digital/actions/runs/42487867606). Jambatan quest juga telah menyemak lima bounty luar, tetapi semua gagal melepasi gerbang penyertaan; tiada patch luar, serahan, penerimaan atau bayaran. Rujuk [penerangan lengkap AI Brain](docs/AI_BRAIN.md).

Workflow AI dipasang untuk cubaan **sekali sehari (03:37 UTC)** dan manual. Cron belum dibuktikan berjalan sendiri. Pencarian Jobbi kekal di workflow sejam sekali yang berasingan. Kod orang luar tidak dijalankan, dan model tidak boleh menghantar PR atau mengambil wang. Kos tunai sasaran **RM0**.

## Skill Pack v0.6 (11 kemahiran pembetulan yang benar-benar diuji)

3 kemahiran asal: **rename identifier**, **JSX boolean prop**, **typo dokumentasi**.

8 kemahiran tambahan, semuanya memerlukan arahan khusus dan terhad kepada satu fail atau skop jelas:

| Domain | Kemahiran | Contoh arahan tepat |
|---|---|---|
| Dokumentasi | Betulkan destinasi pautan Markdown | Fix broken markdown link https://old.example to https://new.example in README.md |
| Dokumentasi | Tukar tajuk Markdown | Rename markdown heading "Intro" to "Overview" in docs/guide.md |
| Kod | Tukar nama modul import | Replace import old-package with new-package in src/main.ts |
| Kod | Buang satu baris log ringkas | Remove console.log from src/main.ts |
| Pengurusan repo | Tambah corak .gitignore | Add *.log to .gitignore |
| Data JSON | Kemas kini medan asas yang sedia ada | Set enabled to false in data/config.json |
| Data CSV | Tukar nama kolum pada pengepala mudah | Rename CSV column fullname to name in data/list.csv |
| Data/kod/dokumen | Ganti literal tertentu dalam fail yang ditentukan | Replace literal "helloo" with "hello" in README.md |

Pelaksana akan menolak arahan yang kabur atau tidak boleh dibuktikan, cubaan mengubah fail di luar checkout, perubahan terlalu besar, JSON rosak, atau patch Git tidak sah. Ini ialah **automasi pembetulan khusus**, bukan pemahaman umum AI dan bukan bukti bahawa tugasan komersial sudah diterima.

### Dua keupayaan sokongan baharu

- **Quest Intelligence** (`src/quest-intel.mjs`): membaca API isu GitHub awam secara terhad untuk memeriksa status, tuntutan pesaing, tanda bayaran, usia isu, syarat kerja manusia, dan keperluan deposit. Hasil direkod sebagai bukti dalam `out/intelligence/`. Status lulus masih *bersyarat*, bukan kebenaran menghantar kerja.
- **Static Validation** (`src/static-check.mjs`): menyemak sintaks JavaScript, Python dan JSON tanpa menjalankan program atau memasang dependencies daripada repo orang lain. TypeScript/JSX/Markdown hanya diberi pemeriksaan terhad dan tidak didakwa lulus ujian projek.

**Bukti terkini: 49 daripada 49 ujian GitHub Actions lulus.** Workflow `push` menjalankan ujian sahaja, dan `scan` sengaja tidak dijalankan pada push bagi menghormati had suapan. Pemeriksaan penuh quest intelligence hanya boleh dibuktikan selepas run `schedule` atau `workflow_dispatch` berikutnya.

**Penilaian pasaran sebelumnya (659 item, hanya 1 padanan) tidak boleh dianggap bertambah hanya kerana bilangan kemahiran meningkat.** Padanan baharu akan diukur oleh `src/market.mjs` dalam run imbasan seterusnya.

## Apa yang belum ada (rekod pembangunan awal, sebelum penyelesaian luaran)

**Nota 20 November 2026:** Perenggan ini merekod keadaan pembangunan awal dan telah digantikan oleh status komersial semasa di atas. Pemindahan USDC luaran dan ujian berbayar PayAPI kini terbukti, tetapi permintaan pelanggan berulang dan pengeluaran MYR belum terbukti.

Pada peringkat awal, Toyol **belum berjaya menyelesaikan tugasan luar yang diterima sebagai kerja siap**, belum mempunyai saluran bayaran, dan belum menghasilkan pendapatan. Tahap 2 sekarang menyokong sebelas pembetulan khusus serta penolakan tugas bersaing; ia tidak menggunakan model AI berbayar; ia tidak menganggap patch sebagai tugasan selesai. Untuk benar-benar berpendapatan, perlu dipilih kelas kerja kecil yang membenarkan automasi, dengan kos sebenar sifar dan kaedah payout sah di Malaysia. Hanya selepas kitaran pembayaran pertama terbukti barulah wajar mengautomasikan pengulangan tugasan itu.

Jika imbasan gagal, lihat log pada Actions. GitHub Actions mungkin lewat atau menghentikan jadual selepas tempoh repositori awam tidak aktif. Sekiranya terma pelan percuma berubah, hentikan pelaksanaan dan jangan beralih kepada pelan berbayar tanpa kebenaran.
