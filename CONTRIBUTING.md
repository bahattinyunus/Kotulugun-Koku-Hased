# Katkıda Bulunma Rehberi — Hüsnüzan ve Tefânî ile Açık Kaynak

**Kötülüğün Kökü: Hased** projesine ilgi gösterdiğiniz ve bu ortak birikime değer katmak istediğiniz için teşekkür ederiz. Bu depo, yalnızca haset kavramını inceleyen bir kaynak değil; aynı zamanda açık kaynak dünyasında rekabet yerine işbirliğini, kıskançlık yerine paylaşımı yaşatmayı hedefleyen kolektif bir çalışmadır.

---

## Katkı Kültürü

Projemizin ele aldığı ahlaki ve felsefi ilkeler, doğrudan bu deponun katkı kültürünü de şekillendirir:

- **Hüsnüzan (İyi Niyet Esası):** Tartışmalarda, kod incelemelerinde (code review) ve metin önerilerinde katkı sunan herkesin projeyi daha iyi hâle getirme niyetiyle hareket ettiğini varsayarız.
- **Tefânî (Ortak Başarıdan Sevinç Duymak):** Bir başkasının eklediği güçlü bir alıntı, daha temiz bir kod parçası veya daha isabetli bir analiz tüm projenin kazanımıdır. Katkıları kişisel bir yarış alanı değil, ortak bir inşa süreci olarak görürüz.
- **Yapıcı Eleştiri:** Eleştirilerimizi kişilere değil, metinlere, fikirlere ve teknik çözümlere yöneltiriz. Bir eksikliği işaret ederken mümkün olduğunca somut bir iyileştirme önerisi de sunarız.
- **Kaynak Doğruluğu:** Felsefi, dini, psikolojik veya edebi her alıntı ve iddia doğrulanabilir olmalıdır. Kaynağı belirsiz, bağlamından koparılmış veya teyit edilmemiş atıflardan kaçınırız.

---

## Nasıl Katkı Sağlayabilirsiniz?

Projeye farklı uzmanlık ve ilgi alanlarından katkı verebilirsiniz:

### 1. Felsefi, Dini ve Edebi Alıntılar Ekleme
- Haset, gıpta, kibir, kıyaslama, kardeşlik veya işbirliği temalarıyla doğrudan ilişkili yeni alıntılar önerebilirsiniz.
- Her alıntı için **yazar/eser adı**, mümkünse **bölüm/sayfa veya sure/ayet numarası** ve projenin bağlamıyla ilişkisini açıklayan kısa bir not eklemeniz beklenir.
- Yeni bir kaynak eklediğinizde ilgili kaydı [KAYNAKCA.md](KAYNAKCA.md) dosyasına da dahil etmeniz bütünlüğü korur.

### 2. Vaka Analizleri (Case Studies)
- Tarihten, edebiyattan, iş dünyasından, akademiden veya modern dijital kültürden (sosyal medya kıyaslamaları, ekip içi yıkıcı rekabet vb.) somut vaka analizleri yazabilirsiniz.
- Analizlerde yalnızca sorunu betimlemekle kalmayıp hasedin mekanizmasını (tetikleyici, bilişsel çarpıtma, sonuç) ve çıkış/iyileşme yolunu da vurgulamanız önerilir.

### 3. Çeviriler ve Dil İyileştirmeleri
- Mevcut içeriklerin İngilizce, Arapça veya diğer dillere çevrilmesine katkıda bulunabilirsiniz.
- Türkçe metinlerdeki imla, noktalama, anlatım akıcılığı ve kavramsal tutarlılık iyileştirmeleri her zaman değerlidir.

### 4. İnteraktif Web Uygulaması Geliştirme
- Arayüz (UI/UX) iyileştirmeleri, mobil uyumluluk ve erişilebilirlik (a11y) geliştirmeleri yapabilirsiniz.
- Yeni interaktif görselleştirmeler, oyun teorisi simülasyonları, öz-değerlendirme araçları veya performans optimizasyonları önerebilirsiniz.
- Hata (bug) bildirimi yaparken hatayı yeniden üretme adımlarını, kullandığınız tarayıcı/cihaz bilgisini ve mümkünse ekran görüntüsünü paylaşmanız çözüm sürecini hızlandırır.

---

## Katkı Süreci (Adım Adım)

1. **Depoyu Fork Edin:** Sağ üstteki *Fork* düğmesiyle depoyu kendi GitHub hesabınıza kopyalayın.
2. **Yerel Ortama Klonlayın:**
   ```bash
   git clone https://github.com/<kullanici-adiniz>/Kotulugun-Koku-Hased.git
   cd Kotulugun-Koku-Hased
   ```
3. **Yeni Bir Dal (Branch) Oluşturun:** Değişikliğinizin türüne uygun açıklayıcı bir dal adı seçin:
   - Yeni içerik veya özellik: `feat/yeni-vaka-analizi`
   - Belge veya kaynakça güncellemesi: `docs/kaynakca-guncelleme`
   - Hata düzeltmesi: `fix/mobil-menu-hizalamasi`
   - Çeviri: `i18n/en-readme`
   ```bash
   git checkout -b feat/aciklayici-dal-adi
   ```
4. **Değişikliklerinizi Yapın ve Kontrol Edin:**
   - Metin katkılarında yazım kurallarını, kaynak doğruluğunu ve Markdown biçimlendirmesini gözden geçirin.
   - Web uygulaması değişikliklerinde uygulamanın hatasız çalıştığından ve mevcut özellikleri bozmadığından emin olun.
5. **Anlamlı Commit Mesajları Yazın:**
   ```bash
   git commit -m "docs: Spinoza ve Kierkegaard kaynakça notları eklendi"
   ```
6. **Pull Request (PR) Açın:**
   - Dalınızı kendi fork'unuza gönderin (`git push origin feat/aciklayici-dal-adi`) ve ana depoya bir Pull Request oluşturun.
   - PR açıklamasında **ne değiştirdiğinizi**, **neden gerekli olduğunu** ve varsa ilgili **Issue numarasını** belirtin.

---

## Issue ve Pull Request İlkeleri

- Büyük bir özellik veya kapsamlı bir içerik değişikliği planlıyorsanız, çalışmaya başlamadan önce bir **Issue** açarak fikrinizi paylaşmanız zaman ve emek tasarrufu sağlar.
- Her Pull Request'in tek bir konuya odaklanması inceleme sürecini kolaylaştırır.
- Üçüncü taraf kaynaklardan yapılan uzun alıntılarda telif haklarına ve adil kullanım sınırlarına özen gösterin.

---

## Lisans

Bu depoya katkı sunarak, katkılarınızın projenin [MIT Lisansı](LICENSE) kapsamında yayınlanacağını kabul etmiş olursunuz.

Ortak hakikati ve iyiliği büyütmeye katkıda bulunduğunuz için teşekkürler!
