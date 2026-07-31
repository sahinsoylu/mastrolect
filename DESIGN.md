# Mastrolect — Tasarım Sistemi (DESIGN.md)

> Bu doküman, **Mastrolect GVS nörostimülasyon cihazı** landing page'inin tasarım
> sistemini tanımlar. Bir tasarım yapay zekâsına (design AI) beslemek için
> yazılmıştır; içindeki tüm renk/font/değerler **birebir** kullanılmalıdır.
>
> **Stil özeti (1 satır):** Açık, sıcak, "fresh editorial tech" — krem zemin,
> katı beyaz kartlar, mint + mercan vurguları, karakterli serif-grotesk başlıklar.

---

## 1. Genel Bakış (Overview)

- **Ürün:** Kulak arkası elektrotlarla vestibüler siniri uyaran, klinik sınıf
  **Galvanik Vestibüler Stimülasyon (GVS)** cihazı.
- **Platform:** Landing page (pazarlama sitesi). React + Vite + Tailwind v4.
- **Ana etkileşim:** 3D cihaz modeli — kullanıcı aşağı kaydırdıkça kamera her
  parçaya otomatik yaklaşır (zoom) ve özellikleri sırayla vurgular.
- **Dil:** Türkçe (TR). Tüm metinler Türkçe yazılır.
- **Hisse:** Premium tıbbi-teknoloji; güven veren ama "soğuk/klinik" olmayan,
  iç açıcı ve insanlık katan bir his.

### ❌ Kaçınılacak şeyler (Anti-patterns)
Bu görünüm **bilinçli olarak** "tipik yapay zeka frontend"i olmaktan çıkarıldı.
Aşağıdakileri **kullanma**:
- Karanlık / siyah tema (bu proje açık temadır).
- Her yerde **blur'lu cam (glassmorphism / backdrop-blur)** yüzeyler.
- Jenerik SaaS gradyanları: indigo→mor, cyan→mavi.
- Aşırı neon parıltı (glow) ve neon gradient text.
- Sıkışık düzen; beyaz alan (negative space) boldca kullanılır.

---

## 2. Marka Kişiliği (Brand Personality)

| Sıfat        | Karşılığı                                 |
| ------------ | ----------------------------------------- |
| Hassas       | Mikroamper düzeyinde, klinik doğruluk     |
| Güven verici | Güvenlik önce gelir, sakin ve net         |
| Ferah        | Açık renkler, havaalanı, iç açıcı         |
| Premium      | Yumuşak gölgeler, ince çizgiler, detay    |
| İnsani       | Sıcak krem, el yapımı hisseden tipografi  |

**Ses (Tone):** Kendinden emin ama abartısız. Kısa, net cümleler. Rakamlarla
desteklenen iddialar. "Mucize" söyleminden uzak, mühendislik odaklı.

---

## 3. Renk Paleti (Color Palette)

### 3.1 Nötrler (Zemin & Metin)
| Token       | Hex       | Kullanım                                  |
| ----------- | --------- | ----------------------------------------- |
| `cream`     | `#F4F0E6` | Sayfa arka planı (ana zemin)              |
| `sand`      | `#ECE4D2` | Daha derin sıcak bölüm arka planları      |
| `paper`     | `#FFFFFF` | Kart yüzeyleri                            |
| `ink`       | `#23202B` | Başlıklar, güçlü metin, koyu zemin        |
| `ink2`      | `#6A6478` | Gövde metni, ikincil metin                |
| `line`      | `#E4DDCC` | Saç çizgisi (hairline) kenarlıklar        |

### 3.2 Marka Renkleri (Brand)
| Token         | Hex       | Rolü                                    |
| ------------- | --------- | --------------------------------------- |
| `mint`        | `#0E9F7E` | **Marka birincil** (vurgular, ikonlar)  |
| `mintdeep`    | `#0A7D63` | Mint üzerine koyu metin / link hover    |
| `mintsoft`    | `#E3F3EE` | Mint tint arka plan (chip, panel)       |
| `coral`       | `#FF6A3D` | **Enerji / CTA** (butonlar, güçlü vurgu)|
| `coraldeep`   | `#E8542B` | Mercan üzerine koyu metin / değerler    |
| `coralsoft`   | `#FFE7DD` | Mercan tint                             |
| `amber`       | `#F4B740` | Sıcak vurgu (3. aksan)                  |
| `ambersoft`   | `#FDF0CF` | Amber tint                              |
| `peri`        | `#6E7BF5` | Soğuk vurgu (4. aksan, nadiren)         |
| `perisoft`    | `#E7E9FF` | Periwinkle tint                         |

### 3.3 Parça Kimlik Renkleri (Per-part accents)
Ürün parçalarının her birinin kendi kimlik rengi vardır. UI kromu mint/mercan
kalır; parça bazlı renkler yalnızca o parçayla ilgili yerlerde (3D vurgu, kart
başlığı, ilerleme çubuğu, etiket) kullanılır.

| Parça           | Hex       |
| --------------- | --------- |
| Elektrotlar     | `#22D3EE` |
| Ana Kontrolcü   | `#818CF8` |
| Güç & Batarya   | `#34D399` |
| Kablosuz        | `#38BDF8` |
| Güvenlik Sens.  | `#FBBF24` |
| Ergonomik Band  | `#FB7185` |

### Renk Kullanım Kuralları
- **Zemin:** hep `cream` (bölümler `sand/60` ile hafifçe derinleşebilir).
- **Kartlar:** `paper` (#FFF) + `1px solid line` kenarlık + yumuşak gölge.
- **Metin:** başlıklar `ink`, gövde `ink2`. Renkli metin nadiren ve küçük
  alanlarda (değerler `mintdeep`, CTA `coral`).
- **Saydamlık:** renkleri opaklıkla kullan: `bg-mint/15`, `border-coral/40` vb.
- **Kontrast:** `coral`/`mint` zemininde metin her zaman `#FFFFFF`.

---

## 4. Tipografi (Typography)

| Rol      | Font ailesi           | Ağırlıklar        |
| -------- | --------------------- | ----------------- |
| Display  | **Bricolage Grotesque** | 600/700/800     |
| Body/Sans| **Plus Jakarta Sans** | 400/500/600/700   |
| Mono     | **JetBrains Mono**    | 400/500/600       |

> Google Fonts link'i `index.html` içinde tanımlı. Başlıklarda Bricolage
> Grotesque'in "opsz" (optical size) varyantı kullanılır.

### Tip Ölçeği (Type Scale)
| Eleman        | Sınıf                              | Detay                                  |
| ------------- | ---------------------------------- | -------------------------------------- |
| Hero H1       | `text-4xl sm:text-5xl lg:text-6xl` | 800, `tracking-tight`, `leading-[1.04]`|
| Bölüm H2      | `text-3xl sm:text-4xl md:text-[2.7rem]` | 800, `leading-[1.08]`, `tracking-tight` |
| Kart H3       | `text-lg`                          | 800                                    |
| Gövde         | `text-base sm:text-lg`             | 400/500, `ink2`, `leading-relaxed`     |
| Etiket (mono) | `text-[10px] / text-[11px]`        | `uppercase`, `tracking-[0.18em]`/`tracking-wide`, `font-mono`, 600 |
| İstatistik    | `text-xl sm:text-2xl`              | 800                                    |

**Vurgu teknikleri:**
- `.text-gradient` → mint gradyanlı kelime (`#0A7D63 → #14A37F → #0E9F7E`).
- `.mark-coral` → mercan renkli kelime + kalın mercan alt-işareti.

---

## 5. Yüzeyler, Kenarlıklar ve Gölgeler (Surfaces)

**Kural:** Cam/blur yok. Katı yüzeyler + ince kenarlık + yumuşak gölge.

- **Kart (`.card`):** `background: #FFF; border: 1px solid #E4DDCC;`
- **Köşe yarıçapı:**
  - Buton / chip / input / etiket → `rounded-full`
  - Kart → `rounded-2xl` (16px)
  - Hero / CTA panelleri → `rounded-[2rem]` (32px)
- **Gölgeler:**
  - `.shadow-soft` → `0 14px 34px -22px rgba(35,32,43,0.28)` (kartlar)
  - `.shadow-soft-lg` → `0 34px 70px -34px rgba(35,32,43,0.38)` (büyük paneller)
  - `.shadow-lift` → `0 22px 48px -26px rgba(35,32,43,0.42)` (hover)
- **Doku:** `.bg-dots` → çok ince noktalı ızgara (`rgba(35,32,43,0.12)`, 22px),
  genellikle maske ile kenarlarda çözülür.
- **Ambians:** düşük opaklıklı (`/10–/15`) renk "blob"ları; yumuşak sıcak renk
  yıkaması için kullanılır, ama asla öne çıkan blur efekti değil.

---

## 6. Düzen ve Boşluk (Layout & Spacing)

- **Konteyner:** `max-w-7xl` (1280px), `px-4 sm:px-6`, ortalanmış.
- **Dikey ritim:** bölümler `py-20 sm:py-28`.
- **Izgara:** `lg:grid-cols-12` (interaktif bölüm 3/6/3; özellikler 3 kolon).
- **Mobil:** tek kolon, kartlar yatay kaydırma veya dikey istif.
- **Navbar:** `fixed top-0`, şeffaf → kaydırınca `.card` + `shadow-soft`.
- **Boşluk:** cömert; kartlar arası `gap-4`, bölümler arası bol nefes.

---

## 7. Bileşenler (Components)

### Butonlar
- **Primary (CTA):** `bg-coral`, `text-white`, `rounded-full`, `font-bold`,
  `shadow-soft`, hover `scale-[1.04]`.
- **Secondary:** `bg-paper`, `border-line`, `text-ink`, hover mint kenarlık/metin.
- İkon içeren butonlar: ok ikonu hover'da `translate-x-1`.

### Eyebrow / Chip (Kaş)
`rounded-full`, `border-mint/30`, `bg-mintsoft`, `text-mintdeep`, mono,
`uppercase tracking-[0.18em]`, solunda `animate-pulseDot` ile yanan mint nokta.

### Kart (Feature / Spec / Step)
`.card rounded-2xl p-5/6 shadow-soft`. İkon kutusu: `rounded-2xl border`, renk
`/14` tint zemin + `color` ikon. Başlık `ink`, metin `ink2`.
Hover: `-translate-y-1` + `shadow-lift`.

### İstatistik Kutusu
`.card rounded-2xl px-3 py-4`. Değer `font-display text-2xl 800 ink`, alt etiket
`text-[11px] ink2`.

### Dalga Formu (Signal Scope)
Krem zemin (`#FBF9F3`) + ince ızgara çizgileri. SVG sine eğrisi, stroke gradyanı
mint→mercan. Üstünde soldan sağa kayan `bg-coral` ince tarama çizgisi (glow'lu).
Sağında 2×2 mono parametre kutuları.

### İlerleme Çubuğu (Scroll rail)
Sol kenarda dikey; aktif parça = uzun aksan renkli çubuk (+ glow), diğerleri
kısa gri. Yanında aktif parçanın etiketi belirir.

### 3D Etiket (ActiveTag)
Aktif parçanın üstünde beliren yuvarlak etiket: `bg-paper/90`, `border aksan`,
`shadow-soft`, solunda aksan renkli nokta.

---

## 8. 3D Görüntüleyici (3D Viewer)

**Stack:** `@react-three/fiber` + `@react-three/drei` + `three.js`.
**Model:** Prosedürel yer tutucu (koyu parlak kulaklık-pod'lar + esnek silikon
band + orta kontrolcü hub). Kullanıcı kendi `.glb` modelini `config.ts` →
`MODEL.path` ile koyabilir.

### Malzemeler (Materials)
- Pod gövdesi: `#0B0F1C`, `metalness 0.88`, `roughness 0.32` → parlak siyah.
- Kap/ayan: `#11172A`, `metalness 0.95`, `roughness 0.22`.
- Band: koyu silikon `#0A0D16`, `metalness 0.5`, `roughness 0.6`.
- Parça vurgu elemanları: emissif, her parçanın kimlik rengi; aktif olunca
  `emissiveIntensity` yumuşakça yükselir (pulse).

### Işık & Ortam (Lighting / Environment)
- `ambientLight 0.75`; `hemisphereLight` beyaz→`#D8CDB4`.
- Key directional `2.1` beyaz; rim directional `1.2` **mint**.
- Nokta ışıkları: **coral** + **periwinkle**.
- **Environment (stüdyo):** parlak, zemin `#EFECE3`; Lightformer'lar beyaz /
  mint / mercan → koyu cihaz bu renkleri yansıtıp "premium ürün" gibi parlar.
- **ContactShadows:** yumuşak, `opacity 0.18–0.20`, `color #23202B`.

### Kamera & Etkileşim
- **Hero:** `OrbitControls` + `autoRotate` (yavaş), zoom kapalı, sürükleyerek döndürme açık.
- **Kaydırma Turu (Scroll Story):** kamera her parçanın konumundan türetilen
  önceden tanımlı "kamera açısı"之间 yumuşak geçiş yapar (`CAMERA_ZOOM = 2.0`,
  smoothstep easing). Parçalar arası geçişte kamera modelin **üzerinden kavis
  çizerek** gider (içinden geçmez). Aktif parça yumuşakça vurgulanır.

---

## 9. Hareket ve Animasyon (Motion)

- **Reveal (giriş):** framer-motion `whileInView` — `opacity 0→1`, `y 26→0`,
  `0.7s`, ease `[0.22, 1, 0.36, 1]`, `once: true`. Kartlar sırayla `delay` ile.
- **Hover:** kartlar `-translate-y-1` + `shadow-lift`.
- **CSS keyframes:** `floaty` (süzülme), `aurora` (renk blob'u kayması),
  `marquee`, `pulseDot` (mint yanan nokta), `ringPing` (etiket halkası).
- **Sakinlik:** hareket abartısız ve kısa; asla "disco" efekt değil.

---

## 10. Sayfa Akışı (Page Anatomy)

1. **Navbar** — sabit, şeffaf→kart.
2. **Hero** — sol metin + CTA + 4 istatistik; sağda dönen 3D cihaz.
3. **İnteraktif Tur (Scroll Story)** `#kesfet` — kaydırınca kamera parçalara zoom.
4. **Teknoloji** `#teknoloji` — 4 adım + canlı dalga formu.
5. **Özellikler** `#ozellikler` — 6 kart (ikon renkleri mint/mercan/amber/peri döngüsü).
6. **Spesifikasyon** `#spesifikasyon` — 2 teknik tablo.
7. **CTA** `#iletisim` — e-posta yakalama.
8. **Footer** — marka + link sütunları + yasal not.

---

## 11. Ses ve Dil (Tone of Voice — TR)

- **Dil:** Türkçe. **Bicim:** "ince i" yok (sade), modern web Türkçesi.
- Kısa "blurb" (tek satır özet) + 1–3 cümle "description".
- Spec etiketleri kısa ve büyük harf (mono): `Malzeme`, `Çözünürlük`.
- Değerler kesin: `±2 mA`, `16-bit`, `320 mAh Li-Po`, `< 5 ms`.
- Vaatlerden kaçın; mühendislik ve güvenlik dili kullan.

---

## 12. Yap / Yapma (Do's & Don'ts)

✅ **Yap**
- Krem zemin, katı beyaz kart, mint + mercan aksanı kullan.
- Bol beyaz alan, ince saç çizgisi kenarlıklar, yumuşak gölgeler.
- Başlıklarda Bricolage Grotesque; gövdede Plus Jakarta Sans.
- 3D'yi parlak stüdyo ortamında, koyu cihazı kontrast olarak göster.

❌ **Yapma**
- Karanlık tema, glassmorphism/blur, indigo-cyan jenerik gradyan kullanma.
- Neon glow veya gökkuşağı renk kaosu yapma (UI kromu 2 ana renkle sınırlı).
- Başlıkları sıkıştırma; geniş `leading` ve `tracking-tight` koru.

---

## 13. Hızlı Token Referansı (Kopyala-yapıştır)

```css
/* Renkler */
--cream:#F4F0E6; --sand:#ECE4D2; --paper:#FFFFFF;
--ink:#23202B;   --ink2:#6A6478; --line:#E4DDCC;
--mint:#0E9F7E;  --mintdeep:#0A7D63; --mintsoft:#E3F3EE;
--coral:#FF6A3D; --coraldeep:#E8542B; --coralsoft:#FFE7DD;
--amber:#F4B740; --peri:#6E7BF5;

/* Fontlar */
--font-display:"Bricolage Grotesque";
--font-sans:"Plus Jakarta Sans";
--font-mono:"JetBrains Mono";
```

---

## 14. Dosya Yapısı (İlgili dosyalar)

```
src/
├─ data/
│  ├─ config.ts      # MODEL.path (kendi .glb), CAMERA_ZOOM
│  └─ parts.ts       # ÖZELLİKLER + parça renkleri/konumları (SİSTEMİN KALBİ)
├─ components/
│  ├─ three/
│  │  ├─ DeviceModel.tsx   # 3D model (yer tutucu / kendi modelin)
│  │  └─ DeviceCanvas.tsx  # Hero canvas + ışık/ortam
│  ├─ ScrollStory.tsx      # Kaydırmalı interaktif tur + kamera
│  ├─ Hero.tsx  Navbar.tsx  sections.tsx  ui.tsx  icons.tsx
└─ index.css        # @theme tokenları, yüzeyler, animasyonlar
```

> **Önemli:** Yeni bir özellik/parça eklemek için sadece `src/data/parts.ts`
> dosyasına bir blok eklemek yeterlidir — menü, kart, sayaç ve kamera otomatik
> güncellenir. Kendi 3D modelini koymak için `public/model.glb` + `config.ts`.

---

## 15. Tasarım AI'ı için hazır prompt

> "Aşağıdaki tasarım sistemini **birebir** uygulayarak bir ürün landing page'i
> üret: **Açık krem zemin** (#F4F0E6), **katı beyaz kartlar** (blur yok), ince
> saç çizgisi kenarlıklar (#E4DDCC) ve yumuşak gölgeler. Marka renkleri
> **mint #0E9F7E** + **mercan #FF6A3D**. Başlıklar **Bricolage Grotesque**
> (800, tracking-tight), gövde **Plus Jakarta Sans**, etiketler **JetBrains Mono**
> (uppercase, tracking). Butonlar `rounded-full`, CTA mercan-beyaz. Bol beyaz alan,
> ferah düzen, sakin animasyonlar. Karanlık tema, glassmorphism ve indigo/cyan
> gradyan **kullanma**. Ürün: klinik sınıf GVS nörostimülasyon cihazı; merkezinde
> etkileşimli 3D model bulunan, kaydırınca parçalara otomatik zoom yapan modern,
> premium bir site."
