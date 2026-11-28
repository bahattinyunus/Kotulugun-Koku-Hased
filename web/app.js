(() => {
  'use strict';

  const STORAGE_KEY = 'kotulugun_koku_hased_v2';

  /* ========================================================================
     1. DATA — SCENARIOS (MECRA DEĞİŞTİRME SİMÜLATÖRÜ — 6 SENARYO)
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
      shortTitle: 'Yakın çevreden biri büyük maddi başarı elde etti',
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
    },
    {
      id: 'sosyal_medya',
      num: 'Senaryo 05',
      shortTitle: 'Sosyal medyada akranlarının parlayan vitrini',
      context: 'Dijital Çağ • Vitrin Asimetrisi',
      situation:
        'LinkedIn ve sosyal medyada aynı dönem mezun olduğun kişilerin yeni iş tekliflerini, ödüllerini ve kusursuz görünen hayat karelerini art arda görüyorsun.',
      hased: {
        formula: '“Herkes uçuyor, bir tek ben geride kaldım”',
        thought:
          '“Bunların yarısı abartı, yarısı çevre ve şans. Herkes kendini pazarlamanın derdinde; benim sakin emeğim hiç değer görmüyor.”',
        damage:
          'Kendi sahne arkanı başkasının en parlak vitriniyle kıyaslamak kronik yetersizlik, dikkat dağınıklığı ve üretim felcine yol açar.',
        fallacy:
          'Algoritmik olarak filtrelenmiş uç başarı örneklerini hayatın genel standardı sanmak (Festinger — Sosyal Karşılaştırma Tuzağı).',
        outcome:
          'Ekranı kapattığında geriye ne huzur ne de motivasyon kalır; başkalarının vitrini kendi gününün bereketini çalar.'
      },
      gipta: {
        formula: '“Gördüğüm sadece vitrin; kendi kulvarımda bereketle ilerliyorum”',
        thought:
          '“Her paylaşımın arkasında görünmeyen yorgunluklar ve imtihanlar var. Allah yollarını açık etsin; ben de ekranı kapatıp kendi bugünkü somut adımıma odaklanayım.”',
        source: 'Sosyal Karşılaştırma Kuramı & 22. Mektup',
        principle:
          'Dijital platformlar kıyaslamayı sürekli yukarı çeker. Kendi nimet envanterini hatırlamak ve ekranı tüketimden üretime çevirmek kalp selametini korur.',
        action:
          'Sende kronik kıyas tetikleyen 3 hesabı sessize al, içten bir hayır temennisi et ve 25 dakika boyunca kendi üretimine odaklan.',
        outcome:
          'Zihinsel berraklık geri kazanılır; başkalarının temposuyla savrulmak yerine kendi yolunda derinleşirsin.'
      }
    },
    {
      id: 'acik_kaynak',
      num: 'Senaryo 06',
      shortTitle: 'Projede başkasının çözümü daha çok ilgi gördü',
      context: 'Yazılım & Açık Kaynak • Pozitif Toplam',
      situation:
        'Bir yazılım ekibinde veya açık kaynak projede senin önerdiğin mimari yerine başka bir geliştiricinin çözümü seçildi ve topluluktan büyük övgü aldı.',
      hased: {
        formula: '“Bakalım ilk hatada ne yapacaklar”',
        thought:
          '“Benim çözümüm çok daha temizdi ama yeterince anlatmadım. Şimdi kod incelemelerinde en küçük açığını bulup ne kadar eksik olduğunu göstereceğim.”',
        damage:
          'Yengeç Sepeti Sendromu devreye girer; PR geciktirme, bilgi saklama ve pasif-agresif eleştirilerle ekibin psikolojik güvenliği çöker.',
        fallacy:
          'Fikirlerin yarışmasını egoların savaşına dönüştürmek; başkasının çözümünün tutmasını kişisel yenilgi saymak.',
        outcome:
          'Negatif toplamlı oyun başlar: Rakibi yavaşlatmaya çalışırken ortak ürün zarar görür ve ekip içi saygınlık erir.'
      },
      gipta: {
        formula: '“Ortak ürün güçlendiyse hepimiz kazandık”',
        thought:
          '“Onun çözümünün hangi noktada daha pratik olduğunu inceleyeyim. Kendi tecrübemle o çözümü kenar durumlarda desteklersem ürün çok daha sağlam olur.”',
        source: 'Oyun Teorisi (Pozitif Toplam) & 21. Lem’a',
        principle:
          'Açık kaynak ve mühendislik bilgisi paylaşıldıkça büyüyen rakipsiz bir değerdir (non-rival good). Hakiki ustalık, tek başına haklı çıkmak değil ortak sistemi yükseltmektir.',
        action:
          'Seçilen çözümü takdir eden yapıcı bir yorum bırak ve gözüne çarpan tek bir iyileştirme önerisini destekleyici bir dille paylaş.',
        outcome:
          'Ekip içinde yüksek güven ve saygınlık inşa edilir; birlikte öğrenme hızı ve ürün kalitesi katlanarak artar.'
      }
    },
    {
      id: 'yapay_zeka',
      num: 'Senaryo 07',
      shortTitle: 'Yapay zekâ araçlarıyla biri çok hızlı üretiyor',
      context: 'Dijital Çağ & Yapay Zekâ • Liyakat ve Anlam',
      situation:
        'Aynı alanda çalıştığın bir kişi, yeni yapay zekâ araçlarını ustalıkla kullanarak senin haftalarca uğraştığın çıktıları saatler içinde üretiyor ve büyük övgü alıyor.',
      hased: {
        formula: '“O gerçek emek değil, makineye yaptırıyor”',
        thought:
          '“Ben yıllarca dirsek çürüttüm, o iki komutla öne geçiyor. Bu tamamen yüzeysel ve sahte bir başarı; yakında ne kadar boş olduğu ortaya çıkar.”',
        damage:
          'Semmelweis Refleksi devreye girer: Yeni yöntemi öğrenmek yerine küçümseyerek kendini çağın dışında bırakırsın ve içten içe öfke biriktirirsin.',
        fallacy:
          'Aracı amaçla karıştırmak; kendi ustalığını geliştirme fırsatı yerine başkasının hızını küçümsemeye odaklanmak.',
        outcome:
          'Hem üretkenlik trenini kaçırırsın hem de değişime direnen, hınç dolu (ressentiment) bir tutum içinde yalnızlaşırsın.'
      },
      gipta: {
        formula: '“Yeni aracı nasıl kullandığını öğrenip kendi derinliğimle birleştireyim”',
        thought:
          '“Teknoloji hız kazandırır ama derinlik, niyet ve ahlaki muhakeme hâlâ insana aittir. Onun hızını kıskanmak yerine iş akışını inceleyip kendi tecrübemle sentezleyebilirim.”',
        source: 'Semmelweis Refleksi Panzehiri & 29. Mektup',
        principle:
          'Mecra değiştirmek, yeni çağın araçlarını inkâr etmek değil; gıpta ile öğrenip hakikat ve fayda üretiminin hizmetine koşmaktır.',
        action:
          'Kişiyi hızı için tebrik et ve “Kullandığın iş akışından bir örneği paylaşabilir misin?” diye sorarak rekabeti ortak öğrenmeye çevir.',
        outcome:
          'Hem teknik yetkinliğin artar hem de değişen dünyada kalp selametinle birlikte öncü konumunu korursun.'
      }
    },
    {
      id: 'aile_kismet',
      num: 'Senaryo 08',
      shortTitle: 'Ailede veya yakın çevrede yaşam yolu kıyaslanıyor',
      context: 'Aile & Sosyal Çevre • Kısmet ve Rıza',
      situation:
        'Aile meclisinde veya yakın arkadaş grubunda başka birinin evliliği, çocuklarının başarısı veya hayat düzeni sürekli övülüyor; ister istemez kendi hayatınla kıyaslama başlıyor.',
      hased: {
        formula: '“Benim ne eksiğim var da hayatım böyle?”',
        thought:
          '“Sürekli onun hayatı örnek gösteriliyor. Zaten her şey onun istediği gibi gidiyor, bana gelince hep imtihan çıkıyor.”',
        damage:
          'Aile içi sıcaklık yerini gizli kırgınlıklara bırakır; elindeki mevcut nimetlerin ve kendi benzersiz yolculuğunun değeri gözden kaybolur.',
        fallacy:
          'Herkesin aynı takvim ve aynı imtihan çizgisinde yürümesi gerektiğini sanmak; kaderin şahsa özel hikmetini unutmak.',
        outcome:
          'Şükür kapısı kapanır, yakınların sevincine ortak olma erdemi (tefânî) yerini soğuk bir uzaklaşmaya bırakır.'
      },
      gipta: {
        formula: '“Herkesin imtihanı ve kısmeti kendine özeldir; Allah bereketini artırsın”',
        thought:
          '“Dışarıdan kusursuz görünen her hayatın kendi gizli yükü vardır. Onların sevinci benim nasibimi azaltmaz; kendi yolculuğumdaki hikmete odaklanayım.”',
        source: '22. Mektup & Mesnevî-i Nuriye',
        principle:
          '“Kısmetine razı ol ki rahat edesin.” İki insanın ömür takvimi ve imtihan soruları aynı değildir; başkasının nimetine dua etmek, kendi kalbine ferahlık çağırır.',
        action:
          'O ortamda övülen kişi için içtenlikle “Maşallah, Allah daim etsin” de ve akşam kendi hayatındaki 3 özel lütfu şükürle hatırla.',
        outcome:
          'Aile ve dostluk bağları kıyasın zehrinden korunur; kendi hayat yolculuğuna huzur ve güvenle devam edersin.'
      }
    }
  ];

  /* ========================================================================
     2. DATA — 90-SECOND EMERGENCY PROTOCOL PHASES
     ======================================================================== */
  const TIMER_TOTAL_SECONDS = 90;
  const TIMER_PHASES = [
    {
      id: 0,
      startElapsed: 0,
      endElapsed: 20,
      rangeLabel: '0–20 sn',
      shortName: 'Fark Et',
      title: '1. Fark Et ve Adını Koy',
      cue: 'Duyguyu bastırma, inkâr etme veya “ben sadece adalet istiyorum” diyerek maskeleme. Göğsündeki daralmayı veya içten gelen eleştiri dürtüsünü sakince yakala ve adını koy.',
      mantra: '“Şu an kalbimde bir haset kıvılcımı belirdi. Bu bir tehlike sinyali; bu duygu ben değilim, sadece şu an gelip geçen bir imtihan.”'
    },
    {
      id: 1,
      startElapsed: 20,
      endElapsed: 45,
      rangeLabel: '20–45 sn',
      shortName: 'Fânilik Muhasebesi',
      title: '2. Fânilik ve Zahmet Muhasebesi Yap',
      cue: 'Gördüğün şeyin yalnızca vitrin olduğunu hatırla. Her makam ve servetin görünmeyen zahmeti, sorumluluğu ve geçiciliği vardır. Ona verilen nimet senin rızkından eksiltilmedi.',
      mantra: '“Gördüğüm sadece vitrin; dünyevî her nimet fânidir, sorumluluğu gerçektir. Rızkı dağıtanın hazinesi sınırsızdır.”'
    },
    {
      id: 2,
      startElapsed: 45,
      endElapsed: 70,
      rangeLabel: '45–70 sn',
      shortName: 'Hayır Dua Et',
      title: '3. Hayır Dua Et (Damarı Kes)',
      cue: 'Nefsin en çok zorlandığı ama kalbi en hızlı ferahlatan adımı at. Mümkünse fısıltıyla sesli olarak o kişi için içtenlikle hayır temennisinde bulun.',
      mantra: '“Allah daha çok versin, mübarek etsin; bana da kendi yolumda hayırlısını ve bereketlisini nasip etsin.”'
    },
    {
      id: 3,
      startElapsed: 70,
      endElapsed: 90,
      rangeLabel: '70–90 sn',
      shortName: 'Gıptaya Çevir',
      title: '4. Gıptaya ve Somut Eyleme Çevir',
      cue: 'Duyguyu pasif bir huzursuzlukta bırakma; öğrenme enerjisine çevir. Samimi bir tebrik planla ve dikkatini başkasının vitrininden kendi bugünkü sorumluluğuna döndür.',
      mantra: '“Bu kişinin başarısından kendi hayatım için öğrenebileceğim tek somut şey nedir? Tebrik et ve kendi kulvarına dön.”'
    }
  ];

  /* ========================================================================
     3. DATA — 8-QUESTION HEALTH ASSESSMENT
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
        'Kıskançlık kıvılcımı hissettiğiniz an ilgili kişi için içtenlikle “Allah daha fazlasını versin, mübarek etsin” diyerek nefsin yıkıcı algoritmasını anında tersine çevirin.'
    }
  };

  /* ========================================================================
     4. DATA — 7-DAY HEART INTEGRITY & GIPTA PROGRAM
     ======================================================================== */
  const PROGRAM_DAYS = [
    {
      day: 1,
      short: 'Tetikleyiciler',
      title: 'Gün 1: Tetikleyicileri Haritalama (Kıyas Aynasını Tanımak)',
      reading: 'Kendi hayatında kıyas duygusunu tetikleyen alanlar (kariyer, akademik başarı, maddi imkân, takdir edilme) üzerine 10 dakika tefekkür et.',
      observation: 'Gün boyunca kendini biriyle kıyasladığın her anı (saat, durum ve içinden geçen ilk cümle) yakala.',
      practice: 'Akşam notlarına bak ve en çok hangi alanda kırılgan olduğunu tek cümleyle yaz: “Ben en çok [alan] konusunda eksik hissettiğimde kıyasa düşüyorum.”',
      prompt: 'Bugün beni en çok hangi durum veya kıyas cümlesi tetikledi?'
    },
    {
      day: 2,
      short: 'Dijital Detoks',
      title: 'Gün 2: Dijital Detoks ve Vitrin Yanılgısı',
      reading: 'Sosyal medyanın “başkasının en parlak anı ile kendi en sıradan anını kıyaslama” mekanizması üzerine kısa bir muhasebe yap.',
      observation: 'Sosyal medyada gezinirken hangi hesapların sende yetersizlik veya sıkışma hissi oluşturduğunu fark et.',
      practice: 'Sende sürekli kıyas üreten en az 5 hesabı sessize al veya takipten çık; gün içinde sosyal medya kullanımını yarıya indir.',
      prompt: 'Hangi dijital alışkanlığı veya hesabı sınırlandırdım, nasıl hissettirdi?'
    },
    {
      day: 3,
      short: 'Dil Muhafazası',
      title: 'Gün 3: Dilin Muhafazası (Gıybet ve “Ama” Orucu)',
      reading: 'Hasedin kalpten dile sıçradığı anlar: küçümseme, kusur arama, alay ve “ama” ile başlayan sahte övgüler (“Çok başarılı ama...”).',
      observation: 'Gün içinde birinin başarısı konuşulduğunda dilinin ucuna gelen ilk eleştirel veya imalı cümleyi yakala.',
      practice: '24 saat boyunca kimsenin arkasından olumsuz konuşmama ve hiçbir başarıya “ama” eklememe orucu tut.',
      prompt: 'Bugün dilimin ucuna gelip de tuttuğum bir eleştiri veya “ama” cümlesi oldu mu?'
    },
    {
      day: 4,
      short: 'Hayır Dua',
      title: 'Gün 4: Hayır Dua ve Gönülden Tebrik Pratiği',
      reading: 'Başkasına dua etmenin insanın kendi kalbindeki darlığı nasıl genişlettiği ve kardeşlik bağını nasıl onardığı üzerine düşün.',
      observation: 'İçten içe mesafeli durduğun veya başarısını görmezden geldiğin bir kişiyi dürüstçe fark et.',
      practice: 'Son zamanlarda güzel bir başarı elde etmiş 2 kişiye (biri özellikle zorlandığın biri olsun) içten bir tebrik mesajı gönder ve akşam onlar için hayır dua et.',
      prompt: 'Kimi tebrik ettim ve hayır dua ederken kalbimde nasıl bir değişim hissettim?'
    },
    {
      day: 5,
      short: 'Şükür Envanteri',
      title: 'Gün 5: Şükür ve Kendi Nimet Envanteri',
      reading: 'Hasedin büyük ölçüde elindekini unutup başkasının elindekine kilitlenmekten doğduğunu hatırla.',
      observation: 'Gün içinde normalleştirdiğin ve fark etmeden sahip olduğun nimetleri (sağlık, zaman, aile, öğrenme imkânı, huzur) gözlemle.',
      practice: 'Bugün sahip olduğun ve parayla satın alınamayacak 10 somut nimeti yaz ve her biri için şükret.',
      prompt: 'Bugün özellikle fark edip şükrettiğim en değerli 3 nimet nedir?'
    },
    {
      day: 6,
      short: 'Gıpta & Ustalık',
      title: 'Gün 6: Gıptayı Ustalığa Dönüştürme',
      reading: 'Haset “onda olmasın” der; gıpta “bende de olsun, nasıl yapmış öğreneyim” der.',
      observation: 'Kendi alanında senden daha ileri gördüğün bir kişinin çalışma disiplinini, alışkanlıklarını veya yöntemini incele.',
      practice: 'O kişiye (veya eserine) yönelip “Bunu nasıl başardın / bana ne tavsiye edersin?” diye sor; öğrendiğin 1 yöntemi bugün uygula.',
      prompt: 'Kimden, hangi somut yöntemi öğrendim ve bugün nasıl uyguladım?'
    },
    {
      day: 7,
      short: 'Tefânî & İyilik',
      title: 'Gün 7: Tefânî ve Gizli İyilik',
      reading: 'Başkasının başarısına görünmeden katkıda bulunmanın (tefânî) egoyu nasıl terbiye ettiğini tefekkür et.',
      observation: 'Çevrende desteğe, kaynağa veya bir bağlantıya ihtiyaç duyan birini fark et.',
      practice: 'Bir arkadaşının işini kolaylaştıracak 1 somut iyilik yap (kaynak paylaş, tavsiye et, emeğini açıkça takdir et) ve hiçbir övgü bekleme.',
      prompt: 'Bu 7 günün sonunda kalbimde ve bakış açımda en belirgin değişim ne oldu?'
    }
  ];

  /* ========================================================================
     5. DATA — UNIVERSAL THOUGHT QUOTES (29 CURATED QUOTES)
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
      work: 'el-Ahlâk ve’s-Siyer',
      text: 'Haset, diğer kötü huylardan daha rezildir; çünkü diğer kötülüklerin sahibine geçici de olsa bir lezzeti vardır. Hasedin ise ne dünyada ne ahirette sahibine hiçbir zevki yoktur; o sadece sürekli bir keder ve ruh azabıdır.',
      tags: ['keder', 'ruh azabı', 'ahlak']
    },
    {
      id: 'isl-4',
      category: 'İslam Düşüncesi',
      author: 'İbn Miskeveyh',
      work: 'Tehzîbü’l-Ahlâk',
      text: 'Erdemli insan, başkasının iyiliğini kendi eksikliği olarak değil, insanlık cevherinin ortak zenginliği olarak görür; haset ise ruhun adalet ölçüsünü kaybetmesidir.',
      tags: ['erdem', 'adalet', 'ahlak']
    },
    {
      id: 'isl-5',
      category: 'İslam Düşüncesi',
      author: 'Fuzûlî',
      work: 'Dîvân & Şikâyetnâme Geleneği',
      text: 'Kıskançlık ve riyakârlığın hüküm sürdüğü meclislerde hakiki cevher gölgelenmek istenir; ancak hasedin gürültüsü geçer, samimi emeğin vakarı baki kalır.',
      tags: ['liyakat', 'vakar', 'edebiyat']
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
      id: 'mod-9',
      category: 'Modern Felsefe & Sosyoloji',
      author: 'Robert Axelrod',
      work: 'İşbirliğinin Evrimi (Oyun Teorisi)',
      text: 'Sürekli tekrarlanan etkileşimlerde en yüksek uzun vadeli kazanç, rakibi yenmeye çalışan kıskanç sıfır toplamlı hamlelerden değil; karşılıklı güvene ve pozitif toplamlı işbirliğine dayanan stratejilerden doğar.',
      tags: ['oyun teorisi', 'işbirliği', 'pozitif toplam']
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
    },
    {
      id: 'edb-4',
      category: 'Dünya Edebiyatı',
      author: 'Fyodor Dostoyevski',
      work: 'Yeraltından Notlar',
      text: 'Sürekli başkalarıyla kıyaslanarak kendi köşesinde bilenmiş bir benlik, en sonunda başkasının başarısını kendi varlığına yöneltilmiş kişisel bir hakaret gibi görmeye başlar.',
      tags: ['yeraltı', 'kıyas', 'hınç']
    },
    {
      id: 'vh-1',
      category: 'Vahiy & Hadis',
      author: 'Kur’an-ı Kerim',
      work: 'Nisâ Suresi, 32',
      text: 'Allah’ın kiminizi kiminize üstün kıldığı şeyleri (haset ederek) temenni etmeyin... Allah’tan O’nun lütfunu isteyin.',
      tags: ['vahiy', 'lütuf', 'gıpta']
    },
    {
      id: 'vh-2',
      category: 'Vahiy & Hadis',
      author: 'Kur’an-ı Kerim',
      work: 'Yusuf Suresi, 92',
      text: 'Bugün size hiçbir kınama yoktur (Lâ tesrîbe aleykümü’l-yevm). Allah sizi bağışlasın. O, merhametlilerin en merhametlisidir.',
      tags: ['Hz. Yusuf', 'af', 'kardeşlik']
    },
    {
      id: 'vh-3',
      category: 'Vahiy & Hadis',
      author: 'Hz. Muhammed (s.a.v.)',
      work: 'Ebû Dâvûd, Edeb, 44; İbn Mâce, Zühd, 22',
      text: 'Hasetten sakının! Çünkü ateşin odunu yiyip bitirdiği gibi, haset de iyilikleri yer bitirir.',
      tags: ['hadis', 'ateş', 'öz-yıkım']
    },
    {
      id: 'vh-4',
      category: 'Vahiy & Hadis',
      author: 'Hz. Muhammed (s.a.v.)',
      work: 'Buhârî, İlim, 15; Müslim, Müsâfirîn, 268',
      text: 'Ancak iki kişiye gıpta edilir: Allah’ın kendisine mal verip de onu hak yolunda harcayan kimse ve Allah’ın kendisine hikmet (ilim) verip de onunla hükmeden ve başkalarına öğreten kimse.',
      tags: ['hadis', 'gıpta', 'ilim']
    },
    {
      id: 'vh-5',
      category: 'Vahiy & Hadis',
      author: 'Hz. Muhammed (s.a.v.)',
      work: 'Buhârî, Edeb, 57; Müslim, Birr, 23',
      text: 'Birbirinize buğzetmeyin, birbirinize haset etmeyin, birbirinize sırt çevirmeyin; ey Allah’ın kulları, kardeş olun!',
      tags: ['hadis', 'uhuvvet', 'kardeşlik']
    },
    {
      id: 'rn-8',
      category: 'Risale-i Nur',
      author: 'Bediüzzaman Said Nursi',
      work: 'Lem’alar — 21. Lem’a (4. Düstur: Tefânî)',
      text: 'Kardeşlerinizin meziyetlerini şahıslarınızda ve faziletlerini kendinizde tasavvur edip, onların şerefleriyle şâkirâne iftihar etmektir. Kardeşler arasında buna “tefânî” denilir.',
      tags: ['tefânî', 'ihlas', 'uhuvvet']
    },
    {
      id: 'rn-9',
      category: 'Risale-i Nur',
      author: 'Bediüzzaman Said Nursi',
      work: 'Lem’alar — 28. Lem’a, 22. Nükte',
      text: 'Haset ve kıskançlıkta öyle bir muaccel (peşin) ceza var ki, o hased, hased edeni yakar.',
      tags: ['muaccel ceza', 'ateş', 'öz-yıkım']
    },
    {
      id: 'isl-6',
      category: 'İslam Düşüncesi',
      author: 'Hz. Ali (r.a.)',
      work: 'Nehcü’l-Belâğa Geleneği',
      text: 'Hasetçinin sağlığına şaşılır! Haset, sahibini öldürmeden bırakmayan bir derttir; haset edenin huzuru, kibirlinin dostu olmaz.',
      tags: ['huzur', 'kibir', 'öz-yıkım']
    },
    {
      id: 'isl-7',
      category: 'İslam Düşüncesi',
      author: 'Hasan-ı Basrî',
      work: 'Klasik Zühd ve Hikmet Geleneği',
      text: 'Hasetçiden daha çok mazluma benzeyen bir zalim görmedim: Sürekli nefes darlığı, bitmeyen keder ve kalbinde sönmeyen bir hüzün taşır.',
      tags: ['keder', 'zalim', 'kalp']
    },
    {
      id: 'isl-8',
      category: 'İslam Düşüncesi',
      author: 'Şeyh Sa’dî Şîrâzî',
      work: 'Gülistan',
      text: 'Hasetçiye acı! Çünkü o zaten kendi gönlünün zindanında mahpustur; senin iyiliğin arttıkça onun zinciri ağırlaşır.',
      tags: ['zindan', 'merhamet', 'tasavvuf']
    },
    {
      id: 'isl-9',
      category: 'İslam Düşüncesi',
      author: 'İbn Haldûn',
      work: 'Mukaddime',
      text: 'Refah ve makam kavgası başladığında ortak dayanışma (asabiyet) çözülür; birbirine omuz verenler, birbirinin önünü kesen rakiplere dönüşür.',
      tags: ['asabiyet', 'medeniyet', 'sosyoloji']
    },
    {
      id: 'ant-5',
      category: 'Antik Yunan & Roma',
      author: 'Demokritos',
      work: 'Fragmanlar',
      text: 'Hasetçi, düşmanına değil, kendi kendine en büyük kötülüğü eder.',
      tags: ['öz-yıkım', 'antik felsefe']
    },
    {
      id: 'ant-6',
      category: 'Antik Yunan & Roma',
      author: 'Epiktetos',
      work: 'Enkheiridion (El Kitabı)',
      text: 'Bir başkasının senden daha çok itibar görmesine veya zengin olmasına üzülme; çünkü o bunları kendi ödediği bedelle aldı. Sen o bedeli ödemediysen neden aynı sonucu bekliyorsun?',
      tags: ['stoacılık', 'bedel', 'huzur']
    },
    {
      id: 'ant-7',
      category: 'Antik Yunan & Roma',
      author: 'Marcus Aurelius',
      work: 'Kendime Düşünceler',
      text: 'Başkalarının ruhunda ne olup bittiğini gözetlemekle kimse mutlu olmamıştır; ama kendi aklının ve kalbinin hareketlerini dikkatle izleyen kişi huzura kavuşur.',
      tags: ['stoacılık', 'öz-muhasebe', 'huzur']
    },
    {
      id: 'ant-8',
      category: 'Antik Yunan & Roma',
      author: 'Plutarkhos',
      work: 'Haset ve Nefret Üzerine',
      text: 'Nefret edilen kişiye acıdığımızda nefret diner; fakat haset, karşısındaki kişi yükseldikçe daha da şiddetlenir.',
      tags: ['nefret', 'üstünlük', 'psikoloji']
    },
    {
      id: 'ant-9',
      category: 'Antik Yunan & Roma',
      author: 'Konfüçyüs',
      work: 'Konuşmalar (Analektler)',
      text: 'Erdemli insan başkasının iyiliğini tamamlar, kötülüğünü değil; küçük insan ise bunun tam tersini yapar.',
      tags: ['erdem', 'dayanışma', 'doğu bilgeliği']
    },
    {
      id: 'mod-10',
      category: 'Modern Felsefe & Sosyoloji',
      author: 'Montesquieu',
      work: 'Kanunların Ruhu',
      text: 'Eğer yalnızca mutlu olmak isteseydik bu kolay olurdu; fakat biz başkalarından daha mutlu olmak istiyoruz ve bu neredeyse imkânsızdır, çünkü başkalarını olduklarından daha mutlu sanırız.',
      tags: ['kıyas', 'vitrin yanılgısı', 'mutluluk']
    },
    {
      id: 'mod-11',
      category: 'Modern Felsefe & Sosyoloji',
      author: 'Immanuel Kant',
      work: 'Ahlak Metafiziği',
      text: 'Haset, başkasının iyiliğini kendi değerimizin küçülmesi gibi görme eğilimidir; insanlık onuruna ve kardeşlik ödevine doğrudan aykırı karanlık bir tutkudur.',
      tags: ['ahlak', 'onur', 'sıfır toplam']
    },
    {
      id: 'mod-12',
      category: 'Modern Felsefe & Sosyoloji',
      author: 'Alexis de Tocqueville',
      work: 'Amerika’da Demokrasi',
      text: 'Eşitsizlikler azaldıkça, geriye kalan en küçük eşitsizlik bile insan ruhuna eskisinden daha ağır gelir; demokratik çağlarda özgürlüğün en sinsi düşmanı haset kaynaklı düzleştirme arzusudur.',
      tags: ['demokrasi', 'siyaset', 'eşitleme']
    },
    {
      id: 'mod-13',
      category: 'Modern Felsefe & Sosyoloji',
      author: 'Adam Smith',
      work: 'Ahlaki Duygular Kuramı',
      text: 'İnsanların servet ve makam peşinde koşmasının büyük kısmı gerçek ihtiyaçtan değil, başkalarının gözünde beğenilme ve kıyaslanma tutkusundan kaynaklanır.',
      tags: ['iktisat', 'statü', 'kıyas']
    },
    {
      id: 'mod-14',
      category: 'Modern Felsefe & Sosyoloji',
      author: 'Thorstein Veblen',
      work: 'Aylak Sınıfın Teorisi',
      text: 'Gösterişçi tüketimin motoru ihtiyaç değil, kıskançlık uyandıran kıyaslamadır (invidious comparison).',
      tags: ['iktisat', 'tüketim', 'kıyas']
    },
    {
      id: 'edb-5',
      category: 'Dünya Edebiyatı',
      author: 'Johann Wolfgang von Goethe',
      work: 'Özdeyişler ve Düşünceler',
      text: 'Başkasının büyük üstünlüğü karşısında tek bir kurtuluş yolu vardır: Sevgi ve takdir.',
      tags: ['takdir', 'sevgi', 'çare']
    },
    {
      id: 'edb-6',
      category: 'Dünya Edebiyatı',
      author: 'Lev Tolstoy',
      work: 'Günlükler & Ahlak Yazıları',
      text: 'Başkasının iyiliğine sevinmeyi öğrenen insan, dünyanın bütün hazinelerine ortak olmuş gibidir.',
      tags: ['tefânî', 'ortak kazanç', 'mutluluk']
    },
    {
      id: 'edb-7',
      category: 'Dünya Edebiyatı',
      author: 'Oscar Wilde',
      work: 'Denemeler & Aforizmalar',
      text: 'Herkes bir dostunun acısına ortak olabilir; ama bir dostunun başarısına içtenlikle sevinebilmek gerçekten asil bir karakter gerektirir.',
      tags: ['dostluk', 'takdir', 'karakter']
    },
    {
      id: 'tr-1',
      category: 'Türk Düşünce & Edebiyatı',
      author: 'Mehmed Âkif Ersoy',
      work: 'Safahat',
      text: 'Girmeden tefrika bir millete düşman giremez; toplu vurdukça yürekler, onu top sindiremez.',
      tags: ['birlik', 'tefrika', 'topluluk']
    },
    {
      id: 'tr-2',
      category: 'Türk Düşünce & Edebiyatı',
      author: 'Cemil Meriç',
      work: 'Bu Ülke & Jurnal Geleneği',
      text: 'Haset, cücelerin devlere duyduğu gizli hayranlığın kine dönüşmüş hâlidir; fikir dünyamızı kurutan en büyük afet, başkasının ışığına tahammülsüzlüktür.',
      tags: ['tefekkür', 'hayranlık', 'tahammülsüzlük']
    },
    {
      id: 'tr-3',
      category: 'Türk Düşünce & Edebiyatı',
      author: 'Nurettin Topçu',
      work: 'Ahlâk Nizamı',
      text: 'Hakiki ahlâk, benliği büyütmek değil, başkasının iyiliğinde ve ortak hakikatte kendi dar benliğini aşabilmektir.',
      tags: ['ahlak', 'tefânî', 'enaniyet']
    },
    {
      id: 'v-10',
      category: 'Vahiy & Hadis',
      author: 'Kur’ân-ı Kerîm',
      work: 'Haşr Suresi, 59/10',
      text: 'Rabbimiz! Bizi ve bizden önce iman etmiş kardeşlerimizi bağışla; kalplerimizde iman edenlere karşı hiçbir kin ve haset (gıll) bırakma!',
      tags: ['dua', 'uhuvvet', 'kalp selameti']
    },
    {
      id: 'v-11',
      category: 'Vahiy & Hadis',
      author: 'Hz. Muhammed (s.a.v.)',
      work: 'Tirmizî, Sıfatü’l-Kıyâme 56',
      text: 'Ümmetime önceki ümmetlerin hastalığı sirayet etti: Haset ve buğz. İşte bu (kardeşliği ve dini) kazıyan usturadır.',
      tags: ['hadis', 'topluluk', 'ustura']
    },
    {
      id: 'is-10',
      category: 'İslam Düşüncesi',
      author: 'Elmalılı Hamdi Yazır',
      work: 'Hak Dini Kur’ân Dili (Felak Tefsiri)',
      text: 'Hasetçinin şerri, hasedi içinde gizli kaldığı sürece değil; "izâ hased" — yani hasedi harekete geçirip gıybet, nazar ve sabotaja dönüştürdüğü anda toplumu yakar.',
      tags: ['tefsir', 'eylem', 'felak']
    },
    {
      id: 'is-11',
      category: 'İslam Düşüncesi',
      author: 'Hâris el-Muhâsibî',
      work: 'er-Riâye li-Hukûkillâh',
      text: 'Nefis, hasedi çoğu zaman "hakikati ve adaleti savunma" maskesiyle örter. Ölçün şu olsun: Aynı hatayı sevdiğin bir yakının yapsaydı da aynı sevinçle mi konuşurdun?',
      tags: ['muhasebe', 'maske', 'ihlas']
    },
    {
      id: 'is-12',
      category: 'İslam Düşüncesi',
      author: 'İmâm-ı Rabbânî',
      work: 'Mektûbât-ı Rabbânî',
      text: 'Bütün kalp hastalıklarının başı enaniyettir; enaniyet kırılmadıkça haset bitmez. Kul kendi aczini bildiği ölçüde kardeşinin kemâliyle sevinir.',
      tags: ['enaniyet', 'tevazu', 'kemal']
    },
    {
      id: 'is-13',
      category: 'İslam Düşüncesi',
      author: 'Şeyh Sadi Şîrâzî',
      work: 'Gülistan',
      text: 'Hasetçi, başkasının nimetine öfkelenerek kendi ömrünü kısaltır; oysa güneşin ışığı, kör olanın itirazıyla sönmez.',
      tags: ['hikmet', 'öz-yıkım', 'ışık']
    },
    {
      id: 'mf-13',
      category: 'Modern Felsefe & Sosyoloji',
      author: 'Baruch Spinoza',
      work: 'Etika (Bölüm III)',
      text: 'Haset, başkasının mutluluğundan keder ve başkasının felaketinden sevinç duymamıza yol açan bizzat nefrettir.',
      tags: ['felsefe', 'duygu', 'nefret']
    },
    {
      id: 'mf-14',
      category: 'Modern Felsefe & Sosyoloji',
      author: 'Arthur Schopenhauer',
      work: 'Parerga ve Paralipomena',
      text: 'İnsanlar arasında hiçbir kusur haset kadar derin ve gizli değildir; üstünlüğe katlanamamak vasatlığın en sadık bekçisidir.',
      tags: ['vasatlık', 'üstünlük', 'gizli']
    },
    {
      id: 'mf-15',
      category: 'Modern Felsefe & Sosyoloji',
      author: 'Bertrand Russell',
      work: 'Mutlu Olma Sanatı',
      text: 'Kıskançlık, mutsuzluğun en güçlü kaynaklarından biridir; elindekinin tadını çıkarmak yerine sürekli başkasının sahip olduklarına bakmaktan doğar.',
      tags: ['mutluluk', 'kıyas', 'kanaat']
    },
    {
      id: 'mf-16',
      category: 'Modern Felsefe & Sosyoloji',
      author: 'Adam Smith',
      work: 'Ahlaki Duygular Kuramı',
      text: 'Adaletli öykünme kişiyi erdemle yükselmeye iterken, haset başkasının ışığını söndürerek eşitlik arar.',
      tags: ['öykünme', 'adalet', 'şıklık']
    },
    {
      id: 'mf-17',
      category: 'Modern Felsefe & Sosyoloji',
      author: 'Byung-Chul Han',
      work: 'Yorgunluk Toplumu & Şeffaflık Toplumu',
      text: 'Dijital vitrin çağı herkesi kendi kendinin rakibine ve sürekli başkasının başarısını izleyen yorgun bir kıyas öznesine dönüştürür.',
      tags: ['dijital çağ', 'vitrin', 'kıyas']
    },
    {
      id: 'mf-18',
      category: 'Modern Felsefe & Sosyoloji',
      author: 'Amy Edmondson',
      work: 'Korkusuz Organizasyon',
      text: 'Bir ekipte başkasının hatasından gizli haz duyulduğu yerde psikolojik güvenlik çöker; öğrenme ancak hüsnüzan ve güvenle yeşerir.',
      tags: ['psikolojik güvenlik', 'ekip', 'öğrenme']
    },
    {
      id: 'de-11',
      category: 'Dünya Edebiyatı',
      author: 'Fyodor Dostoyevski',
      work: 'Yeraltından Notlar',
      text: 'Kibirle beslenen gizli haset, insanı kendi yeraltına hapseder; orada başkalarının başarısına diş bilerken kendi ruhunu kemirir.',
      tags: ['edebiyat', 'kibir', 'yeraltı']
    },
    {
      id: 'de-12',
      category: 'Dünya Edebiyatı',
      author: 'Lev Tolstoy',
      work: 'Anna Karenina & İtiraflarım',
      text: 'Kıyaslama başladığı an sevgi biter; insan ancak kendi yolunu başkasınınkiyle ölçmeyi bıraktığında iç huzura erer.',
      tags: ['sevgi', 'huzur', 'kıyas']
    },
    {
      id: 'gl-1',
      category: 'Vahiy & Hadis',
      author: 'Tevrat (On Emir)',
      work: 'Çıkış 20:17',
      text: 'Komşunun evine, malına ve komşunun sahip olduğu hiçbir şeye tamah etmeyeceksin.',
      tags: ['on emir', 'tamah', 'evrensel']
    },
    {
      id: 'gl-2',
      category: 'Modern Felsefe & Sosyoloji',
      author: 'Lao Tzu',
      work: 'Tao Te Ching (66. Bölüm)',
      text: 'Kimseyle yarışmazsan, dünyada seninle yarışabilecek kimse kalmaz; gösterişi bırakan ruh, hasetten de özgürleşir.',
      tags: ['taoizm', 'uzak doğu', 'yarış']
    },
    {
      id: 'gl-3',
      category: 'Modern Felsefe & Sosyoloji',
      author: 'Konfüçyüs',
      work: 'Konuşmalar (Analects)',
      text: 'Erdemli insan (Junzi) başkalarının iyiliğini gördüğünde sevinir ve onu örnek alır; küçük insan ise başkasının başarısını gölgeleyip uyumsuzluk üretir.',
      tags: ['konfüçyüs', 'erdem', 'uzak doğu']
    },
    {
      id: 'gl-4',
      category: 'Modern Felsefe & Sosyoloji',
      author: 'Budist Hikmet Geleneği',
      work: 'Brahmavihāra • Muditā Öğretisi',
      text: 'Başkasının sevincine ve başarısına hiçbir çıkar gözetmeden saf neşeyle ortak olmak (Muditā), kıskançlık zehrini (Īrṣyā) eriten en yüce zihin disiplinidir.',
      tags: ['mudita', 'budizm', 'ortak sevinç']
    },
    {
      id: 'gl-5',
      category: 'Dünya Edebiyatı',
      author: 'Dante Alighieri',
      work: 'İlahi Komedya (Araf, XIII. Kanto)',
      text: 'Dünyada başkalarının ışığına bakmaya tahammül edemeyen hasetçilerin gözleri, Araf’ta demir tellerle dikilmiştir; çünkü haset kendi körlüğünü kendi örer.',
      tags: ['dante', 'invidia', 'edebiyat']
    },
    {
      id: 'gl-6',
      category: 'Modern Felsefe & Sosyoloji',
      author: 'Aziz Thomas Aquinas',
      work: 'Summa Theologiae (Invidia)',
      text: 'Haset, başkasının iyiliğini kendi üstünlüğünün eksilmesi olarak görüp bundan derin bir keder duymaktır.',
      tags: ['aquinas', 'invidia', 'teoloji']
    },
    {
      id: 'gl-7',
      category: 'Modern Felsefe & Sosyoloji',
      author: 'Aksel Sandemose',
      work: 'Jante Yasası (Janteloven)',
      text: 'Kendini bizden özel sanma, bizden daha zeki veya daha iyi olduğunu düşünme! — Kitle hasedinin bireysel dehayı budayan yazılı olmayan anayasası.',
      tags: ['janteloven', 'iskandinavya', 'vasatlık']
    },
    {
      id: 'gl-8',
      category: 'Modern Felsefe & Sosyoloji',
      author: 'Thorstein Veblen',
      work: 'Aylak Sınıfın Teorisi',
      text: 'İnsanlar çoğu zaman ihtiyaç duydukları için değil, komşularını kıskandırmak ve statü yarışında geri kalmamak için gösterişçi tüketim yapar.',
      tags: ['veblen', 'ekonomi', 'gösteriş']
    },
    {
      id: 'gl-9',
      category: 'Modern Felsefe & Sosyoloji',
      author: 'Alexis de Tocqueville',
      work: 'Amerika’da Demokrasi',
      text: 'Eşitlik arttıkça insanların birbirine olan hasedi de büyür; çünkü büyük uçurumlara katlanan kalp, hemen yanındaki eşitinin bir adım öne geçmesine tahammül edemez.',
      tags: ['tocqueville', 'demokrasi', 'eşitlik']
    },
    {
      id: 'gl-10',
      category: 'Modern Felsefe & Sosyoloji',
      author: 'Hannah Arendt',
      work: 'İnsanlık Durumu & Devrim Üzerine',
      text: 'Kitle toplumunda haset ve gizli hınç siyasallaştığında, ortak kamusal alanı onarmak yerine başarılı olanı cezalandıran yıkıcı bir güce dönüşür.',
      tags: ['arendt', 'siyaset', 'toplum']
    }
  ];

  const QUOTE_CATEGORIES = [
    'Tümü',
    'Favorilerim',
    'Vahiy & Hadis',
    'Risale-i Nur',
    'İslam Düşüncesi',
    'Antik Yunan & Roma',
    'Modern Felsefe & Sosyoloji',
    'Dünya Edebiyatı',
    'Türk Düşünce & Edebiyatı'
  ];

  /* ========================================================================
     6. DATA — COMMUNITY PROTOCOL CARDS (ALL 7 CONSTITUTIONAL ARTICLES)
     ======================================================================== */
  const PROTOCOL_PRINCIPLES = [
    {
      id: 'p1',
      num: 'MADDE 01',
      ref: '21. Lem’a & 21. Söz',
      title: 'Tefânî ve Ortak Başarı Bilinci',
      motto: 'Birimizin yükselişi diğerimizin eksilişi değildir; ekipçe büyümek tekil kazanımlardan üstündür.',
      desc: 'Sıfır toplamlı oyun (zero-sum) yanılgısını yıkın. Başarıları bireysel kahramanlık olarak değil, arka plandaki destek ağıyla birlikte anın ve ekip arkadaşının yetkinliğini ortak sermaye gibi sahiplenin.'
    },
    {
      id: 'p2',
      num: 'MADDE 02',
      ref: '22. Mektup',
      title: 'Niyet Okuma Yasağı ve Hüsnüzan Karinesi',
      motto: 'Söylenmeyen niyetler yargılanmaz; belirsizlik anında en hayırlı yorum esas alınır.',
      desc: 'Başkasının üretkenliğini “gösteriş/reklam” diye itibarsızlaştırmayın. Rahatsızlık duyduğunuzda kanıtsız niyet okumak yerine doğrudan kişiye “Şunu şöyle anladım, kastın bu muydu?” diye sorun.'
    },
    {
      id: 'p3',
      num: 'MADDE 03',
      ref: 'Mesnevî-i Nuriye & Liyakat',
      title: 'Şeffaf Liyakat ve Açık Takdir',
      motto: 'Emeğin görünmediği ve kriterlerin belirsiz olduğu yerde haset büyür.',
      desc: 'Görev dağılımı, yetki devri ve terfi kriterlerini yazılı ve şeffaf hale getirin. Özellikle görünmeyen mutfak emeklerini adıyla ve somut katkısıyla takdir edin.'
    },
    {
      id: 'p4',
      num: 'MADDE 04',
      ref: '9. & 29. Mektup',
      title: 'Gıpta ve Öğrenme Kültürü',
      motto: 'Bizden daha iyi olan kişi rakibimiz değil, öğretmenimizdir.',
      desc: 'Hasedi (“Onda olmasın”) reddedip gıptayı (“Nasıl başardın, biz de nasıl uygulayabiliriz?”) topluluk normu yapın. Rekabet enerjisini hayır ve ilimde yarışmaya yöneltin.'
    },
    {
      id: 'p5',
      num: 'MADDE 05',
      ref: 'Kastamonu Lahikası',
      title: 'Kulis, Gıybet ve İtibar Suikastına Sıfır Tolerans',
      motto: 'Yüzüne söylenemeyen eleştiri, arkadan konuşulduğunda zehre dönüşür.',
      desc: 'Bir üyenin bulunmadığı ortamda imalı küçümseme veya gıybete izin vermeyin. Gıybet başladığında standart sınır cümlesini kurun: “Bu konuyu doğrudan kendisine iletelim.”'
    },
    {
      id: 'p6',
      num: 'MADDE 06',
      ref: 'Pozitif Toplam & Açık Kaynak',
      title: 'Paylaşılan Bilgi ve Yetkinlik İlkesi',
      motto: 'Bilgiyi saklamak güç değil, topluluğa karşı güvensizliktir.',
      desc: 'Notları, yöntemleri ve öğrenimleri ortak alanlarda dokümante edin. “Tek başına vazgeçilmez olmak” değil, “yerine başkasını yetiştirebilmek” gerçek ustalık kabul edilir.'
    },
    {
      id: 'p7',
      num: 'MADDE 07',
      ref: 'Uhuvvet & 48 Saat Kuralı',
      title: 'Kriz Anında Hayırhah Yüzleşme',
      motto: 'Konuşulmayan kırgınlık birikir, biriken kırgınlık hasede ve husumete dönüşür.',
      desc: 'Bir gerilim veya hak ihlali hissedildiğinde meseleyi üçüncü şahıslara yaymadan en geç 48 saat içinde muhatabıyla gözlem ve etki dili kullanarak sakin biçimde yüzleşin.'
    }
  ];

  /* ========================================================================
     7. STATE & PERSISTENCE (localStorage)
     ======================================================================== */
  const state = {
    theme: 'dark',
    activeScenarioId: SCENARIOS[0].id,
    practicedScenarios: new Set(),
    simView: 'both',
    gtStrategy: 'tefani',
    gtRound: 0,
    glossaryCategory: 'Tümü',
    glossaryQuery: '',
    activeCategory: 'Tümü',
    searchQuery: '',
    favoriteQuotes: new Set(),
    adoptedPrinciples: new Set(),
    lastQuizSummary: '',
    lastQuizRecord: null,
    timerCompletedCount: 0,
    timerSoundEnabled: false,
    activeProgramDay: 1,
    completedProgramDays: new Set(),
    programNotes: {},
    teamName: ''
  };

  function loadPersistedState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return;
      const saved = JSON.parse(raw);
      if (Array.isArray(saved.practicedScenarios)) {
        state.practicedScenarios = new Set(saved.practicedScenarios);
      }
      if (Array.isArray(saved.favoriteQuotes)) {
        state.favoriteQuotes = new Set(saved.favoriteQuotes);
      }
      if (Array.isArray(saved.adoptedPrinciples)) {
        state.adoptedPrinciples = new Set(saved.adoptedPrinciples);
      }
      if (Array.isArray(saved.completedProgramDays)) {
        state.completedProgramDays = new Set(saved.completedProgramDays);
      }
      if (saved.programNotes && typeof saved.programNotes === 'object') {
        state.programNotes = saved.programNotes;
      }
      if (saved.lastQuizRecord && typeof saved.lastQuizRecord === 'object') {
        state.lastQuizRecord = saved.lastQuizRecord;
      }
      if (typeof saved.timerCompletedCount === 'number') {
        state.timerCompletedCount = saved.timerCompletedCount;
      }
      if (typeof saved.teamName === 'string') {
        state.teamName = saved.teamName;
      }
      if (saved.theme === 'light' || saved.theme === 'dark') {
        state.theme = saved.theme;
      }
    } catch {
      // Ignore storage errors (e.g. private browsing restrictions)
    }
  }

  function savePersistedState() {
    try {
      const payload = {
        theme: state.theme,
        practicedScenarios: Array.from(state.practicedScenarios),
        favoriteQuotes: Array.from(state.favoriteQuotes),
        adoptedPrinciples: Array.from(state.adoptedPrinciples),
        completedProgramDays: Array.from(state.completedProgramDays),
        programNotes: state.programNotes,
        lastQuizRecord: state.lastQuizRecord,
        timerCompletedCount: state.timerCompletedCount,
        teamName: state.teamName
      };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    } catch {
      // Ignore storage errors
    }
  }

  /* ========================================================================
     8. HELPERS
     ======================================================================== */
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

  function downloadMarkdown(filename, content) {
    const blob = new Blob([content], { type: 'text/markdown;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  function playSoftChime(freq = 528) {
    if (!state.timerSoundEnabled) return;
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;
      const ctx = new AudioCtx();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, ctx.currentTime);
      gain.gain.setValueAtTime(0.001, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.08, ctx.currentTime + 0.04);
      gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.65);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.7);
    } catch {
      // Audio playback blocked or unavailable
    }
  }

  /* ========================================================================
     9. HERO, READING PROGRESS & NAVIGATION
     ======================================================================== */
  function initHeroAndNav() {
    const bannerWrap = document.getElementById('hero-banner-wrap');
    const bannerImg = document.getElementById('hero-banner-img');
    const heroScenarioCount = document.getElementById('hero-scenario-count');
    const heroQuoteCount = document.getElementById('hero-quote-count');
    const heroProtocolCount = document.getElementById('hero-protocol-count');

    if (heroScenarioCount) heroScenarioCount.textContent = String(SCENARIOS.length);
    if (heroQuoteCount) heroQuoteCount.textContent = String(QUOTES.length);
    if (heroProtocolCount) heroProtocolCount.textContent = String(PROTOCOL_PRINCIPLES.length);

    if (bannerImg && bannerWrap) {
      const showFallback = () => bannerWrap.classList.add('is-fallback');
      bannerImg.addEventListener('error', showFallback);
      if (bannerImg.complete && bannerImg.naturalWidth === 0) {
        showFallback();
      }
    }

    // Reading Progress Bar
    const progressEl = document.getElementById('reading-progress');
    if (progressEl) {
      const updateScrollProgress = () => {
        const scrollTop = window.scrollY || document.documentElement.scrollTop;
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const pct = docHeight > 0 ? Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)) : 0;
        progressEl.style.width = `${pct}%`;
      };
      window.addEventListener('scroll', updateScrollProgress, { passive: true });
      updateScrollProgress();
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

    // Theme Toggle (Dark / Light)
    const themeBtn = document.getElementById('btn-theme-toggle');
    const themeIcon = document.getElementById('theme-toggle-icon');
    const applyTheme = (mode) => {
      document.documentElement.setAttribute('data-theme', mode);
      if (themeIcon) themeIcon.textContent = mode === 'light' ? '☾' : '☀';
    };
    applyTheme(state.theme);
    if (themeBtn) {
      themeBtn.addEventListener('click', () => {
        state.theme = state.theme === 'dark' ? 'light' : 'dark';
        applyTheme(state.theme);
        savePersistedState();
        showToast(state.theme === 'light' ? 'Açık parşömen temasına geçildi.' : 'Koyu obsidyen temasına geçildi.');
      });
    }

    // Active section highlight on scroll
    const sections = ['simulator', 'oyun-teorisi', 'yangin-sondurucu', 'test', 'program', 'alintilar', 'sozluk', 'protokol']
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
        { rootMargin: '-30% 0px -60% 0px' }
      );
      sections.forEach((sec) => observer.observe(sec));
    }

    // Clear Local Storage button
    const clearBtn = document.getElementById('btn-clear-storage');
    if (clearBtn) {
      clearBtn.addEventListener('click', () => {
        try {
          localStorage.removeItem(STORAGE_KEY);
        } catch {
          // ignore
        }
        state.practicedScenarios.clear();
        state.favoriteQuotes.clear();
        state.adoptedPrinciples.clear();
        state.completedProgramDays.clear();
        state.programNotes = {};
        state.lastQuizRecord = null;
        state.timerCompletedCount = 0;
        state.teamName = '';
        renderScenarioTabs();
        renderActiveScenario();
        renderLastQuizRecord();
        renderProgram();
        renderCategoryFilters();
        renderQuotes();
        renderProtocolCards();
        updateTimerMeta();
        const teamInput = document.getElementById('team-name-input');
        if (teamInput) teamInput.value = '';
        showToast('Tüm yerel kayıtlar temizlendi.');
      });
    }
  }

  /* ========================================================================
     10. SECTION 1 — SIMULATOR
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

    document.getElementById('hased-formula').textContent = sc.hased.formula;
    document.getElementById('hased-thought').textContent = sc.hased.thought;
    document.getElementById('hased-damage').textContent = sc.hased.damage;
    document.getElementById('hased-fallacy').textContent = sc.hased.fallacy;
    document.getElementById('hased-outcome').textContent = sc.hased.outcome;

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
      savePersistedState();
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
     11. SECTION 2 — 90-SECOND EMERGENCY PROTOCOL TIMER
     ======================================================================== */
  const RING_CIRCUMFERENCE = 2 * Math.PI * 96; // 603.19
  let timerElapsed = 0;
  let timerRunning = false;
  let timerInterval = null;
  let lastPhaseIdx = 0;

  function getPhaseForElapsed(elapsed) {
    for (let i = TIMER_PHASES.length - 1; i >= 0; i -= 1) {
      if (elapsed >= TIMER_PHASES[i].startElapsed) return i;
    }
    return 0;
  }

  function formatSeconds(sec) {
    const s = Math.max(0, Math.ceil(sec));
    const m = Math.floor(s / 60);
    const rem = s % 60;
    return `${String(m).padStart(2, '0')}:${String(rem).padStart(2, '0')}`;
  }

  function updateTimerMeta() {
    const countEl = document.getElementById('timer-completed-count');
    if (countEl) {
      countEl.textContent = `${state.timerCompletedCount} kez tamamlandı`;
    }
  }

  function renderTimerUI() {
    const remaining = Math.max(0, TIMER_TOTAL_SECONDS - timerElapsed);
    const phaseIdx = getPhaseForElapsed(Math.min(timerElapsed, TIMER_TOTAL_SECONDS - 1));
    const phase = TIMER_PHASES[phaseIdx];

    const countdownEl = document.getElementById('timer-countdown');
    const badgeEl = document.getElementById('timer-phase-badge');
    const ringEl = document.getElementById('timer-ring-progress');
    const titleEl = document.getElementById('timer-phase-title');
    const cueEl = document.getElementById('timer-phase-cue');
    const mantraEl = document.getElementById('timer-phase-mantra');
    const startBtn = document.getElementById('btn-timer-start');
    const stepsContainer = document.getElementById('timer-phase-steps');

    if (!countdownEl) return;

    countdownEl.textContent = formatSeconds(remaining);
    badgeEl.textContent =
      timerElapsed >= TIMER_TOTAL_SECONDS
        ? 'Tamamlandı • Kalp Selameti'
        : `Adım ${phaseIdx + 1} / 4 • ${phase.rangeLabel}`;

    const ratio = timerElapsed / TIMER_TOTAL_SECONDS;
    ringEl.style.strokeDashoffset = String(RING_CIRCUMFERENCE * ratio);
    ringEl.classList.toggle('is-calm', phaseIdx >= 2 || timerElapsed >= TIMER_TOTAL_SECONDS);

    titleEl.textContent = phase.title;
    cueEl.textContent = phase.cue;
    mantraEl.textContent = phase.mantra;

    if (timerElapsed >= TIMER_TOTAL_SECONDS) {
      startBtn.innerHTML = '<span>Yeniden Başlat</span>';
    } else if (timerRunning) {
      startBtn.innerHTML = '<span>Duraklat</span>';
    } else if (timerElapsed > 0) {
      startBtn.innerHTML = '<span>Devam Et</span>';
    } else {
      startBtn.innerHTML = '<span>Protokolü Başlat</span>';
    }

    stepsContainer.innerHTML = '';
    TIMER_PHASES.forEach((p, idx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.role = 'tab';
      const isDone = timerElapsed >= p.endElapsed;
      const isActive = idx === phaseIdx && timerElapsed < TIMER_TOTAL_SECONDS;
      btn.className = `timer-step-pill${isActive ? ' is-active' : ''}${isDone ? ' is-done' : ''}`;
      btn.setAttribute('aria-selected', String(isActive));
      btn.innerHTML = `
        <span class="timer-step-time">${isDone ? '✓ ' : ''}${p.rangeLabel}</span>
        <span class="timer-step-name">${p.shortName}</span>
      `;
      btn.addEventListener('click', () => {
        timerElapsed = p.startElapsed;
        lastPhaseIdx = idx;
        renderTimerUI();
      });
      stepsContainer.appendChild(btn);
    });
  }

  function stopTimerInterval() {
    timerRunning = false;
    if (timerInterval) {
      clearInterval(timerInterval);
      timerInterval = null;
    }
  }

  function initEmergencyTimer() {
    renderTimerUI();
    updateTimerMeta();

    const startBtn = document.getElementById('btn-timer-start');
    const nextBtn = document.getElementById('btn-timer-next');
    const resetBtn = document.getElementById('btn-timer-reset');
    const soundBtn = document.getElementById('btn-timer-sound');

    startBtn.addEventListener('click', () => {
      if (timerElapsed >= TIMER_TOTAL_SECONDS) {
        timerElapsed = 0;
        lastPhaseIdx = 0;
      }

      if (timerRunning) {
        stopTimerInterval();
        renderTimerUI();
        return;
      }

      timerRunning = true;
      playSoftChime(440);
      renderTimerUI();

      timerInterval = setInterval(() => {
        timerElapsed += 1;
        const currentPhaseIdx = getPhaseForElapsed(Math.min(timerElapsed, TIMER_TOTAL_SECONDS - 1));
        if (currentPhaseIdx !== lastPhaseIdx && timerElapsed < TIMER_TOTAL_SECONDS) {
          lastPhaseIdx = currentPhaseIdx;
          playSoftChime(528);
        }

        if (timerElapsed >= TIMER_TOTAL_SECONDS) {
          stopTimerInterval();
          state.timerCompletedCount += 1;
          savePersistedState();
          updateTimerMeta();
          playSoftChime(660);
          showToast('90 saniyelik yangın söndürücü tamamlandı. Kalbine selamet!');
        }
        renderTimerUI();
      }, 1000);
    });

    nextBtn.addEventListener('click', () => {
      const currentPhaseIdx = getPhaseForElapsed(Math.min(timerElapsed, TIMER_TOTAL_SECONDS - 1));
      if (currentPhaseIdx < TIMER_PHASES.length - 1) {
        const nextPhase = TIMER_PHASES[currentPhaseIdx + 1];
        timerElapsed = nextPhase.startElapsed;
        lastPhaseIdx = currentPhaseIdx + 1;
        playSoftChime(528);
        renderTimerUI();
      } else {
        stopTimerInterval();
        timerElapsed = TIMER_TOTAL_SECONDS;
        state.timerCompletedCount += 1;
        savePersistedState();
        updateTimerMeta();
        playSoftChime(660);
        renderTimerUI();
        showToast('90 saniyelik protokol tamamlandı.');
      }
    });

    resetBtn.addEventListener('click', () => {
      stopTimerInterval();
      timerElapsed = 0;
      lastPhaseIdx = 0;
      renderTimerUI();
    });

    soundBtn.addEventListener('click', () => {
      state.timerSoundEnabled = !state.timerSoundEnabled;
      soundBtn.setAttribute('aria-pressed', String(state.timerSoundEnabled));
      soundBtn.innerHTML = state.timerSoundEnabled
        ? '<span aria-hidden="true">🔔</span><span>Geçiş Sesi: Açık</span>'
        : '<span aria-hidden="true">🔇</span><span>Geçiş Sesi: Kapalı</span>';
      if (state.timerSoundEnabled) playSoftChime(528);
    });
  }

  /* ========================================================================
     12. SECTION 3 — 8-QUESTION HEALTH ASSESSMENT
     ======================================================================== */
  const LIKERT_CAPS = ['Hiç', 'Nadiren', 'Kararsız', 'Çoğunlukla', 'Tamamen'];

  function renderLastQuizRecord() {
    const el = document.getElementById('quiz-last-record');
    if (!el) return;
    if (!state.lastQuizRecord) {
      el.hidden = true;
      return;
    }
    el.hidden = false;
    el.textContent = `Son kaydınız (${state.lastQuizRecord.date}): ${state.lastQuizRecord.score} / 100 Selamet Puanı — ${state.lastQuizRecord.title}`;
  }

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

    const dimScores = Object.entries(dimTotals).map(([key, vals]) => {
      const sum = vals.reduce((a, b) => a + b, 0);
      const pct = Math.round(((sum - vals.length) / (vals.length * 4)) * 100);
      return { key, pct, ...DIMENSION_META[key] };
    });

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
          'Kıyaslama, niyet okuma veya başkasının başarısından rahatsızlık duyma eğilimi iç huzurunuzu ve ilişkisel güveninizi zorluyor. 22. Mektup’taki fânilik muhasebesi ve 90 saniyelik hayır dua refleksini hemen günlük pratiğe almak büyük bir ferahlama sağlayacaktır.'
      };
    }

    // Save record
    state.lastQuizRecord = {
      score: overallPct,
      title: category.title,
      date: new Date().toLocaleDateString('tr-TR')
    };
    savePersistedState();
    renderLastQuizRecord();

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

    renderRadarChart(dimScores);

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
    renderLastQuizRecord();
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
     13. SECTION 4 — 7-DAY HEART INTEGRITY PROGRAM
     ======================================================================== */
  function buildJournalMarkdown() {
    const completed = state.completedProgramDays.size;
    const lines = [
      '# 7 Günlük Kalp Selameti ve Gıpta Günlüğü',
      '',
      `- **Tarih:** ${new Date().toLocaleDateString('tr-TR')}`,
      `- **Tamamlanan Gün:** ${completed} / ${PROGRAM_DAYS.length}`,
      '',
      '---',
      ''
    ];

    PROGRAM_DAYS.forEach((d) => {
      const isDone = state.completedProgramDays.has(d.day);
      const note = (state.programNotes[d.day] || '').trim();
      lines.push(`## ${isDone ? '[x]' : '[ ]'} ${d.title}`);
      lines.push(`- **Pratik Ödev:** ${d.practice}`);
      lines.push(`- **Muhasebe Notum:** ${note || '_Henüz not girilmedi._'}`);
      lines.push('');
    });

    return lines.join('\n');
  }

  function renderProgram() {
    const nav = document.getElementById('program-days-nav');
    const card = document.getElementById('program-day-card');
    if (!nav || !card) return;

    const completedCount = state.completedProgramDays.size;
    const pct = Math.round((completedCount / PROGRAM_DAYS.length) * 100);
    document.getElementById('program-progress-text').textContent = `${completedCount} / ${PROGRAM_DAYS.length} gün tamamlandı`;
    document.getElementById('program-progress-pct').textContent = `${pct}%`;
    document.getElementById('program-progress-fill').style.width = `${pct}%`;

    nav.innerHTML = '';
    PROGRAM_DAYS.forEach((d) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.role = 'tab';
      const isActive = d.day === state.activeProgramDay;
      const isDone = state.completedProgramDays.has(d.day);
      btn.className = `day-pill${isActive ? ' is-active' : ''}${isDone ? ' is-completed' : ''}`;
      btn.setAttribute('aria-selected', String(isActive));
      btn.innerHTML = `
        <span class="day-pill-num">${isDone ? '✓ ' : ''}GÜN 0${d.day}</span>
        <span class="day-pill-short">${d.short}</span>
      `;
      btn.addEventListener('click', () => {
        state.activeProgramDay = d.day;
        renderProgram();
      });
      nav.appendChild(btn);
    });

    const current = PROGRAM_DAYS.find((d) => d.day === state.activeProgramDay) || PROGRAM_DAYS[0];
    const isCompleted = state.completedProgramDays.has(current.day);
    const savedNote = state.programNotes[current.day] || '';

    card.innerHTML = `
      <div class="program-day-head">
        <div>
          <span class="quiz-num">GÜN 0${current.day} / 07</span>
          <h3 class="program-day-title">${current.title}</h3>
        </div>
        <button type="button" class="btn ${isCompleted ? 'btn-emerald-outline' : 'btn-secondary'} btn-sm" id="btn-toggle-day-done" aria-pressed="${isCompleted}">
          ${isCompleted ? '✓ Gün Tamamlandı' : '+ Günü Tamamla'}
        </button>
      </div>
      <div class="program-tasks-grid">
        <div class="program-task-box">
          <span class="program-task-label">1. Okuma &amp; Tefekkür</span>
          <p>${current.reading}</p>
        </div>
        <div class="program-task-box">
          <span class="program-task-label">2. Gün İçi Gözlem</span>
          <p>${current.observation}</p>
        </div>
        <div class="program-task-box">
          <span class="program-task-label">3. Pratik Ödev</span>
          <p>${current.practice}</p>
        </div>
      </div>
      <div class="program-note-wrap">
        <label for="program-note-field">${current.prompt}</label>
        <textarea id="program-note-field" class="program-note-input" placeholder="Kısa muhasebe notunu buraya yazabilirsin (yalnızca kendi tarayıcında saklanır)..."></textarea>
      </div>
    `;

    const noteField = document.getElementById('program-note-field');
    noteField.value = savedNote;
    noteField.addEventListener('input', (e) => {
      state.programNotes[current.day] = e.target.value;
      savePersistedState();
    });

    document.getElementById('btn-toggle-day-done').addEventListener('click', () => {
      if (state.completedProgramDays.has(current.day)) {
        state.completedProgramDays.delete(current.day);
      } else {
        state.completedProgramDays.add(current.day);
        showToast(`Gün ${current.day} tamamlandı olarak işaretlendi.`);
      }
      savePersistedState();
      renderProgram();
    });
  }

  function initProgram() {
    renderProgram();

    document.getElementById('btn-copy-journal').addEventListener('click', () => {
      copyToClipboard(buildJournalMarkdown(), '7 günlük muhasebe günlüğü panoya kopyalandı.');
    });

    document.getElementById('btn-export-journal').addEventListener('click', () => {
      downloadMarkdown('7-gunluk-kalp-selameti-gunlugu.md', buildJournalMarkdown());
      showToast('Markdown günlüğü indirildi.');
    });
  }

  /* ========================================================================
     14. SECTION 5 — QUOTE EXPLORER & SPOTLIGHT
     ======================================================================== */
  let lastSpotlightId = null;

  function renderSpotlightQuote(random = false) {
    const qEl = document.getElementById('spotlight-quote');
    const aEl = document.getElementById('spotlight-author');
    const wEl = document.getElementById('spotlight-work');
    if (!qEl) return;

    let pool = QUOTES;
    let chosen;
    if (!random) {
      const daySeed = Math.floor(Date.now() / 86400000);
      chosen = pool[daySeed % pool.length];
    } else {
      pool = QUOTES.filter((q) => q.id !== lastSpotlightId);
      chosen = pool[Math.floor(Math.random() * pool.length)];
    }

    lastSpotlightId = chosen.id;
    qEl.textContent = `“${chosen.text}”`;
    aEl.textContent = chosen.author;
    wEl.textContent = chosen.work;
  }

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
      btn.textContent =
        cat === 'Favorilerim' ? `★ Favorilerim (${state.favoriteQuotes.size})` : cat;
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
    const searchInput = document.getElementById('quote-search');
    const clearBtn = document.getElementById('search-clear');

    const query = normalizeTr(state.searchQuery);

    const filtered = QUOTES.filter((q) => {
      if (state.activeCategory === 'Favorilerim') {
        if (!state.favoriteQuotes.has(q.id)) return false;
      } else if (state.activeCategory !== 'Tümü' && q.category !== state.activeCategory) {
        return false;
      }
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
      const isFav = state.favoriteQuotes.has(q.id);
      const tagsHtml = q.tags
        .map((t) => `<button type="button" class="quote-tag" data-tag="${t}">#${t}</button>`)
        .join('');

      card.innerHTML = `
        <div class="quote-card-top">
          <span class="quote-cat${isRisale ? ' cat-risale' : ''}">${q.category}</span>
          <div class="quote-actions-group">
            <button type="button" class="quote-fav-btn${isFav ? ' is-fav' : ''}" aria-pressed="${isFav}" aria-label="${q.author} alıntısını favorilere ekle">
              ${isFav ? '★' : '☆'}
            </button>
            <button type="button" class="quote-copy-btn" aria-label="${q.author} alıntısını kopyala">Kopyala</button>
          </div>
        </div>
        <blockquote class="quote-card-body">“${q.text}”</blockquote>
        <footer class="quote-card-foot">
          <span class="quote-card-author">${q.author}</span>
          <span class="quote-card-work">${q.work}</span>
          <div class="quote-tags">${tagsHtml}</div>
        </footer>
      `;

      card.querySelector('.quote-copy-btn').addEventListener('click', () => {
        copyToClipboard(`“${q.text}” — ${q.author} (${q.work})`, 'Alıntı panoya kopyalandı.');
      });

      card.querySelector('.quote-fav-btn').addEventListener('click', () => {
        if (state.favoriteQuotes.has(q.id)) {
          state.favoriteQuotes.delete(q.id);
        } else {
          state.favoriteQuotes.add(q.id);
          showToast('Alıntı favorilere eklendi.');
        }
        savePersistedState();
        renderCategoryFilters();
        renderQuotes();
      });

      card.querySelectorAll('.quote-tag').forEach((tagBtn) => {
        tagBtn.addEventListener('click', () => {
          state.searchQuery = tagBtn.dataset.tag;
          state.activeCategory = 'Tümü';
          searchInput.value = state.searchQuery;
          clearBtn.hidden = false;
          renderCategoryFilters();
          renderQuotes();
        });
      });

      grid.appendChild(card);
    });
  }

  function initQuoteExplorer() {
    renderSpotlightQuote(false);
    renderCategoryFilters();
    renderQuotes();

    const searchInput = document.getElementById('quote-search');
    const clearBtn = document.getElementById('search-clear');
    const resetBtn = document.getElementById('btn-reset-filters');
    const randomBtn = document.getElementById('btn-random-quote');

    randomBtn.addEventListener('click', () => renderSpotlightQuote(true));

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

    const exportFavBtn = document.getElementById('btn-export-fav-quotes');
    if (exportFavBtn) {
      exportFavBtn.addEventListener('click', () => {
        const favs = QUOTES.filter((q) => state.favoriteQuotes.has(q.id));
        if (!favs.length) {
          showToast('Henüz favori alıntı seçmediniz. Kartlardaki ★ simgesine tıklayın.');
          return;
        }
        const md = [
          '# Favori Tefekkür ve Alıntı Seçkim',
          '',
          `> Toplam ${favs.length} alıntı • Kötülüğün Kökü: Hased`,
          '',
          ...favs.map(
            (q, i) =>
              `### ${i + 1}. ${q.author} — *${q.work}*\n> "${q.text}"\n\n*Kategori:* ${q.category}\n`
          )
        ].join('\n');
        downloadMarkdown('FAVORI-ALINTILARIM.md', md);
        showToast(`${favs.length} favori alıntı Markdown (.md) olarak indirildi.`);
      });
    }
  }

  /* ========================================================================
     15. SECTION 6 — COMMUNITY PROTOCOL CARDS & CHARTER GENERATOR
     ======================================================================== */
  function buildTeamCharterMarkdown() {
    const name = (state.teamName || '').trim() || 'Topluluğumuz / Ekibimiz';
    const selected = PROTOCOL_PRINCIPLES.filter((p) => state.adoptedPrinciples.has(p.id));
    const list = selected.length ? selected : PROTOCOL_PRINCIPLES;

    const lines = [
      `# ${name} — Hüsnüzan ve Tefânî Topluluk Protokolü`,
      '',
      `> **Tarih:** ${new Date().toLocaleDateString('tr-TR')}`,
      '> **Kaynak:** Kötülüğün Kökü: Hased — Açık Kaynak Topluluk Protokolü',
      '',
      `Biz **${name}** üyeleri olarak, aramızda güveni, şeffaf liyakati, gıptayı ve ortak başarı bilincini korumak için aşağıdaki ${list.length} anayasal maddeyi benimsiyoruz:`,
      ''
    ];

    list.forEach((p, idx) => {
      lines.push(`## ${idx + 1}. ${p.title}`);
      lines.push(`> *“${p.motto}”*`);
      lines.push('');
      lines.push(p.desc);
      lines.push('');
    });

    lines.push('---');
    lines.push('**Ortak Taahhüt:** *"Kardeşimin başarısı benim eksikliğim değil, ortak ekosistemimizin ışığıdır."*');

    return lines.join('\n');
  }

  function renderProtocolCards() {
    const grid = document.getElementById('protocol-grid');
    const countPill = document.getElementById('protocol-adopted-count');
    const adoptAllBtn = document.getElementById('btn-adopt-all');
    if (!grid) return;

    if (countPill) {
      countPill.textContent = `${state.adoptedPrinciples.size} / ${PROTOCOL_PRINCIPLES.length} madde seçildi`;
    }
    if (adoptAllBtn) {
      const allSelected = state.adoptedPrinciples.size === PROTOCOL_PRINCIPLES.length;
      adoptAllBtn.textContent = allSelected ? 'Seçimleri Temizle' : 'Tüm 7 Maddeyi Seç';
    }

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
          showToast(`“${p.title}” protokolde benimsendi.`);
        }
        savePersistedState();
        renderProtocolCards();
      });

      grid.appendChild(card);
    });
  }

  function initProtocolSection() {
    renderProtocolCards();

    const teamInput = document.getElementById('team-name-input');
    if (teamInput) {
      teamInput.value = state.teamName;
      teamInput.addEventListener('input', (e) => {
        state.teamName = e.target.value;
        savePersistedState();
      });
    }

    document.getElementById('btn-adopt-all').addEventListener('click', () => {
      if (state.adoptedPrinciples.size === PROTOCOL_PRINCIPLES.length) {
        state.adoptedPrinciples.clear();
      } else {
        PROTOCOL_PRINCIPLES.forEach((p) => state.adoptedPrinciples.add(p.id));
        showToast('Tüm 7 anayasal madde benimsendi.');
      }
      savePersistedState();
      renderProtocolCards();
    });

    document.getElementById('btn-copy-charter').addEventListener('click', () => {
      copyToClipboard(buildTeamCharterMarkdown(), 'Ekip taahhütnamesi Markdown olarak kopyalandı.');
    });

    document.getElementById('btn-download-charter').addEventListener('click', () => {
      downloadMarkdown('HUSNUZAN-TEFANI-PROTOKOLU.md', buildTeamCharterMarkdown());
      showToast('Ekip taahhütnamesi (.md) indirildi.');
    });
  }

  /* ========================================================================
     16. V3 MODULES — GAME THEORY LAB, RADAR CHART & GLOSSARY
     ======================================================================== */
  const GT_STRATEGIES = {
    hased: {
      name: 'Yıkıcı Hased (Yengeç Sepeti)',
      color: '#e05252',
      desc: 'Her turda üyeler rakibini yavaşlatmak için bilgi saklar ve pasif sabotaj yapar. Kısa vadeli ego tatmini uğruna toplam ekosistem hızla küçülür (Negatif Toplam).',
      series: [
        { eco: 100, ind: 25, trust: 70, note: 'Başlangıç dengesi: Ekip potansiyeli yüksek.' },
        { eco: 94, ind: 23, trust: 60, note: 'Tur 1: Bilgi saklama ve imalı eleştiriler başladı.' },
        { eco: 86, ind: 21, trust: 50, note: 'Tur 2: PR ve iş akışlarında kasıtlı gecikmeler arttı.' },
        { eco: 78, ind: 19, trust: 42, note: 'Tur 3: Kulis grupları oluştu, ortak toplantılar verimsizleşti.' },
        { eco: 69, ind: 17, trust: 34, note: 'Tur 4: Yengeç sepeti etkisi — öne çıkan fikirler budandı.' },
        { eco: 61, ind: 15, trust: 27, note: 'Tur 5: En üretken üyeler sessiz istifaya (quiet quitting) geçti.' },
        { eco: 53, ind: 13, trust: 21, note: 'Tur 6: Hatalar gizlenmeye başladı, işlem maliyeti fırladı.' },
        { eco: 46, ind: 11, trust: 16, note: 'Tur 7: Ekip içi soğuk savaş ürün kalitesini vurdu.' },
        { eco: 40, ind: 10, trust: 12, note: 'Tur 8: Yetenek kaybı yaşandı, kritik bilgi kişiyle birlikte gitti.' },
        { eco: 35, ind: 9, trust: 9, note: 'Tur 9: Negatif toplamlı çöküş — herkes kaybetti.' },
        { eco: 30, ind: 7, trust: 6, note: 'Tur 10 Sonuç: İçerideki haset en metin kaleyi içten yıktı.' }
      ]
    },
    rekabet: {
      name: 'Dar Rekabet (Sıfır Toplam)',
      color: '#f6b93b',
      desc: 'Açık sabotaj yoktur ancak herkes başarıyı sabit bir pasta olarak görür. Bilgi yalnızca mecbur kalındıkça paylaşılır; sistem vasatlık platosunda sıkışır.',
      series: [
        { eco: 100, ind: 25, trust: 70, note: 'Başlangıç dengesi: Standart ekip performansı.' },
        { eco: 102, ind: 26, trust: 66, note: 'Tur 1: Bireysel hedefler öne çıktı, iş birliği azaldı.' },
        { eco: 103, ind: 26, trust: 62, note: 'Tur 2: Herkes kendi vitrinine odaklandı.' },
        { eco: 104, ind: 26, trust: 59, note: 'Tur 3: Silolaşma başladı; ekipler arası bilgi akışı yavaşladı.' },
        { eco: 105, ind: 26, trust: 56, note: 'Tur 4: Sıfır toplam algısı yüzünden riskli yeniliklerden kaçınıldı.' },
        { eco: 104, ind: 26, trust: 54, note: 'Tur 5: Aynı hatalar farklı masalarda tekrar edildi.' },
        { eco: 106, ind: 27, trust: 52, note: 'Tur 6: Ortalama çıktı korundu ama sinerji oluşmadı.' },
        { eco: 106, ind: 26, trust: 50, note: 'Tur 7: Seçici sessizlik ve düşük takdir iklimi yerleşti.' },
        { eco: 107, ind: 27, trust: 49, note: 'Tur 8: Vasatlık dengesi (düşük verimli Nash dengesi).' },
        { eco: 108, ind: 27, trust: 48, note: 'Tur 9: Kişisel puanlar sabit, kurumsal sıçrama yok.' },
        { eco: 108, ind: 27, trust: 47, note: 'Tur 10 Sonuç: Hayatta kalındı ama potansiyelin çok altında kalındı.' }
      ]
    },
    tefani: {
      name: 'Tefânî & Gıpta (Pozitif Toplam)',
      color: '#10b981',
      desc: 'Bilgi paylaşıldıkça çoğalır (non-rival good). Her üye arkadaşının başarısını ortak kazanç sayar, açık takdir ve mentorlukla toplam ekosistem katlanır.',
      series: [
        { eco: 100, ind: 25, trust: 70, note: 'Başlangıç dengesi: Ortak vizyon etrafında toplanıldı.' },
        { eco: 112, ind: 28, trust: 75, note: 'Tur 1: İlk açık takdir ve yöntem paylaşımı yapıldı.' },
        { eco: 126, ind: 32, trust: 80, note: 'Tur 2: Kıdemli üyeler mentorlukla gençleri hızla yükseltti.' },
        { eco: 143, ind: 36, trust: 84, note: 'Tur 3: Psikolojik güvenlik arttı; hatalar erkenden çözüldü.' },
        { eco: 162, ind: 41, trust: 88, note: 'Tur 4: Gıpta kültürü — iyi pratikler tüm ekibe yayıldı.' },
        { eco: 184, ind: 46, trust: 91, note: 'Tur 5: Savunma ve kulis maliyeti sıfırlandı, enerji üretime aktı.' },
        { eco: 208, ind: 52, trust: 93, note: 'Tur 6: Ağ etkisi (network effect) ile yenilik hızı katlandı.' },
        { eco: 235, ind: 59, trust: 95, note: 'Tur 7: Ekip dışarıdan da en nitelikli yetenekleri çekti.' },
        { eco: 264, ind: 66, trust: 97, note: 'Tur 8: Ortak şahs-ı manevi — herkes birbirinin ışığıyla büyüdü.' },
        { eco: 295, ind: 74, trust: 98, note: 'Tur 9: Pozitif toplamlı bileşik büyüme zirveye yaklaştı.' },
        { eco: 330, ind: 83, trust: 99, note: 'Tur 10 Sonuç: Ekosistem 3.3x büyüdü; bireysel kazanç da en yüksek seviyede!' }
      ]
    }
  };

  function renderGameTheoryChart() {
    const svg = document.getElementById('gt-chart-svg');
    if (!svg) return;

    const W = 600;
    const H = 240;
    const padL = 44;
    const padR = 20;
    const padT = 18;
    const padB = 30;
    const innerW = W - padL - padR;
    const innerH = H - padT - padB;
    const maxY = 340;

    const xFor = (r) => padL + (r / 10) * innerW;
    const yFor = (v) => padT + innerH - (v / maxY) * innerH;

    let gridLines = '';
    [0, 100, 200, 300].forEach((val) => {
      const y = yFor(val);
      gridLines += `<line x1="${padL}" y1="${y}" x2="${W - padR}" y2="${y}" stroke="rgba(168,177,196,0.16)" stroke-dasharray="4 4"/>`;
      gridLines += `<text x="${padL - 8}" y="${y + 4}" text-anchor="end" fill="#768096" font-size="11">${val}</text>`;
    });

    let xLabels = '';
    for (let r = 0; r <= 10; r += 2) {
      xLabels += `<text x="${xFor(r)}" y="${H - 8}" text-anchor="middle" fill="#768096" font-size="11">T${r}</text>`;
    }

    const drawPath = (key) => {
      const strat = GT_STRATEGIES[key];
      const isSelected = key === state.gtStrategy;
      const limit = isSelected ? state.gtRound : Math.max(state.gtRound, 10);
      const pts = strat.series
        .slice(0, limit + 1)
        .map((pt, i) => `${xFor(i).toFixed(1)},${yFor(pt.eco).toFixed(1)}`)
        .join(' ');
      const last = strat.series[Math.min(limit, 10)];
      const opacity = isSelected ? '1' : '0.32';
      const strokeW = isSelected ? '3.2' : '1.8';
      return `
        <polyline fill="none" stroke="${strat.color}" stroke-width="${strokeW}" stroke-opacity="${opacity}" stroke-linecap="round" stroke-linejoin="round" points="${pts}" />
        <circle cx="${xFor(Math.min(limit, 10)).toFixed(1)}" cy="${yFor(last.eco).toFixed(1)}" r="${isSelected ? 5 : 3}" fill="${strat.color}" fill-opacity="${opacity}" />
      `;
    };

    svg.innerHTML = gridLines + xLabels + drawPath('hased') + drawPath('rekabet') + drawPath('tefani');
  }

  function renderGameTheoryUI() {
    const strat = GT_STRATEGIES[state.gtStrategy];
    const current = strat.series[state.gtRound];

    document.getElementById('gt-round-badge').textContent = `${state.gtRound} / 10`;
    document.getElementById('gt-ecosystem-val').textContent = String(current.eco);
    document.getElementById('gt-individual-val').textContent = String(current.ind);
    document.getElementById('gt-trust-val').textContent = `%${current.trust}`;
    document.getElementById('gt-strategy-desc').textContent = strat.desc;

    const logList = document.getElementById('gt-log-list');
    logList.innerHTML = '';
    for (let r = state.gtRound; r >= 0; r -= 1) {
      const item = strat.series[r];
      const li = document.createElement('li');
      li.innerHTML = `<strong>T${r} (Ekosistem: ${item.eco}, Güven: %${item.trust}):</strong> ${item.note}`;
      logList.appendChild(li);
    }

    document.querySelectorAll('#gt-strategy-tabs .gt-strat-btn').forEach((btn) => {
      const active = btn.dataset.strategy === state.gtStrategy;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-selected', String(active));
    });

    renderGameTheoryChart();
  }

  function initGameTheoryLab() {
    if (!document.getElementById('gt-chart-svg')) return;
    renderGameTheoryUI();

    document.querySelectorAll('#gt-strategy-tabs .gt-strat-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.gtStrategy = btn.dataset.strategy;
        renderGameTheoryUI();
      });
    });

    document.getElementById('btn-gt-step').addEventListener('click', () => {
      if (state.gtRound < 10) {
        state.gtRound += 1;
        renderGameTheoryUI();
      } else {
        showToast('10. tura ulaşıldı. Farklı bir strateji seçebilir veya sıfırlayabilirsiniz.');
      }
    });

    document.getElementById('btn-gt-run-all').addEventListener('click', () => {
      state.gtRound = 10;
      renderGameTheoryUI();
      showToast(`${GT_STRATEGIES[state.gtStrategy].name} için 10 tur simüle edildi.`);
    });

    document.getElementById('btn-gt-reset').addEventListener('click', () => {
      state.gtRound = 0;
      renderGameTheoryUI();
    });
  }

  function renderRadarChart(dimScores) {
    const svg = document.getElementById('result-radar-svg');
    if (!svg || dimScores.length < 4) return;

    const cx = 130;
    const cy = 120;
    const maxR = 78;
    const angles = [-Math.PI / 2, 0, Math.PI / 2, Math.PI]; // Top, Right, Bottom, Left
    const labels = ['Kıyaslama', 'Sıfır Toplam', 'Takdir', 'Tefânî'];

    const pt = (angle, ratio) => [
      cx + Math.cos(angle) * maxR * ratio,
      cy + Math.sin(angle) * maxR * ratio
    ];

    let rings = '';
    [0.25, 0.5, 0.75, 1].forEach((r) => {
      const poly = angles.map((a) => pt(a, r).map((v) => v.toFixed(1)).join(',')).join(' ');
      rings += `<polygon points="${poly}" fill="none" stroke="rgba(168,177,196,0.22)" stroke-width="1"/>`;
    });

    let axes = '';
    angles.forEach((a, idx) => {
      const [x, y] = pt(a, 1);
      const [lx, ly] = pt(a, 1.24);
      axes += `<line x1="${cx}" y1="${cy}" x2="${x.toFixed(1)}" y2="${y.toFixed(1)}" stroke="rgba(168,177,196,0.2)"/>`;
      axes += `<text x="${lx.toFixed(1)}" y="${(ly + 4).toFixed(1)}" text-anchor="middle" fill="#a8b1c4" font-size="11" font-weight="600">${labels[idx]}</text>`;
    });

    const dataPts = dimScores.slice(0, 4).map((d, idx) => pt(angles[idx], Math.max(0.08, d.pct / 100)));
    const dataPoly = dataPts.map((p) => p.map((v) => v.toFixed(1)).join(',')).join(' ');
    const dots = dataPts
      .map(([x, y]) => `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="4.5" fill="#10b981" stroke="#0b0d12" stroke-width="1.5"/>`)
      .join('');

    svg.innerHTML = `
      ${rings}
      ${axes}
      <polygon points="${dataPoly}" fill="rgba(16, 185, 129, 0.25)" stroke="#10b981" stroke-width="2.2"/>
      ${dots}
    `;
  }

  const GLOSSARY_TERMS = [
    { term: 'Hased', cat: 'Risale-i Nur & İslam', origin: '22. Mektup • Arapça (h-s-d)', def: 'Başkasındaki nimetin veya başarının ondan gitmesini (zevalini) istemek; hem öz-yıkım hem de ilahi taksimata itiraz barındırır.' },
    { term: 'Gıpta', cat: 'Risale-i Nur & İslam', origin: '9. & 29. Mektup', def: 'Başkasındaki nimetin onda kalmasını dileyerek benzerinin veya daha hayırlısının kendisine de nasip olmasını arzu etmek.' },
    { term: 'Tefânî', cat: 'Risale-i Nur & İslam', origin: '21. Lem’a (İhlas Risalesi)', def: 'Ortak bir gaye etrafında bireysel egoyu geri plana çekip kardeşinin meziyeti ve başarısıyla kendi başarısı gibi iftihar etmek.' },
    { term: 'Şahs-ı Manevi', cat: 'Risale-i Nur & İslam', origin: '21. Lem’a & Lahikalar', def: 'Tekil çabaların ötesinde, ortak niyet, güven ve dayanışmayla oluşan kolektif manevi kişilik ve kurumsal sinerji.' },
    { term: 'Hüsnüzan', cat: 'Risale-i Nur & İslam', origin: '22. Mektup • İslam Ahlakı', def: 'Somut bir delil olmadıkça muhatabın söz ve eylemini en hayırlı niyete yormak; niyet okuma yasağının temeli.' },
    { term: 'Muaccel Ceza', cat: 'Risale-i Nur & İslam', origin: '28. Lem’a, 22. Nükte', def: 'Hasedin dünyada peşin olarak verdiği azap: Hâsid, kıskandığı sürece kendi kalbini yakar; mahsudun zararı ise azdır veya yoktur.' },
    { term: 'Mecra Değiştirme', cat: 'Risale-i Nur & İslam', origin: '9. & 29. Mektup', def: 'Fıtrattaki rekabet damarını kökten yok etmeye çalışmak yerine yönünü yıkıcı hasetten hayırlı yarışa (gıptaya) çevirmek.' },
    { term: 'Phthonos', cat: 'Felsefe & Sosyoloji', origin: 'Aristoteles (Retorik) • Platon', def: 'Antik Yunancada yıkıcı haset: Benzer konumdaki birinin iyiliğinden sırf onda var diye acı duymak ve elinden gitmesini istemek.' },
    { term: 'Zêlos', cat: 'Felsefe & Sosyoloji', origin: 'Aristoteles (Retorik)', def: 'Antik Yunancada soylu öykünme (gıpta): Başkasının erdemini ve başarısını kendini geliştirmek için harekete geçirici ilham saymak.' },
    { term: 'Ressentiment', cat: 'Felsefe & Sosyoloji', origin: 'Friedrich Nietzsche', def: 'Güçsüzlük ve yetersizlikten doğan bastırılmış hıncın, kendi üretemediği yüksek değerleri aşağılayarak sahte bir ahlaki üstünlük kurması.' },
    { term: 'Eşitleme (Levelling)', cat: 'Felsefe & Sosyoloji', origin: 'Søren Kierkegaard', def: 'Haset dolu kitle toplumunda kimsenin diğerlerinden bir baş uzun olmasına izin vermeyen, herkesi aynı vasatlığa budayan baskı.' },
    { term: 'Mimetik Arzu', cat: 'Felsefe & Sosyoloji', origin: 'René Girard', def: 'İnsanların nesneleri kendi değerleri için değil, başkaları onları arzuladığı için taklit yoluyla istemesi; rekabet ve şiddet sarmalının kaynağı.' },
    { term: 'Malicious vs. Benign Envy', cat: 'Psikoloji & Oyun Teorisi', origin: 'Niels van de Ven & Jan Crusius', def: 'Kötü huylu haset (rakibi aşağı çekme / leveling-down) ile iyi huylu gıpta (kendini yukarı çekme / leveling-up) arasındaki deneysel ayrım.' },
    { term: 'Schadenfreude', cat: 'Psikoloji & Oyun Teorisi', origin: 'Richard H. Smith', def: 'Başkasının başarısızlığından, hatasından veya zor duruma düşmesinden duyulan gizli haz.' },
    { term: 'Vitrin Asimetrisi', cat: 'Psikoloji & Oyun Teorisi', origin: 'Leon Festinger • Dijital Psikoloji', def: 'Kişinin kendi sahne arkasını (hatalar, yorgunluk) başkalarının yalnızca seçilmiş vitriniyle (ödül, terfi) kıyaslama yanılgısı.' },
    { term: 'Sıfır Toplamlı Oyun', cat: 'Psikoloji & Oyun Teorisi', origin: 'Oyun Teorisi (ΔA + ΔB = 0)', def: 'Bir oyuncunun kazancının diğerinin kaybına eşit olduğu sabit pasta varsayımı (“bir tek ekmeğe çok mide”).' },
    { term: 'Yengeç Sepeti Sendromu', cat: 'Psikoloji & Oyun Teorisi', origin: 'Sosyoloji & Oyun Teorisi', def: 'Kovadan çıkmaya çalışan her yengecin alttakilerce aşağı çekilmesi; “ben çıkamıyorsam sen de çıkma” zihniyeti.' },
    { term: 'Pozitif Toplamlı Oyun', cat: 'Psikoloji & Oyun Teorisi', origin: 'Robert Axelrod (ΔA + ΔB > 0)', def: 'Güven, açık bilgi paylaşımı ve iş birliği sayesinde toplam değerin katlanarak büyüdüğü ve tüm tarafların kazandığı stratejik denge.' },
    { term: 'Asabiyet', cat: 'Felsefe & Sosyoloji', origin: 'İbn Haldûn (Mukaddime)', def: 'Bir topluluğu ayakta tutan dayanışma ve ortak ruh bağı. Lüks, enaniyet ve iç haset arttığında asabiyet çözülür ve medeniyet çöker.' },
    { term: 'Ostrakismos', cat: 'Felsefe & Sosyoloji', origin: 'Antik Atina Demokrasisi', def: 'Kıskançlık ve aşırı yükselenlerden duyulan korku nedeniyle başarılı yurttaşların oy birliğiyle 10 yıl şehirden sürgün edilmesi pratiği.' },
    { term: 'Semmelweis Refleksi', cat: 'Psikoloji & Oyun Teorisi', origin: 'Bilim Sosyolojisi', def: 'Yerleşik statükoyu ve egoyu tehdit eden yeni bir gerçeğin veya yöntemin, kanıtlarına rağmen refleksif olarak reddedilmesi ve alaya alınması.' },
    { term: 'Salieri Sendromu', cat: 'Felsefe & Sosyoloji', origin: 'Puşkin • Shaffer (Amadeus)', def: 'Orta veya iyi düzeydeki bir yeteneğin, kendisinden çok daha parlak bir dehayı (Mozart) görüp takdir edemeyerek kendini yıkıcı bir kıskançlığa hapsetmesi.' },
    { term: 'Îsâr', cat: 'Risale-i Nur & İslam', origin: 'Haşr 59/9 • İslam Ahlâkı', def: 'Kendi ihtiyacı olsa bile kardeşini ve onun faydasını öz nefsine tercih etme; hasedin en yüksek karşı kutbu.' },
    { term: 'Gıll u Gış', cat: 'Risale-i Nur & İslam', origin: 'Haşr 59/10 • Kalp Ahlâkı', def: 'Kalpte başkalarına karşı biriken gizli kin, bulanıklık, çekememezlik ve samimiyetsizlik tortusu.' },
    { term: 'İzâ Hased', cat: 'Risale-i Nur & İslam', origin: 'Felak 113/5 • Tefsir', def: 'Kalpten geçen geçici dürtünün ötesinde, hasedin söz, gıybet, nazar ve sabotajla fiilî şerre dönüştüğü kritik eşik.' },
    { term: 'Kalb-i Selîm', cat: 'Risale-i Nur & İslam', origin: 'Şuarâ 26/89 • Tasavvuf', def: 'Enaniyet, kin ve haset zehrinden arınmış; başkasının iyiliğiyle huzur bulabilen duru kalp.' },
    { term: 'Tall Poppy Syndrome', cat: 'Felsefe & Sosyoloji', origin: 'Sosyoloji & Grup Psikolojisi', def: 'Uzun Gelincik Sendromu: Bir grupta ortalamanın üzerine çıkan başarılı bireyin, grup içi kıskançlık baskısıyla aşağı çekilmesi.' },
    { term: 'Peer Review Sabotajı', cat: 'Psikoloji & Oyun Teorisi', origin: 'Akademi & Mühendislik Etiği', def: 'Kod veya makale inceleme yetkisini yapıcı katkı yerine rakip görülen kişiyi geciktirmek ve yıpratmak için kullanma.' },
    { term: 'Invidia', cat: 'Felsefe & Sosyoloji', origin: 'Latince (in-videre) • Batı Teolojisi', def: 'Yedi Ölümcül Günahtan biri: Başkasının iyiliğine kem gözle bakmak ve onun nimetini kendi eksikliği gibi görerek kederlenmek.' },
    { term: 'Muditā', cat: 'Felsefe & Sosyoloji', origin: 'Sanskritçe / Pali • Budizm', def: 'Ortak Sevinç (Sympathetic Joy): Başkasının başarısına ve mutluluğuna hiçbir çıkar gözetmeden saf neşeyle sevinmek; Tefânî ile paralel evrensel panzehir.' },
    { term: 'Janteloven', cat: 'Felsefe & Sosyoloji', origin: 'İskandinavya • Aksel Sandemose', def: 'Jante Yasası: “Kendini bizden üstün veya özel sanma” kuralıyla bireysel başarının grup içi kıskançlık baskısıyla törpülenmesi.' },
    { term: 'Deru Kui wa Utareru', cat: 'Felsefe & Sosyoloji', origin: 'Japon Sosyolojisi', def: '“Çıkıntı yapan çivi çakılır”: Grup uyumu adına ortalamayı aşan veya farklılaşan yeteneklerin sistemik olarak bastırılması.' }
  ];

  const GLOSSARY_CATS = ['Tümü', 'Risale-i Nur & İslam', 'Felsefe & Sosyoloji', 'Psikoloji & Oyun Teorisi'];

  function renderGlossary() {
    const filtersEl = document.getElementById('glossary-filters');
    const gridEl = document.getElementById('glossary-grid');
    const countEl = document.getElementById('glossary-count-text');
    if (!filtersEl || !gridEl) return;

    filtersEl.innerHTML = '';
    GLOSSARY_CATS.forEach((cat) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      const active = cat === state.glossaryCategory;
      btn.className = `filter-pill${active ? ' is-active' : ''}`;
      btn.setAttribute('aria-pressed', String(active));
      btn.textContent = cat;
      btn.addEventListener('click', () => {
        state.glossaryCategory = cat;
        renderGlossary();
      });
      filtersEl.appendChild(btn);
    });

    const q = normalizeTr(state.glossaryQuery);
    const list = GLOSSARY_TERMS.filter((item) => {
      if (state.glossaryCategory !== 'Tümü' && item.cat !== state.glossaryCategory) return false;
      if (!q) return true;
      return normalizeTr(`${item.term} ${item.origin} ${item.def} ${item.cat}`).includes(q);
    });

    countEl.textContent = `${list.length} / ${GLOSSARY_TERMS.length} kavram gösteriliyor`;
    gridEl.innerHTML = list
      .map(
        (item) => `
        <article class="glossary-card">
          <div class="glossary-top">
            <h3 class="glossary-term">${item.term}</h3>
            <span class="glossary-cat">${item.cat}</span>
          </div>
          <span class="glossary-origin">${item.origin}</span>
          <p class="glossary-def">${item.def}</p>
        </article>
      `
      )
      .join('');
  }

  function initGlossary() {
    if (!document.getElementById('glossary-grid')) return;
    renderGlossary();
    const input = document.getElementById('glossary-search');
    if (input) {
      input.addEventListener('input', (e) => {
        state.glossaryQuery = e.target.value;
        renderGlossary();
      });
    }
  }

  const MASK_CASES = [
    {
      id: 'adalet',
      label: '“Ben sadece adaleti savunuyorum”',
      maskName: 'Sahte Adalet Maskesi',
      hiddenMechanism: 'Kişisel kıskançlığı veya yetersizlik hissini evrensel bir “hak ve liyakat” davası gibi ambalajlamak (Hâris el-Muhâsibî teşhisi).',
      diagnosis: 'Aynı hatayı veya ayrımcılığı çok sevdiğin bir yakının yaşasaydı da aynı sertlik ve gizli sevinçle mi tepki verirdin? Cevap “hayır” ise bu adalet değil, maskeli hasettir.',
      antidote: '“Duygumu adalet diye etiketlemeyi bırakıyorum. Kriter varsa somut konuşurum; yoksa kalbimdeki daralmayı dua ile söndürürüm.”'
    },
    {
      id: 'reklam',
      label: '“O kesin reklam / gösteriş yapıyor”',
      maskName: 'Niyet Okuma Maskesi',
      hiddenMechanism: 'Başkasının görünür başarısını veya hizmetini “ihlassızlık / riyakârlık” ile yaftalayarak kendi gözünde değersizleştirmek.',
      diagnosis: '22. Mektup uyarısı: Kalbin niyetini yalnızca Allah bilir. Niyet okuma, hasedin kardeşliği içten zehirleyen en hızlı silahıdır.',
      antidote: '“Niyetini bilmem mümkün değil; gördüğüm faydalı çıktıya hüsnüzan eder, ‘Allah ihlasını ve hayrını artırsın’ derim.”'
    },
    {
      id: 'yuzeysel',
      label: '“Benim tarzım değil, çok yüzeysel”',
      maskName: 'Ekşi Üzüm (Ressentiment) Maskesi',
      hiddenMechanism: 'Ulaşamadığı veya üretemediği başarıyı entelektüel/estetik bir küçümsemeyle aşağı çekerek egoyu korumak (Nietzsche: Ressentiment).',
      diagnosis: 'Salieri Sendromu: Başkasının başarısını küçültmek senin gerçek derinliğini artırmaz; sadece öğrenme kapını kapatır.',
      antidote: '“Beğenmediğim yanları olsa bile burada işe yarayan ne var? Küçümsemek yerine bir ders çıkarıp kendi işimi büyüteyim.”'
    },
    {
      id: 'kusur',
      label: '“İyi hoş da şurası eksik...”',
      maskName: 'Sürekli Kusur Avcılığı Maskesi',
      hiddenMechanism: 'Büyük bir emeği takdir etmek yerine mikro bir kusura odaklanıp bütün başarıyı o kusurun gölgesinde boğmak.',
      diagnosis: '“Güneşi balçıkla sıvamak” yerine, önce emeğin bütününü takdir edip ardından yapıcı öneri sunmak gerekir.',
      antidote: '“Önce emeği açıkça takdir ediyorum; bulduğum eksiği ise yıkıcı bir iğneleme değil, destekleyici bir katkı olarak sunuyorum.”'
    },
    {
      id: 'esitlik',
      label: '“Herkes aynı kalsın, kimse sivrilmesin”',
      maskName: 'Sahte Eşitlik (Levelling) Maskesi',
      hiddenMechanism: 'Öne çıkan kişiyi grubun huzurunu bozmakla suçlayarak herkesi aynı vasatlığa budamak (Kierkegaard: Levelling / Tall Poppy Syndrome).',
      diagnosis: 'Bir çiçeğin yükselmesi bahçenin ışığını çalmaz; aksine diğerlerine de büyüme ilhamı verir.',
      antidote: '“Arkadaşımın yükselmesi benim boyumu kısaltmaz; bu başarıyı ekibimizin ortak çıtası olarak görüyorum.”'
    },
    {
      id: 'sessizlik',
      label: '“Nazar değmesin diye tebrik etmiyorum”',
      maskName: 'Takdir Cimriliği Maskesi',
      hiddenMechanism: 'İçteki soğukluk yüzünden tebrik edemeyip bunu “tevazu veya nazar hassasiyeti” bahanesiyle örtmek.',
      diagnosis: 'İmam Gazâlî: Haset damarını kurutmanın en keskin amelî ilacı, nefsin istemediği hâlde o kişiyi açıkça tebrik edip övmektir.',
      antidote: '“Sessiz kalarak nefsimi büyütmeyeceğim; şimdi samimi bir tebrik ve hayır dua cümlesi yazıyorum.”'
    }
  ];

  function initMaskDecoder() {
    const pillsEl = document.getElementById('mask-pills');
    const nameEl = document.getElementById('mask-name');
    const hiddenEl = document.getElementById('mask-hidden');
    const diagEl = document.getElementById('mask-diagnosis');
    const antiEl = document.getElementById('mask-antidote');
    if (!pillsEl || !nameEl) return;

    let activeId = MASK_CASES[0].id;

    const render = () => {
      const item = MASK_CASES.find((m) => m.id === activeId) || MASK_CASES[0];
      pillsEl.innerHTML = '';
      MASK_CASES.forEach((m) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        const active = m.id === activeId;
        btn.className = `filter-pill${active ? ' is-active' : ''}`;
        btn.setAttribute('aria-pressed', String(active));
        btn.textContent = m.label;
        btn.addEventListener('click', () => {
          activeId = m.id;
          render();
        });
        pillsEl.appendChild(btn);
      });
      nameEl.textContent = item.maskName;
      hiddenEl.textContent = item.hiddenMechanism;
      diagEl.textContent = item.diagnosis;
      antiEl.textContent = item.antidote;
    };

    render();
  }

  /* ========================================================================
     17. BOOTSTRAP
     ======================================================================== */
  document.addEventListener('DOMContentLoaded', () => {
    loadPersistedState();
    initHeroAndNav();
    initSimulator();
    initMaskDecoder();
    initGameTheoryLab();
    initEmergencyTimer();
    initQuiz();
    initProgram();
    initQuoteExplorer();
    initGlossary();
    initProtocolSection();
  });
})();
