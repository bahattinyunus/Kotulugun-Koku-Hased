(() => {
  'use strict';

  /* ========================================================================
     1. DATA — SCENARIOS (MECRA DEĞİŞTİRME SİMÜLATÖRÜ)
     ======================================================================== */
  const SCENARIOS = [
    {
      id: 'terfi',
      num: 'Senaryo 01',
      shortTitle: 'Ekip arkadaşın terfi aldı',
      context: 'İş & Kariyer • Liyakat ve Rekabet',
      situation:
        'Aynı ekipte birlikte çalıştığın, benzer emeği verdiğini düşündüğün arkadaşın yöneticilik pozisyonuna terfi etti ve tebrikleri kabul ediyor.',
      hased: {
        formula: '“Ben dururken ona nasıl verilir?”',
        thought:
          '“Kesin yöneticilerle arası iyi olduğu için seçildi. Asıl yükü ben çektim, onun bu koltukta oturması benim emeğimin çalınması demektir.”',
        damage:
          'Ekip içi güven zedelenir; pasif-agresif tutumlar, kulis faaliyetleri ve iş birliğinde soğuma başlar. Zihin, üretmek yerine kusur aramaya kilitlenir.',
        fallacy:
          'Sıfır toplamlı oyun (zero-sum) yanılgısı ve dünyevi makamın külfetini unutup yalnızca vitrinine odaklanmak.',
        outcome:
          'Hâsid kendi içinde sürekli bir gerilim ve yetersizlik ateşi taşır; arkadaşının terfisi devam ettikçe azabı bitmez (muaccel ceza).'
      },
      gipta: {
        formula: '“Onda var, Allah mübarek etsin; bana da nasip etsin”',
        thought:
          '“Bu makam hem geçici hem de ağır bir sorumluluk. Onun başarısı ekibimizin çıtasını yükseltir; ben de hangi yetkinlikleri geliştirdiğini gözlemleyip kendime pay çıkarabilirim.”',
        source: '22. Mektup & 21. Lem’a (Tefânî)',
        principle:
          'Dünyevi mertebe fânidir; faydası az, zahmeti ve mesuliyeti çoktur. Ortak şirket (tefânî) bilinciyle bakıldığında, ekip arkadaşının yükselmesi kurumun ve senin de gücünü artırır.',
        action:
          'İlk 10 dakika içinde içten bir tebrik mesajı yaz ve “Bu süreçte sana en çok ne katkı sağladı?” diye sorarak kıyaslamayı öğrenmeye dönüştür.',
        outcome:
          'Kalp selameti korunur, ekip içi dostluk derinleşir ve kendi gelişim yolculuğun için somut bir ilham kazanırsın.'
      }
    },
    {
      id: 'takdir',
      num: 'Senaryo 02',
      shortTitle: 'Topluluk üyesi daha çok takdir görüyor',
      context: 'Topluluk & Aidiyet • Enaniyet Testi',
      situation:
        'Gönüllü çalıştığın toplulukta veya projede başka bir üyenin katkıları sürekli övülüyor, senin arka plandaki çaban ise pek fark edilmiyor.',
      hased: {
        formula: '“Gösteriş yapıyor, hak etmediği ilgiyi topluyor”',
        thought:
          '“Zaten hep kendini öne atıyor, reklam peşinde. İnsanlar da bu gösterişe aldanıyor. Ben bu kadar uğraşıyorum ama kimse görmüyor.”',
        damage:
          'Niyet okuma ve riyakârlık ithamı topluluğu içten çürütür; gıybet kapısı aralanır ve ortak hizmet şevki kırılır.',
        fallacy:
          '“Bir tek ekmeğe çok el uzanması” mantığıyla manevi/toplumsal değeri dar bir vitrin yarışına indirgemek.',
        outcome:
          'Kastamonu Lahikası’ndaki uyarı gerçekleşir: Dışarıdan gelen fırtınalara dayanan topluluk, içerideki enaniyet ve kıskançlık yüzünden dağılır.'
      },
      gipta: {
        formula: '“Kardeşimin kemâli benim de iftiharımdır”',
        thought:
          '“Amacımız alkış toplamak değil, ortak hayrın büyümesi. Onun takdir görmesi davamızın güçlendiğini gösterir; benim gizli kalan emeğim ise ihlasımı korur.”',
        source: '20. & 21. Lem’a (İhlas Risalesi)',
        principle:
          'Ortak hizmette birbirinde fani olmak (tefânî) esastır. Bir bedenin gözü elin başarısını kıskanmaz; kardeşinin meziyetiyle kendi meziyeti gibi iftihar eder.',
        action:
          'Topluluk ortamında o kişinin emeğini açıkça takdir eden ilk kişilerden biri ol; kalbinde daralma hissedersen onun için gizlice hayır dua et.',
        outcome:
          'İhlas korunur, toplulukta güven ve uhuvvet iklimi kök salar; herkes kendini güvende hissederek daha yüksek değer üretir.'
      }
    },
    {
      id: 'maddi',
      num: 'Senaryo 03',
      shortTitle: 'Yakın çevrenden biri büyük maddi başarı elde etti',
      context: 'Dünyevi Nimet & Servet • Kader ve Rıza',
      situation:
        'Yakın bir arkadaşın veya akraban kısa sürede büyük bir maddi kazanç, yeni bir ev veya yüksek bir yaşam standardına ulaştı.',
      hased: {
        formula: '“Neden onda var da bende yok?”',
        thought:
          '“Ben yıllardır didiniyorum, yerimde sayıyorum; o nasıl bu kadar kolay kazandı? Hayat gerçekten adil değil.”',
        damage:
          'Kendi elindeki nimetlere karşı körleşme (şükür kaybı), sürekli eksiklik hissi ve yakın ilişkilerde soğuk bir mesafe oluşur.',
        fallacy:
          'Kaderi tenkit ve rahmete itiraz etmek; başkasının nimetini kendi hakkının eksilmesi gibi görmek.',
        outcome:
          '“Kaderi tenkit eden başını örse vurur, kırar.” Elindekinin tadını çıkaramayan ruh, başkasının vitrini yüzünden sürekli azap çeker (Bertrand Russell).'
      },
      gipta: {
        formula: '“Kısmetine razı ol ki rahat edesin”',
        thought:
          '“Her servetin bir koruma zahmeti ve hesabı var. Onun rızkı benim rızkımdan eksilmedi. Allah bereketini artırsın; ben de helal ve dengeli gayretime odaklanayım.”',
        source: '22. Mektup & Mesnevî-i Nuriye (Habbe)',
        principle:
          '“Her şey kader ile takdir edilmiştir; kısmetine razı ol ki rahat edesin.” Dünyevi servet fânidir; geçici bir gölge için kalbin ebedi huzuru feda edilmez.',
        action:
          'Sosyal medya veya vitrin kıyasını durdur; bugün sahip olduğun ve parayla ölçülemeyen 3 nimeti (sağlık, huzur, dostluk) somut olarak yaz.',
        outcome:
          'İç huzur ve kanaat zenginliği güçlenir; dostluklar maddi kıyasın zehrinden arınarak samimiyetini korur.'
      }
    },
    {
      id: 'ilmi',
      num: 'Senaryo 04',
      shortTitle: 'Başkasının ilmi/manevi üretkenliği öne çıkıyor',
      context: 'İlim, Hikmet & Hizmet • Hüsnüzan',
      situation:
        'Aynı alanda çalışan bir arkadaşın nitelikli bir eser, araştırma veya manevi bir hizmet ortaya koyarak geniş kitlelere fayda sağlıyor.',
      hased: {
        formula: '“Aslında o kadar derin değil, sadece popüler oldu”',
        thought:
          '“İçeriği yüzeysel ama iyi pazarlıyor. İnsanlara faydalı olmak için değil, kendini beğendirmek için yapıyor.”',
        damage:
          'Nitelikli üretimi küçümseme kültürü (Kierkegaard’ın “vasatlığa budama” baskısı) yayılır; hakikat arayışı yerini kişisel çekişmeye bırakır.',
        fallacy:
          'Uhrevi ve ilmi değerlerde haset etmek: Ya kendini riyakâr konuma düşürmek ya da karşındakini riyakârlıkla suçlayıp zulmetmek.',
        outcome:
          'Başkasının ışığını söndürmeye çalışmak kendi zihnini karartır; ilim ve hikmetten istifade etme kapısı kapanır.'
      },
      gipta: {
        formula: '“Paylaşıldıkça çoğalan değerde rekabet değil, gıpta olur”',
        thought:
          '“İlim ve hikmet bölündükçe azalan bir pasta değil, paylaşıldıkça büyüyen bir ışıktır. Onun bu çalışması bana da ufuk açıyor; hayırda güzel bir yarışa vesile oluyor.”',
        source: '22. Mektup & 9. / 29. Mektup (Mecra Değiştirme)',
        principle:
          'Uhrevi meziyetlerde ve ilimde haset olamaz. Fıtri yarışma duygusunun yüzünü hayırlı işlerde ve ilimde ileri gidenlere gıpta etmeye çevirmek gerekir.',
        action:
          'Çalışmasından öğrendiğin en az bir güçlü fikri not al, kendisine teşekkür ederek paylaş ve kendi alanında tamamlayıcı bir katkı üret.',
        outcome:
          'Başkasının ışığıyla aydınlanan bir zihin inşa edilir; toplulukta vasatlık değil, yüksek nitelik ve ilmi dayanışma yükselir.'
      }
    }
  ];

  /* ========================================================================
     2. DATA — 8-QUESTION HEALTH ASSESSMENT
     reverse: true  => High agreement (5) indicates Hased risk (scored 6 - val)
     reverse: false => High agreement (5) indicates Tefânî/Gıpta health (scored val)
     ======================================================================== */
  const QUIZ_QUESTIONS = [
    {
      id: 'q1',
      dimension: 'kiyaslama',
      dimLabel: 'Kıyaslama & Fânilik Bilinci',
      text: 'Çevremdeki birinin maddi başarısını veya statüsünü gördüğümde, kendi elimdeki nimetlerin tadını kaçıran bir eksiklik hissine kapılıyorum.',
      reverse: true
    },
    {
      id: 'q2',
      dimension: 'sifir_toplam',
      dimLabel: 'Sıfır Toplamlı Düşünce',
      text: 'Bir ekipte veya toplulukta başkasının öne çıkıp takdir edilmesi, benim değerimin ya da fırsatlarımın azaldığı hissini uyandırıyor.',
      reverse: true
    },
    {
      id: 'q3',
      dimension: 'takdir',
      dimLabel: 'Takdir & Hüsnüzan',
      text: 'Başarılı veya üretken bir insan gördüğümde ilk tepkim, niyetini sorgulamak yerine emeğini takdir etmek ve ondan ne öğrenebileceğime bakmaktır.',
      reverse: false
    },
    {
      id: 'q4',
      dimension: 'tefani',
      dimLabel: 'Topluluk Güveni & Tefânî',
      text: 'Ekip arkadaşımın elde ettiği bir başarıyı, ortak çabamızın ve ekosistemimizin kazanımı olarak görüp içtenlikle kutlayabiliyorum.',
      reverse: false
    },
    {
      id: 'q5',
      dimension: 'kiyaslama',
      dimLabel: 'Kıyaslama & Fânilik Bilinci',
      text: 'Başkalarının sahip olduğu makam, şöhret veya servetin geçici olduğunu ve beraberinde ağır sorumluluklar getirdiğini hatırlayarak iç huzurumu koruyabiliyorum.',
      reverse: false
    },
    {
      id: 'q6',
      dimension: 'takdir',
      dimLabel: 'Takdir & Hüsnüzan',
      text: 'İlim, iyilik veya hizmet alanında öne çıkan kişilerin aslında “gösteriş yaptığını” düşündüğüm anlar sık oluyor.',
      reverse: true
    },
    {
      id: 'q7',
      dimension: 'sifir_toplam',
      dimLabel: 'Sıfır Toplamlı Düşünce',
      text: 'Rekabet halinde olduğum birinin küçük bir aksilik yaşaması, içten içe gizli bir rahatlama duymama sebep olabiliyor.',
      reverse: true
    },
    {
      id: 'q8',
      dimension: 'tefani',
      dimLabel: 'Topluluk Güveni & Tefânî',
      text: 'Kalbimde kıskançlık kıvılcımı hissettiğimde, o kişi hakkında gıybet etmek yerine ona hayır dilemeyi ve duygunun yönünü gıptaya çevirmeyi pratik ediyorum.',
      reverse: false
    }
  ];

  const DIMENSION_META = {
    kiyaslama: {
      title: 'Kıyaslama & Fânilik Bilinci',
      prescriptionTitle: 'Akıbet ve Fânilik Muhasebesi (22. Mektup)',
      prescriptionText:
        'Başkasının vitrinindeki nimetin geçici olduğunu ve koruma zahmetini hatırlayın. Günde 3 dakikanızı kendi elinizdeki nimetlere şükür ve kısmete rıza pratiğine ayırın.'
    },
    sifir_toplam: {
      title: 'Sıfır Toplamlı Düşünce',
      prescriptionTitle: 'Sıfır Toplamlı Yanılgıyı Yıkmak (20. Lem’a)',
      prescriptionText:
        '“Bir tek ekmeğe çok el uzanması” zihniyetinden çıkın. Değer, paylaşılınca azalan sabit bir pasta değildir; başkasının başarısı içinde bulunduğunuz ağın toplam kalitesini büyütür.'
    },
    takdir: {
      title: 'Takdir & Hüsnüzan',
      prescriptionTitle: 'Niyet Okuma Yasağı ve Hüsnüzan (22. Mektup)',
      prescriptionText:
        'Başkasının iyiliğini veya başarısını “reklam/riyakârlık” diye etiketleme refleksini durdurun. Şüphe anında niyeti değil, ortaya çıkan somut faydayı esas alın.'
    },
    tefani: {
      title: 'Topluluk Güveni & Tefânî',
      prescriptionTitle: 'Tefânî ve Hayır Dua Refleksi (21. Lem’a)',
      prescriptionText:
        'Kıskançlık kıvılcımı hissettiğiniz an ilgili kişi için içtenlikle “Allah daha fazlasını versin, mübarek etsin” diyerek nefsin yıkıcı algoritmasını tersine çevirin.'
    }
  };

  /* ========================================================================
     3. DATA — UNIVERSAL THOUGHT QUOTES (22 CURATED QUOTES)
     ======================================================================== */
  const QUOTES = [
    {
      id: 'rn-1',
      category: 'Risale-i Nur',
      author: 'Bediüzzaman Said Nursi',
      work: 'Mektubat — 22. Mektup, 1. Mebhas',
      text: 'Eğer adâvet hasedden gelse o bütün bütün azaptır. Çünkü hased evvela hâsidi ezer, mahveder, yandırır. Mahsud hakkında zararı ya azdır veya yoktur.',
      tags: ['öz-yıkım', 'ateş', 'adâvet']
    },
    {
      id: 'rn-2',
      category: 'Risale-i Nur',
      author: 'Bediüzzaman Said Nursi',
      work: 'Mektubat — 22. Mektup (Hasedin Çaresi)',
      text: 'Hâsid adam, hased ettiği şeylerin âkıbetini düşünsün. Tâ anlasın ki rakibinde olan dünyevî hüsün ve kuvvet ve mertebe ve servet; fânidir, muvakkattır. Faydası az, zahmeti çoktur.',
      tags: ['akıbet', 'fânilik', 'çare']
    },
    {
      id: 'rn-3',
      category: 'Risale-i Nur',
      author: 'Bediüzzaman Said Nursi',
      work: 'Mektubat — 22. Mektup',
      text: 'Âdetâ kaderi tenkit ve rahmete itiraz ediyor. Kaderi tenkit eden, başını örse vurur, kırar. Rahmete itiraz eden, rahmetten mahrum kalır.',
      tags: ['kader', 'rahmet', 'itiraz']
    },
    {
      id: 'rn-4',
      category: 'Risale-i Nur',
      author: 'Bediüzzaman Said Nursi',
      work: 'Lem’alar — 20. Lem’a (İhlas Risalesi)',
      text: 'Kıskançlık ve hasedin sebebi: Bir tek ele bir cemaat elleri uzanması ve bir tek makama çok gözler dikilmesi ve bir tek ekmeğe çok mideler acıkması gibi müzahame ve münakaşa ve rekabetten hased ve kıskançlığa düşerler.',
      tags: ['rekabet', 'ihlas', 'topluluk']
    },
    {
      id: 'rn-5',
      category: 'Risale-i Nur',
      author: 'Bediüzzaman Said Nursi',
      work: 'Mektubat — 9. ve 29. Mektup',
      text: 'Nasihat edenlerin ekserisi; “Fıtratını değiştir, düşmanlık etme, haset etme” diyerek âdeta insanın fıtratını değiştirmek istiyorlar. Halbuki “Bunların yüzlerini hayırlı şeylere çeviriniz, mecrâlarını değiştiriniz” denilse hem tesir eder, hem daire-i ihtiyarlarında bir emr-i teklif olur.',
      tags: ['mecra değiştirme', 'gıpta', 'fıtrat']
    },
    {
      id: 'rn-6',
      category: 'Risale-i Nur',
      author: 'Bediüzzaman Said Nursi',
      work: 'Kastamonu Lahikası & 28. Lem’a',
      text: 'En ziyade korktuğum şey, içinize rekabet ve kıskançlık damarının girmesidir. Hariçten gelen fırtınalar sizi sarsmaz; fakat dâhildeki enaniyet ve haset, en metin kaleleri bile içten yıkar.',
      tags: ['enaniyet', 'topluluk', 'fitne']
    },
    {
      id: 'rn-7',
      category: 'Risale-i Nur',
      author: 'Bediüzzaman Said Nursi',
      work: 'Mesnevî-i Nuriye — Habbe',
      text: 'Her şey kader ile takdir edilmiştir; kısmetine razı ol ki rahat edesin.',
      tags: ['kader', 'rıza', 'huzur']
    },
    {
      id: 'isl-1',
      category: 'İslam Düşüncesi',
      author: 'İmam Gazâlî',
      work: 'İhyâu Ulûmi’d-Dîn',
      text: 'Haset, Allah’ın kulları arasındaki taksimatına itiraz etmek ve O’nun nimet vermesini çirkin görmektir. Hasetçi, başkasına verilen nimetin yok olmasını istemekle kendi kalbini sürekli bir ateşin içinde tutar.',
      tags: ['kader', 'taksimat', 'kalp']
    },
    {
      id: 'isl-2',
      category: 'İslam Düşüncesi',
      author: 'Mevlânâ Celâleddîn-i Rûmî',
      work: 'Mesnevî',
      text: 'Hasetten sakın! Çünkü İblis’i hakikatten uzaklaştıran ve lanete uğratan şey, Âdem’e karşı duyduğu hasetti. Haset, insanın yolunu kesen en büyük eşkıyadır.',
      tags: ['İblis', 'Âdem', 'hakikat']
    },
    {
      id: 'isl-3',
      category: 'İslam Düşüncesi',
      author: 'İbn Hazm',
      work: 'Ahlâk ve Siyer',
      text: 'Haset, diğer kötü huylardan daha rezildir; çünkü diğer kötülüklerin sahibine geçici de olsa bir lezzeti vardır. Hasedin ise ne dünyada ne ahirette sahibine hiçbir zevki yoktur; o sadece sürekli bir keder ve ruh azabıdır.',
      tags: ['keder', 'ruh azabı', 'ahlak']
    },
    {
      id: 'ant-1',
      category: 'Antik Yunan & Roma',
      author: 'Sokrates',
      work: 'Klasik Felsefe Geleneği',
      text: 'Haset, ruhun ülseridir.',
      tags: ['ruh', 'yara', 'öz-yıkım']
    },
    {
      id: 'ant-2',
      category: 'Antik Yunan & Roma',
      author: 'Platon',
      work: 'Philebos',
      text: 'Kıskançlık, dostların başına gelen kötülüklerden duyulan haksız bir sevinçtir.',
      tags: ['dostluk', 'schadenfreude', 'ahlak']
    },
    {
      id: 'ant-3',
      category: 'Antik Yunan & Roma',
      author: 'Aristoteles',
      work: 'Retorik',
      text: 'Haset, bizimle benzer konumda olan insanların sahip olduğu iyi şeylere karşı, sırf onlarda var diye duyduğumuz rahatsız edici bir acıdır; üstelik bunu o şeye sahip olmak için değil, sadece onların elinden gitmesini istediğimiz için duyarız.',
      tags: ['phthonos', 'gıpta', 'acı']
    },
    {
      id: 'ant-4',
      category: 'Antik Yunan & Roma',
      author: 'Seneca',
      work: 'Ahlak Mektupları',
      text: 'Haset, kendi kendini cezalandıran tek günahtır; başkasına zarar vermek isterken önce kendi sahibini zehirler.',
      tags: ['stoacılık', 'peşin ceza', 'zehir']
    },
    {
      id: 'mod-1',
      category: 'Modern Felsefe & Sosyoloji',
      author: 'Francis Bacon',
      work: 'Denemeler — “Haset Üzerine”',
      text: 'Hasetin tatili yoktur; çünkü o, insan zihninde sürekli çalışan ve dışarıdaki her başarıyı kendi yenilgisi sayan sinsi bir kurtçuktur. Öyle ki, toplumsal huzurun bozulduğu her yerde perdenin arkasında mutlaka haset vardır.',
      tags: ['toplumsal huzur', 'başarı', 'zihin']
    },
    {
      id: 'mod-2',
      category: 'Modern Felsefe & Sosyoloji',
      author: 'Baruch Spinoza',
      work: 'Etika',
      text: 'Haset, insanı başkasının mutluluğundan acı duymaya, başkasının felaketinden ise sevinç duymaya iten nefretten başka bir şey değildir.',
      tags: ['nefret', 'mutluluk', 'etika']
    },
    {
      id: 'mod-3',
      category: 'Modern Felsefe & Sosyoloji',
      author: 'Arthur Schopenhauer',
      work: 'Parerga ve Paralipomena',
      text: 'Haset, insan ruhunun en derin ve en amansız kötülüğüdür. İnsanlar başka her şeyi gizleyebilir ama başkasının başarısı karşısındaki o soğuk suskunluklarını ve gizli öfkelerini asla tam olarak gizleyemezler.',
      tags: ['insan doğası', 'suskunluk', 'öfke']
    },
    {
      id: 'mod-4',
      category: 'Modern Felsefe & Sosyoloji',
      author: 'Friedrich Nietzsche',
      work: 'Ahlakın Soykütüğü Üzerine',
      text: 'Hınç (ressentiment) sahibi insan ne dürüsttür ne de saf; onun ruhu gizli geçitlerle doludur. Kendi üretemediği her değeri aşağılayarak eşitlemeye çalışır.',
      tags: ['ressentiment', 'hınç', 'değer']
    },
    {
      id: 'mod-5',
      category: 'Modern Felsefe & Sosyoloji',
      author: 'Søren Kierkegaard',
      work: 'Şimdiki Çağ',
      text: 'Haset, kitle toplumunun en güçlü tutkalıdır. Tutkulu bir çağda insanlar büyük olanı takdir eder; haset dolu bir çağda ise kimsenin kimseden bir baş dahi uzun olmasına izin verilmez, herkes aynı vasatlığa budanır.',
      tags: ['vasatlık', 'kitle toplumu', 'takdir']
    },
    {
      id: 'mod-6',
      category: 'Modern Felsefe & Sosyoloji',
      author: 'René Girard',
      work: 'Mimetik Arzu Kuramı',
      text: 'İnsanlar nesneleri kendi değerleri için değil, başkaları onlara sahip olduğu için arzular. Bu taklitçi arzu kaçınılmaz olarak hasede, haset de kurban etme mekanizmasına ve şiddete dönüşür.',
      tags: ['mimetik arzu', 'şiddet', 'antropoloji']
    },
    {
      id: 'mod-7',
      category: 'Modern Felsefe & Sosyoloji',
      author: 'Bertrand Russell',
      work: 'Mutluluk Yolu',
      text: 'Haset, insanı en çok mutsuz eden nedenlerden biridir. Hasetçi kişi, elindekilerden zevk almak yerine başkasının elindekiler yüzünden acı çeker.',
      tags: ['mutsuzluk', 'huzur', 'kıyas']
    },
    {
      id: 'mod-8',
      category: 'Modern Felsefe & Sosyoloji',
      author: 'Helmut Schoeck',
      work: 'Haset: Bir Toplumsal Davranış Kuramı',
      text: 'Haset, toplumsal ilerlemenin görünmez frenidir. İnsanların yeteneklerini gizlemesine, yenilikten kaçınmasına ve vasatlığa sığınmasına yol açan en ilkel kontrol mekanizmasıdır.',
      tags: ['sosyoloji', 'ilerleme', 'vasatlık']
    },
    {
      id: 'edb-1',
      category: 'Dünya Edebiyatı',
      author: 'William Shakespeare',
      work: 'Othello',
      text: 'Kıskançlıktan sakının efendim! O, beslendiği eti kemirip bitiren yeşil gözlü bir canavardır.',
      tags: ['yeşil gözlü canavar', 'öz-yıkım', 'trajedi']
    },
    {
      id: 'edb-2',
      category: 'Dünya Edebiyatı',
      author: 'Honoré de Balzac',
      work: 'Kuzin Bette',
      text: 'Haset, öfkeden çok daha tehlikelidir; çünkü öfke parlar ve söner, haset ise yıllarca sabırla bekleyen bir zehirdir.',
      tags: ['zehir', 'öfke', 'sabır']
    },
    {
      id: 'edb-3',
      category: 'Dünya Edebiyatı',
      author: 'La Rochefoucauld',
      work: 'Özdeyişler',
      text: 'Haset, kinden daha uzlaşmazdır. Kinin sebebi ortadan kalkınca kin biter; ama haset edilen kişinin üstünlüğü sürdükçe haset asla durmaz.',
      tags: ['kin', 'üstünlük', 'uzlaşmazlık']
    }
  ];

  const QUOTE_CATEGORIES = [
    'Tümü',
    'Risale-i Nur',
    'İslam Düşüncesi',
    'Antik Yunan & Roma',
    'Modern Felsefe & Sosyoloji',
    'Dünya Edebiyatı'
  ];

  /* ========================================================================
     4. DATA — COMMUNITY PROTOCOL CARDS
     ======================================================================== */
  const PROTOCOL_PRINCIPLES = [
    {
      id: 'p1',
      num: 'İLKE 01',
      ref: '21. Lem’a & 21. Söz',
      title: 'Tefânî (Ortak Başarı) Bilinci',
      desc: 'Bir üyenin başarısını diğerinin kaybı olarak gören sıfır toplamlı oyun (zero-sum) yanılgısını yıkın. Ekip arkadaşının yetkinliğini kendi yetkinliğiniz ve ortak şirketin sermayesi gibi sahiplenin.'
    },
    {
      id: 'p2',
      num: 'İLKE 02',
      ref: '22. Mektup',
      title: 'Niyet Okuma ve Riyakârlık Suçlaması Yasağı',
      desc: 'Başkasının üretkenliğini, ibadetini veya iyiliğini “gösteriş / reklam yapıyor” diyerek itibarsızlaştırmayın. Topluluk içi iletişimde hüsnüzan (iyi niyet) esasını kural haline getirin.'
    },
    {
      id: 'p3',
      num: 'İLKE 03',
      ref: '9. & 29. Mektup',
      title: 'Gıpta Kültürü ve Mecra Değiştirme',
      desc: 'Hasedi (“Onda olmasın, bende olsun”) reddedip gıptayı (“Onda var, Allah daha çok versin; bana da nasip etsin”) topluluk normu yapın. Rekabet enerjisini hayır ve ilimde yarışmaya yöneltin.'
    },
    {
      id: 'p4',
      num: 'İLKE 04',
      ref: 'Uhuvvet Pratiği',
      title: 'Hayır Dua Refleksi',
      desc: 'Kalpte kıskançlık belirtisi hissedildiği an, ilgili kişi hakkında konuşmak veya kusur aramak yerine bizzat hayır temennisinde bulunarak nefsin yıkıcı algoritmasını anında tersine çevirin.'
    },
    {
      id: 'p5',
      num: 'İLKE 05',
      ref: 'Mesnevî-i Nuriye',
      title: 'Kısmet ve Liyakat Dengesi',
      desc: '“Kısmetine razı ol ki rahat edesin” düsturuyla bireysel iç huzuru korurken, topluluk içinde şeffaf ve adil bir liyakat sistemi kurarak yapay rekabet ve kulis zeminini ortadan kaldırın.'
    }
  ];

  /* ========================================================================
     5. STATE & HELPERS
     ======================================================================== */
  const state = {
    activeScenarioId: SCENARIOS[0].id,
    practicedScenarios: new Set(),
    simView: 'both',
    activeCategory: 'Tümü',
    searchQuery: '',
    adoptedPrinciples: new Set(),
    lastQuizSummary: ''
  };

  let toastTimer = null;

  function showToast(message) {
    const toast = document.getElementById('toast');
    if (!toast) return;
    toast.textContent = message;
    toast.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.hidden = true;
    }, 2800);
  }

  function normalizeTr(str) {
    return str.toLocaleLowerCase('tr-TR').trim();
  }

  async function copyToClipboard(text, successMsg) {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
      } else {
        const ta = document.createElement('textarea');
        ta.value = text;
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');
        document.body.removeChild(ta);
      }
      showToast(successMsg);
    } catch {
      showToast('Kopyalama sırasında bir hata oluştu.');
    }
  }

  /* ========================================================================
     6. HERO BANNER GRACEFUL FALLBACK & NAVIGATION
     ======================================================================== */
  function initHeroAndNav() {
    const bannerWrap = document.getElementById('hero-banner-wrap');
    const bannerImg = document.getElementById('hero-banner-img');
    const heroQuoteCount = document.getElementById('hero-quote-count');

    if (heroQuoteCount) {
      heroQuoteCount.textContent = String(QUOTES.length);
    }

    if (bannerImg && bannerWrap) {
      const showFallback = () => bannerWrap.classList.add('is-fallback');
      bannerImg.addEventListener('error', showFallback);
      if (bannerImg.complete && bannerImg.naturalWidth === 0) {
        showFallback();
      }
    }

    // Mobile Nav Toggle
    const navToggle = document.getElementById('nav-toggle');
    const primaryNav = document.getElementById('primary-nav');
    if (navToggle && primaryNav) {
      navToggle.addEventListener('click', () => {
        const expanded = navToggle.getAttribute('aria-expanded') === 'true';
        navToggle.setAttribute('aria-expanded', String(!expanded));
        primaryNav.classList.toggle('is-open', !expanded);
      });

      primaryNav.querySelectorAll('.nav-link').forEach((link) => {
        link.addEventListener('click', () => {
          navToggle.setAttribute('aria-expanded', 'false');
          primaryNav.classList.remove('is-open');
        });
      });
    }

    // Active section highlight on scroll
    const sections = ['simulator', 'test', 'alintilar', 'protokol']
      .map((id) => document.getElementById(id))
      .filter(Boolean);
    const navLinks = Array.from(document.querySelectorAll('.primary-nav .nav-link'));

    if ('IntersectionObserver' in window && sections.length) {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              const id = entry.target.id;
              navLinks.forEach((link) => {
                link.classList.toggle('is-active', link.getAttribute('href') === `#${id}`);
              });
            }
          });
        },
        { rootMargin: '-35% 0px -55% 0px' }
      );
      sections.forEach((sec) => observer.observe(sec));
    }
  }

  /* ========================================================================
     7. SECTION 1 — SIMULATOR
     ======================================================================== */
  function renderScenarioTabs() {
    const container = document.getElementById('scenario-tabs');
    if (!container) return;

    container.innerHTML = '';
    SCENARIOS.forEach((sc) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.role = 'tab';
      const isActive = sc.id === state.activeScenarioId;
      btn.className = `scenario-tab${isActive ? ' is-active' : ''}${state.practicedScenarios.has(sc.id) ? ' is-practiced' : ''}`;
      btn.setAttribute('aria-selected', String(isActive));
      btn.dataset.id = sc.id;
      btn.innerHTML = `
        <span class="scenario-tab-num">${sc.num}</span>
        <span class="scenario-tab-title">${sc.shortTitle}</span>
      `;
      btn.addEventListener('click', () => {
        state.activeScenarioId = sc.id;
        renderScenarioTabs();
        renderActiveScenario();
      });
      container.appendChild(btn);
    });
  }

  function renderActiveScenario() {
    const sc = SCENARIOS.find((s) => s.id === state.activeScenarioId) || SCENARIOS[0];

    document.getElementById('sim-context-text').textContent = sc.context;
    document.getElementById('situation-text').textContent = sc.situation;

    // Hased card
    document.getElementById('hased-formula').textContent = sc.hased.formula;
    document.getElementById('hased-thought').textContent = sc.hased.thought;
    document.getElementById('hased-damage').textContent = sc.hased.damage;
    document.getElementById('hased-fallacy').textContent = sc.hased.fallacy;
    document.getElementById('hased-outcome').textContent = sc.hased.outcome;

    // Gıpta card
    document.getElementById('gipta-formula').textContent = sc.gipta.formula;
    document.getElementById('gipta-thought').textContent = sc.gipta.thought;
    document.getElementById('gipta-source').textContent = sc.gipta.source;
    document.getElementById('gipta-principle').textContent = sc.gipta.principle;
    document.getElementById('gipta-action').textContent = sc.gipta.action;
    document.getElementById('gipta-outcome').textContent = sc.gipta.outcome;

    const practicedStatus = document.getElementById('sim-practiced-status');
    practicedStatus.textContent = `${state.practicedScenarios.size} / ${SCENARIOS.length} senaryoda mecra değiştirildi`;

    const shiftBtn = document.getElementById('btn-shift-channel');
    const isPracticed = state.practicedScenarios.has(sc.id);
    shiftBtn.innerHTML = isPracticed
      ? '<span aria-hidden="true">✓</span><span>Bu Senaryoda Mecra Değiştirildi</span>'
      : '<span aria-hidden="true">✦</span><span>Bu Senaryoda Mecrayı Değiştir &amp; Not Et</span>';
  }

  function initSimulator() {
    renderScenarioTabs();
    renderActiveScenario();

    const grid = document.getElementById('comparison-grid');
    const toggleBtns = document.querySelectorAll('.view-toggle .toggle-btn');

    toggleBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const view = btn.dataset.view;
        state.simView = view;
        grid.dataset.view = view;
        toggleBtns.forEach((b) => {
          const active = b.dataset.view === view;
          b.classList.toggle('is-active', active);
          b.setAttribute('aria-pressed', String(active));
        });
      });
    });

    const shiftBtn = document.getElementById('btn-shift-channel');
    const giptaCard = document.getElementById('card-gipta');
    shiftBtn.addEventListener('click', () => {
      state.practicedScenarios.add(state.activeScenarioId);
      renderScenarioTabs();
      renderActiveScenario();

      if (state.simView === 'hased') {
        state.simView = 'both';
        grid.dataset.view = 'both';
        toggleBtns.forEach((b) => {
          const active = b.dataset.view === 'both';
          b.classList.toggle('is-active', active);
          b.setAttribute('aria-pressed', String(active));
        });
      }

      giptaCard.classList.remove('is-pulsed');
      void giptaCard.offsetWidth;
      giptaCard.classList.add('is-pulsed');
      setTimeout(() => giptaCard.classList.remove('is-pulsed'), 1400);

      showToast('Mecra gıpta ve tefânî yönüne çevrildi.');
    });
  }

  /* ========================================================================
     8. SECTION 2 — 8-QUESTION HEALTH ASSESSMENT
     ======================================================================== */
  const LIKERT_CAPS = ['Hiç', 'Nadiren', 'Kararsız', 'Çoğunlukla', 'Tamamen'];

  function renderQuizQuestions() {
    const container = document.getElementById('quiz-questions');
    if (!container) return;

    container.innerHTML = '';
    QUIZ_QUESTIONS.forEach((q, idx) => {
      const fieldset = document.createElement('fieldset');
      fieldset.className = 'quiz-item';
      fieldset.id = `quiz-item-${q.id}`;

      const optionsHtml = [1, 2, 3, 4, 5]
        .map(
          (val) => `
          <div class="likert-option">
            <input type="radio" id="${q.id}-${val}" name="${q.id}" value="${val}">
            <label class="likert-label" for="${q.id}-${val}">
              <span class="likert-val">${val}</span>
              <span class="likert-cap">${LIKERT_CAPS[val - 1]}</span>
            </label>
          </div>
        `
        )
        .join('');

      fieldset.innerHTML = `
        <legend class="sr-only">Soru ${idx + 1}: ${q.text}</legend>
        <div class="quiz-item-head">
          <span class="quiz-num">SORU 0${idx + 1}</span>
          <span class="quiz-dim-tag">${q.dimLabel}</span>
        </div>
        <p class="quiz-text">${q.text}</p>
        <div class="likert-group" role="radiogroup" aria-label="Soru ${idx + 1} puanı">
          ${optionsHtml}
        </div>
      `;

      container.appendChild(fieldset);
    });
  }

  function updateQuizProgress() {
    const form = document.getElementById('health-quiz-form');
    let answered = 0;
    QUIZ_QUESTIONS.forEach((q) => {
      const checked = form.querySelector(`input[name="${q.id}"]:checked`);
      const item = document.getElementById(`quiz-item-${q.id}`);
      if (checked) {
        answered += 1;
        item.classList.add('is-answered');
        item.classList.remove('is-missing');
      } else {
        item.classList.remove('is-answered');
      }
    });

    const pct = Math.round((answered / QUIZ_QUESTIONS.length) * 100);
    document.getElementById('quiz-progress-text').textContent = `${answered} / ${QUIZ_QUESTIONS.length} soru yanıtlandı`;
    document.getElementById('quiz-progress-pct').textContent = `${pct}%`;
    document.getElementById('quiz-progress-fill').style.width = `${pct}%`;
  }

  function evaluateQuiz(e) {
    e.preventDefault();
    const form = document.getElementById('health-quiz-form');
    const validationMsg = document.getElementById('quiz-validation-msg');

    const answers = {};
    let firstMissing = null;

    QUIZ_QUESTIONS.forEach((q) => {
      const checked = form.querySelector(`input[name="${q.id}"]:checked`);
      const item = document.getElementById(`quiz-item-${q.id}`);
      if (!checked) {
        item.classList.add('is-missing');
        if (!firstMissing) firstMissing = item;
      } else {
        item.classList.remove('is-missing');
        answers[q.id] = Number(checked.value);
      }
    });

    if (firstMissing) {
      validationMsg.textContent = 'Lütfen analizi tamamlamadan önce tüm 8 soruyu yanıtlayın.';
      firstMissing.scrollIntoView({ behavior: 'smooth', block: 'center' });
      return;
    }

    validationMsg.textContent = '';

    // Compute normalized scores (0 to 100, where 100 = highest Tefânî / Selamet)
    const dimTotals = { kiyaslama: [], sifir_toplam: [], takdir: [], tefani: [] };
    let totalPoints = 0;
    const minPoints = QUIZ_QUESTIONS.length * 1;
    const maxPoints = QUIZ_QUESTIONS.length * 5;

    QUIZ_QUESTIONS.forEach((q) => {
      const raw = answers[q.id];
      const healthyScore = q.reverse ? 6 - raw : raw;
      totalPoints += healthyScore;
      dimTotals[q.dimension].push(healthyScore);
    });

    const overallPct = Math.round(((totalPoints - minPoints) / (maxPoints - minPoints)) * 100);

    // Dimension percentages
    const dimScores = Object.entries(dimTotals).map(([key, vals]) => {
      const sum = vals.reduce((a, b) => a + b, 0);
      const pct = Math.round(((sum - vals.length) / (vals.length * 4)) * 100);
      return { key, pct, ...DIMENSION_META[key] };
    });

    // Categorize state
    let category;
    if (overallPct >= 75) {
      category = {
        stateClass: 'state-emerald',
        badge: 'Yüksek Selamet',
        title: 'Tefânî ve Selamet İklimi',
        summary:
          'Başkasının başarısını kendi kazanımınız gibi görebilen, gıpta ve hüsnüzan merkezli sağlıklı bir zihinsel iklime sahipsiniz. Bu dengeyi topluluk kültürünü beslemek için aktif bir rehberliğe dönüştürebilirsiniz.'
      };
    } else if (overallPct >= 46) {
      category = {
        stateClass: 'state-amber',
        badge: 'Orta Düzey • Dikkat',
        title: 'Dengeli ama Dikkat Gerektiren Bölge',
        summary:
          'Genel olarak yapıcı bir yaklaşıma sahipsiniz; ancak belirli rekabet veya vitrin kıyaslaması anlarında haset kıvılcımları ve sıfır toplamlı düşünce devreye girebiliyor. Hedefli mecra değiştirme pratikleriyle hızlıca güçlenebilirsiniz.'
      };
    } else {
      category = {
        stateClass: 'state-crimson',
        badge: 'Yüksek Risk • Acil Panzehir',
        title: 'Hased Riski ve Sıfır Toplamlı Gerilim',
        summary:
          'Kıyaslama, niyet okuma veya başkasının başarısından rahatsızlık duyma eğilimi iç huzurunuzu ve ilişkisel güveninizi zorluyor. 22. Mektup’taki fânilik muhasebesi ve hayır dua refleksini hemen günlük pratiğe almak büyük bir ferahlama sağlayacaktır.'
      };
    }

    // Render result UI
    const resultPanel = document.getElementById('quiz-result');
    resultPanel.hidden = false;

    const badgeEl = document.getElementById('result-badge');
    badgeEl.className = `result-badge ${category.stateClass}`;
    badgeEl.textContent = category.badge;

    document.getElementById('result-title').textContent = category.title;
    document.getElementById('result-score-num').textContent = String(overallPct);
    document.getElementById('result-summary').textContent = category.summary;

    const gaugeBar = document.getElementById('result-gauge-bar');
    const gaugeFill = document.getElementById('result-gauge-fill');
    const gaugeMarker = document.getElementById('result-gauge-marker');
    gaugeBar.setAttribute('aria-valuenow', String(overallPct));
    gaugeFill.className = `gauge-fill ${category.stateClass}`;
    gaugeFill.style.width = `${overallPct}%`;
    gaugeMarker.style.left = `${overallPct}%`;

    // Render 4 dimensions
    const dimsGrid = document.getElementById('dimensions-grid');
    dimsGrid.innerHTML = dimScores
      .map((d) => {
        const cls = d.pct >= 75 ? '' : d.pct >= 46 ? 'is-mid' : 'is-low';
        return `
          <div class="dim-card">
            <div class="dim-card-top">
              <span>${d.title}</span>
              <span>${d.pct}%</span>
            </div>
            <div class="dim-bar">
              <div class="dim-bar-fill ${cls}" style="width: ${d.pct}%"></div>
            </div>
          </div>
        `;
      })
      .join('');

    // Pick personalized prescriptions (lowest 2-3 dimensions, or top reinforcement if all high)
    const sortedDims = [...dimScores].sort((a, b) => a.pct - b.pct);
    const targetPrescriptions =
      overallPct >= 85
        ? sortedDims.slice(0, 2)
        : sortedDims.filter((d) => d.pct < 75).slice(0, 3);
    const finalPrescriptions = targetPrescriptions.length ? targetPrescriptions : sortedDims.slice(0, 2);

    const prescList = document.getElementById('prescriptions-list');
    prescList.innerHTML = finalPrescriptions
      .map(
        (p) => `
        <div class="prescription-item">
          <h5>${p.prescriptionTitle}</h5>
          <p>${p.prescriptionText}</p>
        </div>
      `
      )
      .join('');

    // Prepare copyable summary
    state.lastQuizSummary = [
      'Kötülüğün Kökü: Hased — Öz-Değerlendirme Raporu',
      `Selamet Puanı: ${overallPct}/100 (${category.title})`,
      ...dimScores.map((d) => `- ${d.title}: %${d.pct}`),
      'Öncelikli Reçete: ' + finalPrescriptions.map((p) => p.prescriptionTitle).join(' | ')
    ].join('\n');

    resultPanel.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }

  function resetQuiz() {
    const form = document.getElementById('health-quiz-form');
    form.reset();
    document.getElementById('quiz-validation-msg').textContent = '';
    document.getElementById('quiz-result').hidden = true;
    QUIZ_QUESTIONS.forEach((q) => {
      const item = document.getElementById(`quiz-item-${q.id}`);
      item.classList.remove('is-answered', 'is-missing');
    });
    updateQuizProgress();
  }

  function initQuiz() {
    renderQuizQuestions();
    const form = document.getElementById('health-quiz-form');
    form.addEventListener('change', updateQuizProgress);
    form.addEventListener('submit', evaluateQuiz);

    document.getElementById('btn-reset-quiz').addEventListener('click', () => {
      resetQuiz();
      showToast('Test yanıtları temizlendi.');
    });

    document.getElementById('btn-retake-quiz').addEventListener('click', () => {
      resetQuiz();
      document.getElementById('test').scrollIntoView({ behavior: 'smooth' });
    });

    document.getElementById('btn-copy-result').addEventListener('click', () => {
      if (state.lastQuizSummary) {
        copyToClipboard(state.lastQuizSummary, 'Analiz özeti panoya kopyalandı.');
      }
    });
  }

  /* ========================================================================
     9. SECTION 3 — QUOTE EXPLORER
     ======================================================================== */
  function renderCategoryFilters() {
    const container = document.getElementById('category-filters');
    if (!container) return;

    container.innerHTML = '';
    QUOTE_CATEGORIES.forEach((cat) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      const active = cat === state.activeCategory;
      btn.className = `filter-pill${active ? ' is-active' : ''}`;
      btn.setAttribute('aria-pressed', String(active));
      btn.textContent = cat;
      btn.addEventListener('click', () => {
        state.activeCategory = cat;
        renderCategoryFilters();
        renderQuotes();
      });
      container.appendChild(btn);
    });
  }

  function renderQuotes() {
    const grid = document.getElementById('quotes-grid');
    const emptyState = document.getElementById('quotes-empty');
    const countText = document.getElementById('quote-count-text');

    const query = normalizeTr(state.searchQuery);

    const filtered = QUOTES.filter((q) => {
      const matchesCat = state.activeCategory === 'Tümü' || q.category === state.activeCategory;
      if (!matchesCat) return false;
      if (!query) return true;

      const haystack = normalizeTr(
        `${q.author} ${q.work} ${q.text} ${q.category} ${q.tags.join(' ')}`
      );
      return haystack.includes(query);
    });

    countText.textContent = `${filtered.length} / ${QUOTES.length} alıntı gösteriliyor`;

    if (filtered.length === 0) {
      grid.innerHTML = '';
      emptyState.hidden = false;
      return;
    }

    emptyState.hidden = true;
    grid.innerHTML = '';

    filtered.forEach((q) => {
      const card = document.createElement('article');
      card.className = 'quote-card';

      const isRisale = q.category === 'Risale-i Nur';
      const tagsHtml = q.tags.map((t) => `<span class="quote-tag">#${t}</span>`).join('');

      card.innerHTML = `
        <div class="quote-card-top">
          <span class="quote-cat${isRisale ? ' cat-risale' : ''}">${q.category}</span>
          <button type="button" class="quote-copy-btn" aria-label="${q.author} alıntısını kopyala">Kopyala</button>
        </div>
        <blockquote class="quote-card-body">“${q.text}”</blockquote>
        <footer class="quote-card-foot">
          <span class="quote-card-author">${q.author}</span>
          <span class="quote-card-work">${q.work}</span>
          <div class="quote-tags">${tagsHtml}</div>
        </footer>
      `;

      const copyBtn = card.querySelector('.quote-copy-btn');
      copyBtn.addEventListener('click', () => {
        copyToClipboard(`“${q.text}” — ${q.author} (${q.work})`, 'Alıntı panoya kopyalandı.');
      });

      grid.appendChild(card);
    });
  }

  function initQuoteExplorer() {
    renderCategoryFilters();
    renderQuotes();

    const searchInput = document.getElementById('quote-search');
    const clearBtn = document.getElementById('search-clear');
    const resetBtn = document.getElementById('btn-reset-filters');

    searchInput.addEventListener('input', (e) => {
      state.searchQuery = e.target.value;
      clearBtn.hidden = !state.searchQuery;
      renderQuotes();
    });

    clearBtn.addEventListener('click', () => {
      state.searchQuery = '';
      searchInput.value = '';
      clearBtn.hidden = true;
      searchInput.focus();
      renderQuotes();
    });

    resetBtn.addEventListener('click', () => {
      state.activeCategory = 'Tümü';
      state.searchQuery = '';
      searchInput.value = '';
      clearBtn.hidden = true;
      renderCategoryFilters();
      renderQuotes();
    });
  }

  /* ========================================================================
     10. SECTION 4 — COMMUNITY PROTOCOL CARDS
     ======================================================================== */
  function renderProtocolCards() {
    const grid = document.getElementById('protocol-grid');
    if (!grid) return;

    grid.innerHTML = '';
    PROTOCOL_PRINCIPLES.forEach((p) => {
      const adopted = state.adoptedPrinciples.has(p.id);
      const card = document.createElement('article');
      card.className = `protocol-card${adopted ? ' is-adopted' : ''}`;

      card.innerHTML = `
        <div class="protocol-top">
          <span class="protocol-num">${p.num}</span>
          <span class="protocol-ref">${p.ref}</span>
        </div>
        <h3>${p.title}</h3>
        <p>${p.desc}</p>
        <button type="button" class="protocol-pledge-btn" aria-pressed="${adopted}">
          ${adopted ? '✓ Protokolde Benimsendi' : '+ Ekibimde Uygula'}
        </button>
      `;

      const btn = card.querySelector('.protocol-pledge-btn');
      btn.addEventListener('click', () => {
        if (state.adoptedPrinciples.has(p.id)) {
          state.adoptedPrinciples.delete(p.id);
        } else {
          state.adoptedPrinciples.add(p.id);
          showToast(`“${p.title}” ilkesi benimsendi.`);
        }
        renderProtocolCards();
      });

      grid.appendChild(card);
    });
  }

  /* ========================================================================
     11. BOOTSTRAP
     ======================================================================== */
  document.addEventListener('DOMContentLoaded', () => {
    initHeroAndNav();
    initSimulator();
    initQuiz();
    initQuoteExplorer();
    renderProtocolCards();
  });
})();
