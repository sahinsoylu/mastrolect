import type { PartIconName } from "../components/icons";

/**
 * ===========================================================================
 *  ÖZELLİKLER LİSTESİ  🧩
 *  --------------------------------------------------------------------------
 *  Cihazın parçalarını ve özelliklerini buradan yönetirsin.
 *  Yeni bir özellik eklemek için:  aşağıdaki bloklardan BİRİNİ kopyala,
 *  hemen altına yapıştır ve değerleri kendine göre değiştir. BAŞKA HİÇBİR
 *  DOSYAYA DOKUNMAYA GEREK YOK — menü, kart, kamera yakınlığı, renkler ve
 *  sayaçlar otomatik güncellenir.
 *
 *  ── ALANLAR (her bloğun içindekiler) ────────────────────────────────────
 *    id          : Benzersiz kimlik (tırnak içinde, boşluksuz). Örn: "sensor"
 *    icon        : Aşağıdaki 6 ikondan biri olmalı:
 *                  "electrode" | "chip" | "battery" | "signal" | "shield" | "band"
 *    label       : Kısa ad (menüde / çubukta görünür). Örn: "Güvenlik Sensörleri"
 *    title       : Karttaki kalın başlık. Örn: "Çok Katmanlı Güvenlik Sistemi"
 *    blurb       : Tek satırlık özet.
 *    description : Detaylı açıklama (1-3 cümle).
 *    specs       : Küçük bilgi kutuları. Her biri { label, value }.
 *                  Örn: { label: "Ağırlık", value: "48 g" }
 *    position    : 3D konum [x, y, z]. İKİ işe yarar:
 *                  1) Kamera kaydırırken buraya yakınlaşır (zoom).
 *                  2) Ekranda küçük bir etiket bu noktada çıkar.
 *                  (Kendi modelini koyunca bu değerleri modeline göre ayarlarsın.)
 *    accent      : O parçanın vurgu rengi. Örn: "#22d3ee" (açık mavi)
 * ===========================================================================
 */

export type PartSpec = { label: string; value: string };

export type Part = {
  id: string;
  icon: PartIconName;
  label: string;
  title: string;
  blurb: string;
  description: string;
  specs: PartSpec[];
  position: [number, number, number];
  accent: string;
};

export const PARTS: Part[] = [
  {
    id: "electrodes",
    icon: "electrode",
    label: "Elektrot Modülleri",
    title: "Ag/AgCl Temas Elektrotları",
    blurb: "Mastoid bölgesinde düşük empedanslı, hassas akım iletimi.",
    description:
      "Her iki modül, gümüş/gümüş-klorür (Ag/AgCl) yüzeyli cilt dostu elektrotlar içerir. Kulak arkasındaki mastoid kemikleri üzerine yerleşerek vestibüler sinire giden yolu doğrudan hedefler. Nemli sünger katmanı cilt empedansını düşük tutar ve galvanik akımın homojen dağılmasını sağlar.",
    specs: [
      { label: "Malzeme", value: "Ag / AgCl" },
      { label: "Çap", value: "15 mm" },
      { label: "Cilt empedansı", value: "< 2 kΩ" },
      { label: "Polarite", value: "Çift yönlü" },
    ],
    position: [0.6, 0.05, 0.2],
    accent: "#22d3ee",
  },

  {
    id: "controller",
    icon: "chip",
    label: "Ana Kontrolcü",
    title: "32-bit Sinyal İşlem Çekirdeği",
    blurb: "Dalga formu üretimi ve akım regülasyonunu gerçek zamanlı yönetir.",
    description:
      "Cihazın beyni olan gömülü mikrodenetleyici, seçilen protokolü 16-bit çözünürlüklü DAC üzerinden dalga formuna dönüştürür. Galvanik akımı mikroamper hassasiyetinde sabit tutar; aşırı akım, dalga formu bütünlüğü ve elektrot empedansı sürekli denetlenir.",
    specs: [
      { label: "Çekirdek", value: "32-bit ARM" },
      { label: "DAC", value: "16-bit" },
      { label: "Örnekleme", value: "1 kHz" },
      { label: "Dalga formları", value: "DC / AC / ramp" },
    ],
    position: [0.04, 0.62, -0.82],
    accent: "#818cf8",
  },

  {
    id: "power",
    icon: "battery",
    label: "Güç & Batarya",
    title: "Akıllı Li-Po Güç Yönetimi",
    blurb: "Tam günde 12 saat kullanım, USB-C hızlı şarj.",
    description:
      "Dahili şarj edilebilir lityum-polimer hücre, optimize edilmiş güç yönetimiyle uzun oturumlara olanak tanır. Akıllı şarj denetleyicisi aşırı şarj, derin deşarj ve sıcaklık koruması sağlar. USB-C arayüzü cihazı 45 dakikada %80 seviyesine ulaştırır.",
    specs: [
      { label: "Batarya", value: "320 mAh Li-Po" },
      { label: "Kullanım", value: "~12 saat" },
      { label: "Şarj", value: "USB-C PD" },
      { label: "Bekleme", value: "30 gün" },
    ],
    position: [0.21, 0.46, -0.66],
    accent: "#06b6d4",
  },

  {
    id: "wireless",
    icon: "signal",
    label: "Kablosuz Bağlantı",
    title: "Bluetooth LE 5.2 Modülü",
    blurb: "Mobil uygulama üzerinden çift yönlü, düşük gecikmeli kontrol.",
    description:
      "Düşük güçlü Bluetooth 5.2 radyosu cihazı akıllı telefon uygulamasına bağlar. Kullanıcı; protokol seçimi, akım şiddeti, oturum süresi ve gerçek zamanlı telemetri verilerini kablosuz yönetir. Şifreli bağlantı 10 metre menzilde kararlı iletişim sunar.",
    specs: [
      { label: "Standart", value: "BLE 5.2" },
      { label: "Menzil", value: "10 m" },
      { label: "Güvenlik", value: "AES-128" },
      { label: "Gecikme", value: "< 20 ms" },
    ],
    position: [-0.9, 0.18, 0.05],
    accent: "#38bdf8",
  },

  {
    id: "sensors",
    icon: "shield",
    label: "Güvenlik Sensörleri",
    title: "Çok Katmanlı Güvenlik Sistemi",
    blurb: "Temas kaybı ve empedans değişimini anında algılar.",
    description:
      "Yerleşik biyo-izleme sensörleri, elektrot-cilt temasını ve empedansı sürekli ölçer. Temas kaybı, ani empedans sıçraması veya anormal dalga formu algılandığında akım milisaniyeler içinde güvenli biçimde kesilir. Böylece uyarım her zaman kontrollü kalır.",
    specs: [
      { label: "Temas algılama", value: "Gerçek zamanlı" },
      { label: "Empedans", value: "Sürekli izleme" },
      { label: "Güvenlik kesme", value: "< 5 ms" },
      { label: "Sıcaklık", value: "±0.5 °C" },
    ],
    position: [0.9, 0.18, 0.05],
    accent: "#a855f7",
  },

  {
    id: "band",
    icon: "band",
    label: "Ergonomik Band",
    title: "Tıbbi Sınıf Silikon Gövde",
    blurb: "Hipoalerjenik, hafif ve uzun süreli kullanıma uygun.",
    description:
      "Esnek boyun bandı tıbbi sınıf hipoalerjenik silikondan üretilir ve her kafaya bireysel uyum sağlar. Hafif yapı ve dengeli ağırlık dağılımı sayesinde cihaz saatlerce süren oturumlarda bile fark edilmez. Neme dayanıklı yüzey uzun ömürlü hijyenik kullanım sunar.",
    specs: [
      { label: "Malzeme", value: "Medikal silikon" },
      { label: "Ağırlık", value: "48 g" },
      { label: "Koruma", value: "IPX5" },
      { label: "Boyut", value: "Ayarlanabilir" },
    ],
    position: [0, 0.7, -0.7],
    accent: "#6e7bf5",
  },

  /* ────────────────────────────────────────────────────────────────────────
   *  ✅ YENİ ÖZELLİK EKLEMEK — ÖRNEK:
   *  Aşağıdaki bloğun yorumunu (//) kaldırıp değerlerini değiştirerek
   *  7. bir özellik ekleyebilirsin. (Sayaç ve menü otomatik güncellenir.)
   * ────────────────────────────────────────────────────────────────────────
   *
   *  {
   *    id: "charging",
   *    icon: "battery",               // "electrode" | "chip" | "battery" | "signal" | "shield" | "band"
   *    label: "Şarj Ünitesi",
   *    title: "Manyetik Şarj Yuvası",
   *    blurb: "Tek hareketle hizalanan manyetik şarj kontakları.",
   *    description: "Cihaz, manyetik şarj yuvasına bırakıldığında kontaklar otomatik hizalanır ve şarj başlar.",
   *    specs: [
   *      { label: "Güç", value: "5 W" },
   *      { label: "Bağlantı", value: "Pogo-pin" },
   *    ],
   *    position: [0, 0.3, 0.4],        // kamera buraya yaklaşır
   *    accent: "#a78bfa",
   *  },
   *
   * ────────────────────────────────────────────────────────────────────── */
];
