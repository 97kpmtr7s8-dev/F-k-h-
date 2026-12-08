import type { ScholarlyGlossaryEntry } from './scholarlyTerms';

export interface TermSchoolComparison {
  school: string;
  stance: string;
}

export interface TermDeepDive {
  historicalEvolution: string;
  schoolDifferences: TermSchoolComparison[];
  keyClassicalSource: string;
}

const CURATED_DEEP_DIVES: Record<string, TermDeepDive> = {
  'istihsan-term': {
    historicalEvolution:
      'Kavram ilk kez Irak rey ekolü ve Ebû Hanîfe (ö. 150/767) tarafından kıyasın doğurduğu katı sonuçları aşmak için fiilen işletildi; İmam Muhammed’in el-Asl’ında somutlaştı. İmam Şâfiî er-Risâle’de “men istahsene fe-kad şerra’a” eleştirisiyle keyfî istihsana karşı çıktı. Müteahhirîn döneminde Cessâs, Debûsî ve Serahsî istihsanın keyfî değil; nass, icmâ, zaruret veya gizli kıyasa (kıyâs-ı hafî) dayalı usûlî bir tercih olduğunu temellendirdi.',
    schoolDifferences: [
      {
        school: 'Hanefîler',
        stance:
          'Açık kıyasın (kıyâs-ı celî) yerine daha güçlü bir nass, icmâ, örf, zaruret veya gizli kıyası (kıyâs-ı hafî) tercih etmek olarak tanımlar ve en geniş biçimde uygular.',
      },
      {
        school: 'Mâlikîler',
        stance:
          'İmam Mâlik’in “istihsan ilmin onda dokuzudur” sözü çerçevesinde küllî kaideden cüz’î maslahat gereği istisna yapma şeklinde benimser.',
      },
      {
        school: 'Şâfiîler',
        stance:
          'Delilsiz şahsî beğeni anlamına gelen istihsanı kesinlikle reddeder; ancak nass veya güçlü kıyasa dayalı uygulamaları istihsan adıyla değil kendi delil adlarıyla kabul eder.',
      },
      {
        school: 'Hanbelîler',
        stance:
          'Ahmed b. Hanbel’den gelen rivayetler doğrultusunda bir hükmü nass, icmâ veya zaruret gibi özel bir şer’î delil sebebiyle benzerlerinden ayırma anlamında sınırlı biçimde kabul eder.',
      },
    ],
    keyClassicalSource: 'Serahsî, Usûlü’s-Serahsî, II, 199–208; Şâfiî, er-Risâle, s. 503–507',
  },
  mefsedet: {
    historicalEvolution:
      'İlk dönem fıkıh metinlerinde “zarar, fesâd ve harac” ifadeleriyle pratik hükümler içinde yer alan mefsedet kavramı, Cüveynî ve Gazzâlî’nin makâsıd tasnifiyle sistematikleşti. İzz b. Abdüsselâm’ın Kavâidü’l-Ahkâm’ı ile Şâtıbî’nin el-Muvâfakât’ında bütün şer’î hükümlerin “celb-i mesâlih ve der’-i mefâsid” ekseninde okunduğu olgun kuramına ulaştı.',
    schoolDifferences: [
      {
        school: 'Mâlikî ve Hanbelîler',
        stance:
          'Mefsedete yol açan vesileleri önceden kesmeyi (sedd-i zerâi’) müstakil bir usûl delili olarak işletir; muhtemel zararlara karşı ihtiyatı öne çıkarır.',
      },
      {
        school: 'Hanefîler',
        stance:
          'Mefsedeti zaruret, istihsan ve Mecelle’deki “zarar izâle olunur” (md. 20) ile “def’-i mefâsid celb-i menâfi’den evlâdır” (md. 30) kaideleri içinde somut ölçütlere bağlar.',
      },
      {
        school: 'Şâfiîler',
        stance:
          'Mefsedetin şer’an muteber sayılabilmesi için nassların genel ilkeleriyle desteklenmesini şart koşar; sırf zannî mefsedet ihtimaliyle sahih bir akdi bâtıl saymakta daha ihtiyatlıdır.',
      },
    ],
    keyClassicalSource: 'İzz b. Abdüsselâm, Kavâidü’l-Ahkâm, I, 4–12; Şâtıbî, el-Muvâfakât, II, 25–39',
  },
  maslahat: {
    historicalEvolution:
      'Hz. Ebû Bekir’in Kur’an’ı cem’ etmesi ve Hz. Ömer’in dîvan teşkilatı kurması gibi sahabe uygulamalarına dayanan maslahat, İmam Mâlik’in istislâh metodolojisinde belirginleşti. Gazzâlî maslahatı “muteber, mülğâ ve mürsel” diye üçe ayırıp Zarûrât-ı Hamse’ye bağladı; Karâfî ve Şâtıbî ise maslahatı şeriatın bütüncül gayesi (makâsıd) olarak teorileştirdi.',
    schoolDifferences: [
      {
        school: 'Mâlikîler',
        stance:
          'Hakkında özel nass bulunmayan konularda “mesâlih-i mürsele”yi (istislâh) müstakil ve en verimli ictihad kaynaklarından biri olarak görür.',
      },
      {
        school: 'Hanbelîler',
        stance:
          'Özellikle İbn Teymiyye ve İbn Kayyim çizgisinde kamu düzeni ve siyâset-i şer’iyye alanında maslahata geniş yer verir; Tûfî ise muamelatta maslahatı uç noktada öne çıkarır.',
      },
      {
        school: 'Hanefîler',
        stance:
          'Maslahatı müstakil bir başlık yerine çoğunlukla istihsan, örf ve münasip illet (kıyas) mekanizmaları içinde işler.',
      },
      {
        school: 'Şâfiîler',
        stance:
          'Müstakil “mürsel maslahat” terimine mesafeli durur; ancak “münâsib-i mülâim” vasıflı kıyâs ve küllî nasslara dayalı maslahatı (zarûrî ve küllî olması şartıyla) kabul eder.',
      },
    ],
    keyClassicalSource: 'Gazzâlî, el-Mustasfâ, I, 174–179; Şâtıbî, el-İ’tisâm, II, 111–140',
  },
  'sedd-i-zerai': {
    historicalEvolution:
      'Kökeni Kur’an’daki harama götüren sebeplerin yasaklanmasına (En’âm 6/108) ve Hz. Peygamber’in ribâya veya fitneye araç olabilecek bazı tasarrufları engellemesine dayanır. Kavramsal çerçevesini ilk kez Mâlikî usûlcüler (Karâfî, Şâtıbî) ve Hanbelî fakihler (İbn Kayyim) sistemleştirmiştir.',
    schoolDifferences: [
      {
        school: 'Mâlikî ve Hanbelîler',
        stance:
          'Müstakil bir fer’î delil olarak kabul eder; özellikle îyne satışı ve ribâ hileleri gibi harama götürme ihtimali galip işlemleri doğrudan yasaklar.',
      },
      {
        school: 'Şâfiî ve Hanefîler',
        stance:
          'Ayrı bir delil başlığı açmaktan ziyade nassların delâleti, istihsan ve kıyas içinde değerlendirir; akdin görünür rükünleri tamamsa sırf niyet şüphesiyle akdi hemen bâtıl saymaz (Şâfiî yaklaşımı).',
      },
      {
        school: 'Zâhirîler (İbn Hazm)',
        stance:
          'Zan ve ihtimal üzerine haram koymayı reddederek sedd-i zerâi’ prensibini usûl delili olarak kabul etmez.',
      },
    ],
    keyClassicalSource: 'Karâfî, el-Furûk, II, 32–34; İbn Kayyim, İ’lâmü’l-Muvakkiîn, III, 135–159',
  },
  kiyas: {
    historicalEvolution:
      'Sahabe döneminde (Hz. Ömer’in Ebû Mûsâ el-Eş’arî’ye mektubundaki “eşbâh ve nezâir” ilkesi) fiilen uygulanan kıyas, Hicrî 2. asırda Ehl-i Rey çevrelerinde genişledi. İmam Şâfiî er-Risâle’de kıyası ictihad ile özdeşleştirerek ilk sistematik kurallarını yazdı; Hicrî 4–5. asırlarda Bâkıllânî, Cüveynî ve Debûsî ile illet tespit yöntemleri (mesâlikü’l-ille) mantıkî olgunluğa ulaştı.',
    schoolDifferences: [
      {
        school: 'Hanefîler',
        stance:
          'Kıyası aslî delil kabul eder; ancak nassın ruhuyla veya zaruretle çatıştığında istihsan ile kıyasın dışına çıkabilir ve hadler/keffâretlerde kıyası işletmez.',
      },
      {
        school: 'Şâfiîler',
        stance:
          'Kıyası ictihadın merkezine yerleştirir; rükün ve şartlarında son derece titiz davranır, istihsan yerine daima kıyasa bağlı kalmayı esas alır.',
      },
      {
        school: 'Mâlikî ve Hanbelîler',
        stance:
          'Kıyası kabul etmekle birlikte Medine ameli, sahabe kavli ve maslahat-ı mürsele ile dengeler; Ahmed b. Hanbel zayıf/mürsel hadisi kıyasa takdim edebilmiştir.',
      },
      {
        school: 'Zâhirîler (İbn Hazm)',
        stance:
          'Dinde hükmün yalnızca nass ve icmâ ile sabit olacağını savunarak kıyası tamamen reddeder.',
      },
    ],
    keyClassicalSource: 'Şâfiî, er-Risâle, s. 476–487; Âmidî, el-İhkâm, III, 185–260',
  },
  icma: {
    historicalEvolution:
      'Dört Halife dönemindeki istişare ve şûra pratiğinden doğan icmâ, İmam Şâfiî ile birlikte “ümmetin delâlette birleşmeyeceği” temelinde kat’î bir usûl delili olarak formüle edildi. Müteahhirîn döneminde sarîh (açık) ve sükûtî (sessiz onay) icmâ ayrımları ile icmâın fiilen gerçekleşebilirliği yoğun tartışmalara konu oldu.',
    schoolDifferences: [
      {
        school: 'Hanefî ve Hanbelîler',
        stance:
          'Sarîh icmâın yanında, müctehidlerin itiraz etmeksizin sessiz kaldığı “sükûtî icmâ”ı da (çoğunlukla zannî veya kat’î) hüccet kabul eder.',
      },
      {
        school: 'Şâfiîler',
        stance:
          'Sükûtun rıza anlamına gelmeyebileceğini belirterek sükûtî icmâı bağlayıcı icmâ saymaz; yalnızca açık görüş birliğini (sarîh icmâ) kat’î delil görür.',
      },
      {
        school: 'Mâlikîler',
        stance:
          'Ümmet icmâına ek olarak vahyin nüzûl ortamı olması hasebiyle “Amel-i Ehl-i Medîne”yi (Medinelilerin yerleşik uygulaması) özel bir icmâî otorite sayar.',
      },
      {
        school: 'Zâhirîler (İbn Hazm)',
        stance:
          'Müctehidlerin sayıca tespiti mümkün olan sahabe döneminden sonraki asırlarda gerçek icmâın ispatının çok güç olduğunu savunarak kapsamı daraltır.',
      },
    ],
    keyClassicalSource: 'İbnü’l-Münzir, Kitâbü’l-İcmâ’; Gazzâlî, el-Mustasfâ, I, 137–156',
  },
  istishab: {
    historicalEvolution:
      'Önceden sabit olan hukukî hâlin devamı düşüncesi fıkhın ilk asrından itibaren “yakîn şek ile zâil olmaz” ilkesiyle tatbik edildi. Terim olarak müstakil bir usûl delili biçiminde en sistematik hâlini Şâfiî (Müzenî, Cüveynî, Gazzâlî) ve Hanbelî (İbn Kudâme, İbn Kayyim) usûl eserlerinde kazandı.',
    schoolDifferences: [
      {
        school: 'Şâfiî ve Hanbelîler',
        stance:
          'İstishâbı hem mevcut hakkı koruma (def’) hem de yeni hak ispat etme (isbât) bakımından geçerli geniş bir hüccet kabul eder.',
      },
      {
        school: 'Hanefîler',
        stance:
          'İstishâbı yalnızca mevcut durumu savunmak (def’) için geçerli sayar; yeni bir hak kazanımı (örneğin mefkûdun başka birine mirasçı olması) için delil kabul etmez.',
      },
      {
        school: 'Mâlikîler',
        stance:
          'Berâet-i asliyye ve eşyada ibâha alanlarında istishâbı işletmekle birlikte, aksine örf veya kuvvetli karîne bulunduğunda istishâbdan ayrılır.',
      },
    ],
    keyClassicalSource: 'İbn Kayyim, İ’lâmü’l-Muvakkiîn, I, 339–345; Serahsî, Usûl, II, 224',
  },
  orf: {
    historicalEvolution:
      'Cahiliye döneminin meşru ticaret teamüllerinin İslam tarafından ikrar edilmesiyle başlayan örf dikkati, Hanefîlerde İmam Muhammed ve Ebû Yûsuf’un “nass örfe bina edilmişse örf değişince hüküm değişir” ilkesiyle derinleşti. İbn Nüceym ve İbn Âbidîn’in “Neşrü’l-Arf” risalesiyle müstakil bir usûl bahsine, Mecelle’nin 36–45. maddeleriyle ise kanun maddelerine dönüştü.',
    schoolDifferences: [
      {
        school: 'Hanefî ve Mâlikîler',
        stance:
          'Örfü (özellikle özel/ticarî örfü) nassı tahsis edebilecek ve akdin şartlarını belirleyebilecek ölçüde güçlü bir kaynak sayarlar.',
      },
      {
        school: 'Şâfiîler',
        stance:
          'Örfü müstakil bir delil değil, nassın veya akdin açıkça düzenlemediği boşluklarda (örneğin kabz ve hırz ölçüleri) başvurulacak yardımcı bir yorum ölçütü görür.',
      },
      {
        school: 'Hanbelîler',
        stance:
          'Şer’î sınırlar içinde kalmak şartıyla akitlerdeki yerleşik ticarî örfü ve sözleşme serbestisini (şartların aslen mubahlığı) geniş biçimde tanır.',
      },
    ],
    keyClassicalSource: 'İbn Âbidîn, Neşrü’l-Arf fî Binâi Ba’di’l-Ahkâm ale’l-Urf; Mecelle, md. 36–45',
  },
  ictihad: {
    historicalEvolution:
      'Muâz b. Cebel hadisiyle meşruiyet zemini kurulan ictihad, Hicrî 2–3. asırlarda mutlak müctehid imamlarla kurumsal mezheplere dönüştü. Hicrî 4. asırdan itibaren “ictihad tabakaları” (mezhepte, meselede, tahricde ve tercihte müctehid) tasnifi gelişti; çağdaş dönemde ise bireysel ictihadın yanında “kollektif (heyet) ictihad” modeli (fıkıh akademileri) öne çıktı.',
    schoolDifferences: [
      {
        school: 'Hanefî ve Mâlikîler',
        stance:
          'İctihadın parçalanabilirliğini (tecezzî-i ictihad) ve mezhep içi tahric/tercih derecelerini ayrıntılı biçimde sistemleştirir.',
      },
      {
        school: 'Şâfiîler',
        stance:
          '“Her müctehid isabet eder mi?” tartışmasında (musavvibe vs. muhattıe) hakkın tek olduğunu, yanılan müctehidin ise bir ecir alacağını savunan çoğunluk çizgisini temsil eder.',
      },
      {
        school: 'Hanbelîler (İbn Teymiyye / İbn Kayyim)',
        stance:
          '“İctihad kapısının kapandığı” tezini kesin biçimde reddeder; her asırda ehil âlimlerin delil temelli ictihad ve tercih yapabileceğini savunur.',
      },
    ],
    keyClassicalSource: 'Gazzâlî, el-Mustasfâ, II, 350–382; Şâtıbî, el-Muvâfakât, IV, 105–180',
  },
  makasid: {
    historicalEvolution:
      'İlk işaretleri Tirmizî el-Hakîm ve Kaffâl eş-Şâşî’de görülen makâsıd düşüncesi, Cüveynî ve Gazzâlî tarafından Zarûrât-ı Hamse (din, can, akıl, nesil, mal) çerçevesinde kodlandı. Hicrî 8. asırda Endülüslü Mâlikî âlim Şâtıbî el-Muvâfakât ile makâsıdı müstakil bir ilim disiplin hâline getirdi; 20. yüzyılda İbn Âşûr bu mirası çağdaş hukuk felsefesine taşıdı.',
    schoolDifferences: [
      {
        school: 'Mâlikîler',
        stance:
          'Şâtıbî, Karâfî ve İbn Âşûr öncülüğünde makâsıdı tüm cüz’î nassların ve fıkhî hükümlerin üst yorum şemsiyesi olarak konumlandırır.',
      },
      {
        school: 'Hanbelîler',
        stance:
          'İbn Teymiyye ve İbn Kayyim çizgisinde makâsıdı yalnızca beş koruma alanıyla sınırlamaz; adalet, emanet ve toplumsal ıslah gibi pozitif değerleri de makâsıda ekler.',
      },
      {
        school: 'Hanefî ve Şâfiîler',
        stance:
          'Makâsıdı kıyasın “münâsebet” ilkesi ve küllî kaideler yoluyla işletir; makâsıd adına açık lafzî nassların aşındırılmasına karşı sıkı lafız disiplini uygular.',
      },
    ],
    keyClassicalSource: 'Şâtıbî, el-Muvâfakât, II, 6–55; İbn Âşûr, Makâsıdü’ş-Şerîati’l-İslâmiyye',
  },
  illet: {
    historicalEvolution:
      'Kıyasın omurgası olan illet kavramı, ilk dönemde “ma’nâ” ve “vâsıf” sözcükleriyle ifade edildi. Hicrî 4–6. asırlarda Cüveynî, Gazzâlî ve Râzî, illeti öznel “hikmet”ten ayırarak “zâhir, münzabit ve müteaddî vasıf” şeklinde tanımladı ve illet tespit yollarını (nass, icmâ, sebr ve taksîm, münâsebet, deverân) standartlaştırdı.',
    schoolDifferences: [
      {
        school: 'Mütekellimîn (Şâfiî, Mâlikî, Hanbelî)',
        stance:
          'İlleti hükmü bizzat doğuran değil, Allah’ın hükmün varlığına alamet (muarrif) kıldığı vasıf olarak tanımlar; illetin şartlarında “sebr ve taksîm”e önem verir.',
      },
      {
        school: 'Hanefîler',
        stance:
          'İlleti “hükmün kendisine bağlandığı müessir/bâis vasıf” olarak işler; illetin tahsis edilebileceğini (tahsîsü’l-ille) istihsan bağlamında kabul eder.',
      },
      {
        school: 'Zâhirîler',
        stance:
          'Nassın açıkça belirtmediği sürece hükümlerin akılla illetlendirilmesini (ta’lîl) reddeder.',
      },
    ],
    keyClassicalSource: 'Gazzâlî, Şifâü’l-Galîl; Âmidî, el-İhkâm, III, 270–350',
  },
  garar: {
    historicalEvolution:
      'Hz. Peygamber’in (s.a.v.) “bey’u’l-garar”ı (aşırı belirsizlik ve risk içeren satışları) yasaklayan sahih hadisi üzerine inşa edildi. Klasik fakihler her alışverişte az çok belirsizlik bulunduğunu fark ederek “garar-ı fâhiş” (akdi bozan ağır belirsizlik) ile “garar-ı yesîr” (örfen hoş görülen hafif belirsizlik) ayrımını geliştirdi; modern dönemde sigorta, türev araçlar ve vadeli sözleşmeler bu eksende incelenmektedir.',
    schoolDifferences: [
      {
        school: 'Mâlikîler',
        stance:
          'Garar konusunda en ince ayrımı yapar: İvazlı (karşılıklı) akitlerde ağır gararı kesinlikle men ederken, teberru (bağış, vasiyet, vakıf) işlemlerinde gararı geçerlilik engeli saymaz.',
      },
      {
        school: 'Hanefîler',
        stance:
          'Gararı “cehâlet” (bilinmezlik) ve “nizâya (çekişmeye) yol açma” ölçütüyle değerlendirir; çekişmeye yol açmayan hafif belirsizlikleri fâsid değil sahih görür.',
      },
      {
        school: 'Şâfiîler',
        stance:
          'Akit konusu malın mevcut, teslim edilebilir ve bilinebilir olması hususunda en sıkı şeklî ölçütleri uygular.',
      },
      {
        school: 'Hanbelîler (İbn Teymiyye)',
        stance:
          'Garar yasağının illetini haksız kazanç (kumar) ve çekişme olarak görür; toplumsal ihtiyaç (hâcet) varsa meşru sınırda belirsizliğe müsamaha gösterir.',
      },
    ],
    keyClassicalSource: 'Karâfî, el-Furûk, III, 265–270; Sıddîk ed-Darîr, el-Garar ve Eseruhû fi’l-Ukûd',
  },
  riba: {
    historicalEvolution:
      'Kur’an’da dört aşamada kesin olarak yasaklanan ribâ (cahiliye borç faizi / ribâ en-nesîe), Sünnet’te altı temel mal (altın, gümüş, buğday, arpa, hurma, tuz) üzerinden ribâ el-fadl (peşin mübadelede fazlalık) boyutuyla genişletildi. Fakihler bu altı maldaki ortak illeti (ta’lîl) tespit ederek ribâ kapsamını tüm nakit ve temel ticaret mallarına teşmil etti.',
    schoolDifferences: [
      {
        school: 'Hanefî ve Hanbelîler',
        stance:
          'Altı ribevî malda ortak illeti “ölçü veya tartı ile alınıp satılma (keyl/vezn) + cins birliği” olarak belirler; bu sebeple mislî ve tartılı tüm malları kapsama alır.',
      },
      {
        school: 'Şâfiîler',
        stance:
          'Altın-gümüşte illeti “semeniyyet” (para/değer ölçüsü olma), diğer dört üründe ise “tu’m” (gıda maddesi olma) şeklinde tespit eder.',
      },
      {
        school: 'Mâlikîler',
        stance:
          'Altın-gümüşte semeniyyeti, gıdalarda ise “temel besin olma ve depolanabilme” (iktiyât ve iddihâr) vasfını ribâ-yı fadl illeti sayar.',
      },
    ],
    keyClassicalSource: 'İbn Rüşd, Bidâyetü’l-Müctehid, II, 128–137; Serahsî, el-Mebsût, XII, 109–120',
  },
  fasid: {
    historicalEvolution:
      'Hukukî işlemlerin geçersizliğini derecelendirme ihtiyacından doğan “fâsid–bâtıl” ayrımı, Hanefî usûl ve furû sisteminin en özgün katkılarından biridir. İmam Ebû Hanîfe ve öğrencileri, aslî rükünleri sağlam fakat haricî bir vasfı kusurlu olan sözleşmeleri tamamen yok saymak yerine düzeltilebilir (fâsid) kabul ederek ticarî istikrarı korudu.',
    schoolDifferences: [
      {
        school: 'Hanefîler',
        stance:
          'Muamelatta fâsid ile bâtılı ayırır: Bâtıl akit hiç hüküm doğurmazken, fâsid akit fesad sebebi giderilirse düzelir ve kabz (teslim) ile mülkiyet doğurabilir.',
      },
      {
        school: 'Cumhur (Şâfiî, Mâlikî, Hanbelî)',
        stance:
          'Kural olarak fâsid ile bâtılı eşanlamlı kabul eder; ancak hac ibadetinin bozulması ve bazı nikâh/şirket türlerinde istisnaî derecelendirme yapar.',
      },
    ],
    keyClassicalSource: 'Kâsânî, Bedâiu’s-Sanâi’, V, 299–305; Mecelle, md. 109–110',
  },
  batil: {
    historicalEvolution:
      'Klasik usûl-i fıkıhta “vaz’î hüküm” kategorisinin temel kavramı olarak gelişti. Kurucu metinlerden itibaren bir ibadetin zimmetten düşmemesi veya bir sözleşmenin hiçbir hukukî netice doğurmaması anlamında kullanıldı.',
    schoolDifferences: [
      {
        school: 'Hanefîler',
        stance:
          'Yalnızca aslî rükünlerinde (taraflar, irade, konu) eksiklik bulunan akdi bâtıl sayar; haricî şart eksikliğini fâsid kategorisine ayırır.',
      },
      {
        school: 'Cumhur (Şâfiî, Mâlikî, Hanbelî)',
        stance:
          'Rükün veya şart eksikliği ayrımı yapmaksızın şer’î geçerlilik koşullarını taşımayan her işlemi bâtıl (ve aynı anlamda fâsid) kabul eder.',
      },
    ],
    keyClassicalSource: 'Pezdevî, Kenzü’l-Vüsûl; Nevevî, el-Mecmû’, IX, 150',
  },
  kabz: {
    historicalEvolution:
      'Klasik fıkıhta malın elden ele teslimi (hakikî kabz) ile başlayan kavram, ticaret hacminin büyümesiyle birlikte gayrimenkullerde “tahliye” (tasarrufa serbest bırakma) ve kıymetli evrakta “hükmî kabz” aşamasına evrildi. Günümüzde banka havalesi, EFT ve merkezî kayıt sistemleri uluslararası fıkıh akademileri tarafından hükmî kabz kabul edilmektedir.',
    schoolDifferences: [
      {
        school: 'Hanefîler',
        stance:
          'Taşınmazlarda ve ticarette örfen tasarruf imkânı sağlayan “tahliye”yi kabz sayar; satılan menkul malın kabz edilmeden üçüncü kişiye satışını ise men eder.',
      },
      {
        school: 'Mâlikîler',
        stance:
          'Kabz şartını özellikle gıda maddelerinde (taâm) sıkı tutar; gıda dışı mallarda kabz öncesi tasarrufa daha geniş alan tanır.',
      },
      {
        school: 'Şâfiî ve Hanbelîler',
        stance:
          'Kabzın şeklini yerleşik örfe havale eder; ancak sarf (para-altın mübadelesi) ve ribevî gıdalarda mecliste fiilî veya hükmî kabzı kesin şart koşar.',
      },
    ],
    keyClassicalSource: 'İbn Âbidîn, Reddü’l-Muhtâr, IV, 561; İslam Fıkıh Akademisi Karar No: 53 (6/4)',
  },
  'selem-term': {
    historicalEvolution:
      'Medine’de hurma üreticilerinin hasat öncesi finansman ihtiyacını karşılayan yerleşik selem pratiği, Hz. Peygamber’in (s.a.v.) “belli ölçü, belli tartı ve belli vade” şartlarıyla düzenlemesiyle meşruiyet kazandı. Klasik fakihler olmayan malın satışı yasağından (kıyas) nass ve hâcet gerekçesiyle istisna edilmesini selem üzerinden kuramlaştırdı.',
    schoolDifferences: [
      {
        school: 'Hanefîler',
        stance:
          'Sermayenin akit meclisinde peşin ödenmesini ve malın akit anından teslim vadesine kadar piyasada mevcut olmasını şart koşar.',
      },
      {
        school: 'Şâfiîler',
        stance:
          'Malın sadece teslim vadesinde bulunmasını yeterli görür; hatta vadesiz (hâl/peşin teslimli) selemi dahi caiz kabul eder.',
      },
      {
        school: 'Mâlikîler',
        stance:
          'Sermayenin tesliminde 2–3 günlük makul gecikmeyi ticarî örf gereği akdi bozmayan bir esneklik olarak tanır.',
      },
      {
        school: 'Hanbelîler',
        stance:
          'Cumhura paralel olarak sermayenin mecliste ödenmesini ve malın vasıflarının çekişmeye yer bırakmayacak biçimde belirlenmesini esas alır.',
      },
    ],
    keyClassicalSource: 'Kâsânî, Bedâiu’s-Sanâi’, V, 201–214; İbn Kudâme, el-Muğnî, IV, 206',
  },
  'istisna-term': {
    historicalEvolution:
      'Zanaatkârlık ve üretim ekonomisinin gelişmesiyle birlikte Irak fıkıh okulunda (Ebû Hanîfe, Ebû Yûsuf, İmam Muhammed) selem akdinden bağımsız, müstakil bir “eser/imalat sözleşmesi” olarak kuramlaştırıldı. Mecelle’nin 388–392. maddeleriyle kanunlaşarak günümüz inşaat ve sanayi finansmanının temel modeli hâline geldi.',
    schoolDifferences: [
      {
        school: 'Hanefîler',
        stance:
          'İstisnâ’ı yerleşik örf ve istihsan gereği müstakil bir akit sayar; bedelin peşin ödenmesini şart koşmaz (taksitli veya teslimde ödeme caizdir).',
      },
      {
        school: 'Şâfiî, Mâlikî ve Hanbelîler',
        stance:
          'Klasik literatürde istisnâ’ı müstakil bir akit yerine selem akdi hükümlerine tâbi kılar ve bedelin peşin ödenmesini arar; ancak çağdaş fıkıh konseyleri Hanefî görüşünü benimsemiştir.',
      },
    ],
    keyClassicalSource: 'Kâsânî, Bedâiu’s-Sanâi’, V, 2–4; Mecelle, md. 124, 388–392',
  },
  'bey-bil-vefa': {
    historicalEvolution:
      'Hicrî 5. asırda Mâverâünnehir (Buhara ve Belh) bölgesinde nakit darlığı yaşayan halkın faize düşmeden kredi temin edebilmesi için Hanefî fakihlerince geliştirildi. Osmanlı uygulamasında yaygınlaşarak Mecelle’nin 118 ve 396–403. maddelerinde “rehin hükmünde satış” şeklinde kanunlaştırıldı.',
    schoolDifferences: [
      {
        school: 'Mâverâünnehir Hanefîleri & Mecelle',
        stance:
          'Halkın ihtiyacına (teâmül ve hâcet) binaen caiz görür; satış, rehin ve icâre özelliklerini taşıyan karma bir teminat akdi kabul eder.',
      },
      {
        school: 'Cumhur (Mâlikî, Şâfiî, Hanbelî) ve Mütekaddim Hanefîlerin Bir Kısmı',
        stance:
          'Gerçekte menfaat sağlayan bir borç (ribâ) hilesi olduğu ve akdin mülkiyet devri gayesine aykırı şart içerdiği gerekçesiyle geçersiz (bâtıl/fâsid) sayar.',
      },
    ],
    keyClassicalSource: 'İbn Âbidîn, Reddü’l-Muhtâr, V, 276–278; Mecelle, md. 118, 396–403',
  },
  telfik: {
    historicalEvolution:
      'Mezheplerin kurumsallaşmasının ardından Hicrî 7–8. asırlardan itibaren müftülerin fetva tutarlılığını korumak amacıyla tartışılmaya başlandı. 19–20. yüzyıl Osmanlı ve İslam dünyası aile hukuku kanunlaştırmalarında (örneğin 1917 Hukûk-ı Âile Kararnâmesi) mezhepler arası seçme (tahyîr) ile yasak telfîk arasındaki sınır yeniden çizildi.',
    schoolDifferences: [
      {
        school: 'Müteahhir Hanefî ve Mâlikîler',
        stance:
          'Aynı hukukî işlem içinde hiçbir mezhebin sahih saymayacağı karma bir sonuç üreten telfîki bâtıl sayar; ancak farklı ve bağımsız meselelerde farklı mezheplerden yararlanmayı (intikal) caiz görür.',
      },
      {
        school: 'Çağdaş Usûlcüler (Zerkâ, Vehbe ez-Zühaylî)',
        stance:
          'Keyfî ruhsat takibini (tetebbuu’r-ruhas) yasaklamakla birlikte, kanunlaştırma ve kamu maslahatı için delil gücü esaslı mezhepler arası seçimi meşru görür.',
      },
    ],
    keyClassicalSource: 'İbn Âbidîn, Reddü’l-Muhtâr, I, 75; Vehbe ez-Zühaylî, Usûlü’l-Fıkh, II, 1141',
  },
  'mufta-bih': {
    historicalEvolution:
      'Mezhep içinde kurucu imamlar ve öğrencileri arasında birden çok rivayet birikince, kadıların ve müftülerin hangi görüşle hüküm vereceğini belirleyen “resmü’l-müftî” edebiyatı doğdu. Her mezhep kendi içinde fetvaya esas görüşü (müftâ-bih) gösteren teknik terimler geliştirdi.',
    schoolDifferences: [
      {
        school: 'Hanefîler',
        stance:
          'Zâhirü’r-rivâye’yi esas alır; “el-fetvâ aleyh”, “el-esah” ve “el-muhtâr” lafızlarıyla (özellikle İbn Âbidîn sonrası) müftâ-bih görüşü belirler.',
      },
      {
        school: 'Şâfiîler',
        stance:
          'İmam Râfiî ve Nevevî’nin (Minhâc) ittifak ettiği görüşleri “el-esah / el-ezhar / el-mu’temed” kavramlarıyla fetvaya esas kılar.',
      },
      {
        school: 'Mâlikîler',
        stance:
          'Halîl b. İshâk’ın Muhtasar’ı merkezinde “el-meşhûr” ve “er-râcih” terimleriyle mezhebin fetva çizgisini tayin eder.',
      },
      {
        school: 'Hanbelîler',
        stance:
          'İbn Kudâme, Merdâvî (el-İnsâf) ve Buhûtî’nin tercihlerini “es-sahîh mine’l-mezheb” ifadesiyle fetvaya esas alır.',
      },
    ],
    keyClassicalSource: 'İbn Âbidîn, Ukûdü Resmi’l-Müftî; Nevevî, el-Mecmû’ (Mukaddime)',
  },
  zaruret: {
    historicalEvolution:
      'Kur’an’daki “kim darda kalırsa (ıztırâr)...” (Bakara 2/173) ayetlerinden beslenen zaruret kavramı, klasik fıkıhta özellikle beslenme, tedavi ve ikrah (zorlama) bahislerinde işlendi. Gazzâlî ve Şâtıbî zarureti beş temel değerin korunmasına bağladı; Mecelle (md. 21–22) zaruret kurallarını evrensel hukuk ilkelerine dönüştürdü.',
    schoolDifferences: [
      {
        school: 'Hanefîler',
        stance:
          'Zaruret ile umûmî hâceti titizlikle ayırır; zaruretin yalnızca “miktarınca” (md. 22) ruhsat doğurduğunu ve başkasının hakkını iptal etmediğini (md. 33) vurgular.',
      },
      {
        school: 'Şâfiî ve Hanbelîler',
        stance:
          'Helâk veya uzuv kaybı tehlikesini hakikî zaruret ölçütü sayar; haram maddeyle tedavide zaruretin kesin tıbbî gerekliliğini ve alternatif yokluğunu şart koşar.',
      },
      {
        school: 'Mâlikîler',
        stance:
          'Bireysel zaruretin yanı sıra toplumun genelini ilgilendiren “hâcet-i âmme”yi de (örneğin kamu iktisadı) zaruret derecesinde değerlendirir.',
      },
    ],
    keyClassicalSource: 'Vehbe ez-Zühaylî, Nazariyyetü’d-Darûreti’ş-Şer’iyye; Mecelle, md. 21–24',
  },
  tearuz: {
    historicalEvolution:
      'Hadis ve fıkıh rivayetlerinin farklı şehirlerde derlenmesiyle zahirî çatışmaların çözümü erken dönemde müstakil bir disiplin (“İhtilâfü’l-Hadîs” — İmam Şâfiî, İbn Kuteybe, Tahâvî) doğurdu. Usûl eserlerinde “Teâruz ve Tercih” başlığı, müctehidin en incelikli metodolojik sınavı olarak yerleşti.',
    schoolDifferences: [
      {
        school: 'Cumhur (Şâfiî, Mâlikî, Hanbelî)',
        stance:
          'Sıralama: (1) Cem’ ve Te’lîf (uzlaştırma), (2) Nesih (tarih biliniyorsa), (3) Tercih, (4) Tesâkut/Tevakkuf. Mümkün oldukça iki delili de yaşatmayı önceler.',
      },
      {
        school: 'Hanefîler',
        stance:
          'Sıralama: (1) Nesih (tarih biliniyorsa), (2) Tercih, (3) Cem’ ve Te’lîf, (4) Tesâkut. Güçlü delili zayıfa öncelemeyi metodik tutarlılık açısından başa alır.',
      },
    ],
    keyClassicalSource: 'Şâfiî, İhtilâfü’l-Hadîs; Serahsî, Usûlü’s-Serahsî, II, 12–28',
  },
  nesih: {
    historicalEvolution:
      'Vahyin 23 yıllık tedrîcî (aşamalı) teşrî sürecinin tabii neticesi olan nesih, sahabe ve tâbiîn döneminde kıble, iddet ve vasiyet gibi hükümlerde biliniyordu. Erken dönem âlimleri “nesih” kelimesini tahsis ve takyîd için de geniş anlamda kullanırken, İmam Şâfiî ve sonraki usûlcüler neshi yalnızca “hükmün sonradan gelen şer’î delille tamamen kaldırılması” şeklinde dar ve katı kurallara bağladı.',
    schoolDifferences: [
      {
        school: 'Hanefîler',
        stance:
          'Kur’an’ın mütevâtir ve meşhur sünnetle neshedilebileceğini kabul eder; ancak haber-i vâhid ile Kur’an’ın neshini veya ziyadesini (nesih hükmünde görerek) reddeder.',
      },
      {
        school: 'Şâfiîler',
        stance:
          'Kur’an’ın ancak Kur’an ile, Sünnet’in de ancak Sünnet ile neshedilebileceğini savunarak nasslar arası hiyerarşiyi keskinleştirir.',
      },
      {
        school: 'Mâlikî ve Hanbelîler',
        stance:
          'Sünnetin de vahiy mahsulü olması sebebiyle mütevâtir sünnetin Kur’an hükmünü neshedebileceğini teorik olarak mümkün görür, fakat fiilî örneklerde çok titiz davranır.',
      },
    ],
    keyClassicalSource: 'Şâfiî, er-Risâle, s. 106–146; Süyûtî, el-İtkân (Nâsih ve Mensûh bahsi)',
  },
  delalet: {
    historicalEvolution:
      'Nasslardan anlam çıkarma yöntemleri, Hicrî 3–5. asırlarda iki büyük usûl ekolü olarak ayrıştı: Irak merkezli Fukahâ (Hanefî) yöntemi somut furû hükümlerinden hareketle 4’lü delâlet şemasını (ibâre, işâret, delâlet, iktizâ) kurarken; Mütekellimîn (Şâfiî, Mâlikî, Hanbelî) yöntemi Arap dili ve mantık merkezli Mantûk–Mefhûm sistemini geliştirdi.',
    schoolDifferences: [
      {
        school: 'Hanefîler (Fukahâ Metodu)',
        stance:
          'Lafzı açıklık (zâhir, nass, müfesser, muhkem) ve kapalılık (hafî, müşkil, mücmel, müteşâbih) derecelerine ayırır; zıt anlam çıkarımını (mefhûm-ı muhâlefet) şer’î nasslarda delil saymaz.',
      },
      {
        school: 'Cumhur (Mütekellimîn Metodu)',
        stance:
          'Delâleti Mantûk (söylenen) ve Mefhûm (anlaşılan — muvâfakat ve muhâlefet) şeklinde iki ana eksende kurar; şartları varsa mefhûm-ı muhâlefeti hüccet sayar.',
      },
    ],
    keyClassicalSource: 'Pezdevî, Usûl; Gazzâlî, el-Mustasfâ, II, 185–210',
  },
  'haber-i-vahid': {
    historicalEvolution:
      'Hz. Peygamber’in elçiler ve valiler aracılığıyla gönderdiği tekil rivayetlerle başlayan haber-i vâhid uygulaması, hadis tedvîniyle birlikte en yoğun usûl tartışmalarından birine dönüştü. Dört mezhep de sahih haber-i vâhidin amelî hükümlerde delil olduğunda müttefik olmakla birlikte, metin ve vakıa denetiminde farklı filtreler geliştirdi.',
    schoolDifferences: [
      {
        school: 'Hanefîler',
        stance:
          'Haber-i vâhidin Kur’an’ın âmm hükmüne, umûmü’l-belvâya (herkesi ilgilendiren yaygın uygulamaya) aykırı olmamasını ve kıyasa aykırıysa râvînin fakih olmasını şart koşar.',
      },
      {
        school: 'Mâlikîler',
        stance:
          'Medine halkının nesilden nesile aktarılan yerleşik uygulamasını (Amel-i Ehl-i Medîne) mütevâtir hükmünde gördüğü için, buna açıkça aykırı haber-i vâhidi te’vil veya terk eder.',
      },
      {
        school: 'Şâfiî ve Hanbelîler',
        stance:
          'Senedi muttasıl, adalet ve zabt sahibi râvîlerle sabit (sahih) haber-i vâhidi ek haricî şart aramaksızın doğrudan kıyasa ve re’ye takdim eder.',
      },
    ],
    keyClassicalSource: 'Serahsî, Usûl, I, 321–368; Hatîb el-Bağdâdî, el-Kifâye',
  },
  'mefhum-i-muhalefet': {
    historicalEvolution:
      'Arap dilindeki sıfat, şart, gaye ve sayı kayıtlarının karşıt anlam taşıyıp taşımadığı sorusu, Şâfiî’nin er-Risâle’sinden itibaren mezhepler arası pek çok furû ihtilafının (örneğin sâime hayvanlarda zekât) doğrudan metodolojik kaynağı oldu.',
    schoolDifferences: [
      {
        school: 'Cumhur (Şâfiî, Mâlikî, Hanbelî)',
        stance:
          'Kayıt bir başka maksatla (örneğin yaygın durumu tasvir için) gelmemişse, sıfat/şart/sayı kayıtlarının aksinin zıt hükme delâlet ettiğini kabul eder.',
      },
      {
        school: 'Hanefîler',
        stance:
          'Şer’î nasslarda mefhûm-ı muhâlefeti bağlayıcı hüccet saymaz (yalnızca beşerî sözleşmelerde ve örfî ifadelerde dikkate alır).',
      },
    ],
    keyClassicalSource: 'Âmidî, el-İhkâm, III, 74–92; Debûsî, Takvîmü’l-Edille',
  },
  'tahkikul-menat': {
    historicalEvolution:
      'Gazzâlî el-Mustasfâ’da illet işlemlerini “tahrîc, tenkîh ve tahkîku’l-menât” şeklinde üçlü ayrımla sistemleştirdi. İmam Şâtıbî ise tahkîku’l-menâtı “âmm” (genel tür tespiti) ve “hâss” (her fert ve somut vakıaya özgü ince ayar) diye ikiye ayırarak canlı fetva metodolojisinin kalbine yerleştirdi.',
    schoolDifferences: [
      {
        school: 'Dört Mezhep İttifakı',
        stance:
          'Kıyası reddeden Zâhirîler dâhil bütün ekoller, nassla sabit bir hükmün somut olayda gerçekleşip gerçekleşmediğini inceleme anlamındaki tahkîku’l-menâtı zarurî görür.',
      },
      {
        school: 'Mâlikî (Şâtıbî) & Hanbelî (İbn Kayyim) Vurgusu',
        stance:
          'Özellikle yeni vakıalarda (nevâzil) müftünün yalnızca metni değil, muhatabın hâlini ve zamanın şartlarını da bilmesini tahkîku’l-menâtın ayrılmaz parçası sayar.',
      },
    ],
    keyClassicalSource: 'Gazzâlî, el-Mustasfâ, II, 230–233; Şâtıbî, el-Muvâfakât, IV, 89–98',
  },
  mealat: {
    historicalEvolution:
      'Hz. Peygamber’in münafıkları öldürmekten “insanlar Muhammed arkadaşlarını öldürüyor demesin” gerekçesiyle kaçınması gibi nebevî sünnet örneklerinden beslendi. Hicrî 8. asırda Şâtıbî el-Muvâfakât’ın ictihad bölümünde “İ’tibârü’l-Meâl” başlığıyla müstakil bir usûl ilkesi hâline getirdi.',
    schoolDifferences: [
      {
        school: 'Mâlikî ve Hanbelîler',
        stance:
          'Fiillerin doğuracağı toplumsal sonuçları sedd-i zerâi’ ve maslahat çerçevesinde hükmün bizzat belirleyici unsuru sayar.',
      },
      {
        school: 'Hanefîler',
        stance:
          'Meâlâtı istihsan ve umûmü’l-belvâ ilkeleriyle işletir; şeklen doğru bir hükmün ağır mefsedet doğurduğu yerde istisnaî çözüm üretir.',
      },
      {
        school: 'Şâfiîler',
        stance:
          'Hukuk güvenliği açısından zâhirî rükünlere öncelik verir; ancak kesin ve açık zarar doğuran durumlarda “zararın izâlesi” kaidesiyle meâlâtı gözetir.',
      },
    ],
    keyClassicalSource: 'Şâtıbî, el-Muvâfakât, IV, 194–205',
  },
  farz: {
    historicalEvolution:
      'Kur’an ve Sünnet’te mutlak yükümlülük anlamında kullanılan “farz” ve “vâcip” kavramları, Irak rey ekolü (Hanefîler) tarafından delilin kesinlik derecesine göre iki ayrı kategoriye ayrıldı; bu ayrım İslam hukukunda delil epistemolojisi ile hüküm derecesi arasındaki en belirgin metodolojik farklardan birini doğurdu.',
    schoolDifferences: [
      {
        school: 'Hanefîler',
        stance:
          'Kat’î delille sabit yükümlülüğe “farz”, zannî delille sabit yükümlülüğe “vâcip” der; farzı inkâr küfür, vâcibi inkâr ise fısk sayılır.',
      },
      {
        school: 'Cumhur (Şâfiî, Mâlikî, Hanbelî)',
        stance:
          'Farz ile vâcibi eşanlamlı kabul eder (yalnızca hac ibadetinde rükün olanlarla dem/kurbanla telafi edilebilenler arasında terim ayrımı yapar).',
      },
    ],
    keyClassicalSource: 'Serahsî, Usûl, I, 110–115; Zerkâ, el-Medhal, I, 315',
  },
  vacip: {
    historicalEvolution:
      'Ebû Hanîfe ve öğrencilerinin, Kur’an’ın açık emriyle sabit olanlar (örneğin beş vakit namaz) ile haber-i vâhid veya kıyasla sabit kesin emirleri (örneğin vitir namazı, fıtır sadakası) itikadî ve amelî sonuçları bakımından ayırma hassasiyetiyle terimleşti.',
    schoolDifferences: [
      {
        school: 'Hanefîler',
        stance:
          'Farz ile sünnet arasında müstakil bir teklîfî hüküm basamağıdır; amel bakımından bağlayıcıdır fakat delili zannîdir.',
      },
      {
        school: 'Cumhur (Şâfiî, Mâlikî, Hanbelî)',
        stance:
          'Vâcip ile farz arasında mahiyet farkı görmez; teklîfî hükümleri beşli tasnifle (vâcip, mendup, haram, mekrûh, mübah) sınırlar.',
      },
    ],
    keyClassicalSource: 'Pezdevî, Usûl; Ebû Zehra, İslam Hukuku Metodolojisi, s. 34–38',
  },
  mekruh: {
    historicalEvolution:
      'İlk nesillerde (özellikle İmam Mâlik ve Ahmed b. Hanbel’in ifadelerinde) “mekrûh” lafzı zaman zaman harama yakın kesin yasakları ifade edecek kadar geniş kullanılırdı. Müteahhirîn usûlünde ise Hanefîlerin tahrîmen/tenzîhen ayrımı ile Cumhurun tekil mekrûh tanımı netleşti.',
    schoolDifferences: [
      {
        school: 'Hanefîler',
        stance:
          'Mekrûhu ikiye ayırır: Zannî delille kesin yasaklanan “tahrîmen mekrûh” (harama yakın) ve kesin olmayan yasakla istenmeyen “tenzîhen mekrûh” (helale yakın).',
      },
      {
        school: 'Cumhur (Şâfiî, Mâlikî, Hanbelî)',
        stance:
          'Tek tip mekrûh tanımı kullanır (terki övülen, yapılması cezayı gerektirmeyen fiil); Hanefîlerin tahrîmen mekrûh dediklerini doğrudan haram sayar.',
      },
    ],
    keyClassicalSource: 'İbn Âbidîn, Reddü’l-Muhtâr, VI, 337; Gazzâlî, el-Mustasfâ, I, 66',
  },
  veli: {
    historicalEvolution:
      'Cahiliye dönemindeki kabile otoritesini kadının korunması ve rızasının esas alınması yönünde ıslah eden İslam aile hukuku, velâyeti “hak”tan ziyade “sorumluluk” olarak kurguladı. Küçüklerin ve akıl hastalarının korunmasında ittifak edilirken, reşit kadının evliliğindeki velî rolü klasik mezhepler arasında temel bir ayrım noktası oldu.',
    schoolDifferences: [
      {
        school: 'Hanefîler',
        stance:
          'Akıllı ve bâliğ kadının kendi nikâh akdini bizzat kurabileceğini kabul eder; velînin denetim hakkını ise denk olmayan (kefâet dışı) evliliklerde itiraz yetkisiyle dengeler.',
      },
      {
        school: 'Cumhur (Mâlikî, Şâfiî, Hanbelî)',
        stance:
          '“Velîsiz nikâh olmaz” hadisine dayanarak kadının rızasına ek olarak velînin iznini nikâhın geçerlilik şartı (veya rüknü) sayar.',
      },
    ],
    keyClassicalSource: 'İbn Rüşd, Bidâyetü’l-Müctehid, II, 9–14; Merğînânî, el-Hidâye, I, 191',
  },
  talak: {
    historicalEvolution:
      'Cahiliye’deki sınırsız boşama keyfîliğini üç hak ve iddet süresiyle sınırlandıran Kur’an düzenlemesi, erken dönemde “sünnî talâk” (temizlik döneminde tek talâk) ve “bid’î talâk” (aynı mecliste üç talâk) ayrımlarını doğurdu. Modern dönemde İbn Teymiyye’nin tek mecliste üç talâkı bir sayan görüşü birçok İslam ülkesinin aile kanununa girdi.',
    schoolDifferences: [
      {
        school: 'Dört Mezhep (Klasik Cumhur)',
        stance:
          'Aynı anda veya tek lafızla verilen üç talâkı bid’î (günah) olmakla birlikte hukuken üç talâk olarak geçerli sayar.',
      },
      {
        school: 'İbn Teymiyye, İbn Kayyim ve Modern Kanunlaştırmalar',
        stance:
          'Hz. Peygamber ve Hz. Ebû Bekir dönemindeki uygulamaya dayanarak tek mecliste verilen üç talâkın yalnızca bir ric’î talâk sayılacağını savunur.',
      },
      {
        school: 'Hanefîler vs. Cumhur (Öfke/İkrah Hâli)',
        stance:
          'Hanefîler zorlama (ikrah) altında verilen talâkı dahi geçerli sayarken, Şâfiî, Mâlikî ve Hanbelîler zorlama altındaki boşamayı geçersiz kabul eder.',
      },
    ],
    keyClassicalSource: 'İbn Rüşd, Bidâyetü’l-Müctehid, II, 60–74; İbn Teymiyye, Mecmûu’l-Fetâvâ, XXXIII, 8',
  },
  kasr: {
    historicalEvolution:
      'Nisâ 4/101 ayeti ve Hz. Peygamber’in tüm yolculuklarında dört rekâtlı namazları iki rekât kılmasıyla sabit oldu. Sahabe döneminde Hz. Osman ve Hz. Âişe’nin bazı yolculuklarda tam kılması üzerine kasrın “azîmet” mi yoksa “ruhsat” mı olduğu ve asgarî sefer mesafesi etrafında klasik ihtilaflar şekillendi.',
    schoolDifferences: [
      {
        school: 'Hanefîler',
        stance:
          'Yolculukta namazı kısaltmayı (kasr) ruhsat değil bağlayıcı bir “azîmet” (vâcip) kabul eder; kasten dört kılmayı tahrîmen mekrûh sayar.',
      },
      {
        school: 'Şâfiî ve Hanbelîler',
        stance:
          'Kasrı yolcuya tanınmış bir “ruhsat” görür; yolcu dilerse kısaltabilir (efdal olan budur), dilerse tam kılabilir.',
      },
      {
        school: 'Mâlikîler',
        stance:
          'Kasrı kuvvetli bir sünnet (sünnet-i müekkede) olarak nitelendirir ve ~80–90 km’lik mesafe şartını arar.',
      },
    ],
    keyClassicalSource: 'İbn Rüşd, Bidâyetü’l-Müctehid, I, 164–171; Kâsânî, Bedâiu’s-Sanâi’, I, 91',
  },
  cem: {
    historicalEvolution:
      'Arafat ve Müzdelife’de namazların cem’ edilmesi ittifakla sabit olmakla birlikte, normal yolculuk, yağmur veya hastalık hâllerinde iki namazın bir vakitte birleştirilmesine dair sahih rivayetlerin yorumu, Hicrî 2. asırdan itibaren Hanefîler ile diğer üç mezhep arasında belirgin bir metodolojik fark oluşturdu.',
    schoolDifferences: [
      {
        school: 'Hanefîler',
        stance:
          'Arafat (öğle-ikindi) ve Müzdelife (akşam-yatsı) dışında gerçek cem’i kabul etmez; diğer rivayetleri “sûrî cem’” (ilk namazı vaktinin sonunda, ikincisini vaktinin başında kılma) şeklinde yorumlar.',
      },
      {
        school: 'Şâfiî ve Mâlikîler',
        stance:
          'Yolculuk ve şiddetli yağmur gibi özürlerde hem cem’-i takdîmi hem de cem’-i te’hîri ruhsat olarak caiz görür.',
      },
      {
        school: 'Hanbelîler',
        stance:
          'Yolculuk, yağmur ve hastalığın yanı sıra ağır meşakkat ve zorunlu meslekî özür hâllerinde (sürekli alışkanlık hâline getirmemek kaydıyla) en geniş cem’ ruhsatını tanır.',
      },
    ],
    keyClassicalSource: 'Nevevî, el-Mecmû’, IV, 370–388; İbn Kudâme, el-Muğnî, II, 200–205',
  },
  azimet: {
    historicalEvolution:
      'Kur’an’daki genel emirlerle olağanüstü hâllerde tanınan kolaylıklar arasındaki dengeyi açıklamak üzere Hicrî 3–4. asır usûlcüleri (Cessâs, Debûsî, Gazzâlî) tarafından “vaz’î hüküm” çatısı altında “azîmet–ruhsat” ikilisi geliştirildi.',
    schoolDifferences: [
      {
        school: 'Hanefîler',
        stance:
          'Ruhsatı dört dereceye ayırarak (vâcip, mendup, mübah, hilâfü’l-evlâ) bazı durumlarda azîmeti değil ruhsatı tercih etmeyi (örneğin seferde kasr) daha üstün veya zorunlu görür.',
      },
      {
        school: 'Şâfiî ve Hanbelîler',
        stance:
          '“Allah azîmetlerinin yapılmasını sevdiği gibi ruhsatlarının da kullanılmasını sever” hadisi gereği meşakkat hâlinde ruhsatı teşvik eder; ancak kesin zaruret yoksa azîmeti de geçerli sayar.',
      },
    ],
    keyClassicalSource: 'Şâtıbî, el-Muvâfakât, I, 300–335; Serahsî, Usûl, I, 117',
  },
  ruhsat: {
    historicalEvolution:
      'İslam hukukunun esneklik ve insan takatini gözetme (Bakara 2/286) ilkesinin kurumsal ifadesi olarak doğdu. Usûlcüler ruhsatı, geçici bir özür sebebiyle genel kuraldan (azîmetten) istisna edilen hukukî kolaylık şeklinde sistemleştirerek özür kalktığında aslî hükme dönüleceğini kaideleştirdi.',
    schoolDifferences: [
      {
        school: 'Hanefîler',
        stance:
          'Ruhsatı hakikî ve mecazî (iskât ve terfîh) diye alt sınıflara ayırır; özürlü durumda ruhsatla amel etmenin bazen azîmetten daha efdal, hatta vâcip olabileceğini vurgular.',
      },
      {
        school: 'Şâfiîler',
        stance:
          'Ruhsatların günah yolculuğu (sefer-i ma’siyet) gibi gayrimeşru sebeplerle kullanılamayacağını savunur (Hanefîler ise sebep günah olsa bile sefer vasfı gerçekleştiği için ruhsatı tanır).',
      },
    ],
    keyClassicalSource: 'Gazzâlî, el-Mustasfâ, I, 98–100; Süyûtî, el-Eşbâh ve’n-Nezâir, s. 76',
  },
  sufa: {
    historicalEvolution:
      'Ortak mülkiyetin bölünmesinden ve yabancı ortağın verebileceği zarardan korunma gayesiyle Hz. Peygamber’in (s.a.v.) “şuf’a bölünmemiş her ortak maldadır” hadisiyle sabit oldu. Sonraki asırlarda bu hakkın yalnızca ortaklara mı yoksa komşulara da mı tanınacağı ekoller arası en meşhur eşya hukuku ayrımına dönüştü.',
    schoolDifferences: [
      {
        school: 'Hanefîler',
        stance:
          'Şuf’a hakkını en geniş biçimde üç basamakta tanır: (1) Maldaki ortak, (2) Yol/su gibi haklardaki ortak, (3) Bitişik komşu (câr-ı mülâsık).',
      },
      {
        school: 'Cumhur (Şâfiî, Mâlikî, Hanbelî)',
        stance:
          'Şuf’a hakkını yalnızca henüz taksim edilmemiş taşınmazdaki paydaş (ortak) ile sınırlandırır; bitişik komşuya şuf’a hakkı tanımaz.',
      },
    ],
    keyClassicalSource: 'İbn Rüşd, Bidâyetü’l-Müctehid, II, 255–260; Mecelle, md. 1008–1044',
  },
  'umumul-belva': {
    historicalEvolution:
      'Klasik dönemde özellikle temizlik ve günlük ticaret uygulamalarında kaçınılması aşırı güçlük doğuran durumları çözmek üzere Irak/Hanefî fıkhında sistematik bir prensip hâline geldi. Çağdaş dönemde finansal etkileşim, gıda katkıları ve modern şehir hayatının zorunlu temas alanlarında sıkça başvurulan bir hafifletme ölçütüdür.',
    schoolDifferences: [
      {
        school: 'Hanefîler',
        stance:
          'Umûmü’l-belvâyı hem hafifletici bir fıkıh gerekçesi hem de herkesi ilgilendiren bir konuda tek râvîli haber-i vâhidi denetleme ölçütü olarak kullanır.',
      },
      {
        school: 'Şâfiî, Mâlikî ve Hanbelîler',
        stance:
          'Aynı pratiği genellikle “meşakkat teysîri celbeder” ve “hâcet-i âmme” kaideleri çerçevesinde uygular; fakat haber-i vâhidi reddetme ölçütü olarak kullanmaz.',
      },
    ],
    keyClassicalSource: 'Serahsî, Usûl, I, 368; İbn Nüceym, el-Eşbâh ve’n-Nezâir, s. 85',
  },
  istihale: {
    historicalEvolution:
      'Şarabın kendiliğinden sirkeye dönüşmesi ve tuz gölüne düşen hayvanın tamamen tuza dönüşmesi gibi klasik örnekler üzerinden geliştirildi. Modern dönemde jelatin, gıda emülgatörleri, tıbbî serumlar ve atık su arıtımı gibi biyokimyasal dönüşümler istihâle teorisiyle değerlendirilmektedir.',
    schoolDifferences: [
      {
        school: 'Hanefî, Mâlikî ve Zâhirîler (İbn Hazm / İbn Teymiyye)',
        stance:
          'Necis bir maddenin kimyasal/hakikî mahiyetinin tamamen değişerek başka bir maddeye dönüşmesini (istihâle) temizleyici bir sebep kabul eder.',
      },
      {
        school: 'Şâfiî ve Klasik Hanbelî Çoğunluk',
        stance:
          'İstihâleyi yalnızca şarabın müdahalesiz sirkeye dönüşmesi ve tabaklama gibi nassla sınırlı örneklerde kabul edip genelleştirmede daha ihtiyatlı davranır.',
      },
    ],
    keyClassicalSource: 'İbn Âbidîn, Reddü’l-Muhtâr, I, 316; İbn Teymiyye, Mecmûu’l-Fetâvâ, XXI, 70',
  },
  teverruk: {
    historicalEvolution:
      'Klasik fıkıh kitaplarında bireysel nakit ihtiyacı için (fıkhî teverruk) müstakil bir başlık olarak özellikle Hanbelî literatüründe adlandırıldı. 2000’li yıllarda katılım bankacılığında emtia borsaları üzerinden kurumsal biçimde (“organize/bankacılık teverruku”) uygulanmaya başlanınca uluslararası fıkıh konseylerinin en sıcak gündem maddelerinden biri oldu.',
    schoolDifferences: [
      {
        school: 'Cumhur (Hanefî, Şâfiî, Mâlikî, Hanbelî)',
        stance:
          'İlk satıcıyla anlaşma olmaksızın gerçek bir mal alınıp üçüncü tarafa satılarak nakit temin edilen “ferdî teverruk”u kural olarak caiz görür.',
      },
      {
        school: 'İbn Teymiyye & Çağdaş Fıkıh Akademileri (Organize Teverruk)',
        stance:
          'İbn Teymiyye teverruku kerâhet/haramlık açısından îyneye yakın bulur; İslam Fıkıh Akademisi (2009) ise bankanın aracılığıyla şeklî yürütülen “organize teverruk”un caiz olmadığına karar vermiştir.',
      },
    ],
    keyClassicalSource: 'İbn Kudâme, el-Muğnî, IV, 134; İslam Fıkıh Akademisi 19. Dönem Kararı (2009)',
  },
  iyne: {
    historicalEvolution:
      'Faiz yasağını aşmak için malı aracı kılarak vadeli satıp peşin geri alma işlemi, sahabe döneminde Hz. Âişe’nin Zeyd b. Erkam’ın alışverişine gösterdiği sert tepkiyle gündeme geldi. Klasik fıkıhta “sözleşmelerde lafza mı yoksa kasta/sonuca mı itibar edilir?” tartışmasının sembol örneği oldu.',
    schoolDifferences: [
      {
        school: 'Hanefî, Mâlikî ve Hanbelîler',
        stance:
          'Faize ulaşmak için kurgulanan hileli bir işlem olduğu gerekçesiyle îyne satışını sedd-i zerâi’ ve maksat ilkesi uyarınca kesinlikle geçersiz/haram sayar.',
      },
      {
        school: 'Şâfiîler',
        stance:
          'İki ayrı satış akdi şeklî rükünlerini taşıyor ve ikinci satış ilk akitte şart koşulmamışsa işlemi hukuken sahih (kazaen geçerli) fakat ahlaken şiddetle mekrûh görür.',
      },
    ],
    keyClassicalSource: 'İbn Kayyim, İ’lâmü’l-Muvakkiîn, III, 178; Şâfiî, el-Ümm, III, 74',
  },
  murabaha: {
    historicalEvolution:
      'Klasik fıkıhta “emanet satışları” (maliyetin şeffafça beyan edildiği bey’u’l-emâne) grubunda yer alan murâbaha, 1970’lerden itibaren İslamî bankacılığın gelişmesiyle birlikte “sipariş üzerine murâbaha” (el-murâbaha li’l-âmir bi’ş-şirâ) modeline uyarlanarak faizsiz finansmanın en yaygın enstrümanı hâline geldi.',
    schoolDifferences: [
      {
        school: 'Dört Mezhep (Klasik Murâbaha)',
        stance:
          'Satıcının malı önce kendi mülkiyetine ve riskine (damân) alması, ardından maliyet ve kârı açıkça belirterek satması şartıyla ittifakla caizdir.',
      },
      {
        school: 'Çağdaş Fıkıh Tartışması (Vaadin Bağlayıcılığı)',
        stance:
          'Mâlikî yaklaşımı esas alınarak müşterinin tek taraflı satın alma vaadinin bağlayıcı sayılabileceği benimsenmiş, ancak bankanın gerçek mülkiyet ve teslim riski üstlenmeden yaptığı şeklî işlemler reddedilmiştir.',
      },
    ],
    keyClassicalSource: 'Kâsânî, Bedâiu’s-Sanâi’, V, 220; AAOIFI Şer’î Standart No: 8',
  },
};

/**
 * Returns a domain-authentic historical evolution and inter-school comparison
 * for any glossary term, using curated entries first and structured domain fallbacks
 * for any additional terms.
 */
export function getTermDeepDive(entry: ScholarlyGlossaryEntry): TermDeepDive {
  const curated = CURATED_DEEP_DIVES[entry.id];
  if (curated) return curated;

  if (entry.domain.includes('Muamelat') || entry.domain.includes('Eşya')) {
    return {
      historicalEvolution: `“${entry.term}” kavramı, Hicrî 2–3. asırda Irak ve Hicaz fıkıh halkalarında ticarî uygulamaların nasslarla uyumlu biçimde düzenlenmesi sürecinde ıstılahlaşmıştır. Klasik şerh döneminde (Serahsî, Kâsânî, İbn Kudâme, Nevevî) rükün ve şartları netleştirilmiş, 19. yüzyılda Mecelle ile pozitif hukuk sistematiğine aktarılmıştır.`,
      schoolDifferences: [
        {
          school: 'Hanefîler',
          stance:
            'Akitlerde ticari örfü, kolaylığı ve fâsid–bâtıl ayrımını gözeterek işlemin mümkün oldukça sıhhatini korumaya yönelir.',
        },
        {
          school: 'Mâlikî ve Hanbelîler',
          stance:
            'Tarafların gerçek niyetini, sözleşme serbestisini ve haksız kazancı (garar/ribâ) önleyen sedd-i zerâi’ dengesini merkeze alır.',
        },
        {
          school: 'Şâfiîler',
          stance:
            'Sözleşmenin zâhirî rükünleri, sîga açıklığı ve hukukî belirlilik ölçütlerinde titiz bir şekil disiplini uygular.',
        },
      ],
      keyClassicalSource: 'Kâsânî, Bedâiu’s-Sanâi’; İbn Rüşd, Bidâyetü’l-Müctehid; Mecelle-i Ahkâm-ı Adliyye',
    };
  }

  if (entry.domain.includes('Aile')) {
    return {
      historicalEvolution: `İslam aile hukukunun temel kurumlarından biri olan “${entry.term}”, Kur’an’daki aile düzenlemeleri ve nebevî tatbikat etrafında sahabe döneminden itibaren şekillenmiştir. Klasik furû literatüründe hak-sorumluluk dengesi ayrıntılandırılmış, 1917 Hukûk-ı Âile Kararnâmesi ve çağdaş aile kanunlarıyla mukayeseli mezhep tercihlerine konu olmuştur.`,
      schoolDifferences: [
        {
          school: 'Hanefîler',
          stance:
            'Bireysel tasarruf ehliyetini ve sözlü irade beyanlarının hukukî sonuçlarını geniş biçimde tanır; kadınların malî ve medenî ehliyetini vurgular.',
        },
        {
          school: 'Mâlikîler',
          stance:
            'Ailede zararın giderilmesi (tefrîk/hâkim kararıyla boşanma) ve örfî hakkaniyet ilkelerini güçlü biçimde işletir.',
        },
        {
          school: 'Şâfiî ve Hanbelîler',
          stance:
            'Aile hukukundaki nassların lafzî şartlarına (velî, şahit, süre kayıtları) yüksek bağlılık gösterir; Hanbelîler evlilik sözleşmesinde ek şartlara daha geniş alan açar.',
        },
      ],
      keyClassicalSource: 'İbn Rüşd, Bidâyetü’l-Müctehid (Kitâbü’n-Nikâh ve’t-Talâk); Bilmen, Kamus',
    };
  }

  if (entry.domain.includes('İbadet')) {
    return {
      historicalEvolution: `“${entry.term}” ıstılahı, Hz. Peygamber’in (s.a.v.) amelî sünneti ve sahabe tatbikatının Hicrî 2. asırda tasnif edilmesiyle ibadet fıkhının kurucu kavramlarından biri hâline gelmiştir. Mezhep imamları ibadetlerde tevkîfîlik ilkesini esas almakla birlikte ilgili rivayetlerin yorumu ve delâlet derecelerinde farklı vurgular geliştirmiştir.`,
      schoolDifferences: [
        {
          school: 'Hanefîler',
          stance:
            'İbadetlerde delilin kat’î–zannî oluşuna göre farz, vâcip ve sünnet derecelendirmesini titizlikle uygular; meşakkat ve kolaylık ölçütlerini gözetir.',
        },
        {
          school: 'Şâfiî ve Hanbelîler',
          stance:
            'İlgili sahih hadislerin zâhirine sıkı bağlılık gösterir; rükün ve şartların eksiksiz yerine getirilmesini sıhhatin temel ölçütü sayar.',
        },
        {
          school: 'Mâlikîler',
          stance:
            'Medine halkının kesintisiz amelî geleneğini (Amel-i Ehl-i Medîne) ibadet uygulamalarının en güvenilir tanığı olarak değerlendirir.',
        },
      ],
      keyClassicalSource: 'Nevevî, el-Mecmû’; İbn Kudâme, el-Muğnî; Serahsî, el-Mebsût',
    };
  }

  return {
    historicalEvolution: `“${entry.term}” kavramı, Hicrî 2–4. asırlarda fıkıh usûlünün tedvîn edilmesiyle (Şâfiî’nin er-Risâle’si, Cessâs ve Debûsî’nin fukahâ metodu, Cüveynî ve Gazzâlî’nin mütekellimîn metodu) teknik bir ıstılah kimliği kazanmış; sonraki şerh ve hâşiyelerde sınırları ile uygulama şartları netleştirilmiştir.`,
    schoolDifferences: [
      {
        school: 'Hanefîler (Fukahâ Ekolü)',
        stance:
          'Kavramı furû-ı fıkıh uygulamalarından süzülen sistematik kurallar ve delilin sübût/delâlet kesinliği çerçevesinde tanımlar.',
      },
      {
        school: 'Şâfiî ve Hanbelîler (Mütekellimîn Ekolü)',
        stance:
          'Kavramı Arap dili kuralları, nassın lafzî delâleti ve teorik tutarlılık ilkeleri üzerinden sınırlandırır.',
      },
      {
        school: 'Mâlikîler',
        stance:
          'Nassî dayanağın yanında makâsıd-ı şerîa, maslahat ve uygulamanın toplumsal sonuçları (meâlât) perspektifiyle bütünleştirir.',
      },
    ],
    keyClassicalSource: 'Gazzâlî, el-Mustasfâ; Serahsî, Usûlü’s-Serahsî; Şâtıbî, el-Muvâfakât',
  };
}
