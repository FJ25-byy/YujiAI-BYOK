<div align="center">

<!-- Header Banner -->
<h1>✨ Yuji AI — BYOK Multi-Provider</h1>

<p><strong>Antarmuka chat AI serba-bisa dalam satu file HTML (Zero-Build) dengan arsitektur <em>Bring Your Own Key</em> (BYOK), desain <em>Liquid Glass</em>, tema dinamis per provider, dan dukungan multimodal lengkap.</strong></p>

<p>
  <img src="https://img.shields.io/badge/Single%20File-HTML%20%2F%20CSS%20%2F%20JS-6c8cff?style=for-the-badge" alt="Single File" />
  <img src="https://img.shields.io/badge/Model%20Bawaan-225%2B-38bdf8?style=for-the-badge" alt="225+ Models" />
  <img src="https://img.shields.io/badge/Arsitektur-BYOK%20100%25%20Lokal-10a37f?style=for-the-badge" alt="BYOK Local" />
  <img src="https://img.shields.io/badge/UI-Liquid%20Glass%20Dark-a78bfa?style=for-the-badge" alt="Liquid Glass" />
</p>

<p>
  <a href="#-fitur-unggulan">Fitur</a> •
  <a href="#-katalog-model">Katalog Model</a> •
  <a href="#-matriks-multimodal">Multimodal</a> •
  <a href="#-tema-dinamis">Tema Dinamis</a> •
  <a href="#-cara-pakai">Cara Pakai</a> •
  <a href="#-panduan-api-key">API Key</a> •
  <a href="#-arsitektur--keamanan">Keamanan</a>
</p>

</div>

---

## 🌟 Sekilas Tentang Yuji AI

**Yuji AI** adalah aplikasi web chat AI berbasis **satu file HTML mandiri** tanpa bundler, tanpa framework berat, dan tanpa perlu menyimpan API key di server. Semua kunci disimpan lokal di `localStorage` browser Anda dan dikirim langsung ke endpoint resmi masing-masing provider.

> [!TIP]
> Cukup buka file `.html` di browser modern — Anda langsung bisa mengakses **225 model bawaan** (Google Gemini, Anthropic Claude, OpenAI, DeepSeek, OpenRouter, & Groq), lengkap dengan **Live Voice Studio**, **Pratinjau Kode Live**, **Kamera Langsung**, **Rekam & Dikte Suara**, hingga **Inspektor Request (cURL / JS / JSON)**.

---

## 🚀 Fitur Unggulan

| Kategori | Fitur | Deskripsi Singkat |
| :--- | :--- | :--- |
| 🎨 **Desain & UX** | **Liquid Glass Dark UI** | Efek kaca cair (`backdrop-filter`), orb ambient dinamis, dan scrollbar kustom tipis transparan. |
| 🌈 **Tema Otomatis** | **Provider Accent Theme** | Palet warna aksen & orb latar berubah mulus sesuai provider aktif (Google, Claude, OpenAI, DeepSeek, Custom). |
| 🧭 **Navigasi Cepat** | **Floating Quick Dock** | Bar pintas melayang dengan indikator *spring-bounce* untuk berpindah model dalam satu klik. |
| 🔍 **Pemilih Model** | **Dropdown Pintar + Scroll Reveal** | Pencarian instan, 10 tab kategori, filter *Free Tier / Thinking / Sembunyikan Shutdown*, dan animasi reveal dua arah. |
| 📎 **Multimodal** | **Lampiran Lengkap** | Dukung foto, kamera langsung, video, audio, rekaman suara, PDF, teks/kode, *drag & drop*, dan tempel (*paste*) gambar. |
| 🎙️ **Suara Real-Time** | **Live Voice Studio** | Koneksi WebSocket dua arah ke **Gemini Live API** (`AUDIO`/`TEXT`) dengan pilihan suara, *mute mic*, dan transkrip langsung. |
| 💻 **Coding** | **Pratinjau & Unduh Kode** | Blok kode Markdown punya tombol **Salin**, **Unduh**, dan **Pratinjau** (HTML, SVG, CSS, JS, PHP) di iframe sandbox. |
| 🛠️ **Developer** | **Inspektor & Snippet** | Lihat batas token, endpoint aktif, status EOL/adaptive, serta salin snippet `cURL`, `JavaScript`, atau `JSON` (aman placeholder). |
| 📜 **Riwayat** | **Manajemen Sesi Lokal** | Riwayat chat tersimpan hingga **30 sesi** di browser (tanpa menyimpan blob lampiran besar agar kuota aman). |
| 🔑 **Multi-Key** | **Pemilih & Label Key** | Simpan beberapa key Google/OpenRouter, tandai status `Free` / `Berbayar`, dan pindah key lewat dropdown khusus. |
| 🧩 **Kustomisasi** | **Custom Model & Endpoint** | Tambah model custom sendiri, dukung endpoint OpenAI-compatible (OpenRouter, Groq, Ollama, dll.). |
| 🎛️ **Kontrol Kustom** | **Zero Native Clutter** | Semua `select`, `audio`, `confirm/alert`, scrollbar, dan tooltip diganti dengan komponen kustom serasi tema. |

---

## 🧠 Katalog Model

Aplikasi ini menyertakan **225 model bawaan** (terdiri dari 184 model inti Google/Claude/OpenAI + 41 model DeepSeek/OpenRouter/Groq) serta mendukung penambahan model custom tanpa batas.

| Provider | Jumlah | Kategori / Isi Utama | Endpoint Default | Header Auth |
| :--- | :---: | :--- | :--- | :--- |
| 🔵 **Google Gemini** | **74** | Gemini 2.5 / 3 / 3.1 / 3.5–3.8 / 4, Gemma 4, Nano Banana (Image), Lyria (Music), TTS, Transcribe, Live WS, Embedding, AQA, Antigravity Agent, Deep Research, Decision | `generativelanguage.googleapis.com/v1beta/...` | `x-goog-api-key` |
| 🟠 **Anthropic Claude** | **15** | Claude Opus / Sonnet / Fable 5–5.6, Haiku 5.5, Opus 4.6–4.8, Sonnet 4.6, Haiku 4.5 | `api.anthropic.com/v1/messages` | `x-api-key` |
| 🟢 **OpenAI** | **95** | GPT-6.x (Astra/Sol/Terra/Luna), GPT-5.x, GPT-4.1/4o, GPT-Image, Realtime/Live, GPT-Audio, TTS, Whisper/Transcribe, Embeddings, Moderation | `api.openai.com/v1/chat/completions` *(atau `/v1/responses`)* | `Authorization: Bearer` |
| 🔷 **DeepSeek** | **2** | `deepseek-flash` (V4.1 Flash), `deepseek-v4-pro` | `api.deepseek.com/chat/completions` | `Authorization: Bearer` |
| 🟣 **Free Tier (OR / Groq)** | **16** | `openrouter/free`, 14 model `:free` OpenRouter (Intellect, GLM, Particle, Nemotron, Flint, Liquid, Gemma), & `llama-3.3-70b-versatile` (Groq) | `openrouter.ai/api/v1/chat/completions` / `api.groq.com/...` | `Authorization: Bearer` |
| 🟣 **OpenRouter (Berbayar)** | **23** | Kimi K2.6/K3, Claude 5.x, GPT-6.x/5.4, Gemini 4/3.5, DeepSeek V4.1/R1/V3, Qwen 4/3 Coder, Llama 4 Maverick, Grok 4, Mistral Large 3 | `openrouter.ai/api/v1/chat/completions` | `Authorization: Bearer` |

> **Total Katalog Bawaan:** `74 + 15 + 95 + 2 + 16 + 23 = 225 model` *(ditambah model custom buatan pengguna)*.

### Shortcut Floating Quick Dock

| Tombol Cepat | Model ID | Provider |
| :--- | :--- | :--- |
| `3.5 Lite` | `gemini-3.5-flash-lite` | Google Gemini *(default)* |
| `DeepSeek` | `deepseek-flash` | DeepSeek |
| `OR Free` | `openrouter/free` | OpenRouter Free Router |
| `Sonnet 5.6` | `claude-sonnet-5-6` | Anthropic Claude |
| `GPT-6.3` | `gpt-6.3-astra` | OpenAI |
| `5.4 Mini` | `gpt-5.4-mini` | OpenAI |

---

## 📎 Matriks Multimodal

Kapabilitas input & output menyesuaikan secara otomatis dengan model yang sedang aktif melalui *Capability Resolver*.

| Kemampuan | Google Gemini | Anthropic Claude | OpenAI | DeepSeek / Custom |
| :--- | :---: | :---: | :---: | :---: |
| 💬 Chat Teks & Markdown | ✅ | ✅ | ✅ | ✅ |
| 🖼️ Input Gambar & Kamera | ✅ | ✅ | ✅ | ✅ |
| 🎥 Input Video | ✅ | ❌ | ⚠️ *(transkripsi)* | ❌ |
| 🎵 Input Audio / Rekam Voice | ✅ | ❌ | ✅ *(audio/transcribe)* | ❌ |
| 📄 Dokumen PDF & Kode/Teks | ✅ | ✅ | ✅ | ✅ |
| 🎨 Generate & Edit Gambar | ✅ *(Nano Banana)* | ❌ | ✅ *(GPT-Image)* | ⚠️ *(bila didukung endpoint)* |
| 🔊 Text-to-Speech (TTS) | ✅ *(Gemini TTS)* | ❌ | ✅ *(GPT-TTS / tts-1)* | ❌ |
| 📝 Transkripsi Audio | ✅ *(Transcribe)* | ❌ | ✅ *(Whisper / Transcribe)* | ❌ |
| 🎼 Generate Musik | ✅ *(Lyria)* | ❌ | ❌ | ❌ |
| 🔢 Embedding Vektor | ✅ | ❌ | ✅ | ❌ |
| 🛡️ Moderasi Konten | ❌ | ❌ | ✅ *(Omni Moderation)* | ❌ |
| 🔴 Live Voice Real-Time | ✅ *(WebSocket)* | ❌ | ℹ️ *(Info WebRTC/Token)* | ❌ |
| 🤖 Remote Agent | ✅ *(Antigravity)* | ❌ | ❌ | ❌ |

*Keterangan: `✅` Didukung langsung • `⚠️` Sebagian / tergantung endpoint • `ℹ️` Panduan setup • `❌` Tidak tersedia.*

---

## 🌈 Tema Dinamis

Setiap kali Anda mengganti model, Yuji AI memperbarui atribut `body[data-provider]` untuk transisi warna aksen dan cahaya *orb* latar secara halus:

| Provider | Atribut | Warna Aksen Utama | Warna Aksen Sekunder | Nuansa |
| :--- | :--- | :---: | :---: | :--- |
| **Google** | `data-provider="google"` | `#6c8cff` | `#38bdf8` | Biru – Cyan elektrik |
| **Claude** | `data-provider="claude"` | `#d97757` | `#f59e0b` | Terakota – Amber hangat |
| **OpenAI** | `data-provider="openai"` | `#10a37f` | `#34d399` | Zamrud – Mint |
| **DeepSeek** | `data-provider="deepseek"` | `#4d6bfe` | `#38bdf8` | Indigo – Biru langit |
| **Custom / OR** | `data-provider="custom"` | `#a78bfa` | `#e879f9` | Violet – Fuchsia |

---

## 🛠️ Cara Pakai

### 1. Menjalankan Secara Lokal (Tanpa Server)
1. Simpan kode HTML sebagai `index.html`.
2. Buka langsung di browser modern (Chrome, Edge, Firefox, atau Safari).
3. Klik ikon **⚙️ (Pengaturan BYOK)** di pojok kanan atas.
4. Masukkan API key provider yang ingin Anda gunakan, lalu klik **Simpan Pengaturan Key**.

> [!NOTE]
> Beberapa fitur browser seperti **Kamera Langsung**, **Rekam Voice**, **Dikte Suara**, dan **Clipboard** bekerja paling optimal pada konteks aman (`https://` atau `http://localhost`).

### 2. Deploy ke Hosting Statis (Opsional)
Anda dapat langsung mengunggah `index.html` ke **Vercel**, **Netlify**, **Cloudflare Pages**, atau **GitHub Pages**.

<details>
<summary><b>⚡ Opsional: Menggunakan Proxy Serverless (Mode Key "Default")</b></summary>

Di dalam kode terdapat jalur fallback opsional ketika pengguna tidak mengisi key Google atau OpenRouter sendiri:
- `/api/gemini?path=<endpoint>` → mem-proxy request ke Google Gemini API menggunakan env server.
- `/api/openrouter` → mem-proxy request ke OpenRouter API menggunakan env server.

Jika Anda hanya memakai mode **BYOK murni** (pengguna memasukkan key sendiri), proxy ini tidak wajib dibuat.
</details>

---

## 🔑 Panduan API Key

| Provider | Tempat Membuat Key | Format Prefix | Catatan Penting |
| :--- | :--- | :---: | :--- |
| **Google Gemini** | [Google AI Studio](https://aistudio.google.com/apikey) | `AIza...` | Tersedia free tier untuk model tertentu; key baru kadang perlu ±1 menit agar aktif. |
| **Anthropic Claude** | [Claude Console](https://platform.claude.com/settings/keys) | `sk-ant-...` | Prabayar per token (terpisah dari langganan chat claude.ai). |
| **OpenAI** | [OpenAI Platform](https://platform.openai.com/api-keys) | `sk-...` | Perlu kredit Billing aktif; disarankan atur batas belanja bulanan. |
| **DeepSeek** | [DeepSeek Platform](https://platform.deepseek.com/api_keys) | `sk-...` | Bisa juga memakai model `:free` melalui OpenRouter API key. |
| **OpenRouter / Custom** | [OpenRouter](https://openrouter.ai/) / Groq / Ollama | Bervariasi | Untuk endpoint custom, pastikan server tujuan mengizinkan CORS dari browser. |

---

## ⌨️ Pintasan Keyboard & Interaksi

| Pintasan / Aksi | Fungsi |
| :--- | :--- |
| `Enter` | Kirim pesan *(atau pilih model yang sedang disorot di dropdown)* |
| `Shift + Enter` | Tambah baris baru di kolom pesan |
| `↑` / `↓` | Navigasi daftar model saat dropdown terbuka |
| `Esc` | Menutup modal / popover / dropdown aktif secara berurutan |
| **Drag & Drop** | Seret file ke jendela aplikasi untuk langsung melampirkan |
| **Ctrl + V (Paste)** | Tempel gambar langsung dari clipboard ke composer |
| **Klik kode `Salin` / `Unduh` / `Pratinjau`** | Kelola blok kode langsung dari balasan AI |

---

## 🔒 Arsitektur & Keamanan

```text
┌──────────────────────────────────────────────────────────┐
│                     Browser Pengguna                     │
│  ┌──────────────┐   ┌──────────────┐   ┌──────────────┐  │
│  │   UI Yuji AI │◄─►│ localStorage │   │ Preview Code │  │
│  │ (Single HTML)│   │  BYOK + Hist │   │  (Sandbox)   │  │
│  └──────┬───────┘   └──────────────┘   └──────────────┘  │
└─────────┼────────────────────────────────────────────────┘
          │ HTTPS / WebSocket Langsung (+ Header Auth)
          ▼
  ┌──────────────────────────────────────────────────────┐
  │  Google Gemini  •  Anthropic Claude  •  OpenAI       │
  │  DeepSeek       •  OpenRouter        •  Groq/Custom  │
  └──────────────────────────────────────────────────────┘
```

### Detail Penyimpanan Lokal (`localStorage`)

| Key Storage | Isi Data |
| :--- | :--- |
| `yuji_ai_byok_v3` | Model aktif, API key lokal, daftar & label key, URL custom, preferensi endpoint OpenAI, auto-fallback 503, CORS Claude, pilihan suara/ukuran gambar, dan model custom. |
| `yuji_byok_history` | Maksimal **30 sesi riwayat chat** (blob gambar/video/audio/embedding tidak disimpan agar tidak memenuhi kuota browser). |

> [!WARNING]
> **Catatan Keamanan BYOK:**
> - Tidak ada API key asli yang ditanam di dalam kode sumber.
> - Gunakan Yuji AI hanya di perangkat pribadi tepercaya karena API key tersimpan di `localStorage`.
> - Opsi `anthropic-dangerous-direct-browser-access` digunakan agar Claude API dapat dipanggil langsung dari browser.
> - Tombol **Hapus Semua Key** di Pengaturan BYOK akan membersihkan seluruh kunci yang tersimpan secara lokal.

---

<details>
<summary><b>🧯 Troubleshooting Error Umum</b></summary>

| Error | Penyebab Umum | Solusi Cepat |
| :--- | :--- | :--- |
| **HTTP 401 / 403** | API key salah, kosong, atau belum aktif | Cek kembali key di **Pengaturan BYOK** (perhatikan prefix & spasi). |
| **HTTP 402 / Credit Exhausted** | Saldo kredit provider habis atau batas token terlalu besar | Isi saldo provider; untuk OpenRouter aplikasi otomatis menyesuaikan `max_tokens` saat terdeteksi batas kredit. |
| **HTTP 404** | ID model tidak tersedia di akun/region Anda | Ganti ke model lain (mis. `gemini-3.5-flash-lite`). |
| **HTTP 503** | Server model Google sedang padat | Aktifkan toggle **Auto-Fallback Google HTTP 503** di Pengaturan. |
| **NetworkError / CORS** | Endpoint menolak permintaan langsung dari browser | Pastikan header CORS Claude aktif, atau gunakan endpoint/proxy yang mendukung CORS. |

</details>

---

## 📦 Dependensi Eksternal (CDN)

Agar tetap ringan dan tajam, file HTML hanya memuat dua aset CDN opsional (dengan *fallback* sistem):
- **Google Fonts:** `Inter` & `JetBrains Mono`
- **Font Awesome 6.5.2:** Ikon hapus & aksi unduh file agen

---

<div align="center">

<sub>Dibuat untuk pengalaman <strong>BYOK Multi-Provider</strong> yang cepat, bersih, dan fleksibel.</sub>

</div>
