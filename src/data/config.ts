/**
 * ===========================================================================
 *  Mastrolect  —  ANA AYAR DOSYASI  ⚙️
 *  --------------------------------------------------------------------------
 *  Ön yüz / tasarım koduna DOKUNMADAN her şeyi buradan yönetebilirsin.
 *  Bu dosyada sadece 2 şey var:  3D MODEL  ve  KAMERA YAKINLAŞMA mesafesi.
 * ===========================================================================
 */

/* ---------------------------------------------------------------------------
 *  1) KENDİ 3D MODELİN
 * ---------------------------------------------------------------------------
 *  Çizdiğin modeli siteye koymak için:
 *
 *    a) .glb (veya .gltf) dosyanı projedeki  "public"  klasörüne kopyala.
 *       Örnek:   public/model.glb
 *
 *    b) Aşağıdaki  path  değerini dosya adınla AYNEN yaz.
 *       BAŞINDAKİ  /  İŞARETİNİ UNUTMA:    "/model.glb"
 *
 *    c) path'i BOŞ ("") bırakırsan örnek / yer tutucu model gösterilir.
 *
 *  İpuçları:
 *    - Model çok büyük / küçük gelirse  scale  değerini değiştir (1 = orijinal).
 *    - Modelin yönü/yatıklığı yanlışsa  rotation  değerlerini değiştir
 *      (radyan cinsinden, örn. 90° = 1.57).
 * ------------------------------------------------------------------------- */
export const MODEL = {
  /** Modelin dosya yolu. Boş = yer tutucu örnek model. Örnek: "/model.glb" */
  path: "/model.glb",

  /** Büyütme/küçültme oranı. 1 = orijinal boyut. */
  scale: 1,

  /** Modeli kaydır [x, y, z]. Çoğu durumda [0, 0, 0] kalır. */
  position: [0, 0, 0] as [number, number, number],

  /** Modelin dönüşü [x, y, z] radyan cinsinden. */
  rotation: [0, 0, 0] as [number, number, number],
};

/* ---------------------------------------------------------------------------
 *  2) KAMERA — OTOMATİK ZOOM MESAFESİ
 * ---------------------------------------------------------------------------
 *  Aşağı kaydırırken kameranın her parçaya ne kadar yaklaştığı.
 *  Küçük değer  = daha çok yakınlaşma (daha detaylı).
 *  Büyük değer  = daha uzaktan gösterim.
 *  Önerilen aralık: 1.6 – 2.6
 * ------------------------------------------------------------------------- */
export const CAMERA_ZOOM = 2.0;

/* ---------------------------------------------------------------------------
 *  3) LOGO
 * ---------------------------------------------------------------------------
 *  Kendi logonu kullanmak için:
 *    a) Logo dosyanı (SVG / PNG / JPG) "public" klasörüne koy. Örn: public/logo.svg
 *    b) Aşağıdaki path değerini dosya adınla yaz (başında / var).
 *    path BOŞ ("") bırakılırsa yerleşik dalga-formu logomotifi gösterilir.
 *  Not: Wordmark YAZISI ("Mastrolect") Navbar ve Footer içinde ayrıca geçer.
 * ------------------------------------------------------------------------- */
export const LOGO = {
  path: "/logo.svg", // örn: "/logo.svg"  -> boş = yerleşik logo
};
