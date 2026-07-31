# 📁 public klasörü — 3D modelini buraya koy

Kendi çizdiğin 3D modeli bu klasörün içine kopyala.
Önerilen format: **.glb**  (tek dosya, en sorunsuzu)

Örnek:
```
public/
 └─ model.glb
```

Sonra `src/data/config.ts` dosyasını aç ve `MODEL.path` değerini dosya adınla aynı yap:

```ts
export const MODEL = {
  path: "/model.glb",   //  <- başındaki / işaretini unutma
  ...
};
```

Hepsi bu kadar. path boş ("") kaldığı sürece örnek / yer tutucu model gösterilir.

Notlar:
- Model çok büyük / küçük gelirse aynı dosyada `scale` değerini değiştir.
- Yönü yanlışsa `rotation` değerlerini (radyan) ayarla.
- Parçaların (kamera yaklaşacak noktalar) konumları `src/data/parts.ts`
  içindeki her özelliğin `position: [x, y, z]` değeridir; modeline göre güncelle.
