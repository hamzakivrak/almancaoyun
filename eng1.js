/* İngilizce yolunun devamı: B1'den C2'ye bölümler (Türkçeden İngilizce, yetişkin). englisch.js işler.
   # seviye | yer | başlık | Türkçe     i: giriş     g: dilbilgisi başlığı :: satırlar (//) :: okul dersi kimlikleri
   w: çekirdek kelimeler, x: tema kelimeleri (İngilizce=Türkçe)     s: cümle = çeviri     talk: kişi @ yer   > replik = çeviri   e doğru | yanlış | yanlış ~ neden
   hol: kişi @ yer < nereden : eşya  + ask, dank     go: yer :: cümle = çeviri     b: boşluk|doğru|yanlış|yanlış ; … */
const ENG_TXT = String.raw`
# B1 | schule | Back to school | Yeniden okul
i: Finalden sonra yeni bir sayfa: Frau Krause seni okulun akşam programına çağırıyor.
g: in, on, at: yer ve zaman :: <b>at</b> nokta: at school, at the door, at six o'clock, at night.//<b>on</b> yüzey ve gün: on the wall, on Monday, on 5 May, on my birthday.//<b>in</b> içinde ve uzun süre: in the classroom, in July, in 2027, in the morning.//Hareket: go <b>to</b> school, walk <b>into</b> the room, get <b>on</b> the bus, get <b>out of</b> the car.//next, last, this, every gelirse edat düşer: I start <b>next Monday</b>. :: prp2,prt
w: education=eğitim; knowledge=bilgi; degree=üniversite derecesi; attend=katılmak, devam etmek; course=kurs, ders; timetable=ders programı; revise=(sınav için) tekrar etmek; skill=beceri; improve=geliştirmek, gelişmek; fail=başarısız olmak, kalmak; pass=geçmek; advantage=avantaj
x: classmate=sınıf arkadaşı; primary school=ilkokul; secondary school=ortaokul ve lise; curriculum=müfredat; compulsory=zorunlu; optional=seçmeli, isteğe bağlı; tuition fee=öğrenim ücreti; scholarship=burs; graduate=mezun olmak, mezun; deadline=son teslim tarihi; assignment=ödev; lecture=(üniversitede) ders, konferans; textbook=ders kitabı; concentrate on=odaklanmak; take part in=katılmak; distance learning=uzaktan eğitim; discipline=disiplin; encourage=cesaretlendirmek, teşvik etmek; exchange student=değişim öğrencisi; literacy=okuryazarlık; qualification=nitelik, belge; take notes=not almak; keep up with=ayak uydurmak; drop out=okulu bırakmak
s: The course starts on Monday at six o'clock. = Kurs pazartesi günü saat altıda başlıyor.
s: I want to improve my English before the summer. = Yazdan önce İngilizcemi geliştirmek istiyorum.
s: She is good at maths but bad at languages. = Matematikte iyi ama dillerde kötü.
talk: krause @ schule
> Good evening! When does your course start? = İyi akşamlar! Kursunuz ne zaman başlıyor?
e It starts on Monday evening. | It starts in Monday evening. | It starts at Monday evening. ~ Günün bir bölümü bile olsa gün adı varsa on gelir: on Monday evening.
> And why do you want to attend it? = Peki neden katılmak istiyorsunuz?
e Because I want to improve my speaking skills. | Because I want improve my speaking skills. | Because I want improving my speaking skills. ~ want + to + fiil.
> Have you ever taken an English exam? = Hiç İngilizce sınavına girdiniz mi?
e Yes, I passed one in 2019. | Yes, I have passed one in 2019. | Yes, I passed one on 2019. ~ Belirli yıl varsa past simple; yıldan önce in.
talk: lena @ schule
> Hi! Are you in my class? = Selam! Benim sınıfımda mısın?
e Yes, I am. I'm sitting next to the window. | Yes, I am. I'm sitting next the window. | Yes, I am. I'm sitting next of the window. ~ next to bölünmez.
> How did you get here? = Buraya nasıl geldin?
e I came by bus and got off at the corner. | I came with bus and got off at the corner. | I came by bus and got off in the corner. ~ Taşıtta by; sokak köşesi at the corner.
> What do you find most difficult? = En çok neyi zor buluyorsun?
e I find it hard to concentrate on grammar. | I find hard to concentrate on grammar. | I find it hard to concentrate to grammar. ~ find it + sıfat + to; concentrate on.
b: The lesson starts ___ nine.|at|on|in;My exam is ___ 12 June.|on|in|at;We moved here ___ 2020.|in|on|at;She is ___ work now.|at|in|on;He got ___ the bus.|on|in|at;See you ___ the morning!|in|on|at
# B1 | cafe | You are what you eat | Yemek ve sağlık
i: Murat kafenin menüsünü daha sağlıklı yapmak istiyor ve senden fikir bekliyor.
g: -ing mi, to mu? :: <b>-ing</b> alanlar: enjoy, avoid, finish, suggest, mind, give up, keep: I enjoy <b>cooking</b>.//<b>to</b> alanlar: want, decide, hope, plan, offer, agree, refuse: I decided <b>to eat</b> less sugar.//Edattan sonra hep -ing: good at <b>cooking</b>, instead of <b>eating</b>.//Anlam değişir: stop <b>smoking</b> (bırakmak), stop <b>to smoke</b> (sigara için durmak). :: ger,qnt
w: diet=beslenme biçimi, diyet; ingredient=malzeme; meal=öğün, yemek; portion=porsiyon; avoid=kaçınmak; processed food=işlenmiş gıda; balanced=dengeli; nutrition=beslenme; flavour=lezzet, tat; recipe=tarif; waste=israf, israf etmek; habit=alışkanlık
x: obesity=obezite; protein=protein; fibre=lif; raw=çiğ; vegetarian=vejetaryen; snack=atıştırmalık; overweight=fazla kilolu; lifestyle=yaşam tarzı; nutritious=besleyici; cut down on=azaltmak; give up=bırakmak; home-made=ev yapımı; takeaway=paket yemek; appetite=iştah; soft drink=gazlı içecek; preserve=korumak, saklamak; label=etiket; starve=aç kalmak; supplement=takviye, ek; organic=organik; cuisine=mutfak (yemek kültürü); go off=(yemek) bozulmak; consume=tüketmek; moderate=ölçülü, orta
s: I have decided to give up sugar. = Şekeri bırakmaya karar verdim.
s: There is too much salt in this soup. = Bu çorbada çok fazla tuz var.
s: Instead of throwing food away, we should share it. = Yemeği atmak yerine paylaşmalıyız.
talk: murat @ cafe
> Would you mind helping me with the new menu? = Yeni menüde bana yardım eder misin?
e Not at all. I enjoy cooking. | Not at all. I enjoy to cook. | Not at all. I enjoy cook. ~ enjoy + -ing.
> What should we change first? = Önce neyi değiştirelim?
e We should use fewer processed ingredients. | We should use less processed ingredients. | We should use fewer processed ingredient. ~ Sayılabilen çoğulda fewer, sayılamayanda less.
> Some guests only want burgers. = Bazı misafirler yalnız burger istiyor.
e Then let's offer them a healthier one. | Then let's to offer them a healthier one. | Then let's offering them a healthier one. ~ let's + yalın fiil.
hol: murat @ cafe < markt : die Zitrone
ask: I'd like to try a new recipe. Could you get me a lemon from the market? = Yeni bir tarif denemek istiyorum. Bana pazardan limon getirebilir misin?
dank: Great! It adds a lot of flavour without any salt. = Harika! Tuzsuz bile çok lezzet katıyor.
talk: weber @ krankenhaus
> How often do you eat fast food? = Ne sıklıkta hazır yemek yiyorsunuz?
e Hardly ever. I try to avoid eating it. | Hardly ever. I try to avoid to eat it. | Hardly never. I try to avoid eating it. ~ avoid + -ing; hardly zaten olumsuz, ever gelir.
> And how many glasses of water do you drink? = Peki kaç bardak su içiyorsunuz?
e About six, but I should drink more. | About six, but I should to drink more. | About six, but I should drink most. ~ should + yalın fiil; daha çok: more.
b: I don't have ___ time to cook.|much|many|a few;He gave up ___.|smoking|to smoke|smoke;She decided ___ a vegetarian.|to become|becoming|become;There are ___ calories in this one.|fewer|less|little;I'm used to ___ early.|eating|eat|eaten;Would you mind ___ the door?|opening|to open|open
# B1 | bahnhof | On the road | Yollarda
i: Bir arkadaşın ilk kez Neustadt'a geliyor ama yolculuk planlandığı gibi gitmiyor.
g: Geçmişi katman katman anlatmak :: <b>Past continuous</b> arka plan: I <b>was waiting</b> when the phone rang.//<b>Past perfect</b> daha önce biten: The train <b>had left</b> before we arrived.//<b>Present perfect continuous</b> hâlâ süren: I <b>have been waiting</b> for two hours.//<b>for</b> süre, <b>since</b> başlangıç: for two hours, since ten o'clock. :: pcn,ppf,ppc
w: journey=yolculuk; delay=gecikme, geciktirmek; passenger=yolcu; luggage=bagaj; destination=varış yeri; abroad=yurt dışında; accommodation=konaklama; sightseeing=gezip görme; explore=keşfetmek; miss=kaçırmak, özlemek; departure=kalkış; recommend=önermek
x: itinerary=gezi programı; check in=giriş yapmak; boarding pass=biniş kartı; customs=gümrük; border=sınır; jet lag=saat farkı yorgunluğu; landmark=simge yapı; souvenir=hediyelik eşya; tourist trap=turist tuzağı; off the beaten track=kalabalıktan uzak; rush hour=yoğun saat; commute=işe gidip gelmek; public transport=toplu taşıma; fare=yol ücreti; single ticket=tek yön bilet; platform=peron; connection=aktarma, bağlantı; cancel=iptal etmek; crowded=kalabalık; scenery=manzara; set off=yola çıkmak; pick up=(birini) almak; break down=bozulmak; get lost=kaybolmak
s: I have been waiting here since ten o'clock. = Saat ondan beri burada bekliyorum.
s: When we arrived, the train had already left. = Biz vardığımızda tren çoktan kalkmıştı.
s: While I was looking at the map, somebody took my bag. = Ben haritaya bakarken biri çantamı aldı.
talk: krause @ bahnhof
> You look tired. How long have you been here? = Yorgun görünüyorsunuz. Ne zamandır buradasınız?
e I have been waiting for two hours. | I am waiting for two hours. | I have been waiting since two hours. ~ Hâlâ süren bekleyiş: have been waiting; süreyle for.
> What happened to your friend's train? = Arkadaşınızın trenine ne oldu?
e It broke down near the border. | It was broken down near the border. | It breaks down near the border. ~ break down geçmişi broke down, edilgen değil.
> Did your friend call you? = Arkadaşınız sizi aradı mı?
e Yes, while I was having breakfast. | Yes, while I had breakfast yet. | Yes, during I was having breakfast. ~ while + cümle; during + isim.
talk: fuchs @ bahnhof
> Hello! I'm the friend. Sorry I'm so late! = Merhaba! Arkadaş benim. Bu kadar geciktiğim için özür dilerim!
e Don't worry. Did you have a good journey? | Don't worry. Did you have a good travel? | Don't worry. Did you had a good journey? ~ Tek bir yolculuk: journey ya da trip; did varsa have.
> Not really. I had lost my ticket before I got on. = Pek değil. Binmeden önce biletimi kaybetmiştim.
e Oh no! What did you do then? | Oh no! What you did then? | Oh no! What did you then? ~ Soruda did + özne + yalın fiil.
> I bought a new one. Could you recommend a hotel? = Yeni bir tane aldım. Bir otel önerebilir misin?
e I recommend staying near the park. | I recommend to stay near the park. | I recommend you to staying near the park. ~ recommend + -ing.
b: I ___ when you called.|was sleeping|slept|have slept;She has lived here ___ 2015.|since|for|from;We have been walking ___ hours.|for|since|during;The film ___ before we arrived.|had started|has started|starts;He fell asleep ___ the flight.|during|while|for;I ___ English for three years.|have been learning|am learning|learn
# B1 | bank | Working life | İş hayatı
i: Herr Schmitt bir arkadaşını işe alacak birini arıyor. Kuralları iyi bilmen gerek.
g: Zorunluluk ve izin :: <b>must</b>: kural ya da güçlü görüş. <b>have to</b>: dışarıdan gelen zorunluluk.//<b>mustn't</b> yasak; <b>don't have to</b> gerek yok. İkisi çok farklı!//Geçmişte ikisi de <b>had to</b>: I had to work late.//Öğüt: <b>should, ought to, had better</b>. İzin: <b>can, may, be allowed to</b>. :: mob
w: salary=maaş; employer=işveren; employee=çalışan; colleague=iş arkadaşı; contract=sözleşme; experience=deneyim; responsibility=sorumluluk; promotion=terfi; apply for=başvurmak; part-time=yarı zamanlı; retire=emekli olmak; unemployed=işsiz
x: wage=ücret; overtime=fazla mesai; shift=vardiya; career=kariyer; job satisfaction=iş tatmini; resign=istifa etmek; fire=işten çıkarmak; hire=işe almak; reference=referans; trade union=sendika; work-life balance=iş ve özel hayat dengesi; self-employed=serbest çalışan; freelance=serbest (iş); income=gelir; earn a living=geçimini sağlamak; workload=iş yükü; department=bölüm; training=eğitim (iş için); staff=personel; flexible=esnek; stressful=stresli; rewarding=tatmin edici; take on=üstlenmek, işe almak; carry out=yapmak, yürütmek
s: You don't have to wear a suit here. = Burada takım elbise giymek zorunda değilsin.
s: Employees must not use this door. = Çalışanlar bu kapıyı kullanamaz.
s: I had to work overtime last week. = Geçen hafta fazla mesai yapmak zorunda kaldım.
talk: schmitt @ bank
> So, why are you applying for this job? = Peki bu işe neden başvuruyorsunuz?
e Because I'm looking for a new challenge. | Because I'm looking a new challenge. | Because I'm looking after a new challenge. ~ look for aramak, look after bakmak (ilgilenmek).
> Do I have to work at weekends? That's what everybody asks. = Hafta sonu çalışmak zorunda mıyım? Herkes bunu soruyor.
e No, you don't have to, but you can. | No, you mustn't, but you can. | No, you haven't to, but you can. ~ Gerek yok: don't have to. mustn't yasak demek.
> And what did you do in your last job? = Peki son işinizde ne yapıyordunuz?
e I was responsible for training new staff. | I was responsible of training new staff. | I was responsible for train new staff. ~ responsible for + -ing.
talk: falk @ bank
> They offered me a job, but I have to start at six. = Bana iş verdiler ama altıda başlamam gerekiyor.
e You'd better go to bed early, then. | You'd better to go to bed early, then. | You'd better going to bed early, then. ~ had better + yalın fiil.
> Am I allowed to bring my dog? = Köpeğimi getirmeme izin var mı?
e No, you aren't allowed to. | No, you don't allowed to. | No, you aren't allow to. ~ be allowed to: edilgen kalıp.
b: You ___ smoke here. It's forbidden.|mustn't|don't have to|needn't;It's free, so you ___ pay.|don't have to|mustn't|can't;Yesterday I ___ get up at five.|had to|must|have to;You ___ see a doctor.|should|ought|have;She applied ___ three jobs.|for|to|at;He is responsible ___ safety.|for|of|from
# B2 | zeitung | The new reporter | Yeni muhabir
i: Bayan Lang'ın gazetesinde işe başlıyorsun. İlk görev: teknoloji üzerine bir haber.
g: Edatlı fiiller ve sıfatlar :: Edat ezberlenir, Türkçeden çevrilmez: depend <b>on</b>, consist <b>of</b>, result <b>in</b>, suffer <b>from</b>, apologise <b>for</b>, agree <b>with</b> someone.//Sıfatlar: interested <b>in</b>, aware <b>of</b>, similar <b>to</b>, different <b>from</b>, famous <b>for</b>, keen <b>on</b>.//İsimler: an increase <b>in</b>, the reason <b>for</b>, a solution <b>to</b>, the impact <b>on</b>.//Edatsız: discuss ø, enter ø, marry ø, contact ø, affect ø. :: dpv,dpa
w: device=cihaz; access=erişim, erişmek; rely on=güvenmek, bağlı olmak; influence=etki, etkilemek; develop=geliştirmek; research=araştırma; artificial intelligence=yapay zekâ; privacy=gizlilik, mahremiyet; benefit=fayda, faydalanmak; replace=yerini almak; convenient=kullanışlı, elverişli; addicted to=bağımlı
x: cutting-edge=en ileri (teknoloji); breakthrough=çığır açan buluş; innovation=yenilik; obsolete=modası geçmiş, kullanılmayan; user-friendly=kullanıcı dostu; automation=otomasyon; data=veri; software=yazılım; hacker=bilgisayar korsanı; password=parola; surveillance=gözetim; digital divide=dijital uçurum; gadget=küçük cihaz; storage=depolama; revolutionise=kökten değiştirmek; drawback=sakınca, eksi yön; come up with=(fikir) bulmak; keep in touch=iletişimi sürdürmek; virtual=sanal; machine learning=makine öğrenmesi; up to date=güncel; implement=uygulamak, hayata geçirmek; efficient=verimli; labour-saving=emek tasarrufu sağlayan
s: Many people rely on their phones for everything. = Birçok insan her şey için telefonuna bağımlı.
s: The result depends on how we use technology. = Sonuç, teknolojiyi nasıl kullandığımıza bağlı.
s: There has been a sharp increase in online shopping. = İnternetten alışverişte hızlı bir artış oldu.
talk: nina @ zeitung
> Welcome to the team! What are you interested in? = Ekibe hoş geldin! Nelerle ilgileniyorsun?
e I'm interested in how technology affects us. | I'm interested on how technology affects us. | I'm interested in how technology affects on us. ~ interested in; affect edatsız.
> Will machines replace journalists? = Makineler gazetecilerin yerini alacak mı?
e It depends on the kind of work. | It depends from the kind of work. | It is depend on the kind of work. ~ depend on; fiildir, is almaz.
> What is the biggest problem, in your opinion? = Sence en büyük sorun ne?
e In my opinion, it's the lack of privacy. | According to me, it's the lack of privacy. | In my opinion, it's the lack for privacy. ~ Kendi görüşün için according to me denmez; lack of.
go: park :: Go to the park and interview people about their phones! = Parka git ve insanlarla telefonları hakkında konuş!
talk: lena @ park
> Me, addicted? I only look at my phone when I'm bored. = Ben mi bağımlıyım? Telefonuma yalnız sıkılınca bakıyorum.
e How many hours a day do you spend on it? | How many hours a day do you spend to it? | How many hours in a day you spend on it? ~ spend time on; soruda do.
> About five. Is that bad? = Yaklaşık beş. Kötü mü?
e It can have a negative impact on your sleep. | It can have a negative impact to your sleep. | It can make a negative impact in your sleep. ~ have an impact on.
> Maybe I should apologise to my family. = Belki ailemden özür dilemeliyim.
e Yes, apologise for ignoring them. | Yes, apologise for to ignore them. | Yes, apologise about ignore them. ~ apologise to kişi, for + -ing.
b: It consists ___ four parts.|of|from|in;This led ___ a new law.|to|in|for;I'm aware ___ the risk.|of|for|from;She is keen ___ science.|on|in|of;We discussed ___ the plan.|–|about|on;There was a rise ___ prices.|in|of|on
# B2 | krankenhaus | A healthy mystery | Hastanedeki sır
i: Hastanede herkes aynı gün hastalandı. Doktor Weber ile nedenini arıyorsun.
g: Tahmin yürütmek: must, might, can't :: Eminsen <b>must</b>: He <b>must be</b> ill. Olamazsa <b>can't</b>: It <b>can't be</b> the water.//Belki: <b>may, might, could</b>: She <b>might be</b> at home.//Geçmiş için <b>have + V3</b>: They <b>must have eaten</b> something bad. He <b>can't have seen</b> it.//Eleştiri: You <b>should have called</b> me. Boşuna yapılan: You <b>needn't have waited</b>. :: mdd,mdp
w: symptom=belirti; treatment=tedavi; cure=çare, iyileştirmek; prevent=önlemek; infection=enfeksiyon; suffer from=-den muzdarip olmak; recover=iyileşmek; surgery=ameliyat; life expectancy=ortalama yaşam süresi; mental health=ruh sağlığı; cause=neden, neden olmak; evidence=kanıt
x: contagious=bulaşıcı; epidemic=salgın; vaccine=aşı; chronic=süreğen, kronik; diagnosis=teşhis; side effect=yan etki; immune system=bağışıklık sistemi; sedentary=hareketsiz; well-being=iyi olma hâli; ageing population=yaşlanan nüfus; healthcare=sağlık hizmeti; prescription=reçete; outbreak=(hastalık) patlak verme; hygiene=hijyen; physician=hekim; alleviate=hafifletmek; detect=saptamak; risk factor=risk etkeni; come down with=(hastalığa) yakalanmak; get over=atlatmak; stress relief=stres atma; check-up=genel kontrol; fatal=ölümcül; public health=halk sağlığı
s: They must have eaten something bad. = Kötü bir şey yemiş olmalılar.
s: You should have seen a doctor earlier. = Daha önce doktora gitmeliydin.
s: Regular exercise can prevent many diseases. = Düzenli egzersiz birçok hastalığı önleyebilir.
talk: weber @ krankenhaus
> Ten patients with the same symptoms! Any ideas? = Aynı belirtilerle on hasta! Fikriniz var mı?
e They must have eaten at the same place. | They must ate at the same place. | They must have ate at the same place. ~ must have + V3: eaten.
> Could it be the water? = Su olabilir mi?
e It can't be the water. I drank it too. | It mustn't be the water. I drank it too. | It can't to be the water. I drank it too. ~ Mantıken imkânsız: can't be.
> Nobody told me until today. = Bugüne kadar kimse bana söylemedi.
e They should have called you at once. | They should called you at once. | They should have call you at once. ~ should have + V3: yapılmamış doğru şey.
talk: murat @ cafe
> I swear my kitchen is clean! = Yemin ederim mutfağım temiz!
e It might have been the old milk. | It might been the old milk. | It might have be the old milk. ~ might have been.
> Oh dear. Maybe I left it out of the fridge. = Eyvah. Belki onu dolabın dışında bıraktım.
e Then that could be the cause of the infection. | Then that could be the cause for the infection. | Then that can to be the cause of the infection. ~ the cause of, ama the reason for.
> Will the guests recover soon? = Misafirler yakında iyileşir mi?
e Yes, they are likely to recover within two days. | Yes, they are likely recover within two days. | Yes, they are probably to recover within two days. ~ be likely to + fiil.
b: He ___ at home. The lights are on.|must be|can't be|must to be;She ___ it, she wasn't there.|can't have seen|mustn't have seen|can't saw;You ___ me! I was worried.|should have called|should call|must called;It ___ rain later.|might|can't|must to;He is suffering ___ stress.|from|of|with;You ___ bought milk. We had some.|needn't have|mustn't have|needn't
# B2 | park | One planet | Tek gezegen
i: Nina parktaki ağaçların kesileceğini duymuş. Bu konuyu şehre anlatmalısınız.
g: if cümleleri: 0, 1, 2 ve unless :: <b>0</b> genel gerçek: If you <b>heat</b> ice, it <b>melts</b>.//<b>1</b> gerçek ihtimal: If we <b>act</b> now, we <b>will save</b> the park. if tarafına will gelmez.//<b>2</b> hayal: If we <b>had</b> more money, we <b>would plant</b> trees.//<b>unless</b> = if not: <b>Unless</b> we act, it will be too late. Ayrıca <b>provided that, as long as, in case</b>. :: cn1,cn4
w: environment=çevre; pollution=kirlilik; climate change=iklim değişikliği; renewable=yenilenebilir; recycle=geri dönüştürmek; protect=korumak; damage=zarar, zarar vermek; species=tür; global warming=küresel ısınma; reduce=azaltmak; source=kaynak; harmful=zararlı
x: carbon footprint=karbon ayak izi; greenhouse gas=sera gazı; fossil fuel=fosil yakıt; deforestation=ormansızlaşma; endangered=nesli tehlikede; habitat=yaşam alanı; biodiversity=biyolojik çeşitlilik; drought=kuraklık; flood=sel; emission=salım; solar power=güneş enerjisi; wind farm=rüzgâr santrali; landfill=çöp sahası; disposable=tek kullanımlık; sustainable=sürdürülebilir; conservation=koruma; exhaust fumes=egzoz dumanı; run out of=tükenmek; become extinct=soyu tükenmek; raise awareness=farkındalık yaratmak; contaminate=kirletmek, bulaştırmak; natural resources=doğal kaynaklar; mining=madencilik; take measures=önlem almak
s: Unless we act now, it will be too late. = Şimdi harekete geçmezsek çok geç olacak.
s: If people used their cars less, the air would be cleaner. = İnsanlar arabalarını daha az kullansa hava daha temiz olurdu.
s: Governments should invest in renewable energy. = Hükümetler yenilenebilir enerjiye yatırım yapmalı.
talk: nina @ park
> They want to cut down these trees! What can we do? = Bu ağaçları kesmek istiyorlar! Ne yapabiliriz?
e If we raise awareness, people will help us. | If we will raise awareness, people will help us. | If we raised awareness, people will help us. ~ 1. tip: if + present, will.
> And if the mayor doesn't listen? = Ya belediye başkanı dinlemezse?
e Unless he listens, we'll go on television. | Unless he doesn't listen, we'll go on television. | Unless he will listen, we'll go on television. ~ unless zaten olumsuz: if he doesn't.
> What would you do if you were the mayor? = Belediye başkanı olsan ne yapardın?
e I would protect the park and plant more trees. | I will protect the park and plant more trees. | I would protected the park and plant more trees. ~ Hayal: would + yalın fiil.
go: rathaus :: Take our letter to the town hall! = Mektubumuzu belediyeye götür!
talk: krause @ rathaus
> Another letter about the park? = Parkla ilgili bir mektup daha mı?
e Yes. Cutting down trees is harmful to the environment. | Yes. Cutting down trees is harmful for to the environment. | Yes. Cut down trees is harmful to the environment. ~ Özne olan fiil -ing alır; harmful to.
> We need space for cars. = Arabalar için yere ihtiyacımız var.
e As long as people drive, the air will get worse. | As long as people will drive, the air will get worse. | As long people drive, the air will get worse. ~ as long as + present.
b: If it ___, we'll stay in.|rains|will rain|rained;If I ___ rich, I'd help.|were|am|would be;Water boils if you ___ it.|heat|will heat|heated;___ you hurry, you'll be late.|Unless|If|As long;Take a map in case you ___ lost.|get|will get|got;We have run out ___ oil.|of|from|off
# B2 | rathaus | The city of tomorrow | Yarının şehri
i: Belediye şehri yeniden planlıyor. Vatandaş olarak sen de toplantıdasın.
g: Edilgen: her zamanda :: be + V3; zamanı be taşır: is built, is being built, was built, has been built, will be built, should be built.//Kimin yaptığı önemliyse <b>by</b>: It was designed <b>by</b> students.//Resmî dil: <b>It is said that</b> … / He <b>is said to</b> be rich.//Yaptırmak: <b>have something done</b>: We had the roof repaired. :: pas2,hsd
w: population=nüfus; traffic congestion=trafik sıkışıklığı; infrastructure=altyapı; resident=sakin, oturan; suburb=banliyö; housing=konut; facility=tesis, olanak; neighbourhood=mahalle, çevre; construct=inşa etmek; council=belediye meclisi; rural=kırsal; urban=kentsel
x: skyscraper=gökdelen; pedestrian=yaya; outskirts=şehrin kenarı; overcrowded=aşırı kalabalık; slum=gecekondu bölgesi; cost of living=yaşam maliyeti; property=mülk; affordable=uygun fiyatlı; renovate=yenilemek; demolish=yıkmak; green space=yeşil alan; cycle lane=bisiklet yolu; car park=otopark; amenities=sosyal olanaklar; inner city=şehir merkezi; migrate=göç etmek; community=topluluk; crime rate=suç oranı; landscape=manzara, arazi; urbanisation=kentleşme; residential area=yerleşim bölgesi; tenant=kiracı; landlord=ev sahibi; sewage=kanalizasyon atığı
s: A new bridge is being built over the river. = Nehrin üzerine yeni bir köprü yapılıyor.
s: The old theatre was demolished in 1998. = Eski tiyatro 1998'de yıkıldı.
s: We had our flat renovated last year. = Geçen yıl dairemizi yenilettik.
talk: krause @ rathaus
> What should be done about the traffic? = Trafik için ne yapılmalı?
e More cycle lanes should be built. | More cycle lanes should build. | More cycle lanes should be build. ~ should be + V3: built.
> The plan has already been approved. = Plan zaten onaylandı.
e Who was it designed by? | By who it was designed? | Who did it designed by? ~ Edilgen soruda was özneden önce, by sonda.
> By a team of students, apparently. = Görünüşe göre bir öğrenci ekibi tarafından.
e I'm told that affordable housing is included. | I'm told that affordable housing includes. | I told that affordable housing is included. ~ Bana söylendi: I'm told; dahil edildi: is included.
talk: hilde @ markt
> In my day this was a village. = Benim zamanımda burası köydü.
e It has been completely changed since then. | It has completely been change since then. | It was completely changed since then. ~ since varsa present perfect: has been changed.
> They say the market will be closed. = Pazarın kapatılacağını söylüyorlar.
e It is said to be moved to the suburbs. | It said to be moved to the suburbs. | It is said to moving to the suburbs. ~ is said to be + V3.
> I need to repair my roof first. = Önce çatımı onarmam lazım.
e You could have it repaired by Mr Schmitt. | You could have repaired it by Mr Schmitt. | You could have it repair by Mr Schmitt. ~ have + nesne + V3: yaptırmak.
b: The road ___ repaired now.|is being|is been|has;It ___ built in 1900.|was|is|has;She had her hair ___.|cut|cutting|to cut;He is said ___ rich.|to be|being|be;The bridge ___ next year.|will be opened|will open by|is opened;It was written ___ a child.|by|from|with
# B2 | kino | Who said that? | Bunu kim dedi?
i: Sinema önünde ünlü bir oyuncu gazeteyi yalanlıyor. Kim ne demiş, doğru aktarmalısın.
g: Dolaylı anlatım :: Zaman bir adım geri gider: "I <b>am</b> tired" → He said he <b>was</b> tired. "I <b>will</b> come" → She said she <b>would</b> come.//say + cümle, <b>tell + kişi</b>: He told <b>me</b> that …//Soru düz cümle olur: He asked where I <b>lived</b>. Evet-hayır: He asked <b>if</b> I was ready.//Emir: She told me <b>to wait</b> / <b>not to wait</b>. Fiiller: suggest doing, deny doing, promise to do. :: rep
w: audience=izleyici; broadcast=yayın, yayınlamak; celebrity=ünlü kişi; headline=manşet; article=makale, yazı; source of information=bilgi kaynağı; rumour=söylenti; claim=iddia etmek; deny=inkâr etmek; reliable=güvenilir; misleading=yanıltıcı; advertise=reklam yapmak
x: censorship=sansür; biased=taraflı; fake news=yalan haber; social media=sosyal medya; influencer=etkileyici kişi (sosyal medya); subscriber=abone; viral=hızla yayılan; tabloid=magazin gazetesi; press=basın; freedom of speech=ifade özgürlüğü; documentary=belgesel; plot=olay örgüsü; sequel=devam filmi; performance=gösteri, performans; review=eleştiri yazısı; exaggerate=abartmak; persuade=ikna etmek; commercial=reklam filmi; coverage=haber kapsamı; entertain=eğlendirmek; invade privacy=mahremiyeti ihlal etmek; go viral=hızla yayılmak; editor=editör; trustworthy=güvenilir
s: She said that she had never met him. = Onunla hiç tanışmadığını söyledi.
s: He asked me if I had read the article. = Bana makaleyi okuyup okumadığımı sordu.
s: They told us not to take photos. = Bize fotoğraf çekmememizi söylediler.
talk: fuchs @ kino
> I never said the film was bad! = Filmin kötü olduğunu asla söylemedim!
e You told me that you didn't like it. | You said me that you didn't like it. | You told that you didn't like it. ~ tell + kişi; say kişi almaz.
> What exactly did your editor ask? = Editörün tam olarak ne sordu?
e She asked me what you thought of the plot. | She asked me what did you think of the plot. | She asked me what you think of the plot did. ~ Dolaylı soruda düz cümle sırası.
> Tell her not to print it! = Ona bunu basmamasını söyle!
e I'll ask her to check the facts. | I'll ask her check the facts. | I'll ask to her to check the facts. ~ ask + kişi + to + fiil.
talk: nina @ zeitung
> So? What did he say? = Ee? Ne dedi?
e He denied saying that the film was bad. | He denied to say that the film was bad. | He denied that say the film was bad. ~ deny + -ing.
> Did he promise an interview? = Röportaj sözü verdi mi?
e Yes, he promised to call us the next day. | Yes, he promised calling us the next day. | Yes, he promised us call the next day. ~ promise + to; tomorrow → the next day.
> Good. What do you suggest we write? = Güzel. Ne yazmamızı önerirsin?
e I suggest publishing both versions. | I suggest to publish both versions. | I suggest you to publish both versions. ~ suggest + -ing ya da suggest that we …
b: He said he ___ tired.|was|is|be;She ___ me to sit down.|told|said|spoke;I asked where he ___.|lived|did live|does live;He asked ___ I was ready.|if|that|what;They told us ___ late.|not to be|to not be being|don't be;She suggested ___ early.|leaving|to leave|leave
# B2 | kirche | Roots and customs | Gelenekler
i: Oma Hilde bir kültür festivali düzenliyor ve herkesin hikâyesini toplamak istiyor.
g: İlgi cümleleri :: <b>who</b> kişi, <b>which</b> şey, <b>that</b> ikisi, <b>whose</b> -in, <b>where</b> yer.//Virgülsüz: hangisi olduğunu söyler: The man <b>who</b> lives here …//Virgüllü: ek bilgi, <b>that</b> olmaz: My aunt, <b>who</b> lives in Izmir, …//Nesneyse atılabilir: the book (that) I read. Edat sonda ya da başta: the town <b>in which</b> I was born. :: rl2
w: tradition=gelenek; custom=âdet; heritage=miras; ceremony=tören; festival=festival; belief=inanç; generation=kuşak; identity=kimlik; diversity=çeşitlilik; celebrate=kutlamak; ancestor=ata; value=değer, değer vermek
x: folk music=halk müziği; craft=el sanatı; costume=kostüm, yöresel giysi; wedding=düğün; ritual=ritüel; mother tongue=ana dil; multicultural=çok kültürlü; integrate=uyum sağlamak; stereotype=kalıp yargı; prejudice=önyargı; upbringing=yetişme, yetiştirilme; hand down=kuşaktan kuşağa aktarmak; exhibition=sergi; ancient=çok eski, antik; monument=anıt; superstition=batıl inanç; hospitality=misafirperverlik; take for granted=kıymetini bilmemek, kanıksamak; globalisation=küreselleşme; dialect=lehçe, ağız; folklore=halk bilimi, folklor; cultural exchange=kültürel değişim; date back to=-e dayanmak (tarih); commemorate=anmak (tören)
s: My grandmother, who is ninety, still bakes bread. = Doksan yaşındaki büyükannem hâlâ ekmek yapıyor.
s: This is the village where my father was born. = Burası babamın doğduğu köy.
s: It is a tradition that dates back to the Middle Ages. = Orta Çağ'a dayanan bir gelenek.
talk: hilde @ kirche
> Tell me about someone who is important to you. = Bana senin için önemli olan birini anlat.
e My uncle, who taught me to cook, lives in Izmir. | My uncle, that taught me to cook, lives in Izmir. | My uncle, which taught me to cook, lives in Izmir. ~ Virgüllü cümlede kişi için who, that olmaz.
> And which tradition do you miss? = Peki hangi geleneği özlüyorsun?
e The one that we celebrated every spring. | The one what we celebrated every spring. | The one whose we celebrated every spring. ~ Şey için that/which; what olmaz.
> Who made this beautiful costume? = Bu güzel giysiyi kim yaptı?
e A woman whose family has done it for generations. | A woman who her family has done it for generations. | A woman which family has done it for generations. ~ -in anlamı: whose + isim.
hol: hilde @ kirche < blumen : die Rose
ask: We need something which brightens up the hall. Could you bring me a rose from the flower shop? = Salonu canlandıracak bir şeye ihtiyacımız var. Bana çiçekçiden bir gül getirir misin?
dank: Lovely! It reminds me of my wedding. = Çok güzel! Bana düğünümü hatırlatıyor.
talk: nina @ park
> Is everyone invited to the festival? = Festivale herkes davetli mi?
e Yes, anyone who wants to come is welcome. | Yes, anyone wants to come is welcome. | Yes, anyone who want to come is welcome. ~ Özne olan who atılmaz; anyone tekil: wants.
> And the place? = Peki yer?
e It's the square in which the market is held. | It's the square in that the market is held. | It's the square which the market is held. ~ Edattan sonra which gelir, that gelmez.
b: The man ___ called is my boss.|who|which|whose;A house ___ roof is red|whose|which|who;My car, ___ is old, still runs.|which|that|who;The town ___ I live is small.|where|which|that;The film ___ we saw was great.|–|what|who;The day ___ we met|when|which|where
# B2 | polizei | If only … | Keşke …
i: Komiser Vogel kayıp bir tabloyu arıyor. Tanıklar pişman, sen de onların keşkelerini dinliyorsun.
g: Geçmişin keşkesi: 3. tip ve wish :: <b>3</b>: If I <b>had locked</b> the door, it <b>wouldn't have happened</b>.//Karışık: If I <b>had studied</b> then, I <b>would have</b> a better job now.//<b>wish / if only</b> + past: şimdi için (I wish I <b>knew</b>). + past perfect: geçmiş için (I wish I <b>had known</b>).//Başkası için would: I wish you <b>would</b> listen. :: cn3,wsh
w: crime=suç; criminal=suçlu; victim=mağdur; witness=tanık; suspect=şüpheli; arrest=tutuklamak; punishment=ceza; commit a crime=suç işlemek; guilty=suçlu (hüküm); innocent=masum; law=yasa; theft=hırsızlık
x: burglary=ev soygunu; robbery=soygun; fine=para cezası; prison sentence=hapis cezası; offender=suç işleyen; deter=caydırmak; deterrent=caydırıcı; rehabilitation=topluma kazandırma; community service=kamu hizmeti (ceza); investigate=soruşturmak; evidence-based=kanıta dayalı; court=mahkeme; judge=hâkim, yargılamak; lawyer=avukat; trial=duruşma; release=serbest bırakmak; break into=zorla girmek; get away with=yanına kâr kalmak; fraud=dolandırıcılık; vandalism=vandallık; juvenile delinquency=çocuk suçluluğu; security camera=güvenlik kamerası; strict=sıkı, katı; break the law=yasayı çiğnemek
s: If I had locked the door, nobody would have got in. = Kapıyı kilitleseydim kimse giremezdi.
s: I wish I had called the police earlier. = Keşke polisi daha önce arasaydım.
s: The suspect was found guilty. = Şüpheli suçlu bulundu.
talk: vogel @ polizei
> The painting is gone. Who was the last witness? = Tablo gitti. Son tanık kimdi?
e Falk. He wishes he had locked the door. | Falk. He wishes he locked the door. | Falk. He wishes he has locked the door. ~ Geçmiş pişmanlık: wish + had + V3.
> Would it have helped? = İşe yarar mıydı?
e Yes, if he had locked it, the thief wouldn't have got in. | Yes, if he would have locked it, the thief wouldn't have got in. | Yes, if he had locked it, the thief wouldn't get in. ~ 3. tip: if + had V3, would have V3.
> I wish people would be more careful. = Keşke insanlar daha dikkatli olsa.
e So do I. If only we had a camera! | So do I. If only we have a camera! | So am I. If only we had a camera! ~ if only + past; wish fiiline karşılık So do I.
talk: falk @ bahnhof
> If I had stayed awake, I would be a hero now! = Uyanık kalsaydım şimdi kahraman olurdum!
e Did you see anyone suspicious? | Did you see someone suspicious anybody? | Did you saw anyone suspicious? ~ did + yalın fiil; soruda anyone.
> A man in a red hat. I should have said so. = Kırmızı şapkalı bir adam. Söylemeliydim.
e Yes, you should. They might have caught him. | Yes, you should. They might caught him. | Yes, you should. They might have catch him. ~ might have + V3: caught.
> Will he get away with it? = Yanına kâr mı kalacak?
e Not if the police find enough evidence. | Not if the police finds enough evidences. | Not if the police will find enough evidence. ~ police çoğul fiil alır; evidence sayılamaz.
b: If I ___, I'd have helped.|had known|knew|would know;She would have ___ if you'd asked.|come|came|coming;I wish I ___ taller.|were|am|had been being;I wish I ___ that yesterday.|hadn't said|didn't say|don't say;If only it ___ raining!|would stop|stops|will stop;He was accused ___ theft.|of|for|from
# B2 | werkstatt | Safety first | Önce güvenlik
i: Herr Schmitt'in atölyesinde küçük bir kaza oldu. Gazete iş güvenliği dosyası istiyor.
g: a, an, the ve artikelsiz :: Genel konuşurken çoğul ve sayılamayan artikelsizdir: <b>Accidents</b> happen. <b>Safety</b> matters.//Belli olan, tek olan ya da sonrasında açıklaması gelen şey the alır: <b>the</b> safety <b>of the workers</b>.//the + sıfat grup anlatır: the young, the unemployed.//Ülkeler artikelsiz, ama the UK, the USA, the Netherlands. go to work / school / hospital artikelsiz. :: art2,lnk
w: accident=kaza; hazard=tehlike; injury=yaralanma; risk assessment=risk değerlendirmesi; protective equipment=koruyucu donanım; regulation=yönetmelik, kural; comply with=uymak; inspection=denetim; emergency=acil durum; warning=uyarı; occupational=meslekî; precaution=önlem
x: helmet=baret, kask; gloves=eldiven; first aid=ilk yardım; evacuate=tahliye etmek; ventilation=havalandırma; toxic=zehirli; explosion=patlama; collapse=çökmek, göçük; negligence=ihmal; liability=hukuki sorumluluk; maintenance=bakım; machinery=makineler; supervisor=amir, gözetmen; procedure=prosedür, işleyiş; exposure to=maruz kalma; noise level=gürültü düzeyi; near miss=ramak kala olay; root cause=kök neden; report an accident=kaza bildirmek; underground=yer altı; heavy load=ağır yük; fatigue=yorgunluk, bitkinlik; enforce=(kuralı) uygulatmak; safety culture=güvenlik kültürü
s: Workers must comply with the safety regulations. = İşçiler güvenlik kurallarına uymak zorundadır.
s: Most accidents could have been prevented. = Kazaların çoğu önlenebilirdi.
s: The risk assessment has to be updated every year. = Risk değerlendirmesi her yıl güncellenmeli.
talk: schmitt @ werkstatt
> It was only a small accident. Is an inspection necessary? = Yalnızca küçük bir kazaydı. Denetim gerekli mi?
e Yes, every accident has to be reported. | Yes, every accidents have to be reported. | Yes, every accident has to reported. ~ every + tekil; has to be + V3.
> We do have protective equipment. = Koruyucu donanımımız var aslında.
e But equipment is useless unless people wear it. | But the equipments are useless unless people wear it. | But an equipment is useless unless people wear it. ~ equipment sayılamaz: çoğulu ve an'ı yok.
> What would you recommend? = Ne önerirsiniz?
e Regular training for the people who use the machines. | The regular training for people who use machine. | Regular trainings for the people which use the machines. ~ training sayılamaz; belli makineler: the machines; kişi: who.
hol: schmitt @ werkstatt < fabrik : der Schutzhelm
ask: You're right. I need a new helmet. Could you get one from the changing room at the factory? = Haklısınız. Yeni bir barete ihtiyacım var. Fabrikanın soyunma odasından bir tane alır mısınız?
dank: Perfect. Safety comes first from now on. = Harika. Bundan sonra önce güvenlik.
talk: weber @ krankenhaus
> The worker is doing well. He was lucky. = İşçi iyi. Şanslıydı.
e Luck shouldn't be part of the safety plan. | The luck shouldn't be a part of safety plan. | Luck shouldn't be part of safety the plan. ~ Genel kavram artikelsiz; belli plan: the.
> Was he exposed to any chemicals? = Kimyasala maruz kaldı mı?
e No, he had only breathed in some dust. | No, he had only breathed in a dust. | No, he only had breath in some dust. ~ dust sayılamaz: some dust.
b: ___ honesty is important.|–|The|A;She is in ___ hospital; she's ill.|–|a|an;___ unemployed need help.|The|–|An;He lives in ___ Netherlands.|the|–|a;We need more ___.|equipment|equipments|an equipment;It's ___ honour.|an|a|–
# C1 | schule | Academic voice | Akademik dil
i: Üniversite hazırlık programına kabul edildin. Artık akademik yazman bekleniyor.
g: İsimleştirme ve akademik üslup :: Fiil yerine isim: The government <b>decided</b> … → The government's <b>decision</b> …; Prices <b>rose sharply</b> → There was a <b>sharp rise</b> in prices.//Ek aileleri: analyse → analysis, significant → significance, aware → awareness, fail → failure.//Kısaltma, günlük kelime ve kesin yargı azalt: a lot of → a great deal of, get → obtain, kids → children.//Özneyi geri çek: It is widely believed that …, This essay examines … :: nom,wfm
w: analyse=çözümlemek, incelemek; hypothesis=varsayım; significant=önemli, anlamlı; approach=yaklaşım; framework=çerçeve; assess=değerlendirmek; interpret=yorumlamak; concept=kavram; derive from=-den gelmek, türemek; perspective=bakış açısı; comprehensive=kapsamlı; undergraduate=lisans öğrencisi
x: methodology=yöntem bilimi; sample=örneklem; findings=bulgular; literature review=alanyazın taraması; plagiarism=intihal; peer-reviewed=hakemli; abstract=özet, soyut; conduct a study=araştırma yapmak; variable=değişken; correlation=ilişki, korelasyon; qualitative=nitel; quantitative=nicel; valid=geçerli; attribute to=-e bağlamak; in accordance with=uyarınca; acknowledge=kabul etmek, belirtmek; critical thinking=eleştirel düşünme; discipline (field)=bilim dalı; thesis=tez; tutor=danışman öğretmen; seminar=seminer; acquire=edinmek; intellectual=entelektüel, düşünsel; rigorous=titiz, sıkı
s: This essay examines the causes of urban poverty. = Bu deneme kentsel yoksulluğun nedenlerini inceliyor.
s: The findings suggest that sleep affects memory. = Bulgular uykunun belleği etkilediğini düşündürüyor.
s: There has been a significant decline in birth rates. = Doğum oranlarında belirgin bir düşüş oldu.
talk: krause @ schule
> Your draft is good, but it sounds like a text message. = Taslağın iyi ama telefon mesajı gibi duruyor.
e Should I replace "a lot of kids" with "many children"? | Should I replace "a lot of kids" by to "many children"? | Should I replace to "a lot of kids" with "many children"? ~ replace A with B.
> Exactly. And this one: "Prices went up quickly." = Aynen. Bir de şu: "Fiyatlar hızla çıktı."
e There was a rapid increase in prices. | There was a rapidly increase in prices. | There was a rapid increase on prices. ~ İsimden önce sıfat (rapid); increase in.
> How will you support your argument? = Savını nasıl destekleyeceksin?
e With findings from peer-reviewed research. | With findings from peer-reviewed researches. | With finding from peer-reviewed research. ~ research sayılamaz; findings çoğul kullanılır.
talk: nina @ zeitung
> "Everybody knows that …" Can I write that? = "Herkes bilir ki …" Böyle yazabilir miyim?
e "It is widely accepted that …" would be better. | "It is wide accepted that …" would be better. | "It widely accepts that …" would be better. ~ widely zarf + accepted.
> And "the failure of the system"? = Peki "the failure of the system"?
e That's a good nominalisation of "the system failed". | That's a good nominalisation from "the system fail". | That's good nominalisation of "the system was fail". ~ isimleştirme: fail → failure.
b: The ___ took months.|analysis|analyse|analytic;There was a ___ fall.|dramatic|dramatically|drama;Her ___ surprised us.|decision|decide|decisive;It is ___ believed that …|widely|wide|width;Public ___ has grown.|awareness|aware|awarely;We ___ a study of 200 people.|conducted|did make|gave
# C1 | bank | Boom and bust | Ekonomi
i: Bankada herkes ekonomik krizden söz ediyor. Grafikleri okuyup anlatman isteniyor.
g: Eğilim ve neden-sonuç dili :: Artış: rise, grow, soar, peak at. Azalış: fall, decline, plummet. Durağan: level off, remain stable. Derece: slightly, steadily, sharply.//Zaman çizgisi: <b>over the period</b>, <b>by 2030</b> … is projected to …//Neden: <b>due to / owing to</b> + isim, <b>as a result of</b>. Sonuç: <b>lead to, result in</b>, <b>Consequently,</b> …//Ortaç cümlesi: Sales fell, <b>causing</b> job losses. <b>Having lost</b> his job, he moved. :: trd,ptc
w: economy=ekonomi; inflation=enflasyon; recession=durgunluk; revenue=gelir (şirket, devlet); investment=yatırım; debt=borç; consumer=tüketici; fluctuate=dalgalanmak; decline=düşüş, azalmak; surplus=fazla; shortage=kıtlık, açık; poverty=yoksulluk
x: gross domestic product=gayrisafi yurt içi hasıla; interest rate=faiz oranı; taxation=vergilendirme; budget deficit=bütçe açığı; stock market=borsa; currency=para birimi; purchasing power=alım gücü; wealth gap=gelir uçurumu; welfare state=sosyal devlet; subsidy=sübvansiyon, destek; monopoly=tekel; entrepreneur=girişimci; bankrupt=iflas etmiş; soar=hızla yükselmek; plummet=çakılmak, hızla düşmek; level off=sabitlenmek; peak=zirve yapmak; stimulate=canlandırmak; allocate=(kaynak) ayırmak; expenditure=harcama; outsource=dışarıya yaptırmak; supply and demand=arz ve talep; be better off=durumu daha iyi olmak; make ends meet=kıt kanaat geçinmek
s: Unemployment rose steadily over the period. = Dönem boyunca işsizlik sürekli arttı.
s: Prices are projected to level off by 2030. = Fiyatların 2030'a kadar sabitlenmesi bekleniyor.
s: Having lost his job, he started his own business. = İşini kaybedince kendi işini kurdu.
talk: schmitt @ bank
> Look at this graph. What happened to house prices? = Şu grafiğe bak. Ev fiyatlarına ne oldu?
e They rose sharply before levelling off in 2024. | They rose sharp before levelling off in 2024. | They raised sharply before levelling off in 2024. ~ Fiili zarf niteler (sharply); rise nesnesiz, raise nesne alır.
> Why did consumers stop spending? = Tüketiciler neden harcamayı bıraktı?
e Owing to high inflation, they had less money to spend. | Owing to inflation was high, they had less money to spend. | Owing high inflation, they had less money to spend. ~ owing to + isim öbeği.
> What about small shops? = Peki küçük dükkânlar?
e Many closed, leaving hundreds of people unemployed. | Many closed, left hundreds of people unemployed. | Many closed, leaving hundreds of people unemployment. ~ Sonuç anlatan ortaç: leaving; sıfat: unemployed.
talk: falk @ bank
> I can barely make ends meet! = Zar zor geçiniyorum!
e Have you thought about starting a business? | Have you thought to start a business? | Have you thought about start a business? ~ think about + -ing.
> With what money? The bank refused. = Hangi parayla? Banka reddetti.
e Having looked at your debts, I'm not surprised. | Having look at your debts, I'm not surprised. | Having looking at your debts, I'm not surprised. ~ having + V3.
b: Sales ___ by 10%.|rose|raised|arose;The figure peaked ___ 80%.|at|in|on;There was a ___ decline.|steady|steadily|steadiness;It resulted ___ job losses.|in|from|of;___ to the crisis, we closed.|Due|Because|Owing of;___ finished, she left.|Having|Have|Had
# C1 | buero | Both sides | İki taraf
i: Çalışma saatleri tartışması büyüyor. Açık oturumu sen yönetiyorsun.
g: Karşıtlık ve ihtiyatlı dil :: Karşıtlık: <b>although / even though</b> + cümle; <b>despite / in spite of</b> + isim ya da -ing; <b>whereas, while</b> iki şeyi kıyaslar; <b>However,</b> yeni cümle başlatır.//Hakkını verip çürütmek: <b>Admittedly,</b> … / <b>It is true that</b> … <b>Nevertheless,</b> …//İhtiyat: tend to, appear to, may well, be likely to, to some extent, arguably.//Genelleme yumuşatma: <b>Some</b> people …, in many cases, on the whole. :: cns,hdg
w: argument=sav, tartışma; controversial=tartışmalı; justify=haklı göstermek; oppose=karşı çıkmak; concede=(bir noktayı) kabul etmek; compromise=uzlaşma; nevertheless=yine de; whereas=oysa; consensus=görüş birliği; reluctant=isteksiz; policy=politika, ilke; outweigh=ağır basmak
x: counterargument=karşı sav; drawback (argument)=zayıf yön; proponent=savunucu; opponent=karşıt görüşlü; undermine=zayıflatmak; advocate=savunmak; flawed=kusurlu; compelling=ikna edici; to some extent=bir ölçüde; on the contrary=tam tersine; productivity=verimlilik; burnout=tükenmişlik; remote work=uzaktan çalışma; labour market=iş gücü piyasası; notwithstanding=-e rağmen; albeit=her ne kadar … olsa da; pros and cons=artılar ve eksiler; in favour of=lehinde; call into question=sorgulamak; bear in mind=akılda tutmak; take into account=hesaba katmak; strike a balance=denge kurmak; by no means=hiçbir şekilde; a matter of opinion=görüş meselesi
s: Despite working fewer hours, staff achieved more. = Daha az saat çalışmalarına rağmen personel daha çok iş başardı.
s: The benefits clearly outweigh the drawbacks. = Yararlar açıkça sakıncalardan ağır basıyor.
s: Some people prefer offices, whereas others work better at home. = Bazıları ofisi tercih eder, bazıları ise evde daha iyi çalışır.
talk: falk @ buero
> A four-day week? Nobody would work! = Dört günlük hafta mı? Kimse çalışmaz!
e Admittedly, it sounds risky. Nevertheless, it may well work. | Admittedly, it sounds risky. Although, it may well work. | Admittedly, it sounds risky. Despite, it may well work. ~ Yeni cümleyi Nevertheless başlatır; although iki cümleyi bağlar.
> The costs would be enormous. = Maliyet çok büyük olur.
e In spite of the costs, many firms have kept it. | In spite the costs, many firms have kept it. | In spite of the costs are high, many firms have kept it. ~ in spite of + isim.
> So you are against hard work? = Yani sıkı çalışmaya karşısın?
e On the contrary, I'm in favour of working efficiently. | On the other side, I'm in favour of working efficiently. | On the contrary, I'm in favour to work efficiently. ~ Tam tersine: on the contrary; in favour of + -ing.
talk: krause @ rathaus
> How would you sum up the debate? = Tartışmayı nasıl özetlerdin?
e To some extent, both sides have a point. | To some extend, both sides have a point. | In some extent, both sides have a point. ~ to some extent kalıbı.
> Is there any solid evidence? = Sağlam kanıt var mı?
e Studies tend to show a rise in productivity. | Studies tend showing a rise in productivity. | Studies are tend to show a rise in productivity. ~ tend to + fiil; fiildir, are almaz.
> Then let's look for a compromise. = O zaman uzlaşma arayalım.
e Agreed, provided that wages are not cut. | Agreed, provided wages to not cut. | Agreed, provided that wages will not be cut off down. ~ provided that + present.
b: ___ it rained, we went out.|Although|Despite|However;___ the rain, we went out.|Despite|Although|Even;He is rich, ___ she is poor.|whereas|despite|nevertheless;People ___ to agree.|tend|are tending|tendency;It is ___ to fail.|likely|probably|maybe;___, some disagree.|However|Although|Whereas
# C1 | krankenhaus | Should we? | Yapmalı mıyız?
i: Doktor Weber gen teknolojisi üzerine bir etik kurulu topluyor. Görüşün soruluyor.
g: Devrik cümle (inversion) :: Olumsuz ya da sınırlayıcı ifade başa geçerse yardımcı fiil özneden önce gelir: <b>Never have I</b> seen …, <b>Rarely does it</b> happen …, <b>Not only is it</b> cheap, but it is <b>also</b> safe.//<b>Only then did we</b> understand. <b>Under no circumstances should you</b> …//<b>No sooner had he</b> left <b>than</b> …; <b>Hardly had we</b> begun <b>when</b> …//if yerine: <b>Had I known</b> = If I had known; <b>Should you need</b> = If you need; <b>Were it</b> true … :: inv
w: ethical=etik; moral=ahlaki; consent=onay, rıza; genetic engineering=genetik mühendisliği; experiment=deney; dilemma=ikilem; consequence=sonuç; interfere with=karışmak, engellemek; unprecedented=eşi görülmemiş; potential=olası, potansiyel; safeguard=koruma önlemi, korumak; controversy=anlaşmazlık, tartışma
x: cloning=klonlama; stem cell=kök hücre; clinical trial=klinik deney; euthanasia=ötanazi; organ donation=organ bağışı; placebo=plasebo; gene editing=gen düzenleme; hereditary=kalıtsal; longevity=uzun ömür; animal testing=hayvan deneyi; side-step=(konudan) kaçmak; slippery slope=kaygan zemin; cross the line=sınırı aşmak; irreversible=geri döndürülemez; exploit=sömürmek, yararlanmak; integrity=dürüstlük, bütünlük; oversight=gözetim, gözden kaçırma; scrutiny=yakından inceleme; weigh up=tartıp değerlendirmek; play God=Tanrı rolü oynamak; susceptible to=-e yatkın; mutation=mutasyon; pioneer=öncü; eradicate=kökünü kazımak
s: Never have we faced such a dilemma. = Hiç böyle bir ikilemle karşılaşmadık.
s: Not only is it risky, but it is also expensive. = Yalnız riskli değil, aynı zamanda pahalı.
s: Had I known the consequences, I would have refused. = Sonuçlarını bilseydim reddederdim.
talk: weber @ krankenhaus
> Should parents be able to choose their child's eye colour? = Ebeveynler çocuğunun göz rengini seçebilmeli mi?
e Under no circumstances should this be allowed. | Under no circumstances this should be allowed. | Under no circumstances should be this allowed. ~ Başta olumsuz öbek: should + özne.
> And to prevent a hereditary disease? = Peki kalıtsal bir hastalığı önlemek için?
e Only then would I consider it. | Only then I would consider it. | Only then would I considered it. ~ Only then + would I + yalın fiil.
> Critics say we are playing God. = Eleştirenler Tanrı rolü oynadığımızı söylüyor.
e Rarely has a topic caused such controversy. | Rarely a topic has caused such controversy. | Rarely has a topic cause such controversy. ~ Rarely has + özne + V3.
talk: lena @ park
> Would you take part in a clinical trial? = Klinik bir deneye katılır mıydın?
e Were it safe, I would consider taking part. | Were it safe, I would consider to take part. | Was it safe, I would consider taking part. ~ Were it = if it were; consider + -ing.
> They must ask for your consent, right? = Onayını istemek zorundalar, değil mi?
e Yes, not only must they ask, but they must also explain the risks. | Yes, not only they must ask, but they must also explain the risks. | Yes, not only must they ask, but also they must to explain the risks. ~ not only + must they.
> Should you need advice, call me. = Öğüt gerekirse beni ara.
e I will. Hardly had I read the form when I got worried. | I will. Hardly I had read the form when I got worried. | I will. Hardly had I read the form than I got worried. ~ Hardly had … when; No sooner had … than.
b: Never ___ such a thing.|have I seen|I have seen|I saw;Not only ___ late, but he was rude.|was he|he was|he is;No sooner had we left ___ it rained.|than|when|that;___ I known, I'd have come.|Had|If|Have;Seldom ___ here.|does it snow|it snows|snows it;Only later ___ the truth.|did I learn|I learned|I did learn
# C1 | zeitung | Breaking the story | Büyük haber
i: Gizli bir belge elinde: bir maden şirketi nehri kirletiyor olabilir. Vurgu ve kesinlik önemli.
g: Vurgulu cümle (cleft) ve ileri edilgen :: <b>It was</b> the company <b>that</b> polluted the river. (bir ögeyi öne çıkarır)//<b>What</b> we need <b>is</b> proof. <b>All</b> I know <b>is</b> that …//do ile vurgu: I <b>do</b> believe him.//İddia dili: The firm <b>is alleged to have known</b>. The documents <b>are thought to be</b> genuine. :: clf,pas3
w: allegation=iddia; expose=açığa çıkarmak; genuine=gerçek, sahici; conceal=gizlemek; leak=sızdırmak, sızıntı; accountable=hesap verebilir; anonymous=isimsiz, kimliği gizli; confidential=gizli; transparency=şeffaflık; scandal=skandal; breach=ihlal; credible=inandırıcı
x: whistle-blower=ihbarcı; corruption=yolsuzluk; bribe=rüşvet; cover up=örtbas etmek; lawsuit=dava; contamination=kirlenme, bulaşma; compensation=tazminat; verify=doğrulamak; testimony=tanıklık, ifade; conflict of interest=çıkar çatışması; off the record=yazılmamak kaydıyla; get to the bottom of=aslını astarını öğrenmek; turn a blind eye to=göz yummak; shed light on=ışık tutmak; in the public interest=kamu yararına; spokesperson=sözcü; retract=(sözünü) geri almak; libel=iftira (yazılı); disclose=açıklamak; plausible=akla yatkın; substantial=önemli miktarda; incentive=teşvik; stakeholder=paydaş; comply=uymak
s: What we need is solid evidence. = İhtiyacımız olan şey sağlam kanıt.
s: The company is alleged to have polluted the river. = Şirketin nehri kirlettiği iddia ediliyor.
s: It was an anonymous source that leaked the documents. = Belgeleri sızdıran, kimliği gizli bir kaynaktı.
talk: nina @ zeitung
> Where did you get these documents? = Bu belgeleri nereden buldun?
e It was a former employee who sent them to me. | It was a former employee which sent them to me. | It was a former employee sent them to me. ~ It was + kişi + who/that.
> Are they genuine? = Gerçekler mi?
e They are believed to be genuine. | They are believed being genuine. | They believe to be genuine. ~ are believed to be.
> The firm says it knew nothing. = Şirket hiçbir şey bilmediğini söylüyor.
e It is alleged to have known for years. | It is alleged to know since years. | It alleged to have known for years. ~ Geçmiş için to have + V3; süre: for years.
go: polizei :: Take a copy to Inspector Vogel! = Bir kopyayı Komiser Vogel'e götür!
talk: vogel @ polizei
> What exactly do you want from us? = Bizden tam olarak ne istiyorsunuz?
e What we want is a proper investigation. | That we want is a proper investigation. | What do we want is a proper investigation. ~ What we want is …: düz cümle sırası.
> These things take time. = Bu işler zaman alır.
e I do understand, but people are at risk. | I do understanding, but people are at risk. | I am understand, but people are at risk. ~ Vurgu: do + yalın fiil.
> All right. We won't turn a blind eye to this. = Peki. Buna göz yummayacağız.
e Thank you. The public has a right to know. | Thank you. The public has right of know. | Thank you. The public has a right for knowing. ~ a right to + fiil.
b: ___ I need is time.|What|That|Which;It was Tom ___ called.|who|which|what;He is thought ___ abroad.|to have fled|to fled|fleeing;I ___ like it, honestly!|do|am|make;All I did ___ wait.|was|were|has;It is said ___ worth millions.|to be|being|be
# C1 | bahnhof | Crossing borders | Sınırların ötesi
i: Uluslararası bir konferans için yola çıkıyorsun. Kürsüde doğal konuşmak istiyorsun.
g: Deyimleşmiş fiiller ve eşdizim :: Phrasal verb tek fiilden farklı anlam taşır: <b>put up with</b> katlanmak, <b>bring about</b> yol açmak, <b>carry on</b> sürdürmek.//Ayrılabilen fiilde zamir ortaya girer: turn <b>it</b> down, ama look after <b>it</b>.//Eşdizim: <b>make</b> a decision, <b>do</b> research, <b>take</b> responsibility, <b>have</b> an effect, <b>pay</b> attention, <b>heavy</b> traffic, <b>strong</b> evidence.//Resmî yazıda tek kelime: put off → postpone, find out → discover. :: phr,col
w: trade=ticaret; treaty=antlaşma; nation=ulus; refugee=mülteci; international aid=uluslararası yardım; conflict=çatışma; cooperation=iş birliği; bring about=yol açmak; put up with=katlanmak; interconnected=birbirine bağlı; foreign policy=dış politika; sovereignty=egemenlik
x: developing country=gelişmekte olan ülke; multinational=çok uluslu şirket; immigration=göç (gelen); emigrate=göç etmek (giden); brain drain=beyin göçü; asylum=sığınma; humanitarian=insani; sanction=yaptırım; diplomat=diplomat; negotiate=müzakere etmek; alliance=ittifak; tariff=gümrük vergisi; export=ihraç etmek, ihracat; import=ithal etmek, ithalat; workforce=iş gücü; remittance=(yurt dışından) gönderilen para; assimilate=asimile olmak, özümsemek; xenophobia=yabancı düşmanlığı; lingua franca=ortak dil; language barrier=dil engeli; phase out=kademeli kaldırmak; fall behind=geride kalmak; stem from=kaynaklanmak; account for=oluşturmak, açıklamak
s: The crisis has brought about major changes. = Kriz büyük değişikliklere yol açtı.
s: Exports account for half of the country's income. = İhracat ülkenin gelirinin yarısını oluşturuyor.
s: We have to make a decision before the deadline. = Son tarihten önce karar vermeliyiz.
talk: krause @ bahnhof
> The conference has been moved to Friday. = Konferans cumaya alındı.
e Why did they put it off? | Why did they put off it? | Why did they put it up? ~ Zamir ortaya girer: put it off (ertelemek).
> Too many speakers had turned down the invitation. = Çok fazla konuşmacı daveti geri çevirmişti.
e I hope they haven't called it off completely. | I hope they haven't called off it completely. | I hope they haven't called it out completely. ~ call off: iptal etmek, zamir ortada.
> No. What will you speak about? = Hayır. Ne hakkında konuşacaksın?
e The effect that trade has on local culture. | The effect that trade makes on local culture. | The affect that trade has on local culture. ~ have an effect on; effect isim, affect fiil.
talk: fuchs @ bahnhof
> I can't put up with this noise. = Bu gürültüye katlanamıyorum.
e Let's get away from the platform, then. | Let's get along from the platform, then. | Let's to get away from the platform, then. ~ get away from uzaklaşmak; get along with geçinmek.
> Have you made the research for your speech? = Konuşman için araştırma yaptın mı?
e Yes, I've done a lot of research. | Yes, I've made a lot of research. | Yes, I've done a lot of researches. ~ do research; sayılamaz.
> And did you reach a decision about the title? = Peki başlık için karara vardın mı?
e Yes, I came up with a good one last night. | Yes, I came up a good one last night. | Yes, I came across with a good one last night. ~ come up with: (fikir) bulmak.
b: She ___ a mistake.|made|did|had;He turned ___ the offer.|down|off|up;We ran ___ of time.|out|off|down;I'm looking forward to ___ you.|seeing|see|saw;There is ___ evidence.|strong|heavy|big;This accounts ___ 40%.|for|of|to
# C2 | kirche | Between the lines | Satır aralarında
i: Oma Hilde'nin edebiyat kulübünde kimse düşündüğünü doğrudan söylemiyor.
g: Deyimler, ima ve üslup :: Deyim kelime kelime çevrilmez: <b>read between the lines</b>, <b>beat about the bush</b>, <b>the tip of the iceberg</b>.//Nezaketli eleştiri: It's <b>not exactly</b> a masterpiece. I'm <b>not entirely</b> convinced. It <b>could do with</b> some editing.//Yoğunlaştırma eşleri: <b>bitterly</b> disappointed, <b>deeply</b> concerned, <b>utterly</b> ridiculous, <b>highly</b> unlikely.//Resmî yazı ve sınav denemesinde deyimi az kullan. :: reg
w: subtle=ince, belli belirsiz; irony=ironi; metaphor=eğretileme, mecaz; ambiguous=iki anlamlı, belirsiz; imply=ima etmek; connotation=yan anlam; eloquent=belagatli, güzel konuşan; nuance=ince anlam farkı; understatement=olduğundan hafif gösterme; evoke=uyandırmak, çağrıştırmak; profound=derin; poignant=dokunaklı
x: read between the lines=satır aralarını okumak; beat about the bush=lafı dolandırmak; the tip of the iceberg=buzdağının görünen kısmı; a blessing in disguise=şer gibi görünen hayır; hit the nail on the head=tam üstüne basmak; once in a blue moon=kırk yılda bir; take something with a pinch of salt=pek de inanmamak; narrative=anlatı; protagonist=ana karakter; satire=hiciv; verbose=laf kalabalığı yapan; succinct=özlü; cliché=klişe; allude to=dolaylı değinmek; juxtapose=yan yana koymak; compelling narrative=sürükleyici anlatı; far-fetched=zorlama, inanılması güç; tongue-in-cheek=şakayla karışık; pretentious=gösterişçi; whimsical=tuhaf ama sevimli; melancholy=hüzün; serene=dingin; resonate with=-de yankı bulmak; speak volumes=çok şey anlatmak
s: She implied that the ending was weak. = Sonun zayıf olduğunu ima etti.
s: I'm not entirely convinced by the plot. = Olay örgüsü beni tam ikna etmedi.
s: His silence spoke volumes. = Sessizliği çok şey anlatıyordu.
talk: hilde @ kirche
> Well, the novel is … interesting. = Şey, roman … ilginç.
e Reading between the lines, you didn't like it. | Reading between lines, you didn't liked it. | Read between the lines, you didn't like it. ~ Ortaç açılışı: Reading between the lines; didn't + yalın.
> Let's say it could do with some editing. = Biraz düzeltilse fena olmaz diyelim.
e You've hit the nail on the head. | You've hit the nail in the head. | You've hitted the nail on the head. ~ Deyim değişmez; hit, hit, hit.
> And the hero? = Peki kahraman?
e Highly unlikely, if not utterly ridiculous. | High unlikely, if not utter ridiculous. | Strongly unlikely, if not heavily ridiculous. ~ highly unlikely, utterly ridiculous: kalıplaşmış eşler.
talk: schmitt @ werkstatt
> I read your article. A few words come to mind. = Yazını okudum. Aklıma birkaç kelime geliyor.
e Don't beat about the bush. What's wrong with it? | Don't beat the bush about. What's wrong with it? | Don't beat about a bush. What's wrong on it? ~ Deyim aynen kalır; wrong with.
> Nothing. It was rather succinct for once. = Hiçbir şey. Bu kez oldukça özlüydü.
e I'll take that as a compliment. | I'll take that like a compliment. | I'll take that for compliment. ~ take something as a compliment.
> The title alone speaks volumes. = Tek başına başlık çok şey anlatıyor.
e It alludes to an old proverb. | It alludes an old proverb. | It alludes at an old proverb. ~ allude to.
b: I'm ___ disappointed.|bitterly|heavily|strongly;It's ___ unlikely.|highly|deeply|big;She is ___ concerned.|deeply|highly|utterly;Take it with a pinch of ___.|salt|sugar|sand;He beat about the ___.|bush|tree|point;once in a blue ___|moon|sun|sky
# C2 | polizei | The letter of the law | Yasanın dili
i: Skandal mahkemeye taşınıyor. Hukuk metinlerini okuyup sade dile çevirmen gerekiyor.
g: Çok resmî yapılar ve subjunctive :: Talep fiillerinden sonra yalın fiil: The court demanded that he <b>be</b> released. It is essential that she <b>attend</b>.//Kalıplar: <b>be that as it may</b>, <b>so be it</b>, <b>as it were</b>.//Resmî bağlaçlar: <b>hereby, thereby, whereby, notwithstanding, pursuant to, insofar as, lest</b>.//whether … or: <b>Whether</b> intentional <b>or</b> not, the damage was done. :: sbj
w: legislation=mevzuat, yasama; jurisdiction=yargı yetkisi; plaintiff=davacı; defendant=davalı, sanık; verdict=karar (jüri, mahkeme); appeal=temyiz, başvurmak; prosecute=dava açmak, kovuşturmak; stipulate=şart koşmak; provision=(yasada) hüküm; null and void=hükümsüz; mitigate=hafifletmek; precedent=emsal
x: pursuant to=uyarınca; notwithstanding the fact=gerçeğe rağmen; insofar as=-diği ölçüde; whereby=ki bu yolla; lest=-mesin diye; beyond reasonable doubt=makul şüphenin ötesinde; burden of proof=ispat yükü; circumstantial evidence=dolaylı kanıt; expert witness=bilirkişi; statutory=yasal, kanundan doğan; infringe=ihlal etmek; waive=(haktan) vazgeçmek; damages=(hukukta) tazminat; settle out of court=mahkeme dışında anlaşmak; adjourn=(oturumu) ertelemek; amend=(yasa) değiştirmek; arbitration=tahkim; culpable=kusurlu; exonerate=aklamak; impartial=tarafsız; litigation=dava süreci; retroactive=geriye dönük; loophole=yasal boşluk; uphold=onamak, desteklemek
s: The judge ordered that the firm pay damages. = Hâkim şirketin tazminat ödemesine hükmetti.
s: It is essential that every witness be heard. = Her tanığın dinlenmesi şarttır.
s: The burden of proof lies with the plaintiff. = İspat yükü davacıdadır.
talk: vogel @ polizei
> The judge wants to hear you as a witness. = Hâkim sizi tanık olarak dinlemek istiyor.
e Did she insist that I be there in person? | Did she insist that I am there in person? | Did she insist me to be there in person? ~ insist that + yalın fiil: be.
> Yes. It is vital that you tell the truth. = Evet. Gerçeği söylemeniz hayati.
e I recommend that the expert also testify. | I recommend that the expert also testifies to. | I recommend the expert to also testify. ~ recommend that + özne + yalın fiil (-s yok).
> The firm wants to settle out of court. = Şirket mahkeme dışında anlaşmak istiyor.
e Be that as it may, the public deserves an answer. | Be it as that may, the public deserves an answer. | That be as it may, the public deserves an answer. ~ Kalıp: Be that as it may.
talk: weber @ krankenhaus
> The patients filed a complaint pursuant to Article 9. = Hastalar 9. madde uyarınca şikâyette bulundu.
e In plain English: they used their legal right. | In the plain English: they used their legal right. | By plain English: they used their legal right. ~ in plain English: sade bir dille.
> Whether intentional or not, harm was done. = Kasıtlı olsun olmasın, zarar verildi.
e Insofar as it can be proven, they are liable. | In so far it can be proven, they are liable. | Insofar that it can be proven, they are liable. ~ insofar as.
> They kept it quiet lest people panic. = İnsanlar paniğe kapılmasın diye sustular.
e That hardly exonerates them. | That hardly exonerates to them. | That hard exonerates them. ~ hardly = pek değil; exonerate + nesne.
b: I suggest that he ___ home.|go|goes|went to;It is vital that she ___ told.|be|is|was being;He hid it ___ we find out.|lest|unless|whereas;Be that ___ it may, …|as|so|like;a system ___ costs are shared|whereby|whereas|whereof it;They ___ the decision.|upheld|uphold up|holded up
# C2 | kino | A masterclass | Ustalık sınıfı
i: Yönetmen Fuchs senaryosunu İngilizceye çeviriyor ve her kelimeyi tartışıyor.
g: Eksiltme, yerine koyma ve öne alma :: Tekrar etme: I'd like to go, but I can't <b>ø</b>. He hasn't finished, <b>nor have I</b>. I think <b>so</b> / I hope <b>not</b>.//the former / the latter; one / ones; do so: She asked me to wait and I <b>did so</b>.//Öne alma: <b>Strange though it may seem</b>, … / <b>Such was</b> the noise that … / <b>Gone are</b> the days when …//Derecelendirme: <b>so</b> good a film, <b>too</b> big a risk. :: ell,frn
w: masterpiece=başyapıt; ambitious=iddialı; interpretation=yorum; adaptation=uyarlama; authentic=otantik, özgün; aesthetic=estetik; creativity=yaratıcılık; timeless=zamansız; provoke=kışkırtmak, yol açmak; convey=aktarmak, iletmek; inspiration=ilham; critique=eleştirel inceleme
x: avant-garde=öncü, yenilikçi; mainstream=ana akım; subsidise=mali destek vermek; patron=sanat hamisi, müşteri; genre=tür; improvise=doğaçlama yapmak; rehearsal=prova; acclaim=övgü; flop=fiyasko; intangible=elle tutulmaz; breathtaking=nefes kesici; thought-provoking=düşündürücü; box office=gişe; eclectic=karma, seçmeci; the former=ilki; the latter=ikincisi; epitome=en iyi örnek, özet; ubiquitous=her yerde bulunan; meticulous=titiz; transcend=aşmak; derivative=taklit, özgün olmayan; leave a lasting impression=kalıcı iz bırakmak; strike a chord=duyguya dokunmak; in the limelight=göz önünde
s: Strange though it may seem, I prefer the remake. = Tuhaf gelebilir ama yeniden çekimi tercih ederim.
s: Gone are the days when films were silent. = Filmlerin sessiz olduğu günler geride kaldı.
s: She didn't enjoy it, and neither did I. = O beğenmedi, ben de beğenmedim.
talk: fuchs @ kino
> I haven't slept for two days. = İki gündür uyumadım.
e Nor have I. Your script kept me awake. | Nor I have. Your script kept me awake. | Neither I did. Your script kept me awake. ~ nor + yardımcı + özne.
> Should I cut the love scene or the car chase? = Aşk sahnesini mi keseyim, araba kovalamacasını mı?
e The latter. The former is the heart of the film. | The last. The first one is the heart from the film. | The later. The former is the heart of the film. ~ İkisinden ikincisi the latter; later daha sonra demek.
> Is it too long a film? = Çok mu uzun bir film?
e Long though it is, it never drags. | Long though is it, it never drags. | Although long though, it never drags. ~ Sıfat + though + özne + fiil.
talk: nina @ kino
> Did the audience like the premiere? = İzleyici galayı beğendi mi?
e So moved were they that nobody clapped at first. | So moved they were that nobody clapped at first. | Such moved were they that nobody clapped at first. ~ So + sıfat başa geçince were they.
> Will you write the review tonight? = Eleştiriyi bu gece yazacak mısın?
e I've been asked to, and I will do so. | I've been asked to, and I will do such. | I've been asked, and I will to do so. ~ to tek başına kalabilir; do so.
> Was it worth it? = Değdi mi?
e I should think so. It struck a chord with everyone. | I should think it so. It struck a chord to everyone. | I should think yes. It striked a chord with everyone. ~ think so; strike, struck, struck; a chord with.
b: I hope ___.|not|no|don't;So good ___ that we stayed.|was it|it was|is it was;___ are the days when …|Gone|Going|Go;Tired ___ he was, he went on.|though|despite|however;She left, and ___ did he.|so|neither|nor;It's too big ___ risk.|a|–|the
# C2 | rathaus | The final speech | Son konuşma
i: Şehir seni onur konuşmasına davet ediyor. Yıllar önce bavulunu kaybeden sen, şimdi kürsüdesin.
g: Hepsini bir araya getirmek :: Açılış: <b>I would like to begin by</b> + -ing. Sıralama: <b>To start with, Furthermore, Last but not least</b>.//Üçleme ve paralellik: We came, we learned, we stayed.//Soru ve cevap: <b>What, then, is</b> home? It is …//Kapanış: <b>In conclusion / To sum up</b>; çağrı: <b>Let us</b> … / <b>May this city</b> … :: dsc
w: resilience=dayanıklılık, toparlanma gücü; gratitude=minnettarlık; legacy=miras, geride bırakılan; aspiration=büyük hedef, özlem; perseverance=sebat; empathy=empati; solidarity=dayanışma; prosperity=refah; embrace=kucaklamak, benimsemek; cultivate=geliştirmek, yetiştirmek; indispensable=vazgeçilmez; commitment=bağlılık, adanmışlık
x: against all odds=her şeye rağmen; come full circle=başladığı yere dönmek; the big picture=bütün resim; a stepping stone=basamak; go the extra mile=fazladan çaba göstermek; turn over a new leaf=yeni bir sayfa açmak; overcome adversity=zorlukların üstesinden gelmek; pave the way for=önünü açmak; cornerstone=temel taşı; catalyst=tetikleyici; paradigm shift=köklü anlayış değişimi; inevitable=kaçınılmaz; unwavering=sarsılmaz; testament to=-in kanıtı; altruism=özgecilik; civic duty=yurttaşlık görevi; social cohesion=toplumsal bütünleşme; equity=hakkaniyet; empower=güçlendirmek; grassroots=tabandan gelen; far-reaching=geniş kapsamlı; foster=beslemek, geliştirmek; instil=aşılamak; rhetoric=söz sanatı, hitabet
s: I would like to begin by thanking my teachers. = Öğretmenlerime teşekkür ederek başlamak istiyorum.
s: What, then, is home? It is where you are understood. = Peki yuva nedir? Anlaşıldığın yerdir.
s: This evening is a testament to your perseverance. = Bu akşam sebatınızın kanıtıdır.
talk: krause @ rathaus
> The hall is full. Are you nervous? = Salon dolu. Heyecanlı mısın?
e A little. I lost my suitcase here, and now I've come full circle. | A little. I lost my suitcase here, and now I come full circle since. | A little. I've lost my suitcase here years ago, and now I've come full circle. ~ Geçmişte biten olay past simple (ago); sonucu present perfect.
> How will you begin? = Nasıl başlayacaksın?
e By thanking everyone who helped me. | By thank everyone who helped me. | With thanking to everyone who helped me. ~ by + -ing; thank edatsız.
> And what is your message? = Peki mesajın ne?
e That language, above all, is a bridge. | What language, above all, is a bridge. | That the language above all it is a bridge. ~ That-cümlesi; dil genel kavram, artikelsiz.
talk: hilde @ rathaus
> I am so proud of you! = Seninle gurur duyuyorum!
e Had it not been for you, I wouldn't be here. | If it hadn't been you, I wouldn't be here for. | Had it not been for you, I won't be here. ~ Had it not been for … = sen olmasaydın; karışık koşul.
> What will you do next? = Bundan sonra ne yapacaksın?
e Whatever I do, I'll keep learning. | Whatever do I do, I'll keep learning. | What ever I do, I'll keep to learn. ~ whatever + düz cümle; keep + -ing.
> Then let us celebrate! = O zaman kutlayalım!
e By all means. May this evening never end! | By all means. May this evening never ends! | By all meaning. This evening may never end! ~ Dilek: May + özne + yalın fiil.
b: I'd like to begin by ___ you.|thanking|thank|to thank;___ it not been for you, …|Had|If|Have;___ this city prosper!|May|Might it|Shall it that;It is ___ to your courage.|a testament|testified|the test;Not until now ___ it.|have I understood|I have understood|I understood;Last but not ___|least|last|less
`;
/* çocuklar için ek bölümler (iki dilde de çalışır, kurs.js biçimi) */
const KID_TXT2 = `
# markt | Wo ist die Katze? | Where is the cat? | Kedi nerede?
i: Oma Hilde'nin kedisi kaçtı. Nerede acaba? = Grandma Hilde's cat has run away. Where can it be?
w: die Katze;der Baum;das Auto;der Hund;das Haus;ja;nein
s: Die Katze ist auf dem Baum. = The cat is in the tree. = Kedi ağacın üstünde.
s: Der Hund ist unter dem Auto. = The dog is under the car. = Köpek arabanın altında.
s: Wo ist sie? = Where is she? = O nerede?
talk: hilde @ markt
> Hilfe! Wo ist meine Katze? = Help! Where is my cat? = İmdat! Kedim nerede?
+ Ist sie unter dem Auto? = Is she under the car? = Arabanın altında mı?
- Ich bin ein Auto. = I am a car. = Ben bir arabayım.
> Nein, da ist ein Hund. = No, there is a dog. = Hayır, orada köpek var.
+ Ist sie auf dem Baum? = Is she in the tree? = Ağacın üstünde mi?
- Ich mag Brot. = I like bread. = Ekmek severim.
> Ja! Da ist sie! Danke! = Yes! There she is! Thank you! = Evet! İşte orada! Teşekkürler!
+ Bitte schön! = You're welcome! = Rica ederim!
- Guten Morgen! = Good morning! = Günaydın!
# park | Was kannst du? | What can you do? | Neler yapabilirsin?
i: Lena parkta spor yapıyor. Sen neler yapabiliyorsun? = Lena is doing sports in the park. What can you do?
w: der Ball;der Hund;der Fisch;der Vogel;das Pferd;ja;nein
s: Ich kann schwimmen. = I can swim. = Yüzebilirim.
s: Der Vogel kann fliegen. = The bird can fly. = Kuş uçabilir.
s: Kannst du singen? = Can you sing? = Şarkı söyleyebilir misin?
talk: lena @ park
> Hallo! Kannst du schwimmen? = Hello! Can you swim? = Merhaba! Yüzebilir misin?
+ Ja, ich kann schwimmen. = Yes, I can swim. = Evet, yüzebilirim.
- Ja, das ist blau. = Yes, it is blue. = Evet, o mavi.
> Kann ein Fisch fliegen? = Can a fish fly? = Balık uçabilir mi?
+ Nein, aber ein Vogel kann fliegen! = No, but a bird can fly! = Hayır ama kuş uçabilir!
- Nein, ich habe Hunger. = No, I am hungry. = Hayır, acıktım.
> Kannst du schnell laufen? = Can you run fast? = Hızlı koşabilir misin?
+ Ja! Komm, wir laufen! = Yes! Come on, let's run! = Evet! Hadi koşalım!
- Gute Nacht! = Good night! = İyi geceler!
# schule | Mein Tag | My day | Benim günüm
i: Frau Krause gününü nasıl geçirdiğini merak ediyor. = Frau Krause wants to know about your day.
w: die Schule;das Buch;das Frühstück;das Bett;die Milch;das Brot
s: Ich stehe um sieben Uhr auf. = I get up at seven o'clock. = Saat yedide kalkarım.
s: Ich gehe zur Schule. = I go to school. = Okula giderim.
s: Am Abend lese ich ein Buch. = In the evening I read a book. = Akşam kitap okurum.
talk: krause @ schule
> Wann stehst du auf? = When do you get up? = Ne zaman kalkarsın?
+ Um sieben Uhr. = At seven o'clock. = Saat yedide.
- Unter dem Bett. = Under the bed. = Yatağın altında.
> Was isst du zum Frühstück? = What do you eat for breakfast? = Kahvaltıda ne yersin?
+ Brot und Milch. = Bread and milk. = Ekmek ve süt.
- Ein Buch und ein Bett. = A book and a bed. = Kitap ve yatak.
> Was machst du am Abend? = What do you do in the evening? = Akşam ne yaparsın?
+ Ich lese ein Buch. = I read a book. = Kitap okurum.
- Ich bin eine Schule. = I am a school. = Ben bir okulum.
# cafe | Ich habe Hunger! | I'm hungry! | Acıktım!
i: Murat'ın kafesinde kendi siparişini ver! = Order your own food at Murat's café!
w: der Kuchen;das Eis;das Wasser;die Schokolade;der Apfel;danke
s: Ich möchte ein Eis, bitte. = I would like an ice cream, please. = Bir dondurma istiyorum, lütfen.
s: Ich habe Hunger. = I am hungry. = Acıktım.
s: Das schmeckt gut! = It tastes good! = Tadı güzel!
talk: murat @ cafe
> Hallo! Was möchtest du? = Hello! What would you like? = Merhaba! Ne istersin?
+ Ich möchte einen Kuchen, bitte. = I would like a cake, please. = Bir pasta istiyorum, lütfen.
- Ich möchte ein Auto essen. = I would like to eat a car. = Araba yemek istiyorum.
> Und was möchtest du trinken? = And what would you like to drink? = Peki ne içmek istersin?
+ Wasser, bitte. = Water, please. = Su, lütfen.
- Schuhe, bitte. = Shoes, please. = Ayakkabı, lütfen.
> Hier, bitte! Schmeckt es? = Here you are! Is it good? = Buyur! Güzel mi?
+ Ja, sehr gut! Danke! = Yes, very good! Thank you! = Evet, çok güzel! Teşekkürler!
- Nein, ich bin sieben. = No, I am seven. = Hayır, yedi yaşındayım.
# bahnhof | Gestern | Yesterday | Dün
i: Frau Krause dün neler yaptığını soruyor. Geçmişi anlatma zamanı! = Frau Krause asks what you did yesterday. Time to talk about the past!
w: der Zug;der Ball;das Eis;der Hund;die Oma;der Park
s: Gestern war ich im Park. = Yesterday I was in the park. = Dün parktaydım.
s: Ich habe Fußball gespielt. = I played football. = Futbol oynadım.
s: Es war toll! = It was great! = Harikaydı!
talk: krause @ bahnhof
> Wo warst du gestern? = Where were you yesterday? = Dün neredeydin?
+ Ich war im Park. = I was in the park. = Parktaydım.
- Ich bin im Zug geboren. = I was born on a train. = Trende doğdum.
> Was hast du gemacht? = What did you do? = Ne yaptın?
+ Ich habe Fußball gespielt. = I played football. = Futbol oynadım.
- Ich spiele morgen. = I play tomorrow. = Yarın oynarım.
> Wie war es? = How was it? = Nasıldı?
+ Es war toll! = It was great! = Harikaydı!
- Es ist ein Hund. = It is a dog. = O bir köpek.
# rathaus | Der große Plan | The big plan | Büyük plan
i: Yarın büyük bir gezi var. Birlikte planlayalım! = There is a big trip tomorrow. Let's plan it together!
w: das Auto;der Zug;die Sonne;der Regen;das Brot;das Wasser
s: Morgen fahren wir ans Meer. = Tomorrow we are going to the sea. = Yarın denize gidiyoruz.
s: Ich nehme Wasser mit. = I will take water with me. = Yanıma su alacağım.
s: Ich freue mich! = I'm looking forward to it! = Sabırsızlanıyorum!
talk: nina @ rathaus
> Wohin fahren wir morgen? = Where are we going tomorrow? = Yarın nereye gidiyoruz?
+ Wir fahren ans Meer! = We are going to the sea! = Denize gidiyoruz!
- Wir waren gestern müde. = We were tired yesterday. = Dün yorgunduk.
> Was nimmst du mit? = What will you take with you? = Yanına ne alacaksın?
+ Brot und Wasser. = Bread and water. = Ekmek ve su.
- Ein Haus und einen Baum. = A house and a tree. = Bir ev ve bir ağaç.
> Und wenn es regnet? = And if it rains? = Ya yağmur yağarsa?
+ Dann spielen wir im Zug! = Then we will play on the train! = O zaman trende oynarız!
- Dann bin ich ein Fisch. = Then I am a fish. = O zaman ben balığım.
`;
