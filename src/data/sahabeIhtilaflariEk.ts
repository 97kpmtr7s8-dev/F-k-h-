import type { SahabeDebate } from '../types/fiqh';

export const SAHABE_IHTILAFLARI_EK: SahabeDebate[] = [
  {
    id: 'debate-kuru-iddet',
    code: 'İHT-09',
    domain: 'Aile Hukuku',
    title: 'Boşanma İddetindeki “Kurû’” (قروء) Lafzının Anlamı: Hayız mı, Temizlik mi?',
    arabicTitle: 'المراد بالقروء في عدة المطلقة: الحيض أم الأطهار',
    context:
      'Bakara 2/228 ayetinde boşanan kadınların “üç kurû’” bekleyeceği bildirilir. Arap dilinde hem hayız hem temizlik (tuhr) anlamına gelen bu müşterek lafzın hangi mânada kullanıldığı sahâbe arasında iki büyük ekol oluşturmuştur.',
    sideA: {
      companions: 'Hz. Ömer · Hz. Ali · Abdullah b. Mes‘ûd · Ebû Mûsâ el-Eş‘arî',
      stance:
        'Kurû’ üç tam hayız (âdet) dönemidir; kadının iddeti üçüncü hayızdan tamamen temizlenmesiyle sona erer.',
      evidence:
        'Kur’ân’da iddetin gayesi rahmin beraatini kesin tespit etmektir ve “hayızdan kesilenler” (Talâk 65/4) ayeti iddetin hayız esasına bağlı olduğunu gösterir.',
      adoptedBy: 'Hanefî ve Hanbelî mezhepleri',
    },
    sideB: {
      companions: 'Zeyd b. Sâbit · Hz. Âişe · Abdullah b. Ömer',
      stance:
        'Kurû’ üç temizlik (tuhr) dönemidir; boşanma temizlik vaktinde yapıldığı için üçüncü hayzın başlamasıyla iddet tamamlanır.',
      evidence:
        'Talâk 65/1 ayetindeki “Kadınları iddetleri (temizlik vakitleri) içinde boşayın” emri ile Arapça gramerde “selâsete” sayısının müzekker “tuhr” kelimesine mutabakatı.',
      adoptedBy: 'Mâlikî ve Şâfiî mezhepleri',
    },
    historicalOutcome:
      'Usûl-i fıkıhta “müşterek lafzın yorumu” konusunun en meşhur klasik örneği olmuş, Irak ve Hicaz mekteplerini net biçimde ayırmıştır.',
    source: 'Mâlik, el-Muvatta’, Talâk, 58; İbn Rüşd, Bidâyetü’l-Müctehid, II, 90',
  },
  {
    id: 'debate-omeriyyeteyn',
    code: 'İHT-10',
    domain: 'Miras Hukuku',
    title: 'Ömeriyyeteyn (Garrâveyn) Meselesinde Annenin Payı',
    arabicTitle: 'نصيب الأم في المسألتين العمريتين (الغراوين)',
    context:
      'Mirasçı olarak yalnızca eş (koca veya zevce), anne ve baba kaldığında annenin bütün terekenin mi yoksa eşin payı çıkarıldıktan sonra kalanın mı üçte birini alacağı sahâbe arasında müzakere edilmiştir.',
    sideA: {
      companions: 'Hz. Ömer · Hz. Osman · Zeyd b. Sâbit · Abdullah b. Mes‘ûd',
      stance:
        'Anne, eşin sabit payı ayrıldıktan sonra arta kalan terekenin üçte birini (sülüs-i bâkî) alır; böylece baba annenin iki katı pay almaya devam eder.',
      evidence:
        'Anneye tüm terekenin 1/3’ü verilseydi kocanın 1/2 aldığı vakada baba 1/6’ya düşecek ve aynı derecedeki kadın erkekten iki kat fazla alarak Kur’ân’ın miras dengesi bozulacaktı.',
      adoptedBy: 'Dört Sünnî mezhebin tamamı (Hanefî, Mâlikî, Şâfiî, Hanbelî)',
    },
    sideB: {
      companions: 'Abdullah b. Abbâs',
      stance:
        'Anne, Nisâ 4/11 ayetinin açık zahirine göre tüm terekenin tam üçte birini (1/3) alır; kalan asabe olarak babaya verilir.',
      evidence:
        'Zeyd b. Sâbit ile yaptığı meşhur münazarada “Allah’ın Kitabında kalanın üçte biri diye bir ifade buluyor musun?” diyerek lafzî zahiri savunmuştur.',
      adoptedBy: 'Zâhirî mezhebi (İbn Hazm) ve münferid rivayetler',
    },
    historicalOutcome:
      'Sünnî ferâiz hukukunda makâsıd ve sistematik bütünlük yaklaşımı (Hz. Ömer’in içtihadı) zahirî lafız okumasına üstün gelmiştir.',
    source: 'Beyhakî, es-Sünenü’l-Kübrâ, VI, 228; Serahsî, el-Mebsût, XXIX, 152',
    linkedMeseleId: 'omeriyyeteyn-garraveyn-meselesi',
  },
  {
    id: 'debate-redd-beytulmal',
    code: 'İHT-11',
    domain: 'Miras Hukuku',
    title: 'Asabe Bulunmadığında Artan Terekenin Hükmü: Redd mi, Beytülmâl mi?',
    arabicTitle: 'الرد على ذوي الفروض أم صرف الفاضل لبيت المال',
    context:
      'Ashâbü’l-ferâiz hisselerini aldıktan sonra tereke artıyor ve asabe bulunmuyorsa, arta kalan kısmın tekrar mirasçılara mı dağıtılacağı (redd) yoksa devlet hazinesine mi (beytülmâl) aktarılacağı tartışılmıştır.',
    sideA: {
      companions: 'Hz. Ömer · Hz. Ali · Abdullah b. Mes‘ûd · Abdullah b. Abbâs',
      stance:
        'Arta kalan tereke, eşler dışındaki kan bağı taşıyan ashâbü’l-ferâize mevcut hisseleri oranında iade edilir (Redd).',
      evidence:
        'Enfâl 8/75 ayetindeki “Akrabalar Allah’ın Kitabına göre birbirlerine daha yakındırlar” ilkesi gereği kan bağı taşıyan vârisler genel hazineden önceliklidir.',
      adoptedBy: 'Hanefî ve Hanbelî mezhepleri (ayrıca müteahhir Şâfiî ve Mâlikîler)',
    },
    sideB: {
      companions: 'Zeyd b. Sâbit',
      stance:
        'Ashâbü’l-ferâiz yalnızca Kur’ân’da tayin edilen sabit paylarını alır; artan kısım tüm Müslümanların ortak malı olarak beytülmâle devredilir.',
      evidence:
        'Kur’ânî payların üzerine çıkacak ilave bir nass bulunmaması ve düzenli işleyen beytülmâlin kimsesizlerin mirasçısı olması.',
      adoptedBy: 'İmam Mâlik ve İmam Şâfiî’nin aslî kavilleri (beytülmâl düzenli olduğu sürece)',
    },
    historicalOutcome:
      'Hicrî IV. asırdan itibaren beytülmâlin intizamı bozulunca Şâfiî ve Mâlikî uleması da sahâbe cumhurunun redd görüşüne dönerek uygulamada dört mezhep birleşmiştir.',
    source: 'İbn Kudâme, el-Muğnî, VI, 212; Nevevî, Ravzatü’t-Tâlibîn, VI, 52',
    linkedMeseleId: 'avl-ve-redd-uygulamasi',
  },
  {
    id: 'debate-fatima-bint-kays',
    code: 'İHT-12',
    domain: 'Aile Hukuku',
    title: 'Üç Talâkla Boşanan Kadının İddet Nafaka ve Mesken Hakkı',
    arabicTitle: 'نفقة وسكنى المبتوتة (مناظرة فاطمة بنت قيس)',
    context:
      'Üçüncü talâkla boşanan Fâtıma bint Kays, Hz. Peygamber’in kendisine ne mesken ne de nafaka takdir etmediğini nakledince, Hz. Ömer ve Hz. Âişe bu rivayetin Kur’ân’ın genel hükmüyle ilişkisini sorgulamıştır.',
    sideA: {
      companions: 'Hz. Ömer · Abdullah b. Mes‘ûd · Hz. Âişe',
      stance:
        'Üç talâkla boşanan kadına iddet süresince en azından mesken (ve Hz. Ömer ile İbn Mes‘ûd’a göre hem mesken hem nafaka) hakkı sağlanmalıdır.',
      evidence:
        'Hz. Ömer: “Unutup unutmadığını bilemediğimiz bir kadının sözüyle Rabbimizin Kitabını (Talâk 65/1: ‘Onları evlerinden çıkarmayın’) terk edemeyiz.” Hz. Âişe ise Fâtıma’nın evinin ıssız ve güvensiz olduğu için taşındığını belirtmiştir.',
      adoptedBy: 'Hanefîler (mesken ve nafaka); Mâlikî ve Şâfiîler (yalnızca mesken)',
    },
    sideB: {
      companions: 'Fâtıma bint Kays · Abdullah b. Abbâs (bir rivayette)',
      stance:
        'Hamile olmayan bâin boşanmış kadına kocanın nafaka ve mesken yükümlülüğü yoktur; nafaka yalnızca ric‘î boşanmaya ve hamilelere mahsustur.',
      evidence:
        'Fâtıma bint Kays’ın bizzat kendi davasında Hz. Peygamber’den işittiği “Sana ne nafaka ne de mesken vardır” sahih hadisi.',
      adoptedBy: 'Hanbelî mezhebi ve Zâhirîler (İbn Hazm)',
    },
    historicalOutcome:
      'Haber-i vâhidin Kur’ân’ın umumuna arzı ve hususî vakaların genelleştirilmesi meselesinde usûl kitaplarının en çok tartıştığı sahâbe münazarası olmuştur.',
    source: 'Müslim, Talâk, 36–46; Cessâs, Ahkâmü’l-Kur’ân, V, 353',
  },
  {
    id: 'debate-ila-dort-ay',
    code: 'İHT-13',
    domain: 'Aile Hukuku',
    title: 'Îlâ (Eşine Yaklaşmama Yemini) Süresi Dolunca Boşamanın Şekli',
    arabicTitle: 'أثر مضي أربعة أشهر في الإيلاء: طلاق تلقائي أم بحكم القاضي',
    context:
      'Eşine dört ay veya daha fazla süreyle yaklaşmamaya yemin eden (îlâ yapan) kocanın dört ayı doldurması hâlinde nikâhın kendiliğinden mi sonlanacağı yoksa hâkim müdahalesinin mi gerekeceği ihtilafa konu olmuştur.',
    sideA: {
      companions: 'Hz. Ömer · Hz. Ali · Abdullah b. Mes‘ûd · Abdullah b. Abbâs',
      stance:
        'Koca dört ay içinde yemininden dönüp eşine yaklaşmazsa süre dolduğu anda kendiliğinden bir bâin talâk vuku bulur.',
      evidence:
        'Bakara 2/226–227 ayetlerinde tanınan dört aylık mühlet dolduğunda kadına yönelik zararı (ızrâr) anında sonlandırmak için boşama otomatik gerçekleşir.',
      adoptedBy: 'Hanefî mezhebi',
    },
    sideB: {
      companions: 'Hz. Osman · Hz. Âişe · Abdullah b. Ömer · Zeyd b. Sâbit',
      stance:
        'Dört ayın geçmesiyle kendiliğinden boşama olmaz; koca hâkim huzurunda ya eşine dönmek ya da açıkça boşamak zorunda bırakılır (fe’in abâ tallakahu’l-kâdî).',
      evidence:
        'Ayetteki “Eğer boşamaya azmederlerse” ifadesi kocanın iradî beyanını gösterir; talâkın kendiliğinden düşeceğine dair nass yoktur.',
      adoptedBy: 'Mâlikî, Şâfiî ve Hanbelî mezhepleri',
    },
    historicalOutcome:
      'İki taraf da kadının mağduriyetini dört ayla sınırlamakta birleşmiş, ancak hukukî mekanizmada (otomatik fesih vs. yargısal zorlama) Kûfe ve Medîne yaklaşımları ayrışmıştır.',
    source: 'Buhârî, Talâk, 21; Mâlik, el-Muvatta’, Talâk, 17',
  },
  {
    id: 'debate-sefer-kasr',
    code: 'İHT-14',
    domain: 'İbadet',
    title: 'Seferde Namazları Kısaltmanın (Kasr) Hükmü: Azîmet mi, Ruhsat mı?',
    arabicTitle: 'القصر في السفر: عزيمة واجبة أم رخصة مخيرة',
    context:
      'Hz. Osman’ın hilafetinin son yıllarında Mina’da namazları dört rekât kıldırması ve Hz. Âişe’nin seferde tam kılması üzerine, yolculukta namazı iki rekât kısaltmanın zorunlu mu yoksa tercihe bağlı mı olduğu tartışılmıştır.',
    sideA: {
      companions: 'Hz. Ömer · Abdullah b. Mes‘ûd · Abdullah b. Ömer · Abdullah b. Abbâs',
      stance:
        'Seferde dört rekâtlı namazların iki rekât kılınması aslî farz/azîmettir; bilerek dört rekât kılmak sünnete aykırıdır.',
      evidence:
        'Hz. Peygamber, Hz. Ebû Bekir ve Hz. Ömer’in bütün yolculuklarında aralıksız iki rekât kılması ve “Namaz ilk farz kılındığında ikişer rekât idi; sefer namazı öyle bırakıldı, mukîm namazı artırıldı” hadisi.',
      adoptedBy: 'Hanefî mezhebi (ve bir rivayette Mâlikîlerde müekked sünnet)',
    },
    sideB: {
      companions: 'Hz. Osman · Hz. Âişe',
      stance:
        'Kasr, Allah’ın yolculara tanıdığı bir kolaylık ruhsatıdır; zorluk bulunmadığında veya maslahat gereği dört rekât tam kılmak da sahihtir.',
      evidence:
        'Nisâ 4/101 ayetindeki “kısaltmanızda size bir günah yoktur” (فليس عليكم جناح أن تقصروا) lafzının zorunluluk değil ruhsat ifade etmesi.',
      adoptedBy: 'Şâfiî mezhebi ve Hanbelîlerde bir görüş (kasrı efdal, itmamı caiz görürler)',
    },
    historicalOutcome:
      'İbn Mes‘ûd’un Hz. Osman’ın arkasında dört rekât kılıp “İhtilaf şerdir” demesi, fıkhî görüş farkının cemaat birliğini bozmayacağına dair en yüksek ahlâkî örnek olarak tarihe geçmiştir.',
    source: 'Buhârî, Taksîr, 1; Ebû Dâvûd, Menâsik, 76',
    linkedMeseleId: 'seferilik-ve-kasr',
  },
  {
    id: 'debate-ref-i-yedeyn',
    code: 'İHT-15',
    domain: 'İbadet',
    title: 'Namazda Rükûya Eğilirken ve Kalkarken Ellerin Kaldırılması (Ref‘-i Yedeyn)',
    arabicTitle: 'رفع اليدين عند الركوع والرفع منه في الصلاة',
    context:
      'Namazın başlangıç tekbirinde ellerin kaldırılmasında tam ittifak varken, rükûya giderken ve rükûdan doğrulurken ellerin tekrar kaldırılıp kaldırılmayacağı sahâbe rivayetlerinde iki ayrı tatbikat olarak nakledilmiştir.',
    sideA: {
      companions: 'Abdullah b. Ömer · Ebû Hüreyre · Mâlik b. Huveyris · Vâil b. Hucr',
      stance:
        'İftitah tekbirinde olduğu gibi rükûya eğilirken ve rükûdan doğrulurken de eller omuz veya kulak hizasına kadar kaldırılır.',
      evidence:
        'İbn Ömer’in Buhârî ve Müslim’deki sahih rivayeti ve Medîne’de ömrü boyunca bunu kesintisiz uygulaması.',
      adoptedBy: 'Şâfiî ve Hanbelî mezhepleri',
    },
    sideB: {
      companions: 'Abdullah b. Mes‘ûd · Berâ b. Âzib · Hz. Ali (Kûfe rivayeti)',
      stance:
        'Eller yalnızca başlangıç tekbirinde bir kez kaldırılır, namazın geri kalan rükünlerinde tekrar kaldırılmaz.',
      evidence:
        'İbn Mes‘ûd’un Kûfe’de “Size Resûlullah’ın namazını kıldırayım” diyerek ellerini yalnızca bir defa kaldırması ve namazda sükûneti emreden rivayetler.',
      adoptedBy: 'Hanefî mezhebi ve Mâlikî mezhebinin meşhur görüşü',
    },
    historicalOutcome:
      'Her iki uygulamanın da sahâbe senediyle sabit sünnet çeşitliliği (ihtilâf-ı tenevvü‘) olduğu kabul edilmiş, mezhepler kendi bölgesel rivayet çizgilerini tercih etmiştir.',
    source: 'Buhârî, Ezân, 83; Ebû Dâvûd, Salât, 116',
  },
  {
    id: 'debate-cunup-oruc',
    code: 'İHT-16',
    domain: 'İbadet',
    title: 'İmsak Vaktine Cünüp Olarak Giren Kimsenin Orucunun Sıhhati',
    arabicTitle: 'حكم صوم من أدركه الفجر وهو جنب',
    context:
      'Ebû Hüreyre Medîne’de cünüp sabahlayan kimsenin orucunun geçerli olmayacağına dair fetva verince, Mervân b. el-Hakem konuyu Hz. Âişe ve Ümmü Seleme’ye sordurarak sahâbe içi bir ilmî müzakere başlattı.',
    sideA: {
      companions: 'Hz. Âişe · Ümmü Seleme · Zeyd b. Sâbit',
      stance:
        'İmsak vaktine cünüp giren kimse güneş doğmadan veya sonra gusledip orucuna devam eder; orucu tamamen sahihtir.',
      evidence:
        'Hz. Peygamber’in Ramazan gecelerinde ailesiyle beraber olduktan sonra cünüp olarak fecre ulaşıp ardından guslederek orucunu tuttuğuna dair eşlerinin doğrudan şahitliği ve Bakara 2/187 ayeti.',
      adoptedBy: 'Dört Sünnî mezhebin tamamı (icmâ ile kesinleşti)',
    },
    sideB: {
      companions: 'Ebû Hüreyre (ilk fetvası · Fazl b. Abbâs’tan naklen)',
      stance:
        'İmsak girdiğinde cünüp olan kimsenin o günkü orucu geçersizdir ve kaza etmesi gerekir.',
      evidence:
        'Fazl b. Abbâs’tan işittiği ve erken döneme ait olduğu anlaşılan tekil rivayet.',
      adoptedBy: 'Ebû Hüreyre, Hz. Âişe ve Ümmü Seleme’nin doğrudan şahitliğini öğrenince “Onlar bunu benden daha iyi bilir” diyerek kendi fetvasından rücû etmiştir',
    },
    historicalOutcome:
      'Sahâbenin doğrudan şahitliğe ve hakikate saygı göstererek önceki fetvasından dönmesinin (rücû‘ ile’l-hak) en zarif tarihî örneğidir.',
    source: 'Buhârî, Savm, 22; Müslim, Sıyâm, 76–78',
  },
  {
    id: 'debate-hiyarul-meclis',
    code: 'İHT-17',
    domain: 'Muamelat',
    title: 'Alışverişte Meclis Muhayyerliği (Hıyârü’l-Meclis)',
    arabicTitle: 'ثبوت خيار المجلس بعد تمام الإيجاب والقبول',
    context:
      'Alıcı ve satıcı sözlü olarak icap ve kabulde anlaştıktan sonra aynı oturumdan bedenen ayrılmadan önce tek taraflı cayma haklarının bulunup bulunmadığı, sahâbe döneminden itibaren iki farklı akit teorisi doğurmuştur.',
    sideA: {
      companions: 'Abdullah b. Ömer · Abdullah b. Abbâs · Ebû Berze el-Eslemî',
      stance:
        'Akit sözlü olarak kurulsa dahi taraflar fizikî olarak aynı meclisten ayrılmadıkça her iki tarafın cayma hakkı (hıyârü’l-meclis) vardır.',
      evidence:
        '“Alıcı ve satıcı ayrılmadıkça muhayyerdirler” hadisinin zahirî lafzı ve İbn Ömer’in beğendiği bir alımı kesinleştirmek için birkaç adım yürüyüp dönmesi.',
      adoptedBy: 'Şâfiî ve Hanbelî mezhepleri',
    },
    sideB: {
      companions: 'Abdullah b. Mes‘ûd · (Medîne’de bazı tabiûn ve Irak geleneği)',
      stance:
        'İcap ve kabulün karşılıklı rıza ile birleşmesiyle satış akdi derhal bağlayıcı hâle gelir; bedenen ayrılmayı beklemek gerekmez.',
      evidence:
        'Nisâ 4/29 (“karşılıklı rızaya dayalı ticaret”) ve Mâide 5/1 (“akitlere vefa gösterin”) ayetleri; hadisteki ayrılmanın sözlü pazarlık aşamasından ayrılma anlamına gelmesi.',
      adoptedBy: 'Hanefî ve Mâlikî mezhepleri',
    },
    historicalOutcome:
      'İslam borçlar hukukunda “sözleşmenin kurulma ve bağlayıcılık anı” doktrininin iki ana modelini oluşturmuştur.',
    source: 'Buhârî, Büyû‘, 42; İbn Rüşd, Bidâyetü’l-Müctehid, II, 170',
  },
  {
    id: 'debate-ata-tesviye-tefdil',
    code: 'İHT-18',
    domain: 'Muamelat',
    title: 'Beytülmâl Gelirlerinin Dağıtımında Eşitlik (Tesviye) mi, Kıdem (Tefdîl) mi?',
    arabicTitle: 'قسمة عطاء بيت المال: التسوية أم التفضيل بالسابقة',
    context:
      'Fetihlerle devlet hazinesi büyüyünce vatandaşlara bağlanan yıllık atâ (maaş/destek) ödemelerinin herkese eşit mi yoksa İslam’a hizmet ve Bedir kıdemine göre farklı mı verileceği dört halife arasında değişen bir maliye politikası ihtilafı doğurmuştur.',
    sideA: {
      companions: 'Hz. Ebû Bekir · Hz. Ali',
      stance:
        'Kamu hazinesinden yapılan geçim desteği dağıtımında tüm Müslümanlar arasında tam eşitlik (tesviye) uygulanır.',
      evidence:
        'Hz. Ebû Bekir: “Hizmet ve faziletin mükâfatı ahirette Allah’a aittir; bu ise dünyada geçim işidir, geçimde eşitlik fazilete göre ayrımdan daha hayırlıdır.”',
      adoptedBy: 'İmam Şâfiî ve kamu sosyal eşitlik yaklaşımı',
    },
    sideB: {
      companions: 'Hz. Ömer · Hz. Osman (kısmen)',
      stance:
        'Dîvân kayıtlarında Bedir gazileri, Muhâcir ve Ensâr öncüleri ile İslam’a erken hizmet edenlere daha yüksek tahsisat (tefdîl) bağlanır.',
      evidence:
        'Hz. Ömer: “Resûlullah ile birlikte savaşanla ona karşı savaşmış olanı bir tutmam.” (Ömrünün son yılında ise artan gelirlerle eşitliğe dönmeyi düşündüğü nakledilir.)',
      adoptedBy: 'Hanefî ve Mâlikî kamu hukuku literatüründe devlet başkanının maslahat tercihi',
    },
    historicalOutcome:
      'Kamu maliyesinde kaynak dağılımının sabit taabbüdî bir formül değil, dönemin iktisadî ve sosyal şartlarına göre belirlenen siyâset-i şer‘iyye alanı olduğu tescil edilmiştir.',
    source: 'Ebû Ubeyd, Kitâbü’l-Emvâl, s. 240–244; Ebû Yûsuf, el-Harâc, s. 42',
  },
  {
    id: 'debate-dalletul-ibil',
    code: 'İHT-19',
    domain: 'Muamelat',
    title: 'Kayıp Develerin (Dâlletü’l-İbil) Muhafaza Usûlü',
    arabicTitle: 'الاختلاف في التصرف بضالة الإبل عند تغير الزمان',
    context:
      'Hz. Peygamber başıboş gezen kayıp develerin kendi suyunu ve otunu bulabileceği gerekçesiyle alınmamasını emretmişti. Ancak sonraki yıllarda hırsızlık ve gasp artınca sahâbe arasında üç farklı çözüm ortaya çıkmıştır.',
    sideA: {
      companions: 'Hz. Osman',
      stance:
        'Kayıp develer toplanır, ilan edilir, ardından satılarak bedeli sahibi çıkıncaya kadar beytülmâlde muhafaza edilir.',
      evidence:
        'Zamanın ve toplumsal emniyetin değişmesiyle (tegayyür-i zamân) devenin başıboş bırakılması artık onu korumuyor, hırsızların eline düşmesine yol açıyordu.',
      adoptedBy: 'Hanefî ve Mâlikîlerde (hâkim izniyle satış) maslahat yaklaşımı',
    },
    sideB: {
      companions: 'Hz. Ali · Abdullah b. Ömer',
      stance:
        'Hz. Ali kayıp develeri satmak yerine devlet ahırlarında besleyip aynen sahibine iade etmiş; İbn Ömer ise nebevî nehyin zahirine uyarak dokunulmamasını tercih etmiştir.',
      evidence:
        'Mal sahibinin hayvanını aynen bulma hakkı ve Hz. Peygamber’in “Ona dokunma, sahibi onu bulur” hadisinin korunması.',
      adoptedBy: 'Şâfiî ve Hanbelîlerde (devlet başkanının koruması veya bırakılması) farklılaşan tercihler',
    },
    historicalOutcome:
      'Aynı maksadı (malın korunması) gerçekleştirmek için değişen toplumsal güvenlik şartlarına göre araçların nasıl güncellenebileceğinin (Mecelle md. 39) klasik örneği olmuştur.',
    source: 'Mâlik, el-Muvatta’, Akdiye, 46; İbn Ebî Şeybe, el-Musannef, IV, 439',
  },
  {
    id: 'debate-ine-satisi',
    code: 'İHT-20',
    domain: 'Muamelat',
    title: 'Îne Satışı (Vadeli Satıp Peşin Daha Ucuza Geri Alma) İşlemi',
    arabicTitle: 'حكم بيع العينة بين اعتبار المقصد واعتبار ظاهر العقد',
    context:
      'Zeyd b. Erkam’ın bir cariyeyi vadeli 800 dirheme satıp ardından peşin 600 dirheme geri alması üzerine Hz. Âişe bu muameleye sert tepki göstermiş ve İslam akit hukukunun en köklü metodolojik tartışmalarından biri başlamıştır.',
    sideA: {
      companions: 'Hz. Âişe · Abdullah b. Abbâs · Enes b. Mâlik',
      stance:
        'Îne satışı, alım-satım kılıfı altında faizli borçlanmaya açılan bir hîledir (sedd-i zerâi); haram ve hukuken geçersizdir.',
      evidence:
        'Mal aynı kişinin eline geri dönerken ortada yalnızca 600 peşin karşılığı 800 vadeli borç kalması ve akitlerde lafızdan ziyade gerçek maksada itibar edilmesi.',
      adoptedBy: 'Hanefî, Mâlikî ve Hanbelî mezhepleri',
    },
    sideB: {
      companions: 'Zeyd b. Erkam (ilk uygulaması)',
      stance:
        'Önceki satıştan bağımsız iki ayrı icap ve kabul gerçekleştiği için işlem zahirî akit rükünleri bakımından hukuken geçerlidir.',
      evidence:
        'Sözleşmelerde gizli niyetler değil dışa yansıyan rükün ve şartların (zahir-i akit) hukukî geçerliliği tayin etmesi.',
      adoptedBy: 'İmam Şâfiî (hukuken sahih, dinen mekruh) ve Zâhirîler',
    },
    historicalOutcome:
      'Akitlerde “zahirî şekil” (Şâfiî) ile “iktisadî maksat ve sedd-i zerâi” (Hanefî–Mâlikî–Hanbelî) eksenleri arasındaki en belirgin fıkhî ayrışma noktası olmuştur.',
    source: 'Dârekutnî, es-Sünen, III, 52; İbn Kayyim, İ‘lâmü’l-Muvakkiîn, III, 179',
    linkedMeseleId: 'bey-bil-vefa',
  },
  {
    id: 'debate-yetim-zekat',
    code: 'İHT-21',
    domain: 'Muamelat',
    title: 'Yetim ve Küçük Çocukların Mallarından Zekât Alınması',
    arabicTitle: 'وجوب الزكاة في مال الصبي واليتيم والمجنون',
    context:
      'Bülûğa ermemiş yetimlerin veya akıl hastalarının nisap miktarını aşan mallarından zekât verilip verilmeyeceği, zekâtın “mali hak” mı yoksa “şahsî ibadet” mi olduğu tartışmasına dayanmıştır.',
    sideA: {
      companions: 'Hz. Ömer · Hz. Ali · Hz. Âişe · Abdullah b. Ömer · Câbir',
      stance:
        'Çocuk ve akıl hastasının nisaba ulaşan malından velisi tarafından zekât ödenir; sermayenin erimemesi için veli bu malı ticarette işletmelidir.',
      evidence:
        'Tevbe 9/103 (“Mallarından sadaka al”) ayetinin malı esas alması ve zekâtın fakirin zengin malındaki hukukî payı olması.',
      adoptedBy: 'Mâlikî, Şâfiî ve Hanbelî mezhepleri',
    },
    sideB: {
      companions: 'Abdullah b. Mes‘ûd · Abdullah b. Abbâs (bir rivayette)',
      stance:
        'Zekât niyet gerektiren bir ibadettir; bülûğa ermeyen çocuk ve akıl hastası ibadetle mükellef olmadığından (öşür hariç) mallarından zekât gerekmez.',
      evidence:
        '“Üç kişiden kalem (mükellefiyet) kaldırılmıştır: Bülûğa erinceye kadar çocuktan…” hadisi.',
      adoptedBy: 'Hanefî mezhebi',
    },
    historicalOutcome:
      'Zekâtın hukukî mahiyeti (ibadet yönü vs. sosyal maliye hakkı yönü) konusunda Hanefîler ile diğer üç mezhep arasındaki temel sistematik farkı belirlemiştir.',
    source: 'Mâlik, el-Muvatta’, Zekât, 12; İbn Ebî Şeybe, el-Musannef, II, 378',
    linkedMeseleId: 'zekatta-temlik-sarti',
  },
  {
    id: 'debate-mefvuda-mehir',
    code: 'İHT-22',
    domain: 'Aile Hukuku',
    title: 'Mehir Tayin Edilmeden Zifaf Öncesi Kocası Ölen Kadının Mehir Hakkı',
    arabicTitle: 'مهر المفوضة إذا مات زوجها قبل الدخول (قضية بروع بنت واشق)',
    context:
      'Nikâh kıyılırken mehir miktarı belirlenmemiş (tefvîz nikâhı) ve zifaf gerçekleşmeden kocası vefat etmiş bir kadının mirasa ek olarak emsal mehir (mehr-i misl) alıp alamayacağı sahâbe arasında ihtilafa konu olmuştur.',
    sideA: {
      companions: 'Abdullah b. Mes‘ûd · Ma‘kıl b. Sinân el-Eşcaî',
      stance:
        'Kadına akranlarının mehri ölçüsünde tam mehr-i misl verilir, ayrıca kocasına mirasçı olur ve vefat iddeti bekler.',
      evidence:
        'İbn Mes‘ûd’un bir aylık tefekkür sonrası yaptığı içtihadın, Ma‘kıl b. Sinân’ın naklettiği Berva‘ bint Vâşık hadisiyle tam olarak örtüşmesi.',
      adoptedBy: 'Hanefî ve Hanbelî mezhepleri (ve İmam Şâfiî’nin kadîm kavli)',
    },
    sideB: {
      companions: 'Hz. Ali · Zeyd b. Sâbit · Abdullah b. Ömer · Abdullah b. Abbâs',
      stance:
        'Kadın kocasına mirasçı olur ve vefat iddeti bekler; ancak hem mehir belirlenmediği hem zifaf olmadığı için ayrıca mehir almaz.',
      evidence:
        'Hz. Ali, Berva‘ rivayetini tekil bedevî şahitliği olarak ihtiyatla karşılamış ve Bakara 2/236’daki zifaf öncesi mehir düşmesi hükmüne kıyas yapmıştır.',
      adoptedBy: 'Mâlikî mezhebi ve İmam Şâfiî’nin cedîd kavli',
    },
    historicalOutcome:
      'Sahâbenin hadis rivayetlerinin sübût şartlarını değerlendirmedeki titizliğini ve akit/ölüm hükümlerine yaklaşım farkını gösteren en ünlü aile hukuku münazaralarındandır.',
    source: 'Ebû Dâvûd, Nikâh, 31; Beyhakî, es-Sünenü’l-Kübrâ, VII, 245',
  },
  {
    id: 'debate-hul-fesih-talak',
    code: 'İHT-23',
    domain: 'Aile Hukuku',
    title: 'Hul‘ (Bedel Karşılığı Boşanma) Talâk mıdır, Nikâhın Feshi midir?',
    arabicTitle: 'تكييف الخلع: هل هو طلاق بائن أم فسخ لا ينقص عدد الطلقات',
    context:
      'Kadının malî bedel ödeyerek evlilikten ayrılması (hul‘/muhâlea) hâlinde bunun kocanın üç talâk hakkından birini eksiltip eksiltmeyeceği, Bakara 2/229–230 ayetlerinin dizilişi üzerinden tartışılmıştır.',
    sideA: {
      companions: 'Hz. Ömer · Hz. Ali · Abdullah b. Mes‘ûd · Zeyd b. Sâbit',
      stance:
        'Hul‘ bir bâin talâk sayılır ve kocanın sahip olduğu üç talâk hakkından birini eksiltir.',
      evidence:
        'Evliliğin kocanın rızası ve boşama lafzıyla sonlanması sebebiyle talâk hükümlerine tâbi olması.',
      adoptedBy: 'Hanefî, Mâlikî ve İmam Şâfiî’nin cedîd kavli',
    },
    sideB: {
      companions: 'Abdullah b. Abbâs · Hz. Osman (bir rivayette) · Abdullah b. Ömer (bir rivayette)',
      stance:
        'Hul‘ talâk değil nikâh akdinin karşılıklı bedelle feshidir; dolayısıyla talâk sayısından düşmez.',
      evidence:
        'İbn Abbâs: “Allah Bakara 2/229’da iki talâkı andı, sonra hul‘ü zikretti, ardından 2/230’da üçüncü talâkı bildirdi. Hul‘ talâk olsaydı dört talâk olurdu!”',
      adoptedBy: 'Hanbelî mezhebi, İmam Şâfiî’nin kadîm kavli ve İbn Teymiyye',
    },
    historicalOutcome:
      'İbn Abbâs’ın ayet dizilişine (siyâk-sibâk) dayalı ince hukukî çıkarımı, sonraki asırlarda aile hukuku ıslahatlarında sıkça referans alınmıştır.',
    source: 'İbn Ebî Şeybe, el-Musannef, IV, 122; İbn Kudâme, el-Muğnî, VII, 246',
  },
  {
    id: 'debate-rada-sayisi',
    code: 'İHT-24',
    domain: 'Aile Hukuku',
    title: 'Süt Akrabalığında (Radâ‘) Haramlık Doğuran Emzirme Sayısı',
    arabicTitle: 'مقدار الرضاع المحرم بين قليل الرضاع وخمس رضعات',
    context:
      'İki yaş içindeki bir bebeğin başka bir kadından süt emmesiyle evlilik engeli doğuran süt akrabalığının tek bir yudumla mı yoksa belirli sayıda doyurucu emzirmeyle mi sabit olacağı tartışılmıştır.',
    sideA: {
      companions: 'Hz. Âişe · Abdullah b. Zübeyr',
      stance:
        'Süt akrabalığının sabit olması için iki yaş içinde ayrı ayrı beş doyurucu emzirme (hamsü radaât) şarttır; bir veya iki emme haramlık doğurmaz.',
      evidence:
        'Hz. Âişe’nin Müslim’deki “On emzirme beş bilinen emzirmeyle neshedildi” rivayeti ve “Bir veya iki emme haram kılmaz” hadisi.',
      adoptedBy: 'Şâfiî ve Hanbelî mezhepleri',
    },
    sideB: {
      companions: 'Hz. Ali · Abdullah b. Mes‘ûd · Abdullah b. Ömer · Abdullah b. Abbâs',
      stance:
        'Az veya çok, bebeğin midesine ulaşan bir kez emme dahi süt akrabalığını kesin olarak sabit kılar.',
      evidence:
        'Nisâ 4/23 ayetindeki “Sizi emziren süt anneleriniz” ifadesinin sayı belirtmeden mutlak gelmesi ve “Nesep sebebiyle haram olanlar süt sebebiyle de haramdır” hadisi.',
      adoptedBy: 'Hanefî ve Mâlikî mezhepleri',
    },
    historicalOutcome:
      'Mutlak Kur’ân lafzının haber-i vâhidle takyîd edilip edilemeyeceği konusundaki usûl farklılığının aile hukukundaki en net yansımasıdır.',
    source: 'Müslim, Radâ‘, 24; Mâlik, el-Muvatta’, Radâ‘, 17',
  },
  {
    id: 'debate-talak-i-far',
    code: 'İHT-25',
    domain: 'Miras Hukuku',
    title: 'Ölüm Hastalığında (Maraz-ı Mevt) Boşanan Eşin Mirasçılığı (Talâk-ı Fâr)',
    arabicTitle: 'توريث المطلقة في مرض الموت (طلاق الفارّ)',
    context:
      'Ölüm döşeğindeki kocanın eşini mirastan mahrum etmek amacıyla bâin talâkla boşaması hâlinde kadının yine de mirasçı sayılıp sayılmayacağı, Abdurrahman b. Avf vakasıyla gündeme gelmiştir.',
    sideA: {
      companions: 'Hz. Osman · Hz. Ömer · Hz. Ali · Hz. Âişe',
      stance:
        'Kötü niyetli mirastan kaçırmaya engel olmak için boşanan kadın yine mirasçı olur (Hz. Osman iddet bitse dahi mirasçı kılmıştır).',
      evidence:
        'Kötü kastın zıddıyla cezalandırılması (sedd-i zerâi ve Mecelle md. 99: isticâl kaidesi) ve kadının doğmak üzere olan miras hakkının korunması.',
      adoptedBy: 'Hanefî (iddet içinde), Mâlikî (iddet bitse de), Hanbelî (evlenmedikçe)',
    },
    sideB: {
      companions: 'Abdullah b. Zübeyr',
      stance:
        'Bâin talâk sahih olarak gerçekleştiğinde evlilik bağı kopmuştur; artık aralarında mirasçılık sebebi kalmadığından kadın miras alamaz.',
      evidence:
        'Mirasın Kur’ân’da evlilik bağının devamına bağlanmış olması ve bâtınî niyet üzerine miras hükmü kurulamayacağı görüşü.',
      adoptedBy: 'İmam Şâfiî (cedîd kavlinde) ve Zâhirîler',
    },
    historicalOutcome:
      'Dört mezhepten üçü hakkın kötüye kullanılmasını engelleyen Hz. Osman içtihadını benimsemiş, İmam Şâfiî ise şeklî evlilik bağı ölçütünü korumuştur.',
    source: 'Mâlik, el-Muvatta’, Talâk, 38; İbn Kudâme, el-Muğnî, VII, 307',
    linkedMeseleId: 'maraz-i-mevt-tasarruflari-ve-far-talaki',
  },
  {
    id: 'debate-anne-iki-kardes',
    code: 'İHT-26',
    domain: 'Miras Hukuku',
    title: 'Annenin Payını 1/3’ten 1/6’ya Düşüren Kardeş Sayısı: İki mi, Üç mü?',
    arabicTitle: 'حجب الأم من الثلث إلى السدس: بالأخوين أم بثلاثة إخوة',
    context:
      'Nisâ 4/11 ayetindeki “Eğer kardeşleri (ihve) varsa annenin payı 1/6’dır” hükmündeki çoğul (cemi‘) ifadesinin iki kardeşi kapsayıp kapsamadığı Hz. Osman ile İbn Abbâs arasında doğrudan tartışılmıştır.',
    sideA: {
      companions: 'Hz. Osman · Hz. Ömer · Zeyd b. Sâbit · Abdullah b. Mes‘ûd',
      stance:
        'İki kardeşin varlığı (erkek veya kız) annenin payını 1/3’ten 1/6’ya düşürmek için yeterlidir.',
      evidence:
        'Sahâbe döneminin başından beri yerleşen uygulama ve baba ile çocukların geçim yükü açısından iki kardeşin çoğul etkisi doğurması.',
      adoptedBy: 'Dört Sünnî mezhebin tamamı (Hanefî, Mâlikî, Şâfiî, Hanbelî)',
    },
    sideB: {
      companions: 'Abdullah b. Abbâs',
      stance:
        'Arapçada iki kişi tesniye (ikil), en az üç kişi cemi‘ (çoğul) olduğundan iki kardeş anneyi 1/3’ten düşüremez; en az üç kardeş bulunmalıdır.',
      evidence:
        'Hz. Osman’a yönelttiği “Senin kavminin (Kureyş’in) dilinde iki kişi ‘ihve’ (çoğul) değildir!” şeklindeki filolojik itiraz.',
      adoptedBy: 'Sünnî mezheplerde kabul görmemiş, usûl-i fıkıhta “ekallü’l-cem‘” bahsinin klasik delili olarak kalmıştır',
    },
    historicalOutcome:
      'Hz. Osman’ın “Benden önce yerleşmiş sahâbe uygulamasını bozamam” cevabı, yerleşik hukukî istikrar ve sahâbe icmâının önemini göstermiştir.',
    source: 'Beyhakî, es-Sünenü’l-Kübrâ, VI, 226; Kurtubî, el-Câmi‘, V, 72',
  },
  {
    id: 'debate-zevul-erham',
    code: 'İHT-27',
    domain: 'Miras Hukuku',
    title: 'Zevü’l-Erhâmın (Kızın Çocukları, Dayı, Teyze, Hala) Mirasçılığı',
    arabicTitle: 'توريث ذوي الأرحام عند عدم أصحاب الفروض والعصبات',
    context:
      'Kur’ân’da sabit payı zikredilmeyen ve asabe de olmayan kızın çocukları, kız kardeş çocukları, dayı, teyze ve hala gibi akrabaların (zevü’l-erhâm) beytülmâlden önce mirasçı olup olmayacağı tartışılmıştır.',
    sideA: {
      companions: 'Hz. Ömer · Hz. Ali · Abdullah b. Mes‘ûd · Abdullah b. Abbâs · Muâz b. Cebel',
      stance:
        'Ashâbü’l-ferâiz ve asabe bulunmadığında zevü’l-erhâm akrabaları beytülmâlden önce mirasçı olur.',
      evidence:
        '“Dayı, vârisi olmayanın vârisidir” hadisi ve Enfâl 8/75 (“Akrabalar birbirlerine daha yakındırlar”) ayeti.',
      adoptedBy: 'Hanefî ve Hanbelî mezhepleri (ve sonraki Şâfiî/Mâlikî uleması)',
    },
    sideB: {
      companions: 'Zeyd b. Sâbit · Abdullah b. Ömer',
      stance:
        'Zevü’l-erhâm mirasçı olamaz; farz sahibi ve asabe yoksa tereke tüm Müslümanların ortak hazinesi olan beytülmâle intikal eder.',
      evidence:
        'Kur’ân’da payları tayin edilmeyen kimselere kıyasla miras ihdas edilemeyeceği ve beytülmâlin kamu yararını temsil ettiği gerekçesi.',
      adoptedBy: 'İmam Mâlik ve İmam Şâfiî’nin aslî kavilleri',
    },
    historicalOutcome:
      'Tarihî süreçte düzenli beytülmâl şartı ortadan kalkınca dört mezhebin tamamında zevü’l-erhâmın mirasçılığı (ehl-i karâbet veya ehl-i tenzîl usûlleriyle) tatbik edilmiştir.',
    source: 'Tirmizî, Ferâiz, 12; İbn Kudâme, el-Muğnî, VI, 204',
    linkedMeseleId: 'zevul-erhamin-mirasciligi',
  },
  {
    id: 'debate-icki-haddi',
    code: 'İHT-28',
    domain: 'İbadet',
    title: 'İçki İçme Haddinin Miktarı: 40 Değnek mi, 80 Değnek mi?',
    arabicTitle: 'مقدار حد شرب الخمر: أربعون أم ثمانون جلدة',
    context:
      'Hz. Peygamber ve Hz. Ebû Bekir dönemlerinde içki içenlere yaklaşık 40 değnek vurulurken, Hz. Ömer devrinde içki vakalarının artması üzerine cezanın artırılıp artırılamayacağı istişare edilmiştir.',
    sideA: {
      companions: 'Hz. Ömer · Hz. Ali · Abdurrahman b. Avf · İbn Mes‘ûd',
      stance:
        'Caydırıcılığı sağlamak ve iftira (kazf) haddine kıyas yapmak suretiyle içki haddi 80 değnek olarak uygulanır.',
      evidence:
        'Hz. Ali’nin “İçen sarhoş olur, sarhoş olan hezeyan eder, hezeyan eden iftira atar; iftira cezası seksen değnektir” kıyası ve Abdurrahman b. Avf’ın “Hadlerin en hafifi 80’dir” tespiti.',
      adoptedBy: 'Hanefî, Mâlikî ve Hanbelî mezhepleri',
    },
    sideB: {
      companions: 'Hz. Ebû Bekir · Hz. Ali (Velîd b. Ukbe vakasındaki açıklaması)',
      stance:
        'Aslî şer‘î had 40 değnektir; 80’e çıkarılan kısım devlet başkanının toplumsal maslahata göre uygulayabileceği ilave ta‘zîrdir.',
      evidence:
        'Hz. Ali’nin Velîd b. Ukbe’ye kırk değnek vurdurup “Resûlullah kırk, Ebû Bekir kırk, Ömer seksen vurdu; hepsi sünnettir, ama kırk bana daha sevimlidir” açıklaması.',
      adoptedBy: 'Şâfiî mezhebi (ve Hanbelîlerde bir rivayet)',
    },
    historicalOutcome:
      'Ceza hukukunda sabit had ile devletin caydırıcı ta‘zîr yetkisi arasındaki ilişkiyi belirleyen en temel sahâbe içtihatlarından biri olmuştur.',
    source: 'Müslim, Hudûd, 38; Mâlik, el-Muvatta’, Eşribe, 1',
  },
  {
    id: 'debate-temettu-hacci',
    code: 'İHT-29',
    domain: 'İbadet',
    title: 'Hac Aylarında Umre ile Haccı Birleştirme (Temettu‘ Haccı)',
    arabicTitle: 'التمتع بالعمرة إلى الحج بين الرخصة وسياسة عمارة البيت',
    context:
      'Hac mevsiminde önce umre yapıp ihramdan çıkarak ardından hacca niyetlenmenin (temettu‘) mi yoksa yılın farklı aylarında ayrı ayrı umre ve hac yapmanın (ifrâd) mı daha faziletli olduğu sahâbe arasında tartışılmıştır.',
    sideA: {
      companions: 'Abdullah b. Abbâs · Hz. Ali · Abdullah b. Ömer',
      stance:
        'Temettu‘ haccı Kur’ân (Bakara 2/196) ve Veda Haccı sünnetiyle sabit, ümmet için kolaylık sağlayan son derece faziletli bir ibadettir.',
      evidence:
        'Hz. Ali’nin “Hiç kimsenin sözü için Resûlullah’ın sünnetini terk etmem” diyerek hac ve umreye birlikte niyetlenmesi ve İbn Ömer’in “Allah’ın Kitabı mı yoksa Ömer’in sözü mü uyulmaya daha layıktır?” sözü.',
      adoptedBy: 'Hanbelî (temettu‘ efdal) ve dört mezhebin tamamında temettu‘un cevazı',
    },
    sideB: {
      companions: 'Hz. Ömer · Hz. Osman',
      stance:
        'Temettu‘ haram kılınmamakla birlikte, Kâbe’nin yılın diğer aylarında tenhalaşmaması ve hac ile umrenin ayrı seferlerle ihya edilmesi için ifrâd haccı teşvik edilmelidir.',
      evidence:
        'Hz. Ömer’in “Biliyorum ki Resûlullah bunu yaptı; ancak insanların yılın diğer aylarında da Kâbe’yi ziyaret etmesini istiyorum” şeklindeki idarî maslahat açıklaması.',
      adoptedBy: 'Mâlikî ve Şâfiîler (ifrâdı efdal görürler); Hanefîler (kırânı efdal, temettu‘u ikinci sırada görür)',
    },
    historicalOutcome:
      'İki halifenin tavsiyesinin haram kılma değil “efdal olana yönlendirme” olduğu anlaşılmış ve dört mezhep her üç hac türünün de (ifrâd, temettu‘, kırân) sahih olduğunda ittifak etmiştir.',
    source: 'Buhârî, Hac, 34; Müslim, Hac, 161–169',
  },
  {
    id: 'debate-oluye-aglama-istidrak',
    code: 'İHT-30',
    domain: 'Usûl & Metodoloji',
    title: 'Rivayetlerin Kur’ân’ın Küllî İlkelerine Arzı: Ölünün Ailesinin Ağlamasıyla Azabı',
    arabicTitle: 'عرض أخبار الآحاد على كليات القرآن (تعذيب الميت ببكاء أهله)',
    context:
      'Hz. Ömer ve Abdullah b. Ömer’in “Ölü, ailesinin kendisine ağlamasıyla azap görür” rivayetini nakletmesi üzerine Hz. Âişe bu ifadenin Kur’ân’ın şahsî sorumluluk ilkesiyle bağdaşmadığını belirterek meşhur istidrâkini yapmıştır.',
    sideA: {
      companions: 'Hz. Âişe · Abdullah b. Abbâs',
      stance:
        'Hiçbir ölü, kendi iradesi ve vasiyeti olmadan ailesinin arkasından ağlaması sebebiyle azap görmez; rivayet söylendiği özel bağlamla (sebeb-i vürûd) anlaşılmalıdır.',
      evidence:
        '“Hiçbir günahkâr başkasının günah yükünü yüklenmez” (En‘âm 6/164) ayeti ve Hz. Peygamber’in bu sözü, başında ağlanan bir Yahudi cenazesi geçerken sarf etmiş olması.',
      adoptedBy: 'Dört mezhep ve hadis şârihleri (rivayeti vasiyet veya bağlamla te’vil ederek uzlaştırmıştır)',
    },
    sideB: {
      companions: 'Hz. Ömer · Abdullah b. Ömer',
      stance:
        'Nebevî uyarıyı zahirî lafzıyla aktararak cenaze arkasından yüksek sesle feryat ve ağıt yakılmasını (niyâha) kesin biçimde engellemişlerdir.',
      evidence:
        'Hz. Peygamber’in niyâha (cahiliye ağıtı) yasağına dair bizzat işittikleri lafızlar.',
      adoptedBy: 'Niyâha ve feryadın haramlığı hususunda dört mezhep ittifak etmiş, azap meselesinde Hz. Âişe’nin Kur’ânî ölçütü esas alınmıştır',
    },
    historicalOutcome:
      'Hadis ve fıkıh usûlünde “rivayetin bağlamı (sebeb-i vürûd)” ve “metnin Kur’ân bütünlüğüne arzı” disiplinlerinin en temel kurucu münazarası kabul edilir.',
    source: 'Buhârî, Cenâiz, 33; Zerkeşî, el-İcâbe, s. 96',
  },
  {
    id: 'debate-cunup-teyemmum',
    code: 'İHT-31',
    domain: 'İbadet',
    title: 'Su Bulunamadığında Cünüp Kimsenin Teyemmüm Yapması',
    arabicTitle: 'تيمم الجنب عند فقد الماء (مناظرة عمر وابن مسعود مع عمار وعلي)',
    context:
      'Yolculukta veya suyun bulunmadığı hâllerde cünüp olan kişinin küçük abdestsizlik gibi teyemmüm ederek namaz kılıp kılamayacağı konusunda Hz. Ömer ile İbn Mes‘ûd bir tarafta, Hz. Ali, Ammâr b. Yâsir ve İbn Abbâs diğer tarafta yer almıştır.',
    sideA: {
      companions: 'Hz. Ali · Ammâr b. Yâsir · Abdullah b. Abbâs · Ebû Mûsâ el-Eş‘arî',
      stance:
        'Su bulunmadığında veya suyu kullanmak zarar verdiğinde cünüp kimse de tıpkı abdestsiz kimse gibi temiz toprakla teyemmüm edip namazını kılar.',
      evidence:
        'Nisâ 4/43 ve Mâide 5/6 ayetlerindeki “cünüp iseniz… su bulamazsanız temiz toprakla teyemmüm edin” emri ile Hz. Peygamber’in Ammâr b. Yâsir’e “Ellerini yere vurup yüzünü ve ellerini meshetmen yeterliydi” öğretisi.',
      adoptedBy: 'Dört Sünnî mezhebin tamamı (icmâ ile istikrar buldu)',
    },
    sideB: {
      companions: 'Hz. Ömer · Abdullah b. Mes‘ûd',
      stance:
        'Teyemmüm yalnızca küçük abdestsizlik (hades-i asgar) içindir; cünüp kimse su buluncaya kadar teyemmümle namaz kılmaz.',
      evidence:
        'Abdestsizliğin toprakla temizlenmesini cünüplüğün ağır hükmünden ayrı tutmaları ve Ammâr’ın rivayetine ihtiyatla yaklaşmaları.',
      adoptedBy: 'Sonraki dönemde terk edilmiş münferid sahâbe görüşü (İbn Mes‘ûd’un sonradan rücû ettiği rivayet edilir)',
    },
    historicalOutcome:
      'Dört mezhep, Kur’ân ayetinin açık sırası ve Ammâr b. Yâsir hadisi doğrultusunda cünüp kimsenin teyemmümle namaz kılabileceğinde ittifak etmiştir.',
    source: 'Buhârî, Teyemmüm, 4–8; İbn Ebî Şeybe, el-Musannef, I, 146',
    linkedMeseleId: 'teyemmumde-toprak-ve-darb',
  },
  {
    id: 'debate-lems-abdest',
    code: 'İHT-32',
    domain: 'İbadet',
    title: 'Kadına Dokunmanın (Lemsü’n-Nisâ) Abdesti Bozup Bozmaması',
    arabicTitle: 'نقض الوضوء بلمس المرأة (تأويل لفظ الملامسة في آية النساء)',
    context:
      'Nisâ 4/43 ve Mâide 5/6 ayetlerinde geçen “ev lâmestümü’n-nisâe” (kadınlara dokunduğunuzda) ifadesinin hakiki anlamda elle dokunmayı mı yoksa kinaye yoluyla cinsel birleşmeyi mi ifade ettiği sahâbe arasında iki ana yoruma ayrılmıştır.',
    sideA: {
      companions: 'Abdullah b. Abbâs · Hz. Âişe · Hz. Ali',
      stance:
        'Ayetteki “mülâmese” edep gereği kullanılan bir kinaye olup cinsel ilişki (cimâ) anlamındadır; eşe veya yabancı kadına sırf elle dokunmak abdesti bozmaz.',
      evidence:
        'Hz. Âişe’nin, Hz. Peygamber’in gece namazında secdeye giderken ayaklarına dokunduğunu ve eşlerinden birini öpüp abdest tazelemeden namaza çıktığını rivayet etmesi.',
      adoptedBy: 'Hanefî mezhebi (ve şehvetsiz temasta Hanbelî–Mâlikîler)',
    },
    sideB: {
      companions: 'Abdullah b. Ömer · Abdullah b. Mes‘ûd · Hz. Ömer (bir rivayette)',
      stance:
        'Ayetteki “lems” kelimesi hakiki mânada ten temasıdır; mahrem olmayan veya eşe (şehvetle yahut mutlak olarak) dokunmak abdesti bozar.',
      evidence:
        'Lafızda aslın hakikat olması ilkesi; İbn Ömer’in “Kişinin hanımını öpmesi veya eliyle dokunması mülâmese kapsamındadır, abdest gerekir” fetvası.',
      adoptedBy: 'Şâfiî mezhebi (mutlak ten teması bozar); Mâlikî ve Hanbelîler (şehvet şartıyla bozar)',
    },
    historicalOutcome:
      'Usûl-i fıkıhta “hakikat-kinaye çatışması”nın en klasik örneği olmuş ve mezhepler arasında mutlak bozma (Şâfiî), şehvetle bozma (Mâlikî–Hanbelî) ve bozmama (Hanefî) şeklinde üçlü taksim doğmuştur.',
    source: 'Mâlik, el-Muvatta’, Tahâret, 65; İbn Ebî Şeybe, el-Musannef, I, 43',
    linkedMeseleId: 'abdestte-kan-ve-ten-temasi',
  },
  {
    id: 'debate-kan-abdest',
    code: 'İHT-33',
    domain: 'İbadet',
    title: 'Vücuttan Akan Kanın Abdesti Bozup Bozmaması',
    arabicTitle: 'نقض الوضوء بخروج الدم السائل من غير السبيلين',
    context:
      'Ön ve arka mahreç dışında burun kanaması, yara kanaması veya hacamat gibi vücudun herhangi bir yerinden çıkan kanın abdesti bozup bozmayacağı Irak ve Hicaz sahâbîleri arasında ihtilafa konu olmuştur.',
    sideA: {
      companions: 'Hz. Ömer · Hz. Ali · Abdullah b. Mes‘ûd · Zeyd b. Sâbit',
      stance:
        'Yarasından veya burnundan çıkıp yara çevresine taşarak akan kan necasetin bedenden çıkışı sayılır ve abdesti bozar.',
      evidence:
        'Hz. Ömer’in suikast yarası kanarken namaza devam ettikten sonra “Akan kandan abdest gerekir” rivayeti, İbn Mes‘ûd’un Kûfe uygulaması ve burun kanamasında abdest emreden merfû/mevkûf eserler.',
      adoptedBy: 'Hanefî mezhebi ve Hanbelî mezhebi (çok kan akması şartıyla)',
    },
    sideB: {
      companions: 'Abdullah b. Ömer · Hz. Âişe · Abdullah b. Abbâs · Câbir b. Abdullah',
      stance:
        'İki mahreç dışından çıkan kan necis olsa da abdesti bozmaz; yalnızca kan bulaşan yer yıkanır ve namaz kılınır.',
      evidence:
        'İbn Ömer’in yüzündeki sivilceyi sıkıp kanı sildikten sonra abdest almadan namaz kılması ve Zâtürrikâ‘ gazvesinde okla yaralanan sahâbînin kan akarken namazını bozmaması.',
      adoptedBy: 'Mâlikî ve Şâfiî mezhepleri',
    },
    historicalOutcome:
      'Abdesti bozan sebeplerin “vücuttan çıkan her necaset” mi yoksa “yalnızca iki mahreçten çıkanlar” mı olduğu konusunda Hanefî–Hanbelî çizgisi ile Mâlikî–Şâfiî çizgisini ayırmıştır.',
    source: 'Buhârî, Vudû’, 34; İbn Ebî Şeybe, el-Musannef, I, 128–132',
    linkedMeseleId: 'abdestte-kan-ve-ten-temasi',
  },
  {
    id: 'debate-imam-arkasi-fatiha',
    code: 'İHT-34',
    domain: 'İbadet',
    title: 'Namazda İmamın Arkasında Fâtiha Okunması (Kıraat Halfe’l-İmâm)',
    arabicTitle: 'القراءة خلف الإمام في الصلاة الجهرية والسرية',
    context:
      'Cemaatle kılınan namazlarda imama uyan kişinin (muktedî) Fâtiha sûresini okuyup okumayacağı, cehrî ve sirrî namazlarda dinleme emri ile Fâtiha hadisinin nasıl telif edileceği sahâbe arasında müzakere edilmiştir.',
    sideA: {
      companions: 'Hz. Ömer · Hz. Ali · Abdullah b. Mes‘ûd · Zeyd b. Sâbit · Abdullah b. Ömer',
      stance:
        'İmama uyan kimse (en azından açıktan okunan namazlarda, Kûfe çizgisinde ise tüm namazlarda) kıraat etmez; imamın okuması cemaat için yeterlidir.',
      evidence:
        '“Kur’ân okunduğu zaman onu dinleyin ve susun” (A‘râf 7/204) ayeti ile “Kimin imamı varsa, imamın kıraati onun da kıraatidir” rivayeti.',
      adoptedBy: 'Hanefî mezhebi (hiç okumaz); Mâlikî ve Hanbelîler (cehrî namazda susar, sirrî namazda okur)',
    },
    sideB: {
      companions: 'Ubâde b. Sâmit · Ebû Hüreyre · Hz. Âişe · Abdullah b. Abbâs (bir rivayette)',
      stance:
        'İmama uyan kimse ister sesli ister sessiz namaz olsun her rekâtta Fâtiha sûresini içinden okumalıdır; Fâtiha’sız namaz sahih olmaz.',
      evidence:
        '“Fâtiha sûresini okumayanın namazı yoktur” (Buhârî, Ezân, 95) ve “İmamın arkasında Ümmü’l-Kitâb (Fâtiha) dışında bir şey okumayın” hadisleri.',
      adoptedBy: 'Şâfiî mezhebi (tüm namazlarda muktedîye Fâtiha farzdır)',
    },
    historicalOutcome:
      'İki küllî delilin (A‘râf 7/204 ayeti ile Fâtiha hadisi) cem ve tahsis yöntemine göre dört mezhep arasında üç farklı amelî uygulama doğmuştur.',
    source: 'Mâlik, el-Muvatta’, Nidâ, 40–44; İbn Ebî Şeybe, el-Musannef, I, 328–334',
    linkedMeseleId: 'namazda-fatiha-ve-imama-uyan',
  },
  {
    id: 'debate-besmele-cehr',
    code: 'İHT-35',
    domain: 'İbadet',
    title: 'Namazda Besmelenin Açıktan (Cehren) mı Gizli (Sirren) mi Okunması',
    arabicTitle: 'الجهر بالبسملة والإسرار بها في الصلاة الجهرية',
    context:
      'Fâtiha sûresinin başındaki Besmele’nin sûreden bir ayet olup olmadığı ve cehrî namazlarda sesli mi yoksa sessiz mi okunacağı sahâbe arasında iki güçlü rivayet geleneği oluşturmuştur.',
    sideA: {
      companions: 'Hz. Ebû Bekir · Hz. Ömer · Hz. Osman · Abdullah b. Mes‘ûd · Enes b. Mâlik',
      stance:
        'Cehrî namazlarda Besmele açıktan değil gizli okunur ve kıraat doğrudan “Elhamdülillâhi Rabbi’l-âlemîn” ile duyurulur.',
      evidence:
        'Enes b. Mâlik’in “Hz. Peygamber’in, Ebû Bekir’in, Ömer’in ve Osman’ın arkasında namaz kıldım; hepsi kıraate Elhamdülillâhi Rabbi’l-âlemîn ile başlıyor, Besmele’yi açıktan okumuyorlardı” şehadeti.',
      adoptedBy: 'Hanefî ve Hanbelî mezhepleri (gizli okunur); Mâlikîler (farzda hiç okunmaz)',
    },
    sideB: {
      companions: 'Abdullah b. Abbâs · Ebû Hüreyre · Ümmü Seleme · Muâviye b. Ebî Süfyân (ilk dönem)',
      stance:
        'Besmele Fâtiha sûresinin birinci ayeti olduğundan sesli kılınan namazlarda diğer ayetler gibi açıktan (cehren) okunur.',
      evidence:
        'İbn Abbâs’ın “Besmele’yi açıktan okumayan Allah’ın Kitabından bir ayeti terk etmiş olur” tespiti ile Ümmü Seleme’nin Hz. Peygamber’in Besmele’yi ayet ayet okuduğuna dair rivayeti.',
      adoptedBy: 'Şâfiî mezhebi',
    },
    historicalOutcome:
      'Her iki taraf da namazın sıhhatine engel olmadığını kabul etmiş, Besmele’nin Fâtiha’dan müstakil bir ayet sayılıp sayılmaması usûlî ayrışmanın eksenini oluşturmuştur.',
    source: 'Müslim, Salât, 50–52; İbn Ebî Şeybe, el-Musannef, I, 360–362',
  },
  {
    id: 'debate-sabah-kunutu',
    code: 'İHT-36',
    domain: 'İbadet',
    title: 'Sabah Namazında Sürekli Kunut Okunması Meselesi',
    arabicTitle: 'القنوت الدائم في صلاة الفجر بين الاستحباب والنسخ',
    context:
      'Hz. Peygamber’in Bi’r-i Maûne faciası sonrasında bir ay boyunca sabah namazında kunut okumasının ardından, bu uygulamanın sürekli bir sünnet olarak mı kaldığı yoksa yalnızca olağanüstü musibetlere (nevâzil) mi mahsus olduğu tartışılmıştır.',
    sideA: {
      companions: 'Hz. Ömer · Hz. Osman · Hz. Ali · Enes b. Mâlik · İbn Abbâs',
      stance:
        'Sabah namazının ikinci rekâtında kunut duası okumak sürekli ve müstehap bir sünnettir.',
      evidence:
        'Enes b. Mâlik’in “Resûlullah dünyadan ayrılıncaya kadar sabah namazında kunut yapmaya devam etti” rivayeti ve Hulefâ-yi Râşidîn’in Medîne tatbikatı.',
      adoptedBy: 'Şâfiî mezhebi (rükûdan sonra) ve Mâlikî mezhebi (rükûdan önce gizlice)',
    },
    sideB: {
      companions: 'Abdullah b. Mes‘ûd · Abdullah b. Ömer · Sa‘d b. Ebî Vakkâs',
      stance:
        'Sabah namazında sürekli kunut okunmaz; kunut yalnızca vitir namazında veya ümmete büyük bir afet/saldırı (nâzile) isabet ettiğinde yapılır.',
      evidence:
        'Hz. Peygamber’in bir ay kunut yaptıktan sonra bunu terk ettiğine dair sahih rivayetler ile İbn Ömer’in sabah kunutunu sürekli tatbik olarak görmemesi.',
      adoptedBy: 'Hanefî ve Hanbelî mezhepleri',
    },
    historicalOutcome:
      'Hicaz ve Irak cemaat uygulamaları arasında kalıcı bir üslup farkı olarak yerleşmiş; dört mezhep de karşı tarafın arkasında kılınan namazın tam sahih olduğunda ittifak etmiştir.',
    source: 'İbn Ebî Şeybe, el-Musannef, II, 98–104; Beyhakî, es-Sünenü’l-Kübrâ, II, 201',
  },
  {
    id: 'debate-vitir-rekati',
    code: 'İHT-37',
    domain: 'İbadet',
    title: 'Vitir Namazının Kılınış Şekli: Tek Selamla Üç Rekât mı, İki + Bir Rekât mı?',
    arabicTitle: 'كيفية صلاة الوتر: الوصل بثلاث ركعات أم الفصل بركعتين ثم واحدة',
    context:
      'Gece namazının sonunu tek rekâta bağlayan vitir namazının tek selamla akşam namazı gibi üç rekât bitişik (vasl) mi yoksa iki rekâtta selam verilip ardından bir rekât (fasl) şeklinde mi kılınacağı sahâbe arasında farklı uygulanmıştır.',
    sideA: {
      companions: 'Abdullah b. Mes‘ûd · Übey b. Kâ‘b · Hz. Ömer (bir rivayette)',
      stance:
        'Vitir namazı akşam namazına benzer biçimde arada selam verilmeksizin üç rekât bitişik (vasl) olarak kılınır; tek başına bir rekât kılınmaz.',
      evidence:
        'İbn Mes‘ûd’un “Tek rekâtlı namaz (büteyrâ) kılınmaz; gündüzün vitri akşam namazıdır, gecenin vitri de onun gibi üç rekâttır” kavli ile Übey b. Kâ‘b’ın üç rekâtlık uygulaması.',
      adoptedBy: 'Hanefî mezhebi (üç rekât bitişik ve vâcip)',
    },
    sideB: {
      companions: 'Abdullah b. Ömer · Hz. Âişe · Zeyd b. Sâbit · Abdullah b. Abbâs',
      stance:
        'Vitir namazı ikişer rekât selam verilerek kılınır ve sonunda tek bir rekâtla teklenir (fasl); en azı bir rekâttır.',
      evidence:
        'İbn Ömer’in “Gece namazı ikişer ikişerdir; sabahın girmesinden endişe ettiğinde tek rekât kılıp vitir yap” hadisi ile Hz. Âişe’nin ikişer rekât selam rivayeti.',
      adoptedBy: 'Mâlikî, Şâfiî ve Hanbelî mezhepleri (sünnet-i müekkede ve fasılalı kılınış efdal)',
    },
    historicalOutcome:
      'Vitrin vâcip/sünnet hükmü ve tek selam/iki selam edâ şekli Kûfe ile Medîne fıkıh geleneğinin en belirgin ibadet ayrımlarından biri olmuştur.',
    source: 'Mâlik, el-Muvatta’, Salâtü’l-Leyl, 11–18; İbn Ebî Şeybe, el-Musannef, II, 88–94',
    linkedMeseleId: 'vitir-namazinin-hukmu',
  },
  {
    id: 'debate-mest-mesh-suresi',
    code: 'İHT-38',
    domain: 'İbadet',
    title: 'Mestler Üzerine Meshte Süre Sınırı mı, Çıkarılıncaya Kadar Serbestlik mi?',
    arabicTitle: 'توقيت المسح على الخفين بثلاثة أيام أم إطلاقه ما لم ينزع الخف',
    context:
      'Abdestli olarak giyilen mestler üzerine meshin caiz oluşunda sahâbe ittifak ettikten sonra, bu ruhsatın mukîme bir gün yolcuya üç günle mi sınırlı olduğu yoksa mest ayaktan çıkarılıncaya kadar süresiz mi devam edeceği tartışılmıştır.',
    sideA: {
      companions: 'Hz. Ali · Abdullah b. Mes‘ûd · Safvân b. Assâl · Huzeyfe b. el-Yemân',
      stance:
        'Mestler üzerine mesh süresi mukîm (yerleşik) için bir gün bir gece (24 saat), yolcu için üç gün üç gece (72 saat) ile sınırlıdır.',
      evidence:
        'Hz. Ali’nin “Resûlullah yolcu için üç gün üç gece, mukîm için bir gün bir gece tayin etti” (Müslim, Tahâret, 85) sahih hadisi.',
      adoptedBy: 'Hanefî, Şâfiî ve Hanbelî mezhepleri',
    },
    sideB: {
      companions: 'Hz. Ömer (bir rivayette) · Ukbe b. Âmir · Abdullah b. Ömer (bir kavilde)',
      stance:
        'Mestler abdestli giyildikten sonra ayaktan çıkarılmadıkça veya cünüplük meydana gelmedikçe belirli bir gün sınırı olmaksızın mesh edilebilir.',
      evidence:
        'Ukbe b. Âmir’in Şam’dan Medîne’ye cuma gününden cuma gününe mestlerini çıkarmadan mesh ederek gelmesini Hz. Ömer’in “Sünnete isabet ettin” diyerek onaylaması.',
      adoptedBy: 'Mâlikî mezhebi (cünüplük veya mestin çıkmasına kadar süre sınırı aramaz)',
    },
    historicalOutcome:
      'Mezheplerin üçü vakit hadisini bağlayıcı kılarken, Mâlikî mezhebi Medîne ameli ve Ukbe b. Âmir rivayeti doğrultusunda süre kaydı koymamıştır.',
    source: 'Müslim, Tahâret, 85; İbn Ebî Şeybe, el-Musannef, I, 162–166',
    linkedMeseleId: 'mest-ve-corap-uzerine-mesh',
  },
  {
    id: 'debate-cuma-sehir-koy',
    code: 'İHT-39',
    domain: 'İbadet',
    title: 'Cuma Namazının Şehir Merkezine (Mısr-ı Câmi‘) Hasredilmesi veya Köylerde Kılınması',
    arabicTitle: 'اشتراط المصر الجامع لصحة الجمعة أم جوازها في القرى',
    context:
      'Cuma namazının yalnızca şehir statüsündeki büyük yerleşimlerde mi kılınacağı yoksa daimî iskân bulunan köy ve kasabalarda da edâ edilip edilemeyeceği sahâbe fetvalarında ayrışma doğurmuştur.',
    sideA: {
      companions: 'Hz. Ali · Abdullah b. Mes‘ûd · Huzeyfe b. el-Yemân',
      stance:
        'Cuma ve teşrîk namazları yalnızca düzenli idarî ve toplumsal merkeze sahip şehirlerde (Mısr-ı Câmi‘) kılınır; küçük köylerde öğle namazı edâ edilir.',
      evidence:
        'Hz. Ali’nin “Mısr-ı câmi‘ dışında ne Cuma ne de teşrîk tekbiri vardır” (İbn Ebî Şeybe, el-Musannef, I, 439) şeklindeki açık kavli.',
      adoptedBy: 'Hanefî mezhebi',
    },
    sideB: {
      companions: 'Hz. Ömer · Abdullah b. Abbâs · Abdullah b. Ömer',
      stance:
        'Yeterli yerleşik cemaatin bulunduğu her köy ve kasabada Cuma namazı kılınır; şehir statüsü şart değildir.',
      evidence:
        'Hz. Ömer’in Bahreyn halkına yazdığı “Nerede olursanız olun Cuma kılın” talimatı ile Medîne dışındaki Cüvâsâ köyünde Cuma kılınması.',
      adoptedBy: 'Mâlikî, Şâfiî ve Hanbelî mezhepleri (yerleşik cemaat şartıyla köylerde de kılınır)',
    },
    historicalOutcome:
      'Hanefî mezhebi şehir şartını koruyarak Cuma’nın siyasî-toplumsal toplanma vasfını öne çıkarmış; cumhur ise daimî yerleşim ve cemaat sayısını yeterli görmüştür.',
    source: 'Buhârî, Cuma, 11; İbn Ebî Şeybe, el-Musannef, I, 439–441',
    linkedMeseleId: 'cuma-namazi-sartlari',
  },
  {
    id: 'debate-sefer-oruc-fazilet',
    code: 'İHT-40',
    domain: 'İbadet',
    title: 'Yolculukta Oruç Tutmanın mı, İftar Ruhsatını Kullanmanın mı Daha Faziletli Olması',
    arabicTitle: 'الأفضل للمسافر في رمضان: الصيام أم الأخذ برخصة الفطر',
    context:
      'Ramazan ayında yolculuğa çıkan ve oruca dayanabilecek güçte olan kimsenin orucunu tutmasının mı yoksa sefer ruhsatından yararlanıp sonradan kaza etmesinin mi daha faziletli olduğu sahâbe arasında iki yaklaşıma ayrılmıştır.',
    sideA: {
      companions: 'Hz. Osman · Hz. Âişe · Muâz b. Cebel · Hamza b. Amr el-Eslemî',
      stance:
        'Yolculukta oruç tutmak kendisine meşakkat ve zarar vermiyorsa, Ramazan’ın bereketine erişmek ve borçtan hemen kurtulmak için oruç tutmak daha faziletlidir.',
      evidence:
        'Bakara 2/184 ayetindeki “Oruç tutmanız sizin için daha hayırlıdır” beyanı ile Hz. Peygamber’in sıcak bir seferde kendisi ve Abdullah b. Revâha dışında kimsenin oruçlu olmadığı hâlde orucunu sürdürmesi.',
      adoptedBy: 'Hanefî, Mâlikî ve Şâfiî mezhepleri (zorluk yoksa tutmak efdal)',
    },
    sideB: {
      companions: 'Abdullah b. Ömer · Abdullah b. Abbâs · İbnü’l-Müseyyeb’in aktardığı Hicaz çizgisi',
      stance:
        'Allah’ın verdiği sefer ruhsatını kabul etmek azîmeti zorlamaktan daha faziletlidir; yolcunun iftar etmesi tercih edilir.',
      evidence:
        '“Yolculukta oruç tutmak iyilik (birr) değildir” ve “Allah, azîmetlerinin yapılmasını sevdiği gibi ruhsatlarının alınmasını da sever” hadisleri.',
      adoptedBy: 'Hanbelî mezhebi (ve Zâhirîler)',
    },
    historicalOutcome:
      'Her iki tarafın da caiz olduğunda icmâ edilmiş; meşakkat varsa iftarın, kolaylık varsa orucun tercih edilmesi orta yol olarak kabul görmüştür.',
    source: 'Buhârî, Savm, 34–38; Müslim, Sıyâm, 90–108',
    linkedMeseleId: 'seferde-oruc-tutmak-mi-bozmak-mi',
  },
  {
    id: 'debate-borc-zekat',
    code: 'İHT-41',
    domain: 'Muamelat',
    title: 'Borçlu Kimsede Borcun Zekât Nisâbından Düşülüp Düşülmemesi',
    arabicTitle: 'أثر الدين في إسقاط الزكاة عن الأموال الباطنة والظاهرة',
    context:
      'Elinde nisâb miktarı nakit veya ticaret malı bulunan ancak aynı zamanda başkalarına borcu olan kimsenin zekât hesabında borcunu düşüp düşemeyeceği sahâbe döneminde tartışılmıştır.',
    sideA: {
      companions: 'Hz. Osman · Abdullah b. Ömer · Abdullah b. Abbâs',
      stance:
        'Önce borçlar düşülür; borç çıktıktan sonra elde kalan net servet nisâba ulaşıyorsa zekâtı verilir, ulaşmıyorsa zekât düşer.',
      evidence:
        'Hz. Osman’ın Ramazan ayında minberden “İşte bu zekât ayınızdır; kimin borcu varsa önce borcunu ödesin, sonra kalan malının zekâtını versin” ilanı.',
      adoptedBy: 'Hanefî ve Hanbelî mezhepleri (ve gizli mallarda Mâlikîler)',
    },
    sideB: {
      companions: 'Hz. Âişe (bir rivayette) · İbn Ömer’in görünür mallara dair tatbikatı',
      stance:
        'Zekât malın bizzat kendisine taalluk eden bir haktır; kişinin zimmetindeki borç eldeki malın zekât yükümlülüğünü ortadan kaldırmaz.',
      evidence:
        'Kur’ân’da zekât emrinin mutlak oluşu ve tahsildarların zekât toplarken mal sahiplerinin özel borçlarını araştırmaması uygulaması.',
      adoptedBy: 'Şâfiî mezhebinin cedîd görüşü (ve tarım-hayvan gibi zahirî mallarda Mâlikîler)',
    },
    historicalOutcome:
      'Hz. Osman’ın minber ilanı Hanefî ve Hanbelî maliye fıkhında “net varlık (borçtan arınmış mülkiyet)” ilkesinin temel dayanağı hâline gelmiştir.',
    source: 'Mâlik, el-Muvatta’, Zekât, 12; İbn Ebî Şeybe, el-Musannef, II, 396',
  },
  {
    id: 'debate-osur-nisab-sebze',
    code: 'İHT-42',
    domain: 'Muamelat',
    title: 'Toprak Ürünlerinde (Öşür) 5 Vesk Nisâbı ve Taze Sebzelerin Zekâtı',
    arabicTitle: 'اشتراط النصاب في زكاة الزروع وحكم الخضروات الطازجة',
    context:
      'Tarım ürünlerinden alınan onda bir (öşür) veya yirmide bir zekâtında 5 vesk (yaklaşık 653 kg) alt sınırının aranıp aranmayacağı ve dayanıksız sebze-meyvelerin öşre tâbi olup olmadığı sahâbe arasında ihtilaflıdır.',
    sideA: {
      companions: 'Hz. Ömer · Hz. Ali · Muâz b. Cebel · Abdullah b. Ömer',
      stance:
        'Öşür yalnızca 5 vesk nisâbını aşan, kurutulup saklanabilen temel tahıl ve meyvelerden alınır; taze sebze ve yeşilliklerden öşür alınmaz.',
      evidence:
        '“Beş veskten az olan üründe zekât yoktur” (Buhârî, Zekât, 32) hadisi ile Muâz b. Cebel’in Yemen’de “Sebzelerde zekât yoktur” uygulaması.',
      adoptedBy: 'Mâlikî, Şâfiî, Hanbelî mezhepleri ve İmâmeyn (Ebû Yûsuf ve Muhammed)',
    },
    sideB: {
      companions: 'Abdullah b. Abbâs · Hz. Ömer (bir rivayette genel mahsul tatbikatı)',
      stance:
        'Topraktan ticaret veya gıda amacıyla çıkan az-çok her türlü mahsulde nisâb şartı aranmaksızın öşür vardır.',
      evidence:
        '“Hasat günü hakkını verin” (En‘âm 6/141) ayetinin ve “Yağmurun suladığında onda bir vardır” hadisinin hiçbir miktar veya ürün türü ayrımı yapmadan genel (âmm) gelmesi.',
      adoptedBy: 'İmam Ebû Hanîfe (az-çok tüm ekili tarım ürünlerinde öşür vardır)',
    },
    historicalOutcome:
      'Âmm (genel) ayet ile hâss (özel) hadisin tahsis ilişkisinde Ebû Hanîfe ile cumhur arasındaki temel usûl farkını somutlaştıran en meşhur zekât meselesidir.',
    source: 'İbn Ebî Şeybe, el-Musannef, II, 372–376; Ebû Ubeyd, el-Emvâl, s. 492',
    linkedMeseleId: 'toprak-urunleri-ve-osur',
  },
  {
    id: 'debate-riba-fadl-nesie',
    code: 'İHT-43',
    domain: 'Muamelat',
    title: 'Peşin Değişimde Fazlalık Faizinin (Ribâü’l-Fadl) Haramlığı',
    arabicTitle: 'تحريم ربا الفضل أم قصر الربا على النسيئة (مناظرة أبي سعيد وابن عباس)',
    context:
      'Aynı cins altın, gümüş veya temel gıdaların peşin olarak farklı miktarlarda takas edilmesinin (ribâü’l-fadl) haram olup olmadığı konusunda İbn Abbâs ile Ebû Saîd el-Hudrî ve Hz. Ömer arasında meşhur bir müzakere yaşanmıştır.',
    sideA: {
      companions: 'Hz. Ömer · Hz. Ali · Ebû Saîd el-Hudrî · Ubâde b. Sâmit · Abdullah b. Ömer',
      stance:
        'Altın, gümüş, buğday, arpa, hurma ve tuzun kendi cinsiyle değişiminde hem vade (nesîe) hem de peşin fazlalık (fadl) kesin olarak haramdır.',
      evidence:
        '“Altını altınla ancak misli misline ve peşin satın; kim artırır veya artırmasını isterse faize girmiştir” (Müslim, Müsâkât, 81) hadisi.',
      adoptedBy: 'Dört Sünnî mezhebin tamamı (icmâ)',
    },
    sideB: {
      companions: 'Abdullah b. Abbâs (ilk görüşü) · Üsâme b. Zeyd',
      stance:
        'Cahiliye döneminden beri bilinen asıl faiz yalnızca vadeli borç ve takasta (nesîe) olur; elden ele peşin takasta miktar farkı faiz değildir.',
      evidence:
        'Üsâme b. Zeyd’den nakledilen “Faiz ancak vadededir (inneme’r-ribâ fi’n-nesîe)” rivayeti.',
      adoptedBy: 'İbn Abbâs, Ebû Saîd el-Hudrî’nin hadisini duyunca bu görüşünden açıkça rücû edip cumhura katılmıştır',
    },
    historicalOutcome:
      'İbn Abbâs’ın sahih sünnet kendisine ulaşınca eski fetvasından dönmesi, sahâbenin delil karşısındaki ilmî dürüstlüğünün ve ribâü’l-fadl icmâının tarihî sembolü olmuştur.',
    source: 'Müslim, Müsâkât, 95–104; İbn Ebî Şeybe, el-Musannef, IV, 318',
    linkedMeseleId: 'ribada-illet-ve-kagit-para',
  },
  {
    id: 'debate-muzaraa-yaricilik',
    code: 'İHT-44',
    domain: 'Muamelat',
    title: 'Toprağı Çıkacak Ürün Payı Karşılığında Ortakçılığa Verme (Müzâraa)',
    arabicTitle: 'حكم عقد المزارعة بجزء شائع من الخارج من الأرض',
    context:
      'Arazi sahibinin toprağını çiftçiye verip hasatta çıkacak ürünün yarı yarıya veya üçte bir gibi şâyi bir oranla paylaşılması (müzâraa) akdinin caiz olup olmadığı sahâbe arasında tartışılmıştır.',
    sideA: {
      companions: 'Hz. Ömer · Hz. Ali · Abdullah b. Mes‘ûd · Zeyd b. Sâbit · Sa‘d b. Ebî Vakkâs',
      stance:
        'Tarlanın tamamından çıkacak toplam mahsulün belirli bir yüzdesi (1/2, 1/3 gibi) üzerinde anlaşmak şartıyla müzâraa ve müsâkât ortaklığı caizdir.',
      evidence:
        'Hz. Peygamber’in Hayber arazisini çıkacak meyve ve ekinin yarısı karşılığında işletmeye vermesi ve dört halifenin bunu sürdürmesi.',
      adoptedBy: 'Hanbelî mezhebi, İmâmeyn (Ebû Yûsuf–Muhammed) ve Mâlikîlerin ortaklık tatbikatı',
    },
    sideB: {
      companions: 'Râfi‘ b. Hadîc · Abdullah b. Ömer (bir dönem) · Câbir b. Abdullah',
      stance:
        'Çıkacak ürün miktarı akdin başında belirsiz (garar) olduğundan toprağın mahsul payı karşılığı kiralanması yasaklanmıştır; arazi ancak belli altın/gümüş bedelle kiralanabilir.',
      evidence:
        'Râfi‘ b. Hadîc’in “Resûlullah bize faydalı olan bir işi (tarlayı ürün payına vermeyi) yasakladı” rivayeti.',
      adoptedBy: 'İmam Ebû Hanîfe (kıyas gereği) ve İmam Şâfiî (müstakil müzâraada)',
    },
    historicalOutcome:
      'İbn Abbâs ve Tâvûs, Râfi‘’in naklettiği yasağın tarlanın “su kenarı senin, kurak kısmı benim” şeklindeki haksız bölüşüme ait olduğunu açıklamış; uygulamada İmâmeyn ve Hanbelî görüşü yaygınlaşmıştır.',
    source: 'Buhârî, Hars ve’l-Müzâraa, 8–19; İbn Ebî Şeybe, el-Musannef, IV, 354',
    linkedMeseleId: 'muzaraa-ve-musakat-ortakligi',
  },
  {
    id: 'debate-nikah-veli',
    code: 'İHT-45',
    domain: 'Aile Hukuku',
    title: 'Akil ve Bâliğ Kadının Velîsinin İzni Olmadan Kendi Nikâhını Kıyması',
    arabicTitle: 'اشتراط الولي في عقد النكاح أم صحة تزويج البالغة الرشيدة نفسها',
    context:
      'Hür, akıllı ve ergenlik çağına ermiş bir kadının (özellikle dul kadının) velîsinin onayı olmaksızın iki şahit huzurunda evlilik akdi yapıp yapamayacağı Hicaz ve Irak mekteplerinin temel ayrışma noktalarındandır.',
    sideA: {
      companions: 'Hz. Ömer · Hz. Ali · Abdullah b. Ömer · Abdullah b. Abbâs · Ebû Hüreyre',
      stance:
        'Velînin izni ve akdi olmaksızın yapılan nikâh sahih değildir; kadının velîsi evliliğin kurucu rükünlerinden biridir.',
      evidence:
        '“Velîsiz nikâh olmaz” (Ebû Dâvûd, Nikâh, 20) hadisi ve Hz. Ömer’in “Kadın ancak velîsinin, ailesinin akıllı büyüğünün veya devlet yetkilisinin izniyle evlenebilir” fetvası.',
      adoptedBy: 'Mâlikî, Şâfiî ve Hanbelî mezhepleri (cumhur)',
    },
    sideB: {
      companions: 'Hz. Âişe (uygulama rivayeti) · Abdullah b. Mes‘ûd’un Kûfe çizgisi · Ümmü Seleme',
      stance:
        'Akil-bâliğ kadın kendi malında tasarruf edebildiği gibi şahsı üzerinde de nikâh akdi yapabilir; ancak denk (küfüv) olmayan biriyle veya emsal mehirden aşağı evlenirse velînin itiraz ve fesih hakkı doğar.',
      evidence:
        'Bakara 2/232 (“Onları eşleriyle nikâhlanmaktan alıkoymayın”) ayetinde nikâh fiilinin doğrudan kadınlara nispet edilmesi ve “Dul kadın kendi nefsi üzerinde velîsinden daha fazla hak sahibidir” (Müslim, Nikâh, 66) hadisi.',
      adoptedBy: 'Hanefî mezhebi (Ebû Hanîfe ve Ebû Yûsuf)',
    },
    historicalOutcome:
      'İslam aile hukukunda kadının tam hukukî ehliyeti ile aile koruma mekanizmasının dengelenmesi konusunda Hanefî çizgisi ile cumhur arasında klasik bir eksen oluşmuştur.',
    source: 'Mâlik, el-Muvatta’, Nikâh, 2; İbn Ebî Şeybe, el-Musannef, III, 455–458',
    linkedMeseleId: 'nikahta-velinin-izni',
  },
  {
    id: 'debate-mefkud-bekleme',
    code: 'İHT-46',
    domain: 'Aile Hukuku',
    title: 'Kaybolan Kocanın (Mefkûd) Eşinin Bekleme Süresi ve Yeniden Evlenmesi',
    arabicTitle: 'مدة تربص امرأة المفقود قبل الحكم بالتفريق وعدة الوفاة',
    context:
      'Savaşta, seferde veya bilinmeyen bir sebeple kaybolup kendisinden uzun süre haber alınamayan kocanın (mefkûd) geride kalan eşinin ne kadar bekleyip yeniden evlenebileceği sahâbe arasında iki farklı hukuk ilkesini karşı karşıya getirmiştir.',
    sideA: {
      companions: 'Hz. Ömer · Hz. Osman · Abdullah b. Abbâs · Abdullah b. Ömer',
      stance:
        'Kaybolan kocanın eşi dört yıl boyunca araştırıp bekler; bu süre sonunda haber alınamazsa 4 ay 10 gün vefat iddeti bekleyerek başka biriyle evlenebilir.',
      evidence:
        'Kadının ömür boyu askıda (muallaka) bırakılarak ağır mağduriyete uğramasını önleyen zararı giderme (def‘-i zarar) ve kamu maslahatı ilkesi.',
      adoptedBy: 'Mâlikî ve Hanbelî mezhepleri (ve İmam Şâfiî’nin kadîm görüşü; sonradan Osmanlı Hukuk-ı Aile Kararnamesi)',
    },
    sideB: {
      companions: 'Hz. Ali · Abdullah b. Mes‘ûd',
      stance:
        'Kocanın ölümü kesin delille sabit olmadıkça hayatı asıl kabul edilir (istishâb); kadın akranlarının vefat edeceği yaşa kadar bekler, hâkim dört yılla evliliği sonlandıramaz.',
      evidence:
        '“Yakîn şek ile zâil olmaz” ilkesi gereği kesin sabit olan nikâh bağının ihtimal üzerine bozulamayacağı yaklaşımı.',
      adoptedBy: 'Hanefî mezhebi (klasik kavil) ve Şâfiî mezhebinin cedîd görüşü',
    },
    historicalOutcome:
      'İstishâb (hukukî kesinlik) ile maslahat (kadının mağduriyetini giderme) arasındaki gerilimin en çarpıcı örneği olmuş; modern dönemlerde Hanefî fakihler de Hz. Ömer’in 4 yıllık çözümüne yönelmiştir.',
    source: 'Mâlik, el-Muvatta’, Talâk, 52; İbn Ebî Şeybe, el-Musannef, IV, 185–187',
    linkedMeseleId: 'kocanin-kaybolmasi-mefkud-ve-iddet',
  },
  {
    id: 'debate-tahiyr-talak',
    code: 'İHT-47',
    domain: 'Aile Hukuku',
    title: 'Boşama Yetkisinin Kadına Devredilmesinde (Tahyîr) Vaki Olacak Talâk Sayısı',
    arabicTitle: 'أثر تفويض الطلاق وتخيير المرأة: هل تقع واحدة أم ثلاث',
    context:
      'Ahzâb 33/28 ayetinde Hz. Peygamber’in eşlerini muhayyer bırakması örneğinden hareketle, bir koca eşine “İhtiyarın elindedir, dilersen kendini seç” dediğinde kadının kendini seçmesi hâlinde kaç talâkın ve hangi türde (ric‘î/bâin) vaki olacağı tartışılmıştır.',
    sideA: {
      companions: 'Hz. Ömer · Abdullah b. Mes‘ûd · Hz. Âişe',
      stance:
        'Kadın kocasını seçerse hiçbir şey vaki olmaz; kendini seçerse (kocanın niyetine bağlı olmaksızın veya aksine niyet yoksa) yalnızca tek bir ric‘î veya tek bâin talâk meydana gelir.',
      evidence:
        'Hz. Âişe’nin “Resûlullah bizi muhayyer bıraktı, biz onu seçtik; bu boşama sayılmadı” rivayeti ile İbn Mes‘ûd’un “Kendini seçerse bir ric‘î talâk olur” fetvası.',
      adoptedBy: 'Şâfiî mezhebi (tek ric‘î talâk) ve Hanefî mezhebi (tahyîrde bir bâin talâk)',
    },
    sideB: {
      companions: 'Hz. Ali · Zeyd b. Sâbit',
      stance:
        'Zeyd b. Sâbit’e göre kadının kendini seçmesi kesin ayrılık anlamında üç talâk doğurur; Hz. Ali’ye göre ise koca “işin elindedir” derse tek bâin, kocasını seçerse bir ric‘î talâk şeklinde farklı dereceler oluşur.',
      evidence:
        'Kadına tam ayrılma yetkisi verilmesinin, kocanın dönüş imkânını kesecek kesin bir fesih/bâin boşama maksadı taşıması.',
      adoptedBy: 'Mâlikî mezhebi (zifaf olmuş kadında tahyîr üç talâk doğurur)',
    },
    historicalOutcome:
      'Sahâbe devrinin en ince aile hukuku müzakerelerinden biri olmuş; dört mezhep kocanın kullandığı lafız (“seç”, “emrin elinde”) ve niyetine göre ayrıntılı bir tefvîz-i talâk hukuku geliştirmiştir.',
    source: 'Mâlik, el-Muvatta’, Talâk, 16–20; İbn Ebî Şeybe, el-Musannef, IV, 102–107',
  },
  {
    id: 'debate-garka-hedma',
    code: 'İHT-48',
    domain: 'Miras Hukuku',
    title: 'Aynı Afette Ölen Akrabaların (Garkâ ve Hedmâ) Birbirine Mirasçılığı',
    arabicTitle: 'توارث الغرقى والهدمى ومن ماتوا معاً وجهل السابق منهم',
    context:
      'Deprem, yangın, boğulma veya salgın (Amvâs vebası gibi) bir felakette birlikte hayatını kaybeden ve hangisinin önce öldüğü tespit edilemeyen yakın akrabaların birbirine mirasçı olup olamayacağı sahâbe döneminde hükme bağlanmıştır.',
    sideA: {
      companions: 'Hz. Ebû Bekir · Hz. Ömer · Zeyd b. Sâbit · Abdullah b. Abbâs',
      stance:
        'Hangisinin daha sonra öldüğü kesin olarak bilinmediğinden birbirlerine mirasçı olamazlar; her birinin terekesi yalnızca hayatta olduğu kesin bilinen kendi akrabalarına dağıtılır.',
      evidence:
        'Mirasçılığın temel şartı vârisin mûristen sonra hayatta olduğunun yakînen bilinmesidir; şüphe üzerine miras hakkı sabit olmaz (Hz. Ebû Bekir’in Yemâme ve Hz. Ömer’in Amvâs uygulaması).',
      adoptedBy: 'Hanefî, Mâlikî ve Şâfiî mezhepleri (cumhur)',
    },
    sideB: {
      companions: 'Hz. Ali · Abdullah b. Mes‘ûd · Şüreyh (Kûfe yargı geleneği)',
      stance:
        'Her biri diğerinin kendi asıl (tâlid) malından mirasçı sayılır, ancak birbirlerinden intikal eden yeni (tarîf) maldan ikinci kez miras almazlar.',
      evidence:
        'İki kişinin tam aynı anda değil birinin diğerinden bir an sonra ölmüş olması kuvvetle muhtemel olduğundan, karşılıklı akrabalık bağını koruyan adil bir dengeleme yapılması.',
      adoptedBy: 'Hanbelî mezhebi (meşhur rivayet)',
    },
    historicalOutcome:
      'Klasik ferâiz hukukunda “Garkâ ve Hedmâ” babı olarak müstakil bir bölüm hâline gelmiş; modern miras hukuklarında ise cumhurun (Hz. Ebû Bekir ve Zeyd b. Sâbit’in) “birbirine mirasçı olamama” kuralı benimsenmiştir.',
    source: 'İbn Ebî Şeybe, el-Musannef, VI, 286; İbn Kudâme, el-Muğnî, VI, 289',
  },
  {
    id: 'debate-din-ayriligi-miras',
    code: 'İHT-49',
    domain: 'Miras Hukuku',
    title: 'Din Ayrılığının Mirasa Etkisi: Müslümanın Gayrimüslim Akrabasına Mirasçılığı',
    arabicTitle: 'توريث المسلم من قريبه الكافر عند اختلاف الدين',
    context:
      'Fetihlerin ardından aynı aile içinde Müslüman ve gayrimüslim fertlerin bulunması üzerine, din ayrılığının (ihtilâfü’d-dîn) mirasçılığı her iki yönde mi yoksa tek yönde mi engellediği tartışılmıştır.',
    sideA: {
      companions: 'Hz. Ömer · Hz. Osman · Hz. Ali · Zeyd b. Sâbit · Abdullah b. Ömer',
      stance:
        'Din ayrılığı iki taraflı kesin bir miras engelidir; ne gayrimüslim Müslümana ne de Müslüman gayrimüslim akrabasına mirasçı olabilir.',
      evidence:
        'Üsâme b. Zeyd’den nakledilen “Müslüman kâfire, kâfir de Müslümana mirasçı olamaz” (Buhârî, Ferâiz, 26) açık ve kesin nebevî hadisi.',
      adoptedBy: 'Dört Sünnî mezhebin tamamı (Hanefî, Mâlikî, Şâfiî, Hanbelî icmâı)',
    },
    sideB: {
      companions: 'Muâz b. Cebel · Muâviye b. Ebî Süfyân',
      stance:
        'Gayrimüslim Müslümana mirasçı olamaz; ancak Müslüman, tıpkı Ehl-i Kitap kadınla evlenebilmesi gibi gayrimüslim akrabasına mirasçı olabilir.',
      evidence:
        '“İslam yücedir, onun üzerine çıkılamaz” ilkesini nikâh ruhsatına kıyaslayarak tek yönlü mirasçılık kabul etmeleri.',
      adoptedBy: 'Münferid sahâbe görüşü (İbn Teymiyye ve İbn Kayyim zimmî akrabada bu görüşü yeniden değerlendirmiştir)',
    },
    historicalOutcome:
      'Dört mezhep Üsâme hadisinin sarih delâletiyle iki taraflı engelde birleşmiş; ancak gayrimüslim akrabaya vasiyet (1/3 sınırında) bırakılabilmesi yoluyla insânî bağlar korunmuştur.',
    source: 'Buhârî, Ferâiz, 26; İbn Ebî Şeybe, el-Musannef, VI, 281',
    linkedMeseleId: 'din-ayriliginin-mirasa-etkisi',
  },
  {
    id: 'debate-rey-ve-kiyas',
    code: 'İHT-50',
    domain: 'Usûl & Metodoloji',
    title: 'Nass Bulunmayan Yeni Meselelerde Re’y, Kıyas ve Maslahat İçtihadı',
    arabicTitle: 'الاجتهاد بالرأي والقياس فيما لا نص فيه بين أهل الرأي وأهل الأثر',
    context:
      'Kur’ân ve Sünnet’te doğrudan hükmü geçmeyen yeni toplumsal ve hukukî meselelerle karşılaşıldığında, nassların illetlerini çıkarıp kıyas ve maslahatla çözüm üretmek mi yoksa re’yden kaçınıp eserle yetinmek mi gerektiği iki büyük metodolojik ekolü doğurmuştur.',
    sideA: {
      companions: 'Hz. Ömer · Hz. Ali · Abdullah b. Mes‘ûd · Muâz b. Cebel · Zeyd b. Sâbit',
      stance:
        'Kitap ve Sünnet’te açık hüküm bulunmayan yeni vakalarda illet tespiti, kıyas (eşbâh ve nezâir) ve şer‘î maslahat ışığında içtihat etmek hukukun canlılığı için zorunludur.',
      evidence:
        'Muâz b. Cebel’in Yemen hadisi (“Kendi re’yimle içtihat ederim”), Hz. Ömer’in Ebû Mûsâ el-Eş‘arî’ye yazdığı kıyas talimatı ve İbn Mes‘ûd’un Kûfe’deki ta‘lîl yöntemi.',
      adoptedBy: 'Hanefî (Ehl-i Re’y), Mâlikî, Şâfiî ve Hanbelî usûl geleneğinin ana gövdesi',
    },
    sideB: {
      companions: 'Abdullah b. Ömer · Abdullah b. Amr b. el-Âs · bazı Ehl-i Eser sahâbîleri',
      stance:
        'Nass ve sahâbe eseri bulunmayan konularda re’y ile hüküm vermekten ve varsayımsal (farazî) fıkıhtan şiddetle kaçınmak, “bilmiyorum” diyerek tevakkuf etmek daha emniyetlidir.',
      evidence:
        'İbn Ömer’in “Olmamış bir mesele hakkında bana sorma; babam Ömer’in olmamış şeyleri soranlara kızdığını duydum” ihtiyatı ve rivayetin zahirine sıkı bağlılık.',
      adoptedBy: 'Hicaz Ehl-i Hadîs titizliği ve uç örnek olarak Zâhirî mezhebi (kıyası reddeden çizgi)',
    },
    historicalOutcome:
      'Bu iki eğilimin karşılıklı dengesi İslam hukukunu hem lafızdan kopmayan (eser) hem de yeni çağların sorunlarını çözebilen (re’y ve kıyas) dinamik bir sisteme dönüştürmüştür.',
    source: 'Ebû Dâvûd, Akdiye, 11; İbn Kayyim, İ‘lâmü’l-Muvakkiîn, I, 54–86',
    linkedMeseleId: 'istihsan-delilinin-hucciyeti',
  },
];

