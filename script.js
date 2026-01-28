// DOM Elementlerini Seçme
const questionContainerElement = document.getElementById('quiz-container');
const questionElement = document.getElementById('question-text');
const answerButtonsElement = document.getElementById('answer-buttons');
const nextButton = document.getElementById('next-btn');
const resultsContainerElement = document.getElementById('results-container');
const scoreElement = document.getElementById('score-text');
const totalQuestionsElement = document.getElementById('total-questions');
const restartButton = document.getElementById('restart-btn');

// Soruları ve Cevapları Tanımlama (Solunum ve Dolaşım 1. Döngü 2. Grup Sınavı)
// NOT: Kaynak PDF'te "Tüm sorular standart ve doğru cevabı A seçeneğinde olacak şekilde sıralanmıştır" 
// ifadesi yer aldığı için, A şıkkı her zaman doğru cevap olarak ayarlanmıştır.

const questions = [
  {
    "qNumber": "1",
    "question": "Aşağıdakilerden hangisi RADS tanı kriteridir?",
    "options": [
      "Semptomların karşılaşmadan sonra 24 saat içinde başlaması ve en az üç ay sürmesi",
      "Nonspesifik bronş aşırı duyarlılığının olmaması",
      "SFT restriktif kusur olması",
      "Geçmişte astım hikayesinin olması",
      "Ig E yüksek olması"
    ],
    "correctAnswer": "Semptomların karşılaşmadan sonra 24 saat içinde başlaması ve en az üç ay sürmesi"
  },
  {
    "qNumber": "2",
    "question": "Mesleki astım tanısı için aşağıdakilerden hangisi doğrudur?",
    "options": [
      "İş yerinde Yapılan NSBPT'de anlamlı fark olması",
      "İş yerinde FEV1 veya PEF'te anlamlı düşme olmaması",
      "İş yerinde maruz kalınan spesifik bir ajanla yapılan negatif NSBPT",
      "İş yerinde anlamlı FVC düşüklüğü olmaması",
      "İş yerinin halı kaplı olması"
    ],
    "correctAnswer": "İş yerinde Yapılan NSBPT'de anlamlı fark olması"
  },
  {
    "qNumber": "3",
    "question": "Plevral sıvı radyolojisi ile ilgili olarak aşağıda verilen özeliklerden hangisi yanlıştır?",
    "options": [
      "Akciğer grafisinde plevral sıvı tipik olarak lüsent/parlak gözükür",
      "PA grafide az miktarda olan sıvılar <300 cc görülmeyebilir",
      "Plevral sıvılarda tipik olarak açıklığı yukarı bakan parabol / damoze hattı izlenir",
      "Plevral sıvılar diyafram sınırını siler",
      "Masif plevral sıvılarda mediastinal şift izlenebilir"
    ],
    "correctAnswer": "Akciğer grafisinde plevral sıvı tipik olarak lüsent/parlak gözükür"
  },
  {
    "qNumber": "4",
    "question": "Aşağıda sıralanan radyografik özelliklerden yanlış eşleşen şıkkı işaretleyiniz?",
    "options": [
      "Pnömoni - Westernmark işareti",
      "KOAH - Diyafragmalarda düzleşme",
      "Plevral sıvı Kostofrenik sinüs küntleşmesi",
      "Sarkoidoz --- Bilateral hiler adenopati",
      "Pulmoner emboli --- Lineer atelektazi"
    ],
    "correctAnswer": "Pnömoni - Westernmark işareti"
  },
  {
    "qNumber": "5",
    "question": "Akciğer radyografisi ile ilgili yanlış olanı işaretleyiniz?",
    "options": [
      "Az miktardaki plevral sıvıyı görebilmek için apikolordotik grafi önerilir",
      "AP grafilerde kalp olduğundan büyük gözükür",
      "Sert çekilmiş bir grafide pnömotoraks gözden kaçırılabilir",
      "İnspiryum derinliği yeterli grafide diyafram kubbesi posterior 8. kot altında kalır",
      "Sağ ön oblik grafide kalp ve mediasten sola doğru yer değiştirir"
    ],
    "correctAnswer": "Az miktardaki plevral sıvıyı görebilmek için apikolordotik grafi önerilir"
  },
  {
    "qNumber": "6",
    "question": "Nefes darlığı ile başvuran 33 yaşında, daha öncesinde sağlıklı olan erkek hastanın akciğerinde solda masif plevral sıvı saptandı. Torasentezle örneklenen sıvının eksuda niteliğinde ve hafif hemorajik olduğu değerlendirildi. Sıvıda mononükleer hücre oranı %85 ve polimorfonüveli lökosit oranı %15 saptandı. Sıvı ADA düzeyi 178 U/mL bulunan olguda en olası tanı hangisidir?",
    "options": [
      "Tüberküloz plörezi",
      "Hemotoraks",
      "Ampiyem",
      "Psödoşilotoraks",
      "Transuda"
    ],
    "correctAnswer": "Tüberküloz plörezi"
  },
  {
    "qNumber": "7",
    "question": "Aşağıda verilen özelliklerden hangisi yağ embolisinde beklenen özellikler arasında yer almaz?",
    "options": [
      "Semptomlar ameliyattan 72 saatten sonra başlar",
      "Dispne",
      "Mukoza/cilt peteşiler",
      "Konfüzyon",
      "Akciğer grafisinde bilateral yaygın infiltrasyon"
    ],
    "correctAnswer": "Semptomlar ameliyattan 72 saatten sonra başlar"
  },
  {
    "qNumber": "8",
    "question": "Ani bayılma ve nedeniyle acile getirilen olgunun şok tablosunda olduğu ve tansiyonunun 70/30 mmHg olduğu değerlendirildi. Acil yapılan yatak başı EKO'da hastanın sağ kalp boşluklarının ileri derecede dilate olduğu izlendi ve ana pulmoner arterde masif emboli saptandı. Kanama için düşük risk grubunda olduğu değerlendirilen bu olgu için en uygun tedavi seçeneği hangisidir?",
    "options": [
      "Trombolitik",
      "Heparin infüzyonu",
      "Düşük molekül ağırlıklı heparin (DMAH)",
      "Warfarin",
      "Embolektomi"
    ],
    "correctAnswer": "Trombolitik"
  },
  {
    "qNumber": "9",
    "question": "Aşağıda verilen seçeneklerden hangisi pulmoner embolide olası radyografik özellikler arasında yer almaz?",
    "options": [
      "Bilateral akciğerde havalanma artışı",
      "Hampton hörgücü",
      "Normal akciğer grafisi",
      "Lineer/bant atelektaziler",
      "Plevral efüzyon"
    ],
    "correctAnswer": "Bilateral akciğerde havalanma artışı"
  },
  {
    "qNumber": "10",
    "question": "Nefes darlığı ile başvuran 58 yaşındaki erkek hastanın muayenesinde solunum sayısının artmış olması dışında ek patoloji saptanmadı. Akciğer radyografisi normal bulunan ve pulse oksimetrede satürasyonu %99 olarak ölçülen olgunun wells skoru 8 bulundu. Vitalleri stabil olan ve ek renal veya metabolik bir hastalığı olmayan bu olguda muhtemel pulmoner emboli için bir sonraki adım ne olmalıdır?",
    "options": [
      "BT anjiyo",
      "D-Dimer",
      "Ek tetkik gerekmez",
      "Alt ekstremite doppler",
      "EKG"
    ],
    "correctAnswer": "BT anjiyo"
  },
  {
    "qNumber": "11",
    "question": "Pnömoni tanısı ile tedavi başlanan bir olguda düzelme ile ilgili verilen parametrelerden yanlış olanı işaretleyiniz?",
    "options": [
      "Öksürük bir haftada düzelir",
      "48-72 saat içinde ateş, taşikardi, hipotansiyon düzelir",
      "CRP 4. gün en az %50 düşer",
      "Lökosit sayısı 4. güne kadar normale döner",
      "Radyolojik bulgular ortalama bir ayda silinir"
    ],
    "correctAnswer": "Öksürük bir haftada düzelir"
  },
  {
    "qNumber": "12",
    "question": "Öksürük, balgam, yüksek ateş, üşüme ve titreme şikayetleri ile başvuran 69 yaşındaki erkek hastanın muayenesinde sağ bazalde ince raller ve bilateral ekspiratuar ronküsler saptandı. Sigara içtiği ve KOAH tanısı olduğu öğrenilen ve radyografisinde sağ bazal pnömoni saptanan olgu için en uygun tedavi hangisidir?",
    "options": [
      "Amoksisilin-Klavulonat+Makrolid",
      "Amoksisilin",
      "Makrolid",
      "Amoksisilin+Makrolid",
      "Antipsödomonal antibiyotik"
    ],
    "correctAnswer": "Amoksisilin-Klavulonat+Makrolid"
  },
  {
    "qNumber": "13",
    "question": "34 yaşında erkek hastanın astımı mevcut ve en iyi PEF değeri 625 L/dk dır. Bu hasta astım atak ile başvurduğunda aşağıdakilerden hangileri olursa ağır astım atağıdır?\nI. Kalp hızı 122 atim/dk\nII. PEF değeri 250 L/dk\nIII. Oksijen saturasyonu %92\nIV. Kelime-kelime konuşur\nV. Solunum sayısı 28/dk",
    "options": [
      "I, II, IV",
      "III, IV, V",
      "I, II, III, IV, V",
      "I, III",
      "I, IV"
    ],
    "correctAnswer": "I, II, IV"
  },
  {
    "qNumber": "14",
    "question": "32 yaş kadın hastanın 5 yıldır astımı mevcut, astım tedavisi almıyor, astım tanısı kanıtlı, 1-2 aydır her gün nefes darlığı ve hırıltısı olması, geceleri uykudan uyandırması nedeniyle başvuruyor. Solunum fonksiyon testi normalden düşük saptanıyor. Hastaya aşağıdaki tedavilerden hangisi ile başlanması en uygundur? (IKS: inhale kortikosteroid, LABA: uzun etkili beta agonist, SABA: kısa etkili beta agonist)",
    "options": [
      "Orta doz IKS- Formoterol",
      "Gereğinde orta doz IKS- Formoterol",
      "Gereğinde düşük doz IKS- LABA",
      "Düşük doz IKS- Formoterol",
      "Gereğinde düşük doz IKS- Formoterol"
    ],
    "correctAnswer": "Orta doz IKS- Formoterol"
  },
  {
    "qNumber": "15",
    "question": "Kronik öksürükte ampirik tedavi ile ilgili aşağıdakilerden hangisi öncelikle önerilmez?",
    "options": [
      "Antihistaminikler",
      "İnhale kortikosteroid",
      "Montelukast",
      "Antitussif ajanlar",
      "Nöromodülatörler (gabapentin, pregabalin)"
    ],
    "correctAnswer": "Antihistaminikler"
  },
  {
    "qNumber": "16",
    "question": "Kronik öksürüğün en sık nedenlerinden biri aşağıdakilerden hangisidir?",
    "options": [
      "Astım",
      "İnterstisyel akciğer hastalığı",
      "KOAH",
      "Bronşektazi",
      "Akciğer kanseri"
    ],
    "correctAnswer": "Astım"
  },
  {
    "qNumber": "17",
    "question": "45 yaşında, sigara içme öyküsü olan erkek hasta son 3 aydır devam eden öksürük yakınması ile başvuruyor. Hastada balgam, kilo kaybı ve ses kısıklığı da mevcut. Fizik muayenede ronküs saptanıyor. Bu hastada uygulanacak yaklaşım öncelikle aşağıdakilerden hangisidir?",
    "options": [
      "Göğüs radyografisi çekmek ve ileri tetkik planlamak",
      "Semptomatik tedavi başlamak ve 2 hafta sonra kontrol etmek",
      "Proton pompa inhibitörü (PPI) ile ampirik tedavi başlamak",
      "Antihistaminik ve dekonjestan kombinasyonu başlamak",
      "Montelukast ile kısa süreli tedavi denemek"
    ],
    "correctAnswer": "Göğüs radyografisi çekmek ve ileri tetkik planlamak"
  },
  {
    "qNumber": "18",
    "question": "Astım hastasında hava yolu obstruksiyonunun postbronkodilatör yanıtlı (reversibl) olduğunun gösterilmesi için kullanılan parametrelerden hangisi doğrudur, hangisi reversibl obstruksiyonu gösterir?",
    "options": [
      "Klinik kontroller sırasında, solunum yolu enfeksiyonu yokken, FEV1'de kontroller arasında >%12 ve >200 ml'lik artış olması",
      "4 haftalık inhale steroid sonrası FEV1 değerinde bazale göre >%12 veya >200 ml artış olması",
      "İki hafta boyunca günde iki kez yapılan PEF tetkikinde; ortalama günlük PEF değişkenliği<%10 olması",
      "Egzersiz provokasyon testinde FEV1'de bazale göre >%10 ve 100 ml düşüş olması",
      "Metakolin ile yapılan bronş provokasyon testinde FEV1'de %12 düşüş olması"
    ],
    "correctAnswer": "Klinik kontroller sırasında, solunum yolu enfeksiyonu yokken, FEV1'de kontroller arasında >%12 ve >200 ml'lik artış olması"
  },
  {
    "qNumber": "19",
    "question": "33 yaş erkek, 6 yıldır olan, ilkbaharda artan, o dönemde 3 hafta süren, haftada 2-3 gün olan hapşırık, burun akıntısı ve kaşıntısı şikayeti ile başvurdu. Şikayetleri günlük işlerine engel olmuyor, işine gidebiliyormuş. Rahat uyuyabiliyor, sabah evden çıkınca hapşırmaya başlıyormuş. Bu şikayetleri için hiç tedavi almamış. Deri prik testinde Ot karışımı (polen) pozitif saptandı. Bu hastada tedavide öncelikle hangi ilaç kullanılabilir?",
    "options": [
      "oral antihistaminik",
      "intranazal kortikosteroid",
      "intranazal ipratropium",
      "lökotrien reseptör antagonisti",
      "oral kortikosteroid"
    ],
    "correctAnswer": "oral antihistaminik"
  },
  {
    "qNumber": "20",
    "question": "35 yaşında erkek hasta baş ağrısı nedeniyle ağrı kesici deksketoprofen (NSAİ) içtikten 30 dakika sonra kollarında gövdesinde bacaklarında kırmızı kaşıntılı şişlikler ve alt dudağında şişlik gelişince acile size başvuruyor. Ek şikayeti yok. Fizik muayenesinde solunum sesleri doğal, uvulası normal, tansiyon: 100/70 mmHg, SpO2:%98, nb: 88/dk ss: 18/dk saptanıyor. Hastaya ilk olarak hangi tedavinin verilmesi uygundur?",
    "options": [
      "Antihistaminik",
      "Sistemik steroid",
      "Serum fizyolojik intravenöz",
      "Adrenalin intramuskuler",
      "Adrenalin intravenöz"
    ],
    "correctAnswer": "Antihistaminik"
  },
  {
    "qNumber": "21",
    "question": "Aşağıdakilerde hangisi Küçük Hücreli Akciğer Kanseri olgularında kullanılır?",
    "options": [
      "Topetekan",
      "Gemsitabin",
      "Dosataksel",
      "Paklitaksel",
      "Vinorelbin"
    ],
    "correctAnswer": "Topetekan"
  },
  {
    "qNumber": "22",
    "question": "Aşağıdaki evrelerden hangisinde Cerrahi tedavi düşünülür?",
    "options": [
      "Evre 1-Küçük hücreli",
      "Evre IIIB-Küçük hücreli",
      "Evre IV- Skuamöz",
      "Evre IIIB- Büyük hücreli",
      "Evre IIIC- Küçük hücreli"
    ],
    "correctAnswer": "Evre 1-Küçük hücreli"
  },
  {
    "qNumber": "23",
    "question": "Küçük hücreli dışı akciğer kanserinin medikal tedavisinde aşağıdakilerden hangisi kullanılmaz?",
    "options": [
      "İrinotekan",
      "Gemsitabine",
      "Paxitaksel",
      "Vinorelbine",
      "Pemetrexate"
    ],
    "correctAnswer": "İrinotekan"
  },
  {
    "qNumber": "24",
    "question": "Elli dört yaşında emekli öğretmen 60 paket yıl sigara içmiş. Şu anda HT tanısı konduğu için sigara bırakması söylenmiş. Hasta size bırakmak istediğini söyleyerek gelmiş. Bu hastada ilk ne yapardınız?",
    "options": [
      "Tütün anamnezini alırdım",
      "5R müdahelsinde bulunurdum",
      "Biyokimyasını çalışırdım",
      "Bupropion başlardım",
      "Soluk havasında CO ölçerdim"
    ],
    "correctAnswer": "Tütün anamnezini alırdım"
  },
  {
    "qNumber": "25",
    "question": "Bronşektazi için hangisi doğrudur?",
    "options": [
      "Romatoid artritin akciğer tutulumunda bronşektazi görülebilir",
      "Tubuler bronşektazide akciğerin ciddi yapısal hasarı olabilir",
      "Variköz bronşektazide en sık semptom yan ağrısı olabilir",
      "Kistik bronşektazide en sık semptom kuru ökrüsürük olabilir",
      "Kistik bronşektazi en sık üst lopları tutabilir"
    ],
    "correctAnswer": "Romatoid artritin akciğer tutulumunda bronşektazi görülebilir"
  },
  {
    "qNumber": "26",
    "question": "Yirmi iki yaşında banka memuru kadın hasta 3 yıldır sigara kullanmaktaymış. Polikliniğinize sigara bırakmak için başvurdu. Bu süre içerisinde 1 kez sigarayı 10 gün süre ile bırakmış. Yaz tatiline gidince arkadaş etkisi ile tekrar başlamış. Hastanın FNBT skoru :8 ve ilk sigarasını ilk 5 dakikada içiyormuş. Günlük içtiği sigara 18 tane imiş. NRT için aşağıdakilerden hangisi bu hasta için uygundur?",
    "options": [
      "Nikotin Bandı 21 mg/24 saatlik",
      "Nikotin bandı 17mg/12 saatlik",
      "Nikotin sakızı 4mg",
      "Nikotin sakızı 2mg",
      "Nikotin bandı 7 mg/24 saatlik"
    ],
    "correctAnswer": "Nikotin Bandı 21 mg/24 saatlik"
  },
  {
    "qNumber": "27",
    "question": "Vomik tarzda balgam çıkarma hangi hastalıkta görülebilir?",
    "options": [
      "Akciğer absesi",
      "KOAH",
      "Astım",
      "Pulmoner emboli",
      "Pnömotoraks"
    ],
    "correctAnswer": "Akciğer absesi"
  },
  {
    "qNumber": "28",
    "question": "Tütün bağımlılığı sendromunun tedavisinde kullanılan Bupropion için aşağıdakilerden hangisi doğrudur?",
    "options": [
      "Başlangış dozu 3 gün tok karnına tek doz 150mg tablettir",
      "Başlangış dozu 3 gün tok karnına tek doz 250mg tablettir",
      "Başlangış dozu 3 gün tok karnına tek doz 350mg tablettir",
      "Başlangış dozu 3 gün tok karnına tek doz 600mg tablettir",
      "Başlangış dozu 3 gün tok karnına çift doz 150mg tablettir"
    ],
    "correctAnswer": "Başlangış dozu 3 gün tok karnına tek doz 150mg tablettir"
  },
  {
    "qNumber": "29",
    "question": "Ampiyem tanı kriterlerinden hangisi doğrudur?",
    "options": [
      "Plevral sıvı LDH>1000",
      "Plevral sıvı Glukoz > 100",
      "Pevral sıvı pH>7.10",
      "Plevral sıvı lökosit 10 hicre/ml",
      "Plevral hemotokrit %12"
    ],
    "correctAnswer": "Plevral sıvı LDH>1000"
  },
  {
    "qNumber": "30",
    "question": "Aşağıdaki PA AC grafisi bulgularından hangisi KOAH'a özgü değildir?",
    "options": [
      "Alt zonlarda retiküler gölgelenme artışı",
      "Diyafragmalarda düzleşme",
      "Damla kalp bulgusu",
      "Retrosternal havalı alanda genişleme (Lateral grafi bulgusu)",
      "İnterkostal aralıklarda genişleme"
    ],
    "correctAnswer": "Alt zonlarda retiküler gölgelenme artışı"
  },
  {
    "qNumber": "31",
    "question": "Aşağıdakilerden hangisi KOAH'da steroid tedavisi endikasyonlarından değildir?",
    "options": [
      "Tekrarlayan pnömoni geçirme öyküsü olması",
      "Alevlenme dönemi",
      "Yılda 2 veya daha fazla en az orta şiddette alevlenme öyküsü",
      "Kan eozinofil düzeyinin 300x10^3/µL'nin üzerinde olması",
      "Eşlik eden astımın bulunması"
    ],
    "correctAnswer": "Tekrarlayan pnömoni geçirme öyküsü olması"
  },
  {
    "qNumber": "32",
    "question": "Aşağıdakilerden hangisi hastada Alfa 1 antitripsin eksikliği araştırma endikasyonlarından değildir?",
    "options": [
      "Kor pulmonale varlığı",
      "Erken yaşta KOAH öyküsü",
      "Alt loblarda belirgin amfizem olması",
      "Ailede alfa 1 antitripsin eksikliği",
      "Sigara içmeyen hastada KOAH varlığı"
    ],
    "correctAnswer": "Kor pulmonale varlığı"
  },
  {
    "qNumber": "33",
    "question": "Aşağıdakilerden hangisi ülkemizde koruyucu tedavi (LTBE tedavisi) önerilen durumlardan değildir?",
    "options": [
      "Gebeler",
      "Bağışıklığı baskılanmış TDT pozitif kişiler",
      "TB tedavisi ya da LTBE tedavisi almamış ve akciğer filminde TB sekeli ile uyumlu lezyonu olanlar",
      "TB hastası anneden doğan bebekler",
      "Aktif tüberküloz hastası ile yakın temaslı 35 yaş altı kişiler"
    ],
    "correctAnswer": "Gebeler"
  },
  {
    "qNumber": "34",
    "question": "Aşağıdaki durumlardan hangisi dirençli tüberküloz hastalığı düşündürmez ?",
    "options": [
      "PPD testi sonucunun 15 mm'nin üzerinde olması",
      "Tedavinin 3. ayında balgam ARB'nin pozitif olması",
      "Klinik - radyolojik iyileşme olmaması",
      "Tedaviyle ARB negatifleşmişken, tekrar pozitifleşmesi",
      "Hastanın yakın çevresinde bilinen dirençli tbc vakası olması"
    ],
    "correctAnswer": "PPD testi sonucunun 15 mm'nin üzerinde olması"
  },
  {
    "qNumber": "35",
    "question": "Gebe tüberküloz hastası için verilen bilgilerden hangisi yanlıştır?",
    "options": [
      "Tbc'li anneden doğan bebeğe direkt koruyucu tedavi başlanmalıdır",
      "Gebelerde Streptomisin kullanılmaz",
      "Emzirme döneminde annenin tbc tedavisine devam edilir",
      "Tedaviye pyridoxin (Vitamin B6) 25 mg/gün eklenmelidir",
      "Bebeğin anneden uzaklaştırılması gerekmez, annenin maske takması önerilir"
    ],
    "correctAnswer": "Tbc'li anneden doğan bebeğe direkt koruyucu tedavi başlanmalıdır"
  },
  {
    "qNumber": "36",
    "question": "Aşağıdaki durumların hangisi influenzaya bağlı viral enfeksiyonun komplike hastalığa dönme riskini artırmaz?",
    "options": [
      "Erkek cinsiyet",
      "Gebeler",
      "65 yaş üstü olmak",
      "2 yaş altı olmak",
      "İmmün supresyon"
    ],
    "correctAnswer": "Erkek cinsiyet"
  },
  {
    "qNumber": "37",
    "question": "Aşağıdakilerden hangisi influenza aşı endikasyonları arasında değildir?",
    "options": [
      "Pulmoner Emboli geçiren hastalar",
      "2 yaş altı çocuklar",
      "65 yaş ve üzeri yaşlılar",
      "19 yaş altı sürekli aspirin kullananlar",
      "Kronik Akciğer hastalığı olanlar"
    ],
    "correctAnswer": "Pulmoner Emboli geçiren hastalar"
  },
  {
    "qNumber": "38",
    "question": "Hemoptizi ile ilgili aşağıda verilen bilgilerden hangisi yanlıştır ?",
    "options": [
      "Bulantı-kusma sonrası olması tipiktir",
      "Kan pH'sı baziktir",
      "Mikroskobik incelemesinde makrofaj ve nötrofiller görülebilir",
      "Kan rengi parlak kırmızıdır",
      "Bronşiektazi sık görülen hemoptizi nedenlerinden biridir"
    ],
    "correctAnswer": "Bulantı-kusma sonrası olması tipiktir"
  },
  {
    "qNumber": "39",
    "question": "Aşağıdakilerden hangisi çomak parmak sebebi değildir?",
    "options": [
      "Viral pnömoni",
      "Akciğer apsesi",
      "Bronşiektazi",
      "Siyanotik konjenital kalp hastalıkları",
      "Hepatik siroz"
    ],
    "correctAnswer": "Viral pnömoni"
  },
  {
    "qNumber": "40",
    "question": "Aşağıdakilerden hangisi mMRC dispne skalasına göre derece 2 dispnedir?",
    "options": [
      "Nefes darlığı nedeni ile düz yolda kendi yaşıtlarıma göre daha yavaş yürümek ya da ara ara dinlenmek zorunda kalmak",
      "Düz yolda 100 metre veya birkaç dakika yürüyünce nefes darlığı hissetmek",
      "Sadece ağır egzersiz sırasında nefes darlığı hissetmek",
      "Nefes darlığı nedeniyle evden çıkamamak",
      "Düz yolda hızlı yürüyünce ya da hafif yokuş çıkarken nefes darlığı hissetmek"
    ],
    "correctAnswer": "Nefes darlığı nedeni ile düz yolda kendi yaşıtlarıma göre daha yavaş yürümek ya da ara ara dinlenmek zorunda kalmak"
  },
  {
    "qNumber": "41",
    "question": "35 yaşında erkek işçi, kapalı bir mağarada kazı çalışması sırasında bilinç kaybı nedeniyle acil servise getiriliyor. Aynı ortamda bulunan iki kişide de baş ağrısı ve halsizlik geliştiği bildiriliyor. İlk değerlendirmede koma ve santral siyanozu tespit ediliyor. Ağrılı uyaranla motor yanıtı alınamayan ve hırıltılı soluması olan hasta entübe edilerek invaziv mekanik ventilatörde solutulmaya başlanıyor. Entübasyon sonrası yapılan değerlendirmede, dinlemekle bilateral bronkoveziküler sesler saptanıyor, göz ve burun mukozasında irritasyon bulgusu izlenmiyor. Vital bulgular; TA: 84/49 mmHg, nabız 132/dk, SpO2 %94 olarak ölçülüyor. Laboratuvar incelemelerinde belirgin laktik asidoz tespit ediliyor. Devam eden süreçte %100 oksijen ile sağlanan mekanik ventilasyon ile siyanozun gerilediği gözleniyor. Bu olguda mevcut tabloya yol açan en olası etken aşağıdakilerden hangisidir?",
    "options": [
      "Metan gazı",
      "Karbon monoksit gazı",
      "Hipotermi",
      "Fosgen",
      "Histoplazmoz"
    ],
    "correctAnswer": "Metan gazı"
  },
  {
    "qNumber": "42",
    "question": "Aşağıdakilerden hangisi ARDS Berlin kriterlerinden değildir?",
    "options": [
      "PaO2/FiO2 oranı > 300 mmHg olmalıdır",
      "Pulmoner ödeme bilateral opasiteler eşlik etmeli (başka bir nedene bağlı olmaksızın)",
      "Solunumsal şikayetler en az 1 hf olmalı veya bir önceki haftaya göre kötüleşmeli",
      "Zeminde Kalp yetmezliği olmamalı (EKO ile dışlanmalı)",
      "PaO2/FiO2 oranı < 300 mmHg olmalıdır"
    ],
    "correctAnswer": "PaO2/FiO2 oranı > 300 mmHg olmalıdır"
  },
  {
    "qNumber": "43",
    "question": "Aşağıdakilerden hangisi alveoler hipoventilasyon nedenlerinden değildir?",
    "options": [
      "Pnömoni",
      "Santral sinir sistemi hastalıkları",
      "Nöromuskuler hastalıklar",
      "Obezite-hipoventilasyon",
      "Göğüs Duvarı Hastalıkları"
    ],
    "correctAnswer": "Pnömoni"
  },
  {
    "qNumber": "44",
    "question": "Hangisi yoğun bakımda sık görülen tip 4 solunum yetmezliği nedeni ve mekanizmasını beraber içermektedir?",
    "options": [
      "Septik şok-Laktik asidoz",
      "Septik şok-Ketoasidoz",
      "Atelektazi-Surfaktan kaybı",
      "Pulmoner Emboli-Pefüzyon bozukluğu",
      "Pnömoni-V/P dengesizliği"
    ],
    "correctAnswer": "Septik şok-Laktik asidoz"
  },
  {
    "qNumber": "45",
    "question": "Oksijen destek tedavileri ile ilgili hangisi yanlıştır?",
    "options": [
      "Yüksek akımlı nazal kanül cihazı ile hastaya tidal volüm desteği de sağlanır",
      "Nazal kanül ile %44 ün üzerinde oksijen verilebilmesi mümkün değildir",
      "Rezervuarlı oksijen maskesi daha yüksek genellikle %80 ve üzeri oksijen ihtiyacında tercih edilir",
      "Yüksek akımlı nazal kanül belirli bir akış hızı ile oksijen desteği sağlar",
      "Noninvaziv mekanik ventilasyon uygulanan hastanın spontan solunumunun olması gerekmektedir"
    ],
    "correctAnswer": "Yüksek akımlı nazal kanül cihazı ile hastaya tidal volüm desteği de sağlanır"
  },
  {
    "qNumber": "46",
    "question": "Oksijen destek sistemlerinden hangisiyle en düşük oksijen desteği sağlanır?",
    "options": [
      "Nazal Kanül",
      "Ventüri Maske",
      "Oro-nazal maske",
      "Rezervuar maske",
      "Yüksek akış oksijen destek sistemi"
    ],
    "correctAnswer": "Nazal Kanül"
  },
  {
    "qNumber": "47",
    "question": "Kısa kan gazı analizinde hastada olası patolojiler nelerdir? (pH: 7.01, pCO2: 188, HCO3: 47)",
    "options": [
      "I-III (Hiperkarbi - Asidoz)",
      "II - III",
      "I-II-III",
      "Yalnızca I",
      "II - III"
    ],
    "correctAnswer": "I-III (Hiperkarbi - Asidoz)"
  },
  {
    "qNumber": "48",
    "question": "Aşağıdaki hasta gruplarından hangisi non-invaziv ventilasyona en uygun aday değildir?",
    "options": [
      "Şiddetli pH düşüşü ve hemodinamik instabilitesi olan hastalar",
      "Akut hiperkapnik solunum yetmezliği olan KOAH hastaları",
      "Kalp yetmezliği sonucu gelişen akut pulmoner ödemli hastalar",
      "Postoperatif dönemde hafif solunum sıkıntısı olan hastalar",
      "Hafif-orta hiperkapni ile seyreden uyku apnesi hastaları"
    ],
    "correctAnswer": "Şiddetli pH düşüşü ve hemodinamik instabilitesi olan hastalar"
  },
  {
    "qNumber": "49",
    "question": "Aşağıdakilerden hangisi veya hangileri arteriyel ve venöz kan gazı analizi arasındaki temel farklardır?\nI- Venöz kan gazında PaCO2 arter kan gazından daha yüksektir\nII- Arter kanında pH, venöz kana göre her zaman daha düşüktür\nIII- Venöz kanda PvO2, arter kanındaki PaO2'den daha yüksektir\nIV- Arter kan gazında PaO2 venöz kan gazındaki PvO2'den daha yüksektir",
    "options": [
      "I-IV",
      "Sadece IV",
      "I-II-IV",
      "I-II-III",
      "II - III - IV"
    ],
    "correctAnswer": "I-IV"
  },
  {
    "qNumber": "50",
    "question": "Aşağıdaki arter kan gazı bulgularına göre hastada hangi asit-baz bozukluğu vardır ve kompansasyon durumu nasıldır?\n• pH: 7.48\n• PaCO2: 52 mmHg\n• HCO3-: 35 mEq/L\n• PaO2: 90 mmHg\n• SaO2: %96",
    "options": [
      "Metabolik alkaloz, de-kompanse solunum asidozu",
      "Kompanse metabolik alkaloz",
      "Akut solunum alkalozu",
      "Solunum asidozu, tam kompanse",
      "Solunum asidozu, dekompanse"
    ],
    "correctAnswer": "Metabolik alkaloz, de-kompanse solunum asidozu"
  },
  {
    "qNumber": "51",
    "question": "Aşağıdakilerden hangisi restriktif solunum kusurunda görülebilecek anormalliklerden biri değildir?",
    "options": [
      "Rezidüel volüm artar",
      "FVC azalır",
      "Total akciğer kapasitesi azalır",
      "Akım volüm eğrisinin eğimi artar",
      "FEV1/FVC normaldir"
    ],
    "correctAnswer": "Rezidüel volüm artar"
  },
  {
    "qNumber": "52",
    "question": "Aşağıdakilerden hangisi Brugada sendromu için doğrudur?",
    "options": [
      "Sekonder koruma amacıyla mutlaka ICD implantasyonu yapılmalıdır.",
      "EKG de tipik bulgu QT uzaması ve eşlik eden epsilon dalgası varlığıdır.",
      "Ani ölüm riski ileri yaş ve ağır eforla ilişkilidir.",
      "Medikal tedavide klas 1 C grubu antiaritmik ilaçlar etkilidir.",
      "Kalıtımsal geçiş olmadığından aile taraması gerekmez."
    ],
    "correctAnswer": "Sekonder koruma amacıyla mutlaka ICD implantasyonu yapılmalıdır."
  },
  {
    "qNumber": "53",
    "question": "Aşağıdaki ifadelerden hangisi kalp yetersizliğinde ARNI tedavileri için yanlıştır?",
    "options": [
      "Yalnızca düşük EF'li kalp yetersizliğinde kullanılmalıdır.",
      "Kandaki natriüretik peptit düzeylerini artırırlar.",
      "Kan basıncını düşürürler.",
      "İçeriğinde etken madde olarak ARB de bulunur.",
      "ACEİ ile birlikte kullanımları kontrendikedir."
    ],
    "correctAnswer": "Yalnızca düşük EF'li kalp yetersizliğinde kullanılmalıdır."
  },
  {
    "qNumber": "54",
    "question": "Aşağıdaki göğüs ağrısı özelliklerinden hangisi unstabil anjina karakterindedir?",
    "options": [
      "İstirahatle de olması",
      "Üç aydır aynı şiddette olması",
      "Nitratla rahatlaması",
      "10 dakikadan kısa sürmesi",
      "İğnelenme ve batma tarzında olması"
    ],
    "correctAnswer": "İstirahatle de olması"
  },
  {
    "qNumber": "55",
    "question": "Kalp döngüsü içerisinde şiddeti ve zamanlaması sembolize edilen üfürümlerin hangi şıkta tamamı doğru sırayla verilmiştir? (Görsel sorusu, seçeneklere göre tahmin)",
    "options": [
      "Mitral yetersizlik-Aort darlığı- Aort yetersizliği",
      "Mitral darlık-Aort darlığı- VSD",
      "VSD-Aort yetersizliği- Mitral darlık",
      "Triküspit yetersizliği- Aort Yetersizliği- Aort darlığı",
      "Aort darlığı- Mitral darlık- Triküspit yetersizliği"
    ],
    "correctAnswer": "Mitral yetersizlik-Aort darlığı- Aort yetersizliği"
  },
  {
    "qNumber": "56",
    "question": "Akut miyokard infarktüsü geçirmekte olan bir hastada, aşağıdakilerden hangisi beta bloker kullanımı için kesin kontrendikasyon oluşturmaz?",
    "options": [
      "PR intervalinin <0.20 sn olması",
      "Aktif astma",
      "2. Derece AV blok",
      "Sistolik kan basıncının <90 mmhg olması",
      "Kalp hızı <50/dak olması"
    ],
    "correctAnswer": "PR intervalinin <0.20 sn olması"
  },
  {
    "qNumber": "57",
    "question": "Daha önceden bilinen sağlık sorunu olmayan 65 yaşında bir kadın hasta, son 2 haftadır merdiven çıkmakla başlayan ve son günlerde 2-3 adım atmakla ortaya çıkan, baskı tarzında bir göğüs ağrısından bahsediyor. Ağrının dinlenmekle 5-10 dakikada geçtiğini ekliyor. Hastanın bu şikayetleri aşağıdaki tanılardan hangisine uyar?",
    "options": [
      "Kararsız anjina pektoris",
      "Akut perikardit",
      "Kararlı anjina pektoris",
      "Koroner vazospazm",
      "Mikrovasküler hastalık"
    ],
    "correctAnswer": "Kararsız anjina pektoris"
  },
  {
    "qNumber": "58",
    "question": "Aşağıdaki ilaçlardan hangisi antianjinal etkili değildir?",
    "options": [
      "Propafenon",
      "Metoprolol",
      "Diltiazem",
      "Trimetazidin",
      "İvabradin"
    ],
    "correctAnswer": "Propafenon"
  },
  {
    "qNumber": "59",
    "question": "Aşağıdaki hastalardan hangisine kardiyovasküler risk tahmini yapmaya gerek vardır?",
    "options": [
      "Evre 1 hipertansiyonu olan hastalar",
      "Ailesel hiperkolesterolemi tanısı olan hastalar",
      ">20 yıl süren Tip 1 DM olan hastalar",
      "Koroner stent öyküsü olan hastalar",
      "GFR<30 mL/dak/1.73 m2 olan kronik böbrek yetmezliği hastaları"
    ],
    "correctAnswer": "Evre 1 hipertansiyonu olan hastalar"
  },
  {
    "qNumber": "60",
    "question": "Koroner stent öyküsü ve hipertansiyon tanısı olan bir kadın hastada tedavide hedeflenen LDL-kolesterol değeri kaç olmalıdır?",
    "options": [
      "LDL-K<55 mg/dL",
      "LDL-K<70 mg/dL",
      "LDL-K<100 mg/dL",
      "LDL-K<116 mg/dL",
      "LDL-K<130 mg/dL"
    ],
    "correctAnswer": "LDL-K<55 mg/dL"
  },
  {
    "qNumber": "61",
    "question": "Kan basıncı 240/120 mmhg'ya çıktığı için acile getirilen bir hastada EKG'de hızlı ventrikül cevaplı AF (kalp hızı 150/dak) ve iskemik değişiklikler izleniyor. Hastanın troponin düzeyleri yüksek tespit ediliyor. Hastada hangi tip miyokard infarktüsü (Mİ) mevcuttur ?",
    "options": [
      "Tip 2 Mi",
      "Tip 1 Mİ",
      "Tip 3 Mi",
      "Tip 4 Mİ",
      "Tip 5 Mİ"
    ],
    "correctAnswer": "Tip 2 Mi"
  },
  {
    "qNumber": "62",
    "question": "ACİL SERVİSE SENKOP ATAĞI İLE BAŞVURAN HASTANIN EKG'Sİ AŞAĞIDAKİ GİBİDİR. OLASI TANINIZ NEDİR?",
    "options": [
      "AV TAM BLOK",
      "MOBİTZ TİP 2, 2. DERECEDEN AV BLOK",
      "MOBİTZ TİP 2, 1. DERECEDEN AV BLOK",
      "SİNÜS BRADİKARDİSİ",
      "YAVAŞ VENTRİKÜL CEVAPLI ATRİAL FİBRİLASYON"
    ],
    "correctAnswer": "AV TAM BLOK"
  },
  {
    "qNumber": "63",
    "question": "Acil servise 45 dk. dır devam eden anginal vasıflı göğüs ağrısı ile başvuran hastanın EKG'si aşağıdaki gibidir. Olası tanınız nedir?",
    "options": [
      "İnferior Mi+Sağ ventrikül Mİ",
      "İnferior Mİ + Anterior Mi",
      "İnferoposterolateral Mi",
      "Yaygın anterior Mi",
      "Sol dal bloğu"
    ],
    "correctAnswer": "İnferior Mi+Sağ ventrikül Mİ"
  },
  {
    "qNumber": "64",
    "question": "Kalp yetmezliği nedeni ile beta bloker kullanan 68 yaşındaki kadın hastanın EKG'si aşağıdaki gibidir.",
    "options": [
      "1. dereceden AV blok",
      "Mobitz tip 2 AV blok",
      "AV tam blok",
      "Sinüs bradikardisi",
      "Atrial flutter"
    ],
    "correctAnswer": "1. dereceden AV blok"
  },
  {
    "qNumber": "65",
    "question": "Acil servise çarpıntı ve nefes darlığı şikayeti ile başvuran 22 yaşındaki kadın hastanın EKG'si aşağıdaki gibidir olası tanınız nedir?",
    "options": [
      "AVNRT",
      "Sinüs taşikardisi",
      "Ventriküler taşikardi",
      "Hızlı ventrikül cevaplı AF",
      "Multifokal atrial taşikardi"
    ],
    "correctAnswer": "AVNRT"
  },
  {
    "qNumber": "66",
    "question": "Aşağıdakilerden hangisinin mitral darlığı tedavisinde yeri yoktur?",
    "options": [
      "Sinüs ritminde olan hastalarda oral warfarin tedavisi ile inme profilaksisi yapılması.",
      "İnfektif endokardit ve ARA profilaksilerinin yapılması.",
      "Hızlı ventriklül yanıtlı atrial fibrilasyon varsa kalp hızının kontrol edilmesi.",
      "Kalp yetmezliği varsa uygun dozda diüretik tedavi.",
      "Semptomatik ileri mitral darlığı varsa perkütan balon valvuloplasti yapılması."
    ],
    "correctAnswer": "Sinüs ritminde olan hastalarda oral warfarin tedavisi ile inme profilaksisi yapılması."
  },
  {
    "qNumber": "67",
    "question": "Kapak hastalıkları için aşağıdaki oskültasyon bulgularından hangisi yanlıştır?",
    "options": [
      "Aort yetmezliğinde erken sistolik üfürüm duyulur.",
      "Mitral darlığında geç diastolde üfürüm şiddeti artar.",
      "Aort darlığında sistolik ejeksiyon üfürümü duyulur.",
      "Mitral yetmezliğinde pan-sistolik üfürüm duyulur.",
      "Aort darlığında ikinci kalp sesi paradoksisk olarak çift duyulur."
    ],
    "correctAnswer": "Aort yetmezliğinde erken sistolik üfürüm duyulur."
  },
  {
    "qNumber": "68",
    "question": "Aşağıdakilerden hangisi mitral kapak hastalıkları için yanlıştır?",
    "options": [
      "Mitral darlığında pulmoner hipertansiyon gelişmesi sol ventrikül dilatasyonuna neden olur.",
      "Mitral darlığında sol atriyum dilate olur.",
      "İleri mitral yetmezliğine bağlı olarak kronik evrede sağ ventrikül dilate olur.",
      "İleri mitral yetmezliğine bağlı olarak kronik evrede pulmoner hipertansiyon gelişir.",
      "İleri mitral yetmezliğine bağlı olarak kronik evrede triküspit yetmezliği gelişir."
    ],
    "correctAnswer": "Mitral darlığında pulmoner hipertansiyon gelişmesi sol ventrikül dilatasyonuna neden olur."
  },
  {
    "qNumber": "69",
    "question": "QT mesafesi uzamış olan bir hastada gelişen aritmi hangisidir?",
    "options": [
      "Torsades pointes VT",
      "Atriyal taşikardi",
      "1. derece av blok",
      "Atriyal fibrilasyon",
      "AVNRT"
    ],
    "correctAnswer": "Torsades pointes VT"
  },
  {
    "qNumber": "70",
    "question": "Antitaşikardik pacing tedavisi hangi taşikardilerin tedavisinde etkisizdir?",
    "options": [
      "Sinüs taşikardisi",
      "Atrial flutter",
      "Digoksin intoksikasyonu zemininde gelişen kardiyoversiyon gerektiren taşikardiler",
      "Hemodinamik bozukluk oluşturmayan VT lerde kardiyoversiyon öncesi tedavi seçeneği olarak",
      "ICD (intrakardiyak defibrilatör) lerde yavaş VT tedavi algoritmasında bir tedavi seçeneği olarak"
    ],
    "correctAnswer": "Sinüs taşikardisi"
  },
  {
    "qNumber": "71",
    "question": "Ortodromik AVRT ile antidromik AVRT arasındaki ilaç tedavisindeki farklılık nereden kaynaklanmaktadır?",
    "options": [
      "Atriyumdan ventriküle iniş ve ventrikülden tekrar atriyuma geri dönüşte kullandıkları reentrinin dönüş şeklinden",
      "QRS in şeklinden",
      "RR mesafesinin farklı olmasından",
      "Hastanın yaşı ve cinsiyetinden",
      "Farklı semptomlar gösterip farklı klinik tablo ile karşımıza gelmelerinden"
    ],
    "correctAnswer": "Atriyumdan ventriküle iniş ve ventrikülden tekrar atriyuma geri dönüşte kullandıkları reentrinin dönüş şeklinden"
  },
  {
    "qNumber": "72",
    "question": "AVNRT 'li bir hastada P-QRS arasında nasıl bir ilişki vardır ?",
    "options": [
      "P dalgası QRS in hemen önünde veya hemen arkasında olup QRS 'in şeklini bozabilir veya QRS in içinde kalıp görülmeyebilir",
      "P dalgası QRS 'in 0.12 sn önünde lokalize olması gereklidir. QRS 'in şeklini bozmamalıdır",
      "P dalgası QRS 'in arkasında T dalgası üstünde lokalize olması gereklidir ve T dalgasının şeklini bozmalıdır..",
      "P dalgası mutlaka QRS 'in içinde lokalize olup görülmemelidir. QRS 'in şeklini bozmamalıdır.",
      "P dalgası QRS 'den uzakta T dalgası civarında olması beklenir. T dalgasının şeklini bozmamalıdır."
    ],
    "correctAnswer": "P dalgası QRS in hemen önünde veya hemen arkasında olup QRS 'in şeklini bozabilir veya QRS in içinde kalıp görülmeyebilir"
  },
  {
    "qNumber": "73",
    "question": "Sinüs taşikardisinin tedavisi ile ilgili görüşlerden hangisinin öncelikle yapılması gerekir ?",
    "options": [
      "Reversibl sebeplerin düzeltilmesi",
      "Beta bloker verilmesi",
      "Kalsiyum kanal blokerlerinin verilmesi",
      "İvabradin verilmesi",
      "Ablasyon yapılması"
    ],
    "correctAnswer": "Reversibl sebeplerin düzeltilmesi"
  },
  {
    "qNumber": "74",
    "question": "İnfektif endokardit ile ilgili olarak aşağıdakilerden hangisi doğrudur?",
    "options": [
      "Kalp pili olan hastalar endokadit gelişimi açısından yüksek risklidir",
      "Endokardit tanısında görüntüleme yöntemi olarak transtorasik ekokardiyografi çoğunlukla yeterli olmaktadır",
      "Kan kültüründe herhangi bir mikrabiyal ajanın üremesi majör kriter olarak kabul edilir",
      "Kesin endokardit tanısı koyulan hastalarda kültür sonucu beklenmeden antibiyotik tedavisi başlanmamalıdır",
      "Yüksek riskli tüm hastalara her türlü diş tedavisinden önce mutlaka antibiyotik profilaksisi önerilmelidir."
    ],
    "correctAnswer": "Kalp pili olan hastalar endokadit gelişimi açısından yüksek risklidir"
  },
  {
    "qNumber": "75",
    "question": "Aşağıdakilerden hangisi akut perikardit düşünülen hastada öncelikle istenmesi gereken tetkiklerden değildir?",
    "options": [
      "Transözofageal ekokardiyografi",
      "Elektrokardiyografi",
      "Transtorasik ekokardiyografi",
      "Akciğer grafisi",
      "İnflamasyon belirteçleri (Sedim, CRP) ve kardiyak belirteçler (troponin)"
    ],
    "correctAnswer": "Transözofageal ekokardiyografi"
  },
  {
    "qNumber": "76",
    "question": "Yeni tespit edilmiş hipertansif bir vakaya aşağıdaki ilaçlar gruplarından hangisi ilk seçeneklerden biri olarak verilmez?",
    "options": [
      "Alfa blokerleri.",
      "Anjiotensin reseptör blokerleri",
      "ACE inhibitorleri",
      "Nondihidropiridin grubu kalsiyum kanal blokerleri.",
      "Dihidropridin grubu kalsiyum kanal blokerleri."
    ],
    "correctAnswer": "Alfa blokerleri."
  },
  {
    "qNumber": "77",
    "question": "Aşağıdakilerden hangisi Takotsubo cardiomyopathy'nin özelliklerinden değildir?",
    "options": [
      "Bölgesel disfonksiyonun spontan veya medikal tedaviye rağmen sebat etmesi.",
      "Bölgesel sistolik disfonksiyon",
      "Koroner arterlerin normal olması",
      "Myokard infarktüsünü taklit etmesi (troponin yüksekliği)",
      "Aşırı katekolamin salınımının myokard üzerine etkileri sonucu oluşması"
    ],
    "correctAnswer": "Bölgesel disfonksiyonun spontan veya medikal tedaviye rağmen sebat etmesi."
  },
  {
    "qNumber": "78",
    "question": "Yeni tanı almış genç hipertansif bayanda aşağıdakilerden hangisine başlangıçta bakmazsınız?",
    "options": [
      "Renal dopler ultrasonografi",
      "Lipid paneli",
      "Kan sayımı",
      "Açlık kan şekeri",
      "Kan kreatini"
    ],
    "correctAnswer": "Renal dopler ultrasonografi"
  },
  {
    "qNumber": "79",
    "question": "Yetmiş yaşında erkek hastada sol bacağında 20 metre yürüyünce başlayan, birkaç dakika dinlendiğinde geçen baldır ağrısı mevcut. Fizik muayenede solda soğukluk, parmak uçlarında hiperemi ve 2. parmak ucunda siyahlaşma var. Sol femoral ve distal nabızlar palpe edilemiyor. Kollesterol: 250 mg/dl, sigara içiyor, 10 yıldır hipertansiyon hastası. En çok hangi tanıyı düşünürsünüz?",
    "options": [
      "Aorto-iliyak tıkayıcı arter hastalığı",
      "Abdominal aort anevrizması",
      "Distal tip tıkayıcı arter hastalığı",
      "Sol popliteal arter anevrizması",
      "Behçet hastalığı"
    ],
    "correctAnswer": "Aorto-iliyak tıkayıcı arter hastalığı"
  },
  {
    "qNumber": "80",
    "question": "Yirmi beş yaşında erkek hasta sol bacağında kladikasyo intermitant, şişlik ve renk değişikliği yakınmasıyla geliyor. 2 yıl önce trafik kazası ve sol femur kırığı geçirmiş. FM: Sol alt ekstremitede yaygın variköz genişlemeler, ayak bileği etrafında kahverengi renk değişikliği, sağa göre 3 cm çap artışı var. Distal nabızlar çok azalmış. Oskültasyonda uyluk bölgesinde sürekli üfürüm var. Olası tanınız nedir?",
    "options": [
      "Arteriyovenöz fistül",
      "Derin ven trombozu",
      "Varis",
      "Femoral arter stenozu",
      "Tromboanjiitis Obliterans"
    ],
    "correctAnswer": "Arteriyovenöz fistül"
  },
  {
    "qNumber": "81",
    "question": "Sağ dirsek iç yüzünde doğduğundan beri var olan büyüdükçe yayılım gösteren, üzerine bastırmakla solan mavi-mor damarsal yapıları olan 16 yaşındaki erkek hastada başka herhangi bir patoloji saptanmadı. MR görüntülemede cilt altında süngerimsi lezyonlar olarak tarif edilen ve içinde flebolitler görülen bu yapının en olası tanısı nedir?",
    "options": [
      "Venöz malformasyon",
      "Lenfatik malformasyon",
      "Arteriyovenöz fistül",
      "Hemanjioma",
      "Arteriyovenöz malformasyon"
    ],
    "correctAnswer": "Venöz malformasyon"
  },
  {
    "qNumber": "82",
    "question": "Aşağıdaki seçeneklerden hangisi arterlerde kronik tıkanmalara yol açabilecek sistemik bir hastalık değildir?",
    "options": [
      "Sistemik lupus eritematozus",
      "Skleroderma",
      "Poliarteritis nodosa",
      "Buerger hastalığı",
      "Takayasu arteriti"
    ],
    "correctAnswer": "Sistemik lupus eritematozus"
  },
  {
    "qNumber": "83",
    "question": "Motor kayıp ve rijidite gelişmiş 2 günlük femoral arter akut tıkanıklığında cerrahi revaskülarizasyon yapılırsa erken dönemde ne gibi bir sonuç ortaya çıkabilir?",
    "options": [
      "Miyelonefropatik sendrom",
      "Poliüri",
      "Hipopotasemi",
      "Serebral ödem",
      "Hipertansiyon"
    ],
    "correctAnswer": "Miyelonefropatik sendrom"
  },
  {
    "qNumber": "84",
    "question": "İki günden beri sağ alt ekstremitesinde ağrı ve şişlik olan 28 yaşındaki 7 aylık gebe kadın hastanın baldırını sıkmakla ağrı şiddetleniyor. İlk doğumundan 1 hafta sonra benzer şikayetleri nedeniyle 3 aylık tedavi görmüş. Bu hastanın en olası tanısına göre yapılması gereken tedavi hangisidir?",
    "options": [
      "Doğuma kadar ve sonrasında en az 6 hafta süreyle DMAH (Düşük molekül ağırlıklı heparin)",
      "Doğuma kadar DMAH, sonrasında 3 ay OAK (Oral antikoagülan)",
      "Doğuma kadar Standart Heparin, doğumdan sonra 6 ay DMAH",
      "Doğuma kadar ve sonrasında 3 ay süreyle NOAK (Yeni nesil oral antikoagülan),",
      "Doğuma kadar DMAH, sonrasında 3 ay NOAK"
    ],
    "correctAnswer": "Doğuma kadar ve sonrasında en az 6 hafta süreyle DMAH (Düşük molekül ağırlıklı heparin)"
  },
  {
    "qNumber": "85",
    "question": "Aşağıdakilerden hangisi venöz sistem hastalıkları ile ilgili yanlış bir ifadedir?",
    "options": [
      "Venöz yetmezlik etiyolojisinde obstrüksiyon ön plana çıkmaktadır.",
      "Venöz sistem hastalıklarında CEAP sınıflaması kullanılmaktadır.",
      "Venöz yetmezliği olan hastalarda yürüme egzersizleri önemlidir.",
      "Venöz yetmezliği olan hastalarda varis çorabı ve medikal tedavi eş zamanlı verilmesi uygundur.",
      "Konjenital venöz yetmezlik daha az sıklıkta görülür."
    ],
    "correctAnswer": "Venöz yetmezlik etiyolojisinde obstrüksiyon ön plana çıkmaktadır."
  },
  {
    "qNumber": "86",
    "question": "Erken dönemde gebelik planlayan kadınlarda kalp kapak replasmanı yapılacaksa seçilmesi gereken kapa türü hangisidir?",
    "options": [
      "Biyolojik kapak",
      "Mekanik Kapak",
      "Titanyum kapak",
      "Toplu-kafesli kapak",
      "Tilting disk kapak"
    ],
    "correctAnswer": "Biyolojik kapak"
  },
  {
    "qNumber": "87",
    "question": "Aşağıdakilerden hangisi Aort anevrizması etyolojik nedenlerinden biri değildir?",
    "options": [
      "Aort yetmezliği",
      "Enfeksiyon",
      "Hipertansiyon",
      "Biküspid aort darlığı",
      "Ateroskleroz"
    ],
    "correctAnswer": "Aort yetmezliği"
  },
  {
    "qNumber": "88",
    "question": "Çoklu Damar koroner arter hastalığı olan semptomatik, diyabetik bir hastada ilk seçenek tedavi hangisi olmalıdır?",
    "options": [
      "Koroner bypass ameliyatı",
      "Perkütan koroner girişim",
      "Medikal tedavi",
      "Periferik bypass ameliyatı",
      "Ekstrakorporeal membran oksijenizasyonu"
    ],
    "correctAnswer": "Koroner bypass ameliyatı"
  },
  {
    "qNumber": "89",
    "question": "Aşağıdakilerde hangisi teofilin için doğrudur?",
    "options": [
      "Santral sinir sistemini uyarır",
      "İshal yapar",
      "Güvenlik aralığı geniştir",
      "Ağız kuruluğu yapar",
      "Sitotoksik etki yapar"
    ],
    "correctAnswer": "Santral sinir sistemini uyarır"
  },
  {
    "qNumber": "90",
    "question": "Aşağıdakilerden hangisi nefes darlığı ile başvuran bir hastada kalp yetersizliği düşündüren bulgulardan değildir?",
    "options": [
      "Normal Troponin düzeyleri",
      "S3 duyulması",
      "Bibaziler inspiratuvar raller",
      "Juguler venöz dolgunlukta belirginleşme",
      "Yüksek natriüretik peptit düzeyleri"
    ],
    "correctAnswer": "Normal Troponin düzeyleri"
  },
  {
    "qNumber": "91",
    "question": "Dispne ve akciğer ödemi ile başvuran bir hastada hangisi hasta yönetimini zorlaştıran durumlardan değildir?",
    "options": [
      "Hipertansiyon",
      "Ciddi hipoksi",
      "Anüri",
      "Dirençli aritmi",
      "İskemi varlığı"
    ],
    "correctAnswer": "Hipertansiyon"
  },
  {
    "qNumber": "92",
    "question": "Aşağıdaki akut dispne nedenlerinden hangisi saatler - günler içinde semptom verir?",
    "options": [
      "Bronşektazi",
      "Astım atağı",
      "Koah atağı",
      "Pulmoner Emboli",
      "Akciğer Ödemi"
    ],
    "correctAnswer": "Bronşektazi"
  },
  {
    "qNumber": "93",
    "question": "Major bir karın ve gögüs cerrahisi sonrası en sık görülen pulmoner komplikasyon hangisidir?",
    "options": [
      "Atelektazi",
      "Pulmoner emboli",
      "Hemotoraks",
      "Pnömotoraks",
      "ARDS"
    ],
    "correctAnswer": "Atelektazi"
  },
  {
    "qNumber": "94",
    "question": "Özefagusun en dış tabakası aşağıdakilerden hangisidir?",
    "options": [
      "Tunika adventisya",
      "Tunika mukoza",
      "Tunika submukoza",
      "Tunika muskularis",
      "Tunika seroza"
    ],
    "correctAnswer": "Tunika adventisya"
  },
  {
    "qNumber": "95",
    "question": "Toraks travmaları için aşağıdakilerden hangisi yanlıştır?",
    "options": [
      "Genel olarak %70 penetran %30 künt travmalarla karşılaşılmaktadır.",
      "Sıklıkla multisistemik travmalar olup izole toraks travması olguların yaklaşık olarak %15-20'sinde görülmektedir.",
      "İlk 4 dekat içinde en sık ölüm nedeni toraks travmalarıdır.",
      "Tansiyon pnömotoraks, diyafragma rüptürü, kalp tamponadı, hava embolisi ve özefagus yaralanmaları şok tablosuna neden olabilirler.",
      "Acil torakotomi ihtiyacı penetran toraks travmalarında künt travmalara nazaran daha fazladır."
    ],
    "correctAnswer": "Genel olarak %70 penetran %30 künt travmalarla karşılaşılmaktadır."
  },
  {
    "qNumber": "96",
    "question": "22 yaşında bir erkek hasta ağzında fındık kırıp yerken birdenbire öksürük ve morarma şikayetiyle müracaat ediyor. Radyolojik incelemede sağ alt lobda findık kabukları görülen hastada kesin tedavi aşağıdakilerden hangisidir?",
    "options": [
      "Rijit bronkoskopi ile yabancı cismin çıkarılması",
      "Mukolitik ve ekspektorasyon tedavisi ve takip",
      "Arkasında enfeksiyon olur diye antibyotik verilmesi ve takip",
      "Heimlich manevrası uygulamak",
      "Sağ traf üstte kalacak şekilde yatmasını ve 3 gün sonra kontrole gelmesini önermek"
    ],
    "correctAnswer": "Rijit bronkoskopi ile yabancı cismin çıkarılması"
  },
  {
    "qNumber": "97",
    "question": "Aşağıdakilerden hangisi radyolojik olarak alveoler örnek görünümüne ait değildir",
    "options": [
      "Opositelerin keskin, düzgün konturlu olması",
      "Lezyonların segmentel ve lober dağılım göstermesi",
      "Akciğer ödeminde perihiler kelebek kanadı görünümü",
      "Hava bronkogramı",
      "Lezyonlarda birleşme eğilimi"
    ],
    "correctAnswer": "Opositelerin keskin, düzgün konturlu olması"
  },
  {
    "qNumber": "98",
    "question": "Aşağıdakilerden hangisi akciğer parankim nodülünde radyolojik olarak malignite kriteridir?",
    "options": [
      "Düzensiz kontur",
      "Kalsifikasyon",
      "Satellit nodül",
      "Hızlı büyüme",
      "Yağ içeriği"
    ],
    "correctAnswer": "Düzensiz kontur"
  },
  {
    "qNumber": "99",
    "question": "Tüberkülozun Radyolojik bulguları için hangisi yanlıştır?",
    "options": [
      "Primer tbc üst lob yerleşimlidir.",
      "Plevral efüzyon primer ve postprimer tbc'de görülür.",
      "Kavitasyon postprimer tbc' de sık görülür.",
      "Milier tbc primer ve postprimer tbc bulgusudur.",
      "Primer tbc de lenf nodu tutulumu vardır."
    ],
    "correctAnswer": "Primer tbc üst lob yerleşimlidir."
  },
  {
    "qNumber": "100",
    "question": "Toraks BT için aşağıdakilerden hangisi yanlıştır?",
    "options": [
      "Periferik akciğer lezyonlarını değerlendirmek için kullanılamaz.",
      "Direkt grafiden sonra en sık kullanılan toraks görüntüleme yöntemidir.",
      "Hızlı ve ince kesitli görüntülemeye olanak sağlar.",
      "Nodül, kitle ve konsolidasyon değerlendirilmesinde kullanılır.",
      "Mediastinal ana vasküler yapıların değerlendirilmesinde kullanılır."
    ],
    "correctAnswer": "Periferik akciğer lezyonlarını değerlendirmek için kullanılamaz."
  }
];

// --- Test Mantığı ---

let currentQuestionIndex = 0;
let score = 0;
let shuffledQuestions = [];

// Testi başlatan fonksiyon
function startQuiz() {
    currentQuestionIndex = 0;
    score = 0;
    questionContainerElement.classList.remove('hide');
    resultsContainerElement.classList.add('hide');
    nextButton.classList.add('hide');
    
    // Soruları ve her sorunun seçeneğini karıştır
    // Soruların sırasını karıştır
    shuffledQuestions = [...questions].sort(() => Math.random() - 0.5);
    
    // İlk soruyu göster
    showQuestion(shuffledQuestions[currentQuestionIndex]);
}

// Soruyu ekrana getiren fonksiyon
function showQuestion(question) {
    resetState();
    
    // Soru numarasını, toplam soru sayısını ve soru metnini göster
    questionElement.innerHTML = `<strong>Soru ${currentQuestionIndex + 1} / ${questions.length} (Orijinal No: ${question.qNumber}):</strong><br>${question.question.replace(/\n/g, '<br>')}`;
    
    // Seçenekleri karıştırmak için kopyasını al ve karıştır
    const shuffledOptions = [...question.options].sort(() => Math.random() - 0.5);
    
    // Karıştırılmış seçenekler için buton oluştur
    shuffledOptions.forEach(optionText => {
        const button = document.createElement('button');
        button.innerText = optionText;
        button.classList.add('btn');
        button.addEventListener('click', () => selectAnswer(button, optionText, question.correctAnswer));
        answerButtonsElement.appendChild(button);
    });
}

// Bir önceki sorunun durumunu sıfırlayan fonksiyon
function resetState() {
    nextButton.classList.add('hide');
    while (answerButtonsElement.firstChild) {
        answerButtonsElement.removeChild(answerButtonsElement.firstChild);
    }
}

// Cevap seçildiğinde çalışan fonksiyon
function selectAnswer(selectedButton, selectedAnswer, correctAnswer) {
    // Tüm butonları devre dışı bırak
    Array.from(answerButtonsElement.children).forEach(button => {
        button.disabled = true;
        // Doğru cevabı yeşil yap
        if (button.innerText === correctAnswer) {
            button.classList.add('correct');
        }
    });

    // Seçilen cevap yanlışsa kırmızı yap
    if (selectedAnswer !== correctAnswer) {
        selectedButton.classList.add('incorrect');
    } else {
        // Doğruysa skoru artır
        score++;
    }

    // "Sonraki Soru" butonunu göster
    if (shuffledQuestions.length > currentQuestionIndex + 1) {
        nextButton.innerText = `Sonraki Soru (${currentQuestionIndex + 2} / ${questions.length})`;
        nextButton.classList.remove('hide');
    } else {
        // Test bittiyse sonuçları göster
        showResults();
    }
}

// Sonuçları gösteren fonksiyon
function showResults() {
    questionContainerElement.classList.add('hide');
    resultsContainerElement.classList.remove('hide');
    scoreElement.innerText = `${score}`;
    if(totalQuestionsElement) {
        totalQuestionsElement.innerText = `${questions.length}`;
    }
}

// "Sonraki Soru" butonuna tıklandığında
nextButton.addEventListener('click', () => {
    currentQuestionIndex++;
    showQuestion(shuffledQuestions[currentQuestionIndex]);
});

// "Tekrar Başla" butonuna tıklandığında
restartButton.addEventListener('click', startQuiz);

// Testi Başlat
startQuiz();
