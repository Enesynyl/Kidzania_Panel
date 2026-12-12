# KidZania Dijital Pasaport – Baskı modülü

Bu klasör, mevcut Dijital Pasaport uygulamasına aktarılmak üzere hazırlanmış bağımsız baskı bileşenidir.

## Baskı davranışı
- A6 yatay sayfa (148 × 105 mm).
- Pasaport alanı 130 × 90 mm olarak konumlandırılır.
- Fotoğraf alanı 30 × 40 mm; görsel alanı tamamen doldurur.
- Önceden basılı pasaport kağıdına veri basmak için tasarlanmıştır: logo, başlık, çerçeve veya dekoratif arka plan üretmez.
- Basılacak alanlar: fotoğraf, soyadı, adı, uyruk, doğum tarihi, veriliş tarihi, geçerlilik tarihi, pasaport türü, verildiği şehir (varsayılan İSTANBUL) ve pasaport numarası.

## Entegrasyon
`PassportPrint` bileşenine `PassportPrintData` verin. Yazdırma önizlemesi açmak için `autoPrint` özelliğini kullanın veya bileşendeki yazdır düğmesine basın.

```tsx
<PassportPrint data={{
  photoUrl: passport.photo,
  surname: passport.surname,
  name: passport.name,
  nationality: passport.nationality,
  birthDate: passport.birthDate,
  issueDate: passport.issueDate,
  expiryDate: passport.expiryDate,
  passportType: passport.passportType,
  passportNumber: passport.number,
  issuedCity: "İSTANBUL"
}} />
```

## Kalibrasyon notu
Ölçüler kullanıcının gönderdiği 130 × 90 mm pasaport ve 30 × 40 mm fotoğraf çerçevesine göre ayarlanmıştır. Yazıcı sürücüsünde A6 yatay ve %100 / gerçek boyut seçilmelidir; "sayfaya sığdır" kapalı olmalıdır. Fotoğraf ve metin koordinatları ilk fiziksel test baskısıyla son kez milimetrik kalibre edilmelidir.
