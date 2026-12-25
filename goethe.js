/* Goethe A1, A2, B1 sınav belgelerindeki konu, dilbilgisi ve kelime alanlarına göre ekler. Cümleler ve sorular bu oyun için yazıldı, resmî sınav soruları değildir. */
/* bölüm sırası: kelimeler (VOCAB listelerine eklenir) */
const GO_WORT = {
0: `hallo=merhaba; tschüss=hoşça kal; auf Wiederhören=görüşmek üzere (telefonda); der Familienname=soyadı; der Familienstand=medeni hâl; das Geburtsdatum=doğum tarihi; das Geburtsjahr=doğum yılı; die Hausnummer=kapı numarası; die Postleitzahl=posta kodu; die Vorwahl=alan kodu; der Wohnort=oturulan yer; die Herkunft=köken; männlich=erkek (cinsiyet); weiblich=kadın (cinsiyet); der Ausländer=yabancı (erkek); die Ausländerin=yabancı (kadın); ausländisch=yabancı, dış; der Deutsche=Alman (erkek); die Deutsche=Alman (kadın); Europa=Avrupa; Frankreich=Fransa; Italien=İtalya; Spanien=İspanya; England=İngiltere; Polen=Polonya; Griechenland=Yunanistan; der Partner=partner (erkek); die Partnerin=partner (kadın); der Doktor=doktor; international=uluslararası; das Alphabet=alfabe; ich=ben; du=sen; er=o (erkek); sie=o (kadın), onlar; es=o (nötr); wir=biz; ihr=siz (senli); mich=beni; dich=seni; mein=benim; dein=senin; unser=bizim; euer=sizin (senli); da=orada, burada; also=yani, o hâlde; man=insan, herkes; kein=hiç, değil (isimle); lieb=sevgili, cana yakın; der nächste=sıradaki`,
1: `das Getränk=içecek; das Lokal=lokal, restoran; die Mahlzeit=öğün; die Speise=yemek, yiyecek; der Kakao=kakao; das Müsli=müsli; die Pizza=pizza; die Suppenschüssel=çorba kâsesi; die Schüssel=kâse; das Gewürz=baharat; die Soße=sos; das Schnitzel=şnitzel; der Knödel=hamur topu (yemek); die Portion=porsiyon; das Menü=menü (set yemek); bitten=rica etmek; die Bitte=rica; fett=yağlı; roh=çiğ; mild=hafif, acısız; die Kneipe=birahane, bar; der Imbiss=büfe; der Appetit=iştah; riechen=kokmak, koklamak; mischen=karıştırmak; das Picknick=piknik; fertig=hazır, bitmiş; fehlen=eksik olmak; grillen=mangal yapmak; das Lieblingsessen=en sevilen yemek; das Teil=parça; der Teil=bölüm`,
2: `zwanzig=yirmi; dreißig=otuz; vierzig=kırk; fünfzig=elli; die Million=milyon; der Cent=sent; das Lebensmittel=gıda maddesi; der Händler=satıcı, tüccar; die Kundin=müşteri (kadın); bar=nakit; der Prospekt=broşür; der Katalog=katalog; die Menge=miktar; der Rest=kalan; extra=ekstra; ein bisschen=biraz; ein paar=birkaç; die Möhre=havuç; die Frucht=meyve; die Konfitüre=reçel; das Hähnchenfleisch=tavuk eti; das Einkaufszentrum=alışveriş merkezi; die Mehrwertsteuer=KDV; die Geldbörse=cüzdan; das Portemonnaie=cüzdan; reif=olgun; alle=hepsi, herkes; beide=ikisi de; andere=başka, diğer; normal=normal; dieser=bu; welcher=hangi; der Automat=otomat; geöffnet=açık; manche=bazıları; die Auswahl=seçenek, çeşit; beliebt=sevilen, popüler`,
3: `die Bahn=demiryolu, tren; die S-Bahn=banliyö treni; der Fahrschein=bilet; der Ort=yer; dorthin=oraya; hierher=buraya; daneben=onun yanında; drüben=karşı tarafta; die Fußgängerzone=yaya bölgesi; der Hauptbahnhof=merkez gar; der Hafen=liman; die Umleitung=yol yönlendirmesi; die Vorfahrt=geçiş üstünlüğü; die Fahrbahn=araç yolu; der Strafzettel=trafik cezası; rückwärts=geri geri; vorwärts=ileri; umdrehen=dönmek; losfahren=yola çıkmak; vorbei=geçip, yanından; das Kraftfahrzeug=motorlu taşıt; der Wagen=araba; der Anhänger=römork; das Gebiet=bölge; die Gegend=yöre; das Ufer=kıyı; Achtung=dikkat; Vorsicht=dikkat, tehlike var; weiter=devam, daha ileri; die Halle=salon, hol; ab=-den itibaren; abgeben=teslim etmek; eröffnen=açmak (yer)`,
4: `die Möbel=mobilya (çoğul); die Terrasse=teras; das Treppenhaus=apartman merdiveni; das Dachgeschoss=çatı katı; die Heizkosten=ısıtma gideri; der Korridor=koridor; das Regalbrett=raf tahtası; die Fernbedienung=uzaktan kumanda; der Nagel=çivi, tırnak; die Mülltonne=çöp konteyneri; das Waschmittel=deterjan; die Wäsche=çamaşır; der Fleck=leke; reinigen=temizlemek; die Reinigung=temizlik, kuru temizleme; heizen=ısıtmak; das Feuerzeug=çakmak; das Streichholz=kibrit; an sein=açık olmak (alet); aus sein=kapalı olmak (alet); eingerichtet=döşenmiş; eigen=kendi, özel; außen=dışta; innen=içte; das Apartment=stüdyo daire; leise=sessiz, kısık; tun=yapmak; die Ordnung=düzen; die Papiere=belgeler; der Aschenbecher=kül tablası; rufen=çağırmak, seslenmek; klopfen=kapıyı çalmak`,
5: `der Tagesablauf=günlük akış; werktags=iş günlerinde; der Wochentag=haftanın günü; die Sekunde=saniye; nachts=geceleyin; morgens=sabahları; abends=akşamları; mittags=öğlenleri; vormittags=öğleden önceleri; nachmittags=öğleden sonraları; circa=yaklaşık; eilig=acele; faulenzen=tembellik etmek; die Freizeit=boş zaman; spazieren=gezinmek; ausgehen=dışarı çıkmak; der Spaziergang=yürüyüş; wecken=uyandırmak; wach=uyanık; das Volleyball=voleybol; das Tennis=tenis; das Fernsehprogramm=TV programı; der Fan=hayran; das Taschengeld=harçlık; rechtzeitig=vaktinde; spätestens=en geç; jederzeit=her zaman; jedes Mal=her seferinde; zurzeit=şu sıralar; der Test=test; die Disco=disko; die CD=CD; das Fax=faks; kriegen=almak (konuşma dili); basteln=el işi yapmak; dabei=bu sırada, yanında; ansehen=bakmak, izlemek`,
6: `die Nichte=kız yeğen; der Neffe=erkek yeğen; der Schwager=kayınbirader; die Schwägerin=yenge, görümce, baldız; die Schwiegermutter=kayınvalide; der Schwiegervater=kayınpeder; die Schwiegereltern=kayınvalide ve kayınpeder; das Ehepaar=evli çift; die Enkelin=kız torun; das Haustier=evcil hayvan; das Parfüm=parfüm; die Kosmetik=kozmetik; sich schminken=makyaj yapmak; sich rasieren=tıraş olmak; der Strumpf=çorap; das Kostüm=kostüm, tayyör; der Schirm=şemsiye; das Taschentuch=mendil; die Handtasche=el çantası; hellblau=açık mavi; dunkelblau=lacivert; golden=altın rengi; silbern=gümüş rengi; das Geschlecht=cinsiyet; siezen=siz diye hitap etmek; duzen=sen diye hitap etmek; getrennt leben=ayrı yaşamak; der Blick=bakış, manzara; tot=ölü; der Ehepartner=eş; die Creme=krem; ihm=ona (erkek); ihn=onu (erkek)`,
7: `die Pille=hap; das Schmerzmittel=ağrı kesici; die Lippe=dudak; der Muskel=kas; der Nerv=sinir; das Handgelenk=el bileği; die Klinik=klinik; der Krankenpfleger=hasta bakıcı, hemşire (erkek); der Pfleger=bakıcı; pflegen=bakmak; die Operation=ameliyat; operieren=ameliyat etmek; die Infektion=enfeksiyon; das Virus=virüs; das Vitamin=vitamin; die Therapie=terapi; die Diät=diyet; der Raucher=sigara içen; der Nichtraucher=sigara içmeyen; die Zigarette=sigara; sich erkälten=üşütmek; sich erholen=dinlenmek, iyileşmek; die Erholung=dinlenme; sich wohlfühlen=kendini iyi hissetmek; blind=görme engelli; taub=işitme engelli; stumm=konuşma engelli; die Drogerie=kozmetik marketi; ärztlich=tıbbi; leiden=acı çekmek; brechen=kırmak; sich bewegen=hareket etmek; stechen=batmak, sokmak; die Sucht=bağımlılık; süchtig=bağımlı; spüren=hissetmek; sich verbrennen=yanmak`,
8: `der Anrufbeantworter=telesekreter; beantworten=yanıtlamak; die Durchsage=anons; die Ansage=anons (telefon); herunterfahren=kapatmak (bilgisayar); hochladen=yüklemek; anklicken=tıklamak; der Link=bağlantı; der Blog=blog; chatten=sohbet etmek (internette); der Laptop=dizüstü bilgisayar; der Rechner=bilgisayar; die Festplatte=sabit disk; das Laufwerk=sürücü; das Netz=ağ; der Kuli=tükenmez kalem; das Kuvert=zarf; auflegen=(telefonu) kapatmak; sich melden=haber vermek; mitteilen=bildirmek; die Mitteilung=bildiri; die Nachfrage=soru, talep; die Ahnung=fikir, bilgi; vorhin=demin; neulich=geçenlerde; kürzlich=yakın zamanda; soeben=az önce; nirgends=hiçbir yerde; irgendwo=bir yerde; irgendjemand=herhangi biri; irgendetwas=herhangi bir şey; die Aussage=ifade; der Kontakt=iletişim, temas; online=çevrim içi; die Homepage=ana sayfa; kontrollieren=kontrol etmek; nennen=adlandırmak, söylemek; senden=göndermek; installieren=yüklemek (program); beenden=bitirmek; ändern=değiştirmek; aussprechen=telaffuz etmek; abschließen=kilitlemek, tamamlamak`,
9: `der Ausflug=gezi, günübirlik gezi; die Ferien=tatil (okul); der Abflug=kalkış (uçak); die Landung=iniş; abfliegen=havalanmak; die Halbinsel=yarımada; das Gebirge=sıradağlar; die Landschaft=manzara, doğa; die Rundfahrt=tur; die Führung=rehberli tur; die Pension=pansiyon, emeklilik; das Hallenbad=kapalı havuz; das Surfen=sörf; tauchen=dalmak; baden=yüzmek, banyo yapmak; der Reisepass=pasaport; die Reisegruppe=tur grubu; verreisen=seyahate çıkmak; die Hitze=aşırı sıcak; die Kälte=soğuk (isim); hageln=dolu yağmak; der Hagel=dolu; neblig=sisli; stürmisch=fırtınalı; der Blitz=şimşek; der Donner=gök gürültüsü; der Ozean=okyanus; der Kontinent=kıta; der Speisewagen=yemek vagonu; der Zuschlag=ek ücret; verbringen=(zaman) geçirmek; aufregend=heyecan verici; kulturell=kültürel; transportieren=taşımak; geschehen=olmak, meydana gelmek; stürzen=düşmek; blasen=üflemek; zelten=çadırda kalmak; wegfahren=gitmek (araçla)`,
10: `die Dienstleistung=hizmet; das Callcenter=çağrı merkezi; der Hausmann=ev erkeği; der Programmierer=programcı; der Bäckermeister=fırın ustası; der Fotograf=fotoğrafçı; der Musiker=müzisyen; der Unternehmer=girişimci; der Sekretär=sekreter (erkek); der Altenpfleger=yaşlı bakıcısı; tätig=çalışan, görevli; die Tätigkeit=faaliyet, iş; halbtags=yarım gün; ganztags=tam gün; der Schichtdienst=vardiyalı çalışma; die Karriere=kariyer; die Leistung=performans; sich konzentrieren=odaklanmak; verpflichtet=yükümlü; arbeitslos werden=işsiz kalmak; nützlich=yararlı; nutzen=kullanmak; nützen=işe yaramak; bearbeiten=işlemek, ele almak; sich anstrengen=çaba göstermek; die Schwierigkeit=zorluk; klappen=yolunda gitmek; vertreten=yerine bakmak, temsil etmek; die Vertretung=vekillik; verwenden=kullanmak; gebrauchen=kullanmak; reichen=yetmek, uzatmak`,
11: `der Gegenstand=eşya, nesne; das Ding=şey; die Sache=şey, mesele; das Loch=delik; die Schachtel=kutu; der Sack=çuval; die Mappe=dosya, klasör; oben links=sol üstte; nebenan=bitişikte; rein=içeri; raus=dışarı; rauf=yukarı; runter=aşağı; heraus=dışarı (buraya); herein=içeri (buraya); hinten links=arkada solda; quer=çapraz; schief=eğri; gerade hängen=düz asılı durmak; senkrecht=dikey; waagerecht=yatay; das Magazin=dergi; der Fotoapparat=fotoğraf makinesi; schütteln=sallamak; festhalten=sıkı tutmak; fassen=tutmak, kavramak; ordnen=düzenlemek; drehen=çevirmek; biegen=bükmek, dönmek; stoßen=çarpmak, itmek; entfernen=çıkarmak, uzaklaştırmak; übrig=artan, kalan; der Bogen=yay, kâğıt tabakası; behalten=alıkoymak, saklamak`,
12: `ärgerlich=sinir bozucu; ängstlich=korkak, endişeli; fröhlich=neşeli; erleichtert=rahatlamış; gestresst=stresli; gespannt=merakla bekleyen; begeistert=heyecanlı, hayran; sympathisch=sempatik; unsympathisch=antipatik; hassen=nefret etmek; der Hass=nefret; der Spaß=eğlence; Spaß machen=eğlenceli olmak; das Mitleid=acıma; die Enttäuschung=hayal kırıklığı; der Ärger=sıkıntı, öfke; gleichgültig=umursamaz; sich ärgern über=bir şeye kızmak; sich freuen für=biri adına sevinmek; schade=yazık; blöd=aptalca, kötü; echt=gerçek, gerçekten; super=harika; prima=çok iyi; klasse=harika; ach so=ha, anladım; doch=aksine, tabii ki; na klar=elbette; deprimiert=morali bozuk; das Verständnis=anlayış; sonst=yoksa, başka; lächeln=gülümsemek; schweigen=susmak; schimpfen=azarlamak; klagen=yakınmak, dava açmak; beleidigen=hakaret etmek; reagieren=tepki vermek; die Reaktion=tepki; sich weigern=reddetmek; zögern=duraksamak; sich schämen=utanmak`,
13: `das Verkehrsmittel=ulaşım aracı; der Motorroller=skuter; das Mofa=moped; die Geschwindigkeitsbeschränkung=hız sınırı; das Tempo=tempo, hız; der Rekord=rekor; das Viertelfinale=çeyrek final; der Sportler=sporcu; die Sportart=spor dalı; das Basketball=basketbol; das Skifahren=kayak; der Ski=kayak (takımı); die Gymnastik=jimnastik; das Fitnesstraining=kondisyon çalışması; die Meisterschaft=şampiyona; der Profi=profesyonel; das Talent=yetenek; häufig=sık; gering=az, düşük; mittel=orta; riesig=dev gibi; winzig=minicik; enorm=muazzam; relativ=nispeten; völlig=tamamen; gleichzeitig=aynı anda; anders=farklı; genauso=aynı şekilde; umso besser=daha da iyi; am schönsten=en güzel; teurer=daha pahalı; messen=ölçmek; schlagen=vurmak, yenmek; treten=basmak, tekmelemek; brennen=yanmak; schalten=vites değiştirmek, açıp kapamak; tatsächlich=gerçekten; garantieren=garanti etmek`,
14: `der Trainingsanzug=eşofman; die Kapuze=kapüşon; das Leinen=keten; der Faden=iplik; nähen=dikmek; die Nadel=iğne; die Halskette=kolye; kräftig=güçlü, yapılı; mollig=balık etli; rothaarig=kızıl saçlı; lockig=kıvırcık; kahl=kel; auffallen=göze çarpmak; auffällig=dikkat çekici; unauffällig=göze çarpmayan; die Ähnlichkeit=benzerlik; verkleidet=kılık değiştirmiş; sparsam=tutumlu; charmant=çekici; zurückhaltend=çekingen, mesafeli; unternehmungslustig=girişken, gezmeyi seven; sensibel=hassas; romantisch=romantik; das Aussehen=görünüş; sich umziehen=üstünü değiştirmek; ruhelos=huzursuz; kreativ=yaratıcı; üblich=alışılmış; individuell=bireysel; das Gold=altın; das Silber=gümüş; zeichnen=çizmek; schätzen=değer vermek, tahmin etmek; unterscheiden=ayırt etmek; der Stil=stil; klingen=kulağa gelmek; stinken=kötü kokmak`,
15: `die Taufe=vaftiz; der Muttertag=Anneler Günü; der Karneval=karnaval; der Weihnachtsmann=Noel Baba; der Weihnachtsbaum=Noel ağacı; das Osterei=Paskalya yumurtası; der Ramadan=ramazan; das Zuckerfest=Ramazan Bayramı; das Opferfest=Kurban Bayramı; gratulieren zu=bir şey için kutlamak; anrufen lassen=arattırmak; die Puppe=oyuncak bebek; als Kind=çocukken; die Schulzeit=okul yılları; sterben an=bir şeyden ölmek; das Grab=mezar; der Friedhof=mezarlık; die Beerdigung=cenaze; Heimweh haben=memleket özlemi çekmek; das Heimweh=memleket özlemi; der Jugendfreund=gençlik arkadaşı; sich vertragen=geçinmek, barışmak; die Verlobung=nişan; der Bräutigam=damat; die Braut=gelin; die Flitterwochen=balayı; stammen aus=-den gelmek; sich einigen=anlaşmak; das Ritual=ritüel; vorkommen=olmak, rastlanmak; aufwecken=uyandırmak; schlafen gehen=yatmaya gitmek; sich vorbereiten=hazırlanmak`,
16: `die Personalien=kimlik bilgileri; das Konsulat=konsolosluk; die Botschaft=büyükelçilik, mesaj; das Standesamt=nikâh dairesi; das Finanzamt=vergi dairesi; das Arbeitsamt=iş bulma kurumu; die Verwaltung=idare; die Urkunde=belge, sertifika; vorlegen=ibraz etmek; eintragen=kaydetmek, yazmak; die Mahnung=ihtar, ödeme hatırlatması; versichern=sigortalamak, temin etmek; versichert=sigortalı; die Vermietung=kiralama; die Müllabfuhr=çöp toplama; das Umzugsunternehmen=nakliyat firması; der Bauernhof=çiftlik; die Hütte=kulübe; der Innenhof=iç avlu; die Siedlung=site, yerleşim; städtisch=belediyeye ait, kentsel; ländlich=kırsal; die Hauptstadt=başkent; die Metropole=metropol; existieren=var olmak; ständig=sürekli; hinweisen auf=dikkat çekmek; gelten=geçerli olmak; regeln=düzenlemek, halletmek; die Regelung=düzenleme; zustellen=teslim etmek`,
17: `der Betrag=tutar; die Summe=toplam; die Ermäßigung=indirim; pleite=iflas etmiş, parasız; der Handel=ticaret; handeln=davranmak, pazarlık etmek; der Export=ihracat; der Import=ithalat; die Konkurrenz=rekabet; die Krise=kriz; der Luxus=lüks; erben=miras almak; stiften=bağışlamak; die Gelegenheit=fırsat; die Vorstellungskraft=hayal gücü; die Fantasie=hayal gücü; wahnsinnig=çılgınca; normalerweise=normalde; notfalls=gerekirse; angenommen=diyelim ki; meinetwegen=bana kalırsa, benim için fark etmez; der Tausch=takas; tauschen=değiş tokuş etmek; konsumieren=tüketmek; ausreichen=yetmek; anwenden=uygulamak; sich entschließen=karar vermek; der Entschluss=karar; auszahlen=ödemek (para çıkışı); zwingen=zorlamak`,
18: `die Umweltverschmutzung=çevre kirliliği; die Abgase=egzoz gazları; das Treibhausgas=sera gazı; der Kunststoff=plastik; die Verpackung=ambalaj; verpacken=paketlemek; die Pfandflasche=depozitolu şişe; das Heizöl=kalorifer yakıtı; die Wärme=ısı; schädlich=zararlı; das Gift=zehir; pflanzen=dikmek (bitki); wachsen=büyümek; die Wüste=çöl; der Wolf=kurt; der Schmetterling=kelebek; die Schlange=yılan, kuyruk; der Löwe=aslan; der Elefant=fil; der Affe=maymun; das Schwein=domuz; die Ziege=keçi; das Insekt=böcek; der Tierpark=hayvanat bahçesi; der Zoo=hayvanat bahçesi; aussterben=soyu tükenmek; die Industrie=sanayi; die Fabrikhalle=fabrika binası; der Hersteller=üretici; das Werk=fabrika, eser; die Baugenehmigung=inşaat ruhsatı; der Lift=asansör; steil=dik; die Leiter=merdiven (taşınır); der Aufwand=emek, masraf; verbrennen=yakmak; umweltschonend=çevreyi koruyan; die Methode=yöntem; vernichten=yok etmek; die Lücke=boşluk`,
19: `die Oper=opera; das Ballett=bale; die Galerie=galeri; das Festival=festival; das Studio=stüdyo; die Serie=dizi; der Sender=kanal, gönderici; das Medium=medya aracı; die Medien=medya; der Reporter=muhabir; die Reportage=röportaj, haber; die Meldung=haber; die Umfrage=anket; das Quiz=bilgi yarışması; die Szene=sahne; der Star=yıldız (kişi); die Unterhaltung=eğlence, sohbet; die Literatur=edebiyat; der Leser=okur; das Lexikon=ansiklopedi, sözlük; das Abonnement=abonelik; die Überschrift=başlık; unterstreichen=altını çizmek; markieren=işaretlemek; die Flöte=flüt; die Trommel=davul; der Chor=koro; ursprünglich=aslen; einst=bir zamanlar; mittlerweile=bu arada, artık; längst=çoktan; die Tatsache=gerçek, olgu; übertragen=aktarmak, yayınlamak; folgend=aşağıdaki; der Beleg=belge, dayanak; vorlesen=yüksek sesle okumak; nachschlagen=sözlüğe bakmak`,
20: `das Komitee=komite; die Organisation=kuruluş; die Gewerkschaft=sendika; der Streik=grev; streiken=grev yapmak; der Appell=çağrı; der Vortrag=sunum, konferans; einen Vortrag halten=sunum yapmak; die Präsentation=sunum; präsentieren=sunmak; verteilen=dağıtmak; sammeln=toplamak; das Jugendzentrum=gençlik merkezi; fördern=desteklemek; die Förderung=destek; interkulturell=kültürlerarası; die Migration=göç; gemeinsam haben=ortak yanı olmak; das Gegenteil=tersi; erwarten=beklemek; die Erwartung=beklenti; der Zeitplan=zaman planı; die Konferenz=konferans; verpflegen=yemek sağlamak; indem=-erek; unternehmen=yapmak, girişmek; sich zusammensetzen=bir araya gelmek`,
21: `das Empfangszimmer=kabul odası; die Verbindung=bağlantı; verbinden=bağlamak; falsch verbunden=yanlış numara; die Leitung=hat, yönetim; die Zentrale=merkez, santral; der Ansprechpartner=ilgili kişi; dankbar=minnettar; umtauschen gegen=ile değiştirmek; der Umtausch=değişim; klären=açıklığa kavuşturmak; sich beziehen auf=atıfta bulunmak; vergeblich=boşuna; die Verzeihung=af, özür; um Verzeihung bitten=özür dilemek; die Störung=arıza, rahatsızlık; unterbrechen=kesmek, bölmek; übertreiben=abartmak; überreden=ikna etmek; raten=öğüt vermek, tahmin etmek; irren=yanılmak; der Irrtum=yanılgı; verwechseln=karıştırmak; festnehmen=gözaltına almak; die Kriminalpolizei=cinayet/suç polisi; merkwürdig=tuhaf; heimlich=gizlice; weshalb=neden; nachsehen=bakıp kontrol etmek; sich auskennen=iyi bilmek`,
22: `das Referat=sunum, ödev; das Semester=dönem (üniversite); das Seminar=seminer; die Vorlesung=ders (üniversite); der Professor=profesör; die Klassenarbeit=yazılı sınav; die Nachhilfe=özel ders; das Schulfach=ders; die Mathematik=matematik; die Biologie=biyoloji; die Chemie=kimya; die Physik=fizik; die Geografie=coğrafya; die Fortbildung=mesleki eğitim; die Lehrstelle=çıraklık yeri; der Lehrling=çırak; die Theorie=teori; theoretisch=teorik; die Übung=alıştırma; korrigieren=düzeltmek; der Kursleiter=kurs yöneticisi; die Fremdsprache=yabancı dil; fließend=akıcı; das Parlament=parlamento; die Verfassung=anayasa; die Koalition=koalisyon; dennoch=yine de; daher=bu yüzden; darum=bu yüzden; zwar=gerçi; folglich=sonuç olarak; hervorheben=vurgulamak; voraussetzen=şart koşmak; die Grafik=grafik; die Tabelle=tablo`,
23: `die Rückfahrt=dönüş yolculuğu; die Realität=gerçeklik; das Vergnügen=zevk, eğlence; das Unglück=felaket; lösen=çözmek; die Tat=eylem, suç; schuld sein=suçlu olmak; verurteilen=mahkûm etmek; die Gewalt=şiddet; der Kampf=mücadele; genießen=tadını çıkarmak; loben=övmek; das Lob=övgü; das Kompliment=iltifat; nachdenklich=düşünceli; sowieso=zaten; übrigens=bu arada; jedenfalls=her halükârda; immerhin=en azından; von nun an=bundan sonra; zum Schluss=son olarak; insgesamt gesehen=genel olarak bakınca; zurückblicken=geriye bakmak; sich bedanken bei=birine teşekkür etmek; wahr werden=gerçekleşmek`
};
/* yeni dilbilgisi konuları: [anahtar, seviye, bölüm] ve erklaer.js biçiminde kartlar */
const GO_KONU = [['nul', 'A1', 1], ['ind1', 'A1', 7], ['dem', 'A1', 6], ['dat1', 'A1', 5], ['wob', 'A1', 7], ['num', 'A1', 2], ['aus', 'A1', 0], ['satz', 'A2', 10], ['hkon', 'A2', 12], ['ind2', 'A2', 11], ['las', 'A2', 15], ['hin', 'A2', 11], ['part', 'A2', 13], ['nst', 'A2', 12], ['wel', 'A2', 14], ['plq', 'B1', 23], ['tem', 'B1', 23], ['kau', 'B1', 22], ['gpr', 'B1', 18], ['nde', 'B1', 16], ['rpr', 'B1', 16], ['pad', 'B1', 19], ['pam', 'B1', 18], ['ifo', 'B1', 20], ['es', 'B1', 17], ['nom', 'B1', 22], ['brl', 'B1', 20]];
const GO_KONU_TXT = `@ nul|Artikel ne zaman kullanılmaz?
= Meslek, malzeme, ülke ve genel olarak söz edilen şeylerde artikel düşer.
- Meslek ve uyruk: Ich bin Lehrer. Araya sıfat girerse artikel gelir: Ich bin ein guter Lehrer.
- Miktarı belirsiz yiyecek ve malzeme: Ich trinke Kaffee. Wir brauchen Brot.
- Çoğul ve belirsiz: Das sind Bücher. ein kelimesinin çoğulu yoktur.
- Şehir ve ülkelerin çoğu: Ich komme aus Italien. Ama die Türkei, die Schweiz, der Iran, die USA artikellidir.
+ Er ist Arzt. = O doktor.
+ Hast du Geld? = Paran var mı?
! Türkçede "bir" demiyorsan Almancada da çoğu kez ein gelmez: "Kahve içiyorum" → Ich trinke Kaffee.
@ ind1|man, etwas, nichts, alles, viel
= man "insan, herkes" demektir. Türkçedeki "burada sigara içilmez" gibi cümleler man ile kurulur.
| Kelime | Anlam | Örnek
| man | insan, -ilir | Hier darf man parken.
| etwas | bir şey | Möchten Sie etwas trinken?
| nichts | hiçbir şey | Ich verstehe nichts.
| alles | her şey | Ist alles in Ordnung?
| viel / wenig | çok / az | Ich habe wenig Zeit.
- man ile fiil er/sie biçimindedir: man kann, man geht. Küçük harfle yazılır, der Mann ile karışmasın.
- nichts cümleyi kendisi olumsuz yapar, yanına nicht gelmez.
+ Wie schreibt man das? = Bu nasıl yazılır?
@ dem|dieser, welcher: bu, hangi
= Uçları der, die, das gibi değişir: der → dieser, die → diese, das → dieses.
| | der | die | das | çoğul
| Özne | dieser | diese | dieses | diese
| Nesne (Akk.) | diesen | diese | dieses | diese
| Dativ | diesem | dieser | diesem | diesen
- welcher aynı uçları alır: Welcher Bus? Welche Straße? Welches Haus?
- Konuşurken isim söylenmeden der, die, das "bu, şu" yerine geçer: Der ist schön!
+ Welchen Mantel nimmst du? Diesen hier. = Hangi paltoyu alıyorsun? Şunu.
@ dat1|İlk Dativ kalıpları: mir, dir, Ihnen
= A1 sınavında birkaç fiil hep Dativ ile gelir: helfen, danken, gefallen, gehören, schmecken, wehtun.
| ich | du | er / es | sie | wir | ihr | sie / Sie
| mir | dir | ihm | ihr | uns | euch | ihnen / Ihnen
- Türkçede "bana, sana" dediğin yer çoğu kez Dativdir. Şaşırtan ikisi: gefallen (hoşuma gitmek) ve helfen (yardım etmek).
+ Das Bild gefällt mir. = Resim hoşuma gidiyor.
+ Gehört Ihnen der Koffer? = Bavul size mi ait?
+ Mir geht es gut. = İyiyim.
@ wob|Kelime yapımı: -er, -in, -ung, un-, -los
= Sonekler hem anlamı hem artikeli ele verir.
| Ek | Ne yapar? | Örnek
| -er | işi yapan (der) | fahren → der Fahrer
| -in | kadın (die) | der Lehrer → die Lehrerin
| -ung | fiilden isim (die) | wohnen → die Wohnung
| -heit, -keit | sıfattan isim (die) | krank → die Krankheit
| -chen | küçültme (das) | die Katze → das Kätzchen
| un- | olumsuz | freundlich → unfreundlich
| -los | -siz | arbeitslos, kostenlos
| -bar | -ilebilir | essbar, bezahlbar
- Fiil büyük harfle yazılınca das alır: das Essen, das Schwimmen.
- Birleşik isimde artikeli son parça belirler: die Haustür (das Haus + die Tür).
@ num|Sayı, tarih, fiyat, saat okuma
= 21'den 99'a kadar önce birler, sonra onlar okunur: 47 = siebenundvierzig.
| Yazılış | Okunuş
| 2,50 € | zwei Euro fünfzig
| 1998 (yıl) | neunzehnhundertachtundneunzig
| 2026 (yıl) | zweitausendsechsundzwanzig
| 3. Mai | der dritte Mai
| am 21.6. | am einundzwanzigsten Juni
| 14:30 | vierzehn Uhr dreißig, halb drei
- Sıra sayıları: 19'a kadar -te, 20'den sonra -ste. Düzensizler: erste, dritte, siebte, achte.
- halb drei iki buçuktur, üç buçuk değil.
+ Ich bin am dritten Mai geboren. = 3 Mayıs'ta doğdum.
@ aus|Alfabe, okunuş ve vurgu
= Almanca büyük ölçüde yazıldığı gibi okunur, birkaç harf grubu dışında.
| Yazı | Okunuş | Örnek
| ei | ay | mein, zwei
| ie | uzun i | sieben, viel
| eu, äu | oy | neun, Häuser
| sch | ş | Schule
| sp, st (başta) | şp, şt | sprechen, Straße
| z | ts | Zeit, zehn
| w | v | Wasser
| v | f | Vater, viel
| ch | ince ya da gırtlaktan h | ich, Nacht
- Harfler: ä (a-Umlaut), ß (Eszett), j (yot), y (üpsilon), w (we), v (fau).
- Vurgu çoğu kez ilk hecededir. be-, ge-, er-, ver- ön ekleri vurgu almaz: verstehen.
! Sınavda adını harf harf söylemen istenir. Kendi adını birkaç kez söyleyerek çalış.
@ satz|Cümle içinde sıralama: zaman, sebep, tarz, yer
= Fiilden sonra bilgiler genellikle şu sırayla gelir: ne zaman, neden, nasıl, nerede.
| Ne zaman? | Neden? | Nasıl? | Nerede / nereye?
| heute | wegen des Regens | mit dem Bus | in die Stadt
- İki nesne varsa önce kişi (Dativ), sonra şey (Akkusativ): Ich gebe dem Mann das Buch.
- Şey zamir olursa öne geçer: Ich gebe es dem Mann. Ich gebe es ihm.
+ Ich fahre morgen mit dem Zug nach Berlin. = Yarın trenle Berlin'e gidiyorum.
@ hkon|und, aber, denn, sondern ve deshalb, dann, sonst
= İki grup vardır. Birincisi sırayı bozmaz, ikincisinden sonra hemen fiil gelir.
| Sıra değişmez | und, aber, oder, denn, sondern
| Hemen fiil gelir | deshalb, dann, danach, sonst, trotzdem, außerdem
- denn ile weil aynı anlamdadır ama denn sırayı bozmaz: … , denn ich bin müde. / … , weil ich müde bin.
- sondern yalnız olumsuzdan sonra gelir: nicht heute, sondern morgen.
+ Beeil dich, sonst kommen wir zu spät! = Acele et, yoksa geç kalırız!
+ Ich bin krank, deshalb bleibe ich zu Hause. = Hastayım, bu yüzden evde kalıyorum.
@ ind2|jemand, niemand, einer, keiner, welche
= İsim söylemeden "biri, hiçbiri, birkaç tane" demek için kullanılır.
| | der | die | das | çoğul
| var | einer | eine | eins | welche
| yok | keiner | keine | keins | keine
- Akkusativ yalnız erilde değişir: Ich habe einen. / Ich habe keinen.
- Kişi için: jemand (biri), niemand (hiç kimse). Konuşurken eksiz de söylenir.
- irgend- belirsizliği artırır: irgendwo, irgendwann, irgendjemand.
+ Hast du einen Stift? Ja, ich habe einen. = Kalemin var mı? Evet, bir tane var.
+ Sind noch Äpfel da? Ja, hier sind welche. = Elma kaldı mı? Evet, burada birkaç tane var.
@ las|lassen: yaptırmak, bırakmak, izin vermek
= lassen yanına yalın fiil alır, zu almaz. En çok "başkasına yaptırmak" için kullanılır.
- Yaptırmak: Ich lasse mein Auto reparieren.
- İzin vermek: Meine Eltern lassen mich allein reisen.
- Bırakmak: Ich lasse den Schlüssel zu Hause.
- Öneri: Lass uns gehen! (Hadi gidelim!)
| ich | du | er | wir | ihr
| lasse | lässt | lässt | lassen | lasst
- Geçmiş: Ich habe das Auto reparieren lassen. İki mastar yan yana kalır, gelassen denmez.
+ Er lässt sich die Haare schneiden. = Saçını kestiriyor.
@ hin|hin ve her, rein ve raus, oben ve nach oben
= her konuşana doğru, hin konuşandan uzağa: Komm her! Geh hin!
| Nerede? | Nereye? | Konuşma dilinde
| drinnen, draußen | hinein, hinaus | rein, raus
| oben, unten | nach oben, nach unten | rauf, runter
| hier, dort | hierher, dorthin | her, hin
- Soruda ayrılabilir: Wohin gehst du? = Wo gehst du hin?
+ Ich bin oben. Komm rauf! = Ben yukarıdayım. Yukarı gel!
@ part|doch, mal, ja, denn: küçük kelimeler
= Bu kelimeler anlamı değil tonu değiştirir. Çoğu Türkçeye tek kelimeyle çevrilmez.
| Kelime | Etkisi | Örnek
| mal | ricayı yumuşatır | Komm mal her!
| doch | ısrar, "hadi ama" | Setz dich doch!
| ja | ikimizin bildiği bir şey | Du weißt ja, …
| denn | soruya ilgi katar | Wie heißt du denn?
| eigentlich | aslında | Was machst du eigentlich hier?
- doch ayrıca olumsuz soruya "hayır, tersine evet" demektir: Kommst du nicht? Doch!
! Olumsuz soruya ja demek yanlış anlaşılır. Karşı çıkıyorsan doch kullan.
@ nst|nicht nereye konur?
= Bütün cümleyi olumsuz yapıyorsa sona yakın durur ama ikinci fiil parçasının, sıfatın ve yerin önünde kalır.
- Fiilden sonra başka bir şey yoksa en sonda: Ich arbeite heute nicht.
- İkinci parçadan önce: Ich kann nicht kommen. Ich habe ihn nicht gesehen.
- Sıfat ve yerden önce: Das ist nicht teuer. Ich wohne nicht in Berlin.
- Tek bir şeyi olumsuz yapıyorsa onun hemen önünde: Nicht ich, sondern Lena war da.
- noch nicht henüz değil, nicht mehr artık değil.
+ Ich wohne nicht mehr in Köln. = Artık Köln'de oturmuyorum.
@ wel|welcher mi, was für ein mi?
= welcher belli seçenekler arasından sorar, was für ein türünü sorar.
| Soru | Beklenen cevap
| Welches Auto nimmst du? | Das rote.
| Was für ein Auto suchst du? | Ein kleines, billiges.
- was für ein içindeki ein cümledeki göreve göre değişir: Was für einen Mantel möchtest du?
- Çoğulda ein düşer: Was für Filme magst du?
+ Was für Musik hörst du gern? = Ne tür müzik dinlemeyi seversin?
@ plq|Plusquamperfekt: daha önce olmuş olan
= Geçmişte iki olaydan önce olanı anlatır. Türkçedeki "-mişti" gibidir.
- Kuruluş: hatte ya da war + Partizip II. Perfekt sein alıyorsa war gelir.
- En çok nachdem ile kullanılır: Nachdem er gegessen hatte, ging er weg.
| ich hatte gegessen | ich war gegangen
| wir hatten gesehen | wir waren gefahren
+ Der Zug war schon abgefahren, als ich ankam. = Ben vardığımda tren kalkmıştı.
@ tem|Zaman bağlaçları: bevor, nachdem, während, bis, seit, sobald
= Hepsi yan cümle kurar, çekimli fiil sona gider.
| Bağlaç | Anlam | Örnek
| bevor | -meden önce | Bevor ich gehe, …
| nachdem | -dikten sonra | Nachdem ich gegessen hatte, …
| während | -irken | Während du schläfst, …
| bis | -ene kadar | Warte, bis ich komme!
| seit, seitdem | -eli beri | Seit ich hier wohne, …
| sobald | -er -mez | Sobald ich Zeit habe, …
| solange | -dığı sürece | Solange es regnet, …
- vor, nach, während isimle gelen edatlardır: vor dem Essen, nach dem Essen, während des Essens.
@ kau|Sebep ve sonuç: da, weil, wegen, sodass
= Aynı sebebi dört yolla anlatabilirsin. Sınavda çeşitlilik puan getirir.
| Yapı | Örnek
| weil / da + fiil sonda | Da es regnet, bleibe ich hier.
| denn + normal sıra | …, denn es regnet.
| wegen + Genitiv | Wegen des Regens bleibe ich hier.
| deshalb, darum, daher + fiil | Es regnet, daher bleibe ich hier.
- Sonuç: sodass (öyle ki) ve so … dass: Es war so kalt, dass wir gingen.
- da genellikle cümle başında ve yazıda kullanılır.
@ gpr|Genitiv isteyen edatlar: wegen, trotz, während
= wegen (yüzünden), trotz (-e rağmen), während (sırasında), statt (yerine), innerhalb, außerhalb.
| der / das | die / çoğul
| wegen des Wetters | trotz der Kälte
| während eines Kurses | wegen meiner Kinder
- der ve das isimleri -s ya da -es alır: des Regens, des Tages.
- Konuşurken wegen dem Wetter de duyarsın, sınavda Genitiv yaz.
+ Trotz des Regens gehen wir spazieren. = Yağmura rağmen yürüyüşe çıkıyoruz.
@ nde|n-Deklination: den Herrn, dem Studenten
= Bazı eril isimler özne dışında her yerde -n ya da -en alır.
| Özne | Akkusativ | Dativ
| der Herr | den Herrn | dem Herrn
| der Student | den Studenten | dem Studenten
| der Kollege | den Kollegen | dem Kollegen
| der Nachbar | den Nachbarn | dem Nachbarn
- Hangileri? -e ile biten eril kişi ve hayvanlar (Kunde, Junge, Löwe) ve -ent, -ant, -ist ile bitenler (Patient, Tourist).
- der Name da böyledir: Wie ist Ihr Name? Ich kenne den Namen.
+ Kennen Sie Herrn Weber? = Weber Bey'i tanıyor musunuz?
@ rpr|İlgi cümlesinde edat, wo ve was
= Edat ilgi zamirinin önüne geçer: die Frau, mit der ich spreche.
- Zamirin hâlini edat belirler: mit → Dativ, für → Akkusativ.
- Yer için wo: die Stadt, in der ich wohne = die Stadt, wo ich wohne.
- alles, etwas, nichts, das sonrası was: Alles, was du sagst, ist wahr.
+ Das ist der Freund, auf den ich warte. = Beklediğim arkadaş bu.
+ Der Kurs, für den ich mich interessiere, ist voll. = İlgilendiğim kurs dolu.
@ pad|Sıfat olarak Partizip: das gekochte Ei
= Partizip I (-end) o anda yapanı, Partizip II yapılıp bitmişi anlatır. İkisi de sıfat eki alır.
| Yapı | Örnek | Anlam
| Partizip I | das spielende Kind | oynayan çocuk
| Partizip II | das gekochte Ei | haşlanmış yumurta
- Partizip I kurmak kolaydır: mastar + d: lachen → lachend.
- Uzun hâli ilgi cümlesidir: das Kind, das spielt.
+ Der gestohlene Koffer war im Büro. = Çalınan bavul ofisteydi.
@ pam|Passiv ile modal fiil ve Passiv yerine man
= Modal + Partizip II + werden: Das muss repariert werden.
| Zaman | Örnek
| Şimdi | Der Müll muss getrennt werden.
| Geçmiş | Der Müll musste getrennt werden.
- Yapanı söylemek için von + Dativ: von der Polizei.
- Aynı şey daha kolay: man muss den Müll trennen. sich lassen: Das lässt sich reparieren.
+ Hier darf nicht geraucht werden. = Burada sigara içilmez.
@ ifo|ohne zu, statt zu, indem, je … desto
= Cümleleri kısaca bağlamanın yolları. B1 yazma bölümünde işe yarar.
| Yapı | Anlam | Örnek
| ohne … zu | -meden | Er ging, ohne zu grüßen.
| statt … zu | -mek yerine | Statt zu lernen, schläft er.
| indem | -erek | Ich lerne, indem ich spiele.
| je … desto | ne kadar … o kadar | Je mehr ich übe, desto besser werde ich.
- je kısmında fiil sonda, desto kısmında fiil hemen sıfattan sonra gelir.
- Ayrılan fiilde zu araya girer: aufzustehen, anzurufen.
@ es|es kelimesinin işleri
= es bazen nötr bir ismin yerini tutar, bazen yalnızca boş özneyi doldurur.
- İsim yerine: Das Buch ist gut. Ich lese es.
- Hava ve saat: Es regnet. Es ist drei Uhr.
- Kalıplar: Es gibt …, Es geht um …, Es tut mir leid, Es ist wichtig, dass …
- Arkadan gelen cümleyi haber verir: Es freut mich, dass du kommst. Sıra değişince düşer: Dass du kommst, freut mich.
! es gibt hep Akkusativ ister: Es gibt einen Park.
@ nom|Sıfattan isim: der Deutsche, etwas Neues
= Sıfat büyük harfle isim olur ama sıfat eklerini almaya devam eder.
| der | ein | çoğul
| der Bekannte | ein Bekannter | die Bekannten
| der Deutsche | ein Deutscher | Deutsche
- Kadın için: die Bekannte, eine Bekannte.
- etwas, nichts, viel, wenig sonrası nötr ve -es: etwas Neues, nichts Wichtiges. alles sonrası -e: alles Gute.
+ Ein Verwandter von mir wohnt in Wien. = Bir akrabam Viyana'da oturuyor.
@ brl|brauchen … zu, sein … zu, haben … zu
= nicht brauchen zu "gerek yok" demektir ve müssen'in olumsuzudur.
- Du brauchst nicht zu kommen. = Gelmen gerekmiyor.
- nicht dürfen ise yasaktır: Du darfst nicht kommen.
- haben … zu görev bildirir: Ich habe noch viel zu tun.
- sein … zu yapılması gerekeni ya da mümkün olanı: Das Formular ist auszufüllen.
- zu istemeyenler: modal fiiller, lassen, sehen, hören, gehen: Ich höre ihn singen.
+ Sie brauchen nur anzurufen. = Aramanız yeterli.`;
/* konu alıştırmaları: soru|doğru|yanlış|yanlış ~ neden */
const GO_TEST = {
nul: `Ich bin ___ Lehrer.|—|der|einen ~ Meslekte artikel yok; Trinkst du ___ Kaffee?|—|eine|die ~ Miktar belirsiz; Sie kommt aus ___ Türkei.|der|—|dem ~ die Türkei artikellidir, aus Dativ ister; Er ist ___ guter Arzt.|ein|—|einen ~ Araya sıfat girdi; Wir wohnen in ___ Italien.|—|der|dem ~ Ülkelerin çoğu artikelsizdir`,
ind1: `Hier darf ___ nicht rauchen.|man|Mann|jemand ~ man = insan, herkes; Ich habe Hunger, ich möchte ___ essen.|etwas|nichts|alles ~ bir şey; Es ist dunkel, ich sehe ___.|nichts|etwas|nicht ~ hiçbir şey; Man ___ hier gut schwimmen.|kann|können|kannst ~ man, er gibi çekilir; Danke, das ist ___. Mehr brauche ich nicht.|alles|man|jemand ~ hepsi bu`,
dem: `___ Bus fährt zum Bahnhof?|Welcher|Welche|Welches ~ der Bus; Ich nehme ___ Mantel.|diesen|dieser|dieses ~ der Mantel, Akkusativ; ___ Haus ist sehr alt.|Dieses|Diese|Dieser ~ das Haus; ___ Schuhe gefallen dir?|Welche|Welcher|Welchen ~ Çoğul; Mit ___ Zug fahre ich immer.|diesem|dieser|diesen ~ mit + Dativ`,
dat1: `Können Sie ___ helfen?|mir|mich|ich ~ helfen + Dativ; Wie geht es ___, Herr Weber?|Ihnen|Sie|Ihr ~ es geht + Dativ, resmî; Das Kleid gefällt ___.|ihr|sie|ihre ~ gefallen + Dativ; Gehört ___ das Fahrrad?|dir|dich|du ~ gehören + Dativ; Die Suppe schmeckt ___ nicht.|ihm|ihn|er ~ schmecken + Dativ; Wir danken ___ für die Hilfe.|euch|ihr|eure ~ danken + Dativ`,
wob: `fahren → der ___|Fahrer|Fahrung|Fahrin ~ -er işi yapandır; ___ Einladung|die|der|das ~ -ung hep die; ___ Mädchen|das|die|der ~ -chen hep das; ohne Arbeit = ___|arbeitslos|unarbeit|arbeitsbar ~ -los = -siz; ___ Haustür (das Haus + die Tür)|die|das|der ~ Son parça belirler; nicht freundlich = ___|unfreundlich|freundlos|freundbar ~ un- olumsuz yapar`,
num: `47 = ___|siebenundvierzig|vierundsiebzig|vierzigsieben ~ Önce birler; halb drei = ___|2:30|3:30|3:15 ~ Üçe yarım saat var; Heute ist der ___ Mai. (3.)|dritte|dreite|drei ~ Düzensiz: dritte; am ___ Juni (21.)|einundzwanzigsten|einundzwanzig|einundzwanzigte ~ 20'den sonra -ste, Dativde -n; 2,50 € = ___|zwei Euro fünfzig|zwei fünfzig Euro|fünfzig zwei Euro ~ Euro araya girer`,
aus: `"ei" in "mein" klingt wie ___|ay|iy|ey ~ ei = ay; "z" in "Zeit" klingt wie ___|ts|z|s ~ z = ts; "v" in "Vater" klingt wie ___|f|v|w ~ v çoğu kez f; "st" in "Straße" klingt wie ___|şt|st|zt ~ Kelime başında şt; "eu" in "neun" klingt wie ___|oy|ew|öy ~ eu = oy`,
satz: `Ich gebe ___.|dem Mann das Buch|das Buch dem Mann hin zu|dem Buch den Mann ~ Önce kişi, sonra şey; Ich fahre ___ nach Köln.|morgen mit dem Zug|mit dem Zug morgen|der Zug morgen ~ Önce zaman, sonra tarz; Hier ist der Brief. Ich gebe ___.|ihn dir|dir ihn|dich ihm ~ Zamir olan şey öne geçer; Wir gehen ___ ins Kino.|heute Abend|zu heute Abend|am heute Abend ~ Zaman yerden önce`,
hkon: `Ich komme nicht, ___ ich bin krank.|denn|weil|deshalb ~ Sıra normal, demek ki denn; Nicht heute, ___ morgen.|sondern|aber|denn ~ Olumsuzdan sonra sondern; Es regnet, deshalb ___ zu Hause.|bleibe ich|ich bleibe|ich bleiben ~ deshalb + fiil; Beeil dich, ___ verpasst du den Bus!|sonst|dann|denn ~ yoksa; Erst essen wir, dann ___ spazieren.|gehen wir|wir gehen|wir gegangen ~ dann + fiil`,
ind2: `Hast du einen Stift? – Ja, ich habe ___.|einen|einer|eins ~ der Stift, Akkusativ; Ist noch Brot da? – Nein, es ist ___ mehr da.|keins|keiner|keinen ~ das Brot → keins; ___ hat angerufen, aber ich weiß nicht wer.|Jemand|Niemand|Welche ~ biri; Brauchst du Eier? Hier sind ___.|welche|einen|eins ~ Çoğulda welche; Das Büro war leer, ___ war da.|niemand|jemand|etwas ~ hiç kimse`,
las: `Ich ___ mein Auto reparieren.|lasse|lässe|lasst ~ ich lasse; Er lässt sich die Haare ___.|schneiden|geschnitten|zu schneiden ~ lassen + yalın fiil; ___ uns gehen!|Lass|Lasse|Gelassen ~ Hadi gidelim; Sie hat das Kleid ändern ___.|lassen|gelassen|gelasst ~ İki mastar yan yana; Meine Mutter ___ mich nicht allein fahren.|lässt|lasst|lasse ~ er/sie: lässt`,
hin: `Ich bin hier oben. Komm ___!|rauf|runter|raus ~ Yukarı; Es ist kalt draußen. Komm ___!|rein|raus|runter ~ İçeri; Wo gehst du ___?|hin|her|dort ~ wohin = wo … hin; Wo kommst du ___?|her|hin|dahin ~ woher = wo … her; Die Kinder spielen ___.|draußen|hinaus|raus nach ~ Nerede? draußen`,
part: `Kommst du nicht mit? – ___, ich komme!|Doch|Ja|Nein ~ Olumsuz soruya karşı çıkış; Komm ___ her!|mal|denn|doch nicht ~ Ricayı yumuşatır; Wie heißt du ___?|denn|mal|doch ~ Soruya ilgi katar; Setzen Sie sich ___!|doch|denn|ja nicht ~ Nazik ısrar; Was machst du ___ beruflich?|eigentlich|doch mal|sondern ~ aslında`,
nst: `Ich kann heute ___.|nicht kommen|kommen nicht|nicht zu kommen ~ nicht ikinci fiilden önce; Das Hotel ist ___.|nicht teuer|teuer nicht|kein teuer ~ Sıfattan önce; Ich habe ihn ___.|nicht gesehen|gesehen nicht|kein gesehen ~ Partizipten önce; Er wohnt ___ in Köln, er ist umgezogen.|nicht mehr|noch nicht|mehr nicht ~ artık değil; Ich bin ___ fertig, warte kurz!|noch nicht|nicht mehr|nicht noch ~ henüz değil`,
wel: `___ Pullover nimmst du, den roten oder den blauen?|Welchen|Was für einen|Welcher ~ Belli seçenekler; ___ Auto möchtest du? – Ein kleines.|Was für ein|Welches|Was für einen ~ Türünü soruyor; ___ Musik hörst du gern?|Was für|Welcher|Was für ein ~ Tür, artikelsiz; ___ Film war besser, der erste oder der zweite?|Welcher|Was für ein|Welchen ~ Belli iki film`,
plq: `Nachdem er gegessen ___, ging er schlafen.|hatte|hat|war ~ essen haben alır → hatte; Der Zug ___ schon abgefahren, als ich kam.|war|hatte|ist ~ Hareket: war; Als wir ankamen, hatte der Film schon ___.|begonnen|beginnen|begann ~ hatte + Partizip II; Sie war müde, weil sie schlecht geschlafen ___.|hatte|war|hat ~ Daha önce olmuş`,
tem: `Wasch dir die Hände, ___ du isst!|bevor|nachdem|während ~ -meden önce; ___ ich hier wohne, geht es mir gut.|Seit|Bis|Bevor ~ -eli beri; Warte hier, ___ ich zurückkomme!|bis|seit|sobald ~ -ene kadar; ___ ich koche, kannst du den Tisch decken.|Während|Bis|Nachdem ~ Aynı anda; ___ ich angekommen bin, rufe ich dich an.|Sobald|Bevor|Bis ~ -er -mez; ___ dem Essen putze ich mir die Zähne.|Nach|Nachdem|Danach ~ İsimden önce edat: nach`,
kau: `___ es regnet, nehmen wir den Bus.|Da|Denn|Deshalb ~ da + fiil sonda; Es war so laut, ___ ich nicht schlafen konnte.|dass|sodass|weil ~ so … dass; ___ des Staus kam ich zu spät.|Wegen|Weil|Trotz ~ wegen + Genitiv; Ich habe keine Zeit, daher ___ nicht.|komme ich|ich komme|ich kommen ~ daher + fiil; Er ist krank, ___ er nicht arbeiten kann.|sodass|denn|wegen ~ Sonuç, fiil sonda`,
gpr: `Trotz ___ Regens gehen wir raus.|des|dem|der ~ der Regen, Genitiv; Während ___ Pause telefoniert er.|der|die|des ~ die Pause → der; Wegen ___ schlechten Wetters fällt das Fest aus.|des|dem|der ~ das Wetter → des; ___ der Kälte trägt er keine Jacke.|Trotz|Wegen|Während ~ -e rağmen; Statt eines ___ nehme ich den Bus.|Taxis|Taxi|Taxen ~ Nötr isim -s alır`,
nde: `Kennen Sie ___ Weber?|Herrn|Herr|Herren ~ Akkusativ: Herrn; Ich helfe dem ___.|Studenten|Student|Studentem ~ n-Deklination; Der Arzt spricht mit dem ___.|Patienten|Patient|Patients ~ -ent → -en; Hast du den ___ gesehen?|Nachbarn|Nachbar|Nachbars ~ der Nachbar → den Nachbarn; Der ___ wartet schon.|Kunde|Kunden|Kundem ~ Özne: ek yok`,
rpr: `Das ist die Frau, mit ___ ich arbeite.|der|die|dem ~ mit + Dativ, dişil: der; Der Film, für ___ ich mich interessiere, läuft heute.|den|dem|der ~ für + Akkusativ, eril; Alles, ___ er sagt, stimmt.|was|das|welches ~ alles sonrası was; Die Stadt, in ___ ich wohne, ist klein.|der|die|dem ~ in (wo?) + Dativ, dişil; Das ist der Ort, ___ wir uns getroffen haben.|wo|was|den ~ Yer için wo`,
pad: `das ___ Kind (Es schläft gerade.)|schlafende|geschlafene|schlafen ~ O anda yapan: -end; ein ___ Ei (Man hat es gekocht.)|gekochtes|kochendes|gekochte ~ Bitmiş: Partizip II, ein + das → -es; der ___ Koffer (Man hat ihn gestohlen.)|gestohlene|stehlende|gestohlener ~ der + -e; die ___ Preise (Sie steigen.)|steigenden|gestiegen|steigend ~ Çoğul: -en`,
pam: `Das Fenster muss ___ werden.|repariert|reparieren|zu reparieren ~ Partizip II + werden; Hier darf nicht geraucht ___.|werden|wird|worden ~ Modal ile mastar: werden; Der Dieb wurde ___ der Polizei gefasst.|von|bei|mit ~ Yapan: von + Dativ; Das Formular ___ gestern ausgefüllt werden.|musste|muss|gemusst ~ Geçmiş; Das Handy ___ sich reparieren.|lässt|wird|muss ~ sich lassen = -ilebilir`,
ifo: `Er ging weg, ohne ___.|zu grüßen|grüßen|gegrüßt ~ ohne … zu; Je mehr ich übe, ___ besser spreche ich.|desto|dann|als ~ je … desto; Man spart Geld, ___ man zu Hause kocht.|indem|damit|ohne ~ -erek; ___ zu lernen, spielt sie am Handy.|Statt|Um|Ohne dass ~ -mek yerine; Ich vergesse oft, meine Mutter ___.|anzurufen|zu anrufen|anrufen zu ~ zu araya girer`,
es: `___ gibt hier einen guten Bäcker.|Es|Das|Er ~ es gibt; Es gibt ___ Park in der Nähe.|einen|ein|einem ~ es gibt + Akkusativ; ___ tut mir leid.|Es|Das ist|Ich ~ Sabit kalıp; Heute ___ es stark.|regnet|regnen|ist regen ~ Hava: es + er/sie çekimi; In dem Text geht ___ um Umweltschutz.|es|das|sich ~ es geht um`,
nom: `Ein ___ von mir ist Koch.|Bekannter|Bekannte|Bekannten ~ ein + eril → -er; Ich wünsche dir alles ___!|Gute|Gutes|Guten ~ alles + -e; Gibt es etwas ___?|Neues|Neue|neues ~ etwas + -es, büyük harf; Die ___ trinken viel Kaffee.|Deutschen|Deutsche|Deutscher ~ Çoğul, die + -en; Das ist nichts ___.|Wichtiges|Wichtige|wichtig ~ nichts + -es`,
brl: `Du brauchst nicht ___.|zu kommen|kommen zu|gekommen ~ brauchen … zu; Ich habe noch viel ___.|zu tun|tun|getan zu ~ haben … zu; Ich höre die Kinder ___.|lachen|zu lachen|gelacht ~ hören zu istemez; Sie ___ nur anzurufen.|brauchen|müssen|dürfen ~ zu varsa brauchen; Du ___ nicht kommen, es ist verboten.|darfst|musst|brauchst ~ Yasak: nicht dürfen`
};
/* sınav belgelerindeki konuşma eylemleri: seviye | ne yapıyorsun? | cümle = çeviri ; … */
const GO_SAGEN = `A1|Selam ve vedalaşma|Guten Abend, wie geht es Ihnen? = İyi akşamlar, nasılsınız?;Mir geht es gut, danke. Und dir? = İyiyim, sağ ol. Ya sen?;Tschüss, bis morgen! = Hoşça kal, yarın görüşürüz!;Schönes Wochenende! = İyi hafta sonları!
A1|Kendini ve başkasını tanıtma|Darf ich vorstellen? Das ist meine Frau. = Tanıştırayım, bu eşim.;Freut mich, Sie kennenzulernen. = Tanıştığımıza memnun oldum.;Ich bin 45 Jahre alt und verheiratet. = 45 yaşındayım ve evliyim.;Ich spreche Türkisch und ein bisschen Deutsch. = Türkçe ve biraz Almanca konuşuyorum.
A1|Harf harf söyleme, numara verme|Können Sie das bitte buchstabieren? = Bunu harf harf söyler misiniz?;Wie ist Ihre Telefonnummer? = Telefon numaranız nedir?;Meine Postleitzahl ist 55131. = Posta kodum 55131.
A1|Anlamadığını söyleme|Entschuldigung, ich verstehe das nicht. = Affedersiniz, anlamıyorum.;Können Sie bitte langsamer sprechen? = Daha yavaş konuşabilir misiniz?;Was bedeutet dieses Wort? = Bu kelime ne demek?;Noch einmal, bitte! = Bir daha lütfen!
A1|Rica etme ve karşılık verme|Können Sie mir bitte helfen? = Bana yardım eder misiniz?;Gib mir bitte das Salz! = Bana tuzu ver lütfen!;Ja, gern. Hier, bitte! = Tabii, buyurun!;Tut mir leid, das geht nicht. = Üzgünüm, olmaz.
A1|İzin isteme|Darf ich hier rauchen? = Burada sigara içebilir miyim?;Kann ich das Fenster aufmachen? = Pencereyi açabilir miyim?;Nein, das ist hier verboten. = Hayır, burada yasak.
A1|Alışveriş ve fiyat|Haben Sie das eine Nummer größer? = Bunun bir numara büyüğü var mı?;Kann ich mit Karte bezahlen? = Kartla ödeyebilir miyim?;Das macht zusammen zwölf Euro. = Hepsi on iki euro.
A1|Randevu ve saat|Haben Sie am Montag um zehn Uhr einen Termin frei? = Pazartesi saat onda boş randevunuz var mı?;Ich kann leider erst um elf Uhr. = Maalesef ancak on birde olur.;Um wie viel Uhr fängt der Kurs an? = Kurs saat kaçta başlıyor?
A1|Beğenme ve beğenmeme|Das gefällt mir sehr gut. = Bu çok hoşuma gidiyor.;Ich mag keinen Fisch. = Balık sevmem.;In meiner Freizeit höre ich gern Musik. = Boş zamanımda müzik dinlemeyi severim.
A1|Davet ve iyi dilek|Kommst du zu meiner Party? = Partime gelir misin?;Vielen Dank für die Einladung! = Davetin için çok teşekkürler!;Herzlichen Glückwunsch zum Geburtstag! = Doğum günün kutlu olsun!;Gute Besserung! = Geçmiş olsun!
A1|Özür dileme|Entschuldigen Sie bitte die Verspätung. = Geciktiğim için özür dilerim.;Das macht nichts. = Önemli değil.;Kein Problem! = Sorun değil!
A2|Öneri yapma ve anlaşma|Wollen wir am Samstag ins Kino gehen? = Cumartesi sinemaya gidelim mi?;Das ist eine gute Idee. = Bu iyi bir fikir.;Am Samstag passt es mir leider nicht. = Cumartesi bana uymuyor maalesef.;Wie wäre es mit Sonntag? = Pazara ne dersin?
A2|Sözleşme|Wo treffen wir uns? = Nerede buluşuyoruz?;Treffen wir uns um acht vor dem Kino! = Sekizde sinemanın önünde buluşalım!;Abgemacht, bis dann! = Anlaştık, görüşürüz!
A2|Sebep söyleme|Ich komme später, weil ich noch arbeiten muss. = Daha çalışmam gerektiği için geç geleceğim.;Ich habe kein Auto, deshalb fahre ich mit dem Bus. = Arabam yok, bu yüzden otobüsle gidiyorum.
A2|Yaşadığını anlatma|Letztes Jahr war ich zum ersten Mal in Berlin. = Geçen yıl ilk kez Berlin'deydim.;Zuerst haben wir gegessen, dann sind wir spazieren gegangen. = Önce yemek yedik, sonra yürüyüşe çıktık.;Das hat viel Spaß gemacht. = Çok eğlenceliydi.
A2|Tavsiye verme|Du solltest mehr schlafen. = Daha çok uyumalısın.;An deiner Stelle würde ich zum Arzt gehen. = Yerinde olsam doktora giderdim.;Trink doch einen Tee! = Bir çay içsene!
A2|Şikâyet etme|Entschuldigung, die Suppe ist kalt. = Affedersiniz, çorba soğuk.;Die Heizung funktioniert nicht. = Kalorifer çalışmıyor.;Könnten Sie das bitte reparieren lassen? = Bunu tamir ettirebilir misiniz?
A2|Telefonda konuşma|Hier spricht Demir. Kann ich bitte Frau Klein sprechen? = Ben Demir. Klein Hanım'la görüşebilir miyim?;Sie ist gerade nicht da. = Şu anda burada değil.;Können Sie ihr etwas ausrichten? = Ona bir şey iletebilir misiniz?;Ich rufe später noch einmal an. = Sonra tekrar ararım.
A2|Sevinç, üzüntü, şaşkınlık|Das freut mich für dich! = Senin adına sevindim!;Das tut mir aber leid. = Buna çok üzüldüm.;Wirklich? Das ist ja toll! = Gerçekten mi? Bu harika!;Schade, dass du nicht kommen kannst. = Gelememen yazık.
A2|Yardım önerme|Kann ich Ihnen helfen? = Size yardım edebilir miyim?;Soll ich die Tasche tragen? = Çantayı ben taşıyayım mı?;Danke, das ist nicht nötig. = Teşekkürler, gerek yok.
A2|Yol tarifi|Gehen Sie die zweite Straße rechts. = İkinci sokaktan sağa girin.;Steigen Sie am Rathaus um. = Belediyede aktarma yapın.;Es ist gleich um die Ecke. = Hemen köşede.
A2|Karşılaştırma ve tercih|Ich finde das Hotel besser als die Pension. = Oteli pansiyondan daha iyi buluyorum.;Ich fahre lieber mit dem Zug. = Trenle gitmeyi tercih ederim.;Am liebsten bleibe ich zu Hause. = En çok evde kalmayı severim.
B1|Görüş bildirme|Meiner Meinung nach ist das eine gute Lösung. = Bence bu iyi bir çözüm.;Ich bin der Ansicht, dass wir etwas ändern müssen. = Bir şeyleri değiştirmemiz gerektiği görüşündeyim.;Ich bin davon überzeugt, dass es klappt. = Olacağına inanıyorum.
B1|Katılma ve karşı çıkma|Da stimme ich Ihnen vollkommen zu. = Size tamamen katılıyorum.;Das sehe ich anders. = Ben farklı düşünüyorum.;Da haben Sie recht, aber man darf nicht vergessen, dass es teuer ist. = Haklısınız ama pahalı olduğu unutulmamalı.
B1|Artı ve eksileri tartma|Ein Vorteil ist, dass man Zeit spart. = Bir avantajı zaman kazandırması.;Dagegen spricht, dass nicht jeder ein Auto hat. = Buna karşı şu söylenebilir: herkesin arabası yok.;Einerseits ist es praktisch, andererseits kostet es viel. = Bir yandan pratik, öte yandan pahalı.
B1|Birlikte plan yapma|Ich schlage vor, dass wir uns die Arbeit teilen. = İşi bölüşmemizi öneriyorum.;Was hältst du davon, wenn wir ein Picknick machen? = Piknik yapmamıza ne dersin?;Wer kümmert sich um das Essen? = Yemekle kim ilgilenecek?;Dann machen wir es so. = O zaman böyle yapalım.
B1|Sunum yapma|Ich möchte Ihnen heute mein Thema vorstellen. = Bugün size konumu tanıtmak istiyorum.;Zuerst berichte ich von meinen Erfahrungen. = Önce deneyimlerimden söz edeceğim.;In meinem Heimatland ist die Situation anders. = Benim ülkemde durum farklı.;Vielen Dank fürs Zuhören! Haben Sie noch Fragen? = Dinlediğiniz için teşekkürler! Sorunuz var mı?
B1|Sunuma tepki ve soru|Deine Präsentation hat mir sehr gut gefallen. = Sunumun çok hoşuma gitti.;Besonders interessant fand ich deine Beispiele. = Özellikle örneklerini ilginç buldum.;Darf ich fragen, warum du dieses Thema gewählt hast? = Bu konuyu neden seçtiğini sorabilir miyim?
B1|Resmî yazışma|Sehr geehrte Frau Klein, vielen Dank für Ihre Nachricht. = Sayın Klein Hanım, mesajınız için çok teşekkürler.;Leider kann ich den Termin nicht wahrnehmen. = Maalesef randevuya gelemeyeceğim.;Könnten wir einen neuen Termin vereinbaren? = Yeni bir randevu ayarlayabilir miyiz?;Ich freue mich auf Ihre Antwort. = Yanıtınızı bekliyorum.
B1|Tahmin ve kuşku|Wahrscheinlich hat er den Zug verpasst. = Muhtemelen treni kaçırdı.;Ich bin mir nicht sicher, ob das stimmt. = Bunun doğru olduğundan emin değilim.;Es könnte sein, dass sie krank ist. = Hasta olabilir.
B1|Hayal, dilek ve pişmanlık|Ich hätte gern mehr Zeit für meine Familie. = Aileme daha çok vaktim olsun isterdim.;Wenn ich könnte, würde ich sofort umziehen. = Elimde olsa hemen taşınırdım.;Es tut mir leid, dass ich nicht angerufen habe. = Aramadığım için üzgünüm.
B1|Uyarma ve söz verme|Pass auf, die Straße ist glatt! = Dikkat et, yol kaygan!;Ich verspreche dir, pünktlich zu sein. = Sana dakik olacağıma söz veriyorum.;Machen Sie sich keine Sorgen! = Merak etmeyin!
B1|Konuşmayı sürdürme|Könnten Sie das bitte genauer erklären? = Bunu daha ayrıntılı açıklar mısınız?;Habe ich Sie richtig verstanden, dass der Kurs ausfällt? = Kursun iptal olduğunu doğru mu anladım?;Wie soll ich sagen? = Nasıl desem?;Das ist eine gute Frage. = Bu iyi bir soru.`;
/* A1 ve A2 deneme sınavları. Q: [soru, şıklar, doğru şıkkın sırası] */
const RF2 = ['Richtig', 'Falsch'];
const GO_EX = {
A1: { name: 'Start Deutsch 1', min: { L: 25, H: 20, S: 20, P: 15 },
 H: [
  { t: 'Teil 1: Kurze Gespräche', sub: 'Her konuşmayı iki kez dinleyebilirsin.', max: 2, set: [
   [[['krause', 'Entschuldigung, wie viel kostet der blaue Pullover?'], ['murat', 'Der kostet 25 Euro. Der rote ist billiger, nur 15 Euro.'], ['krause', 'Gut, dann nehme ich den roten.']], ['Was bezahlt die Frau?', ['25 Euro', '15 Euro', '40 Euro'], 1]],
   [[['murat', 'Wann fährt der nächste Zug nach Mainz?'], ['lena', 'Um 10 Uhr 20, aber er hat heute zehn Minuten Verspätung.']], ['Wann fährt der Zug heute ab?', ['Um 10:10 Uhr', 'Um 10:20 Uhr', 'Um 10:30 Uhr'], 2]],
   [[['lena', 'Was möchtest du trinken? Kaffee, Tee?'], ['murat', 'Hast du auch ein Wasser? Kaffee trinke ich nur am Morgen.'], ['lena', 'Ja, natürlich.']], ['Was trinkt der Mann?', ['Kaffee', 'Tee', 'Wasser'], 2]],
   [[['krause', 'Guten Tag, ich suche Doktor Weber.'], ['murat', 'Die Praxis ist im dritten Stock. Der Aufzug ist dort links.']], ['Wo ist die Praxis?', ['Im ersten Stock', 'Im zweiten Stock', 'Im dritten Stock'], 2]],
   [[['murat', 'Kommst du mit dem Auto?'], ['lena', 'Nein, das Auto ist kaputt, und der Bus kommt so selten. Ich nehme das Fahrrad.']], ['Wie kommt die Frau?', ['Mit dem Auto', 'Mit dem Bus', 'Mit dem Fahrrad'], 2]],
   [[['lena', 'Was machst du am Wochenende?'], ['murat', 'Am Samstag arbeite ich, aber am Sonntag besuche ich meine Eltern.']], ['Was macht der Mann am Sonntag?', ['Er arbeitet.', 'Er besucht seine Eltern.', 'Er bleibt zu Hause.'], 1]]] },
  { t: 'Teil 2: Durchsagen', sub: 'Her anonsu bir kez dinle.', max: 1, set: [
   [[['krause', 'Liebe Kundinnen und Kunden, unser Geschäft schließt in zehn Minuten. Bitte gehen Sie jetzt zur Kasse.']], ['Die Kunden sollen jetzt bezahlen.', RF2, 0]],
   [[['vogel', 'Achtung am Gleis 5! Der Intercity nach Hamburg fährt heute von Gleis 8 ab.']], ['Der Zug nach Hamburg fährt von Gleis 5.', RF2, 1]],
   [[['weber', 'Sehr geehrte Fluggäste, bitte haben Sie Ihren Pass und Ihre Bordkarte bereit.']], ['Die Fluggäste sollen den Pass zeigen.', RF2, 0]],
   [[['krause', 'Der kleine Max sucht seine Mutter. Er wartet an der Information im Erdgeschoss.']], ['Max ist im ersten Stock.', RF2, 1]]] },
  { t: 'Teil 3: Nachrichten am Telefon', sub: 'Her mesajı iki kez dinleyebilirsin.', max: 2, set: [
   [[['krause', 'Praxis Doktor Weber, guten Tag. Ihr Termin am Dienstag geht leider nicht. Können Sie am Donnerstag um neun Uhr kommen?']], ['Wann ist der neue Termin?', ['Am Dienstag', 'Am Mittwoch', 'Am Donnerstag'], 2]],
   [[['murat', 'Hallo, hier ist Murat. Ich bin schon im Kino. Bring bitte die Karten mit, sie liegen auf dem Küchentisch!']], ['Wo sind die Karten?', ['Im Kino', 'Auf dem Tisch', 'In der Tasche'], 1]],
   [[['lena', 'Hier ist Lena. Ich kann heute nicht zum Sport kommen, mein Sohn hat Fieber. Bis nächste Woche!']], ['Warum kommt Lena nicht?', ['Sie ist krank.', 'Ihr Kind ist krank.', 'Sie muss arbeiten.'], 1]],
   [[['schmitt', 'Guten Tag, hier Autowerkstatt Schmitt. Ihr Auto ist fertig. Sie können es heute bis 18 Uhr abholen.']], ['Was kann man heute machen?', ['Das Auto abholen', 'Das Auto bringen', 'Ein Auto kaufen'], 0]],
   [[['krause', 'Hier ist die Sprachschule. Der Deutschkurs beginnt nicht im Raum 12, sondern im Raum 20.']], ['Wo ist der Kurs?', ['In Raum 2', 'In Raum 12', 'In Raum 20'], 2]]] }],
 L: [
  { t: 'Teil 1: Zwei Nachrichten', text: 'Hallo Deniz,\nam Freitag habe ich Geburtstag und mache abends eine Party. Sie beginnt um 19 Uhr. Meine neue Adresse ist Gartenstraße 8, die Wohnung ist im zweiten Stock. Kannst du bitte einen Salat mitbringen? Getränke habe ich schon.\nLiebe Grüße, Lena\n\nLiebe Frau Kaya,\nich bin nächste Woche im Urlaub. Können Sie bitte meine Blumen gießen? Der Schlüssel ist bei Herrn Pohl. Am Sonntag bin ich wieder da.\nVielen Dank, Ihre Nachbarin H. Ott', Q: [['Die Party ist am Freitag.', RF2, 0], ['Deniz soll Getränke mitbringen.', RF2, 1], ['Lena wohnt im zweiten Stock.', RF2, 0], ['Frau Ott fährt in den Urlaub.', RF2, 0], ['Frau Kaya hat den Schlüssel schon.', RF2, 1]] },
  { t: 'Teil 2: Welche Seite passt?', sub: 'İhtiyacına uyan ilanı seç.', Q: [['Sie möchten am Sonntag frühstücken gehen.', ['a) Café Sonne: Frühstück täglich, auch am Wochenende, ab 8 Uhr', 'b) Bäckerei Korn: Montag bis Samstag 6 bis 18 Uhr'], 0], ['Sie möchten Deutsch lernen und arbeiten am Tag.', ['a) Intensivkurs Deutsch: Montag bis Freitag, 9 bis 13 Uhr', 'b) Abendkurs Deutsch: Dienstag und Donnerstag, 19 bis 21 Uhr'], 1], ['Sie suchen eine kleine Wohnung.', ['a) Haus mit Garten, 6 Zimmer, 180 qm', 'b) Apartment, 1 Zimmer, Küche, Bad, 32 qm'], 1], ['Sie möchten mit dem Zug nach Wien fahren.', ['a) www.bahn-reisen.example: Fahrpläne und Tickets für ganz Europa', 'b) www.auto-mieten.example: Autos ab 29 Euro am Tag'], 0], ['Sie brauchen ein Geschenk für ein Kind.', ['a) Spielzeugladen Bärchen: Puppen, Autos, Spiele', 'b) Weinhaus Rhein: Weine und Gläser'], 0]] },
  { t: 'Teil 3: Schilder', Q: [['An der Tür der Arztpraxis: „Mittwochnachmittag geschlossen.“ – Am Mittwoch um 16 Uhr können Sie zum Arzt gehen.', RF2, 1], ['Im Bus: „Bitte vorn einsteigen und Fahrkarte zeigen.“ – Sie sollen hinten einsteigen.', RF2, 1], ['Im Park: „Hunde bitte an die Leine nehmen!“ – Hunde dürfen hier nicht frei laufen.', RF2, 0], ['Im Restaurant: „Heute alle Suppen 3 Euro.“ – Die Tomatensuppe kostet heute 3 Euro.', RF2, 0], ['An der Schule: „Das Sekretariat ist umgezogen. Neu: Zimmer 104.“ – Das Sekretariat ist jetzt in Zimmer 104.', RF2, 0]] }],
 S: { form: { t: 'Dein Freund Tarık Demir spricht noch kein Deutsch. Er wohnt in der Bergstraße 12 in 55116 Mainz. Er ist am 4.7.1990 in Izmir geboren, ist Koch von Beruf und verheiratet. Er möchte ab Montag einen Deutschkurs am Abend machen. Fülle das Formular für ihn aus.', f: [['Familienname', 'Demir'], ['Postleitzahl', '55116'], ['Geburtsort', 'Izmir'], ['Beruf', 'Koch'], ['Kurs am Vormittag oder am Abend?', 'Abend']] }, txt: [{ w: 30, reg: 'du', t: 'Du möchtest im August Neustadt besuchen. Schreibe deiner Freundin Lena eine kurze Nachricht.', p: ['Wann kommst du?', 'Frage nach einem Hotel.', 'Was möchtest du mit ihr machen?'], model: 'Liebe Lena, im August komme ich nach Neustadt. Ich bin vom 10. bis 14. August da. Kennst du ein gutes Hotel? Ich möchte mit dir ins Museum gehen und Kaffee trinken. Liebe Grüße, Deniz' }] },
 P: [
  { t: 'Teil 1: Sich vorstellen', sub: 'Bu maddelerin hepsini söyle, sonra soyadını harf harf söyle ve telefon numaranı ver.', p: ['Name?', 'Alter?', 'Land?', 'Wohnort?', 'Sprachen?', 'Beruf?', 'Hobby?'], w: 35, ask: 'Können Sie sich bitte vorstellen?', model: 'Ich heiße Deniz Kaya. Ich bin 38 Jahre alt. Ich komme aus der Türkei und wohne in Mainz. Ich spreche Türkisch und ein bisschen Deutsch. Ich bin Ingenieur von Beruf. In meiner Freizeit wandere ich gern.' },
  { t: 'Teil 2: Fragen stellen und antworten', sub: 'Konu: Essen und Trinken. Bu kelimelerle soru sor, sonra kendi sorularını cevapla.', p: ['Frühstück', 'Lieblingsessen', 'Brot', 'Sonntag'], w: 30, ask: 'Das Thema ist Essen und Trinken. Bitte fragen Sie!', model: 'Was essen Sie zum Frühstück? – Ich esse Käse und Brot. Was ist Ihr Lieblingsessen? – Mein Lieblingsessen ist Pizza. Wo kaufen Sie Brot? – In der Bäckerei. Was essen Sie am Sonntag? – Am Sonntag koche ich Suppe.' },
  { t: 'Teil 3: Bitten formulieren', sub: 'Her nesne için kibarca bir ricada bulun, sonra ricaya karşılık ver.', p: ['Stift', 'Fenster', 'Wasser', 'Handy'], w: 25, ask: 'Bitte formulieren Sie Bitten!', model: 'Kann ich bitte Ihren Stift haben? – Ja, hier bitte. Können Sie bitte das Fenster öffnen? – Ja, gern. Geben Sie mir bitte ein Glas Wasser! – Natürlich. Machen Sie bitte das Handy aus! – Oh, Entschuldigung!' }] },
A2: { name: 'Goethe-Zertifikat A2', min: { L: 30, H: 30, S: 30, P: 15 },
 H: [
  { t: 'Teil 1: Kurze Texte', sub: 'Her metni iki kez dinleyebilirsin.', max: 2, set: [
   [[['weber', 'Und nun das Wetter: Am Vormittag bleibt es trocken und sonnig. Am Nachmittag kommen Wolken, und gegen Abend gibt es Gewitter.']], ['Wie wird das Wetter am Abend?', ['Sonnig', 'Es gibt Gewitter.', 'Es schneit.'], 1]],
   [[['krause', 'Guten Tag, Frau Kaya, hier ist das Möbelhaus Klein. Ihr Sofa ist da. Wir können es am Freitag zwischen 14 und 17 Uhr liefern. Bitte rufen Sie uns zurück.']], ['Was soll Frau Kaya machen?', ['Das Sofa abholen', 'Zurückrufen', 'Das Sofa bezahlen'], 1]],
   [[['vogel', 'Auf der A 60 ist zwischen Mainz und Bingen wegen eines Unfalls Stau. Fahren Sie bitte über die Landstraße.']], ['Was sollen die Autofahrer tun?', ['Eine andere Straße nehmen', 'Auf der Autobahn warten', 'Mit dem Zug fahren'], 0]],
   [[['lena', 'Heute im Angebot: Winterjacken für Damen und Herren zum halben Preis. Kinderjacken finden Sie im zweiten Stock.']], ['Was ist heute billiger?', ['Schuhe', 'Kinderjacken', 'Jacken für Erwachsene'], 2]],
   [[['murat', 'Hallo Deniz, hier ist Murat. Das Fußballspiel fällt wegen des Regens aus. Wollen wir stattdessen zusammen kochen? Komm einfach um sechs zu mir.']], ['Was möchte Murat machen?', ['Fußball spielen', 'Zusammen kochen', 'Ins Kino gehen'], 1]]] },
  { t: 'Teil 2: Lenas Woche', sub: 'Konuşmayı bir kez dinle. Hangi gün ne yapıyor?', max: 1, say: [['murat', 'Lena, hast du nächste Woche mal Zeit für mich?'], ['lena', 'Das wird schwierig. Am Montag muss ich zum Zahnarzt.'], ['murat', 'Und am Dienstag?'], ['lena', 'Da habe ich meinen Spanischkurs. Früher war der am Mittwoch, aber mittwochs gehe ich jetzt schwimmen.'], ['murat', 'Donnerstag vielleicht?'], ['lena', 'Da bekomme ich Besuch, meine Schwester kommt. Und am Freitag hole ich endlich mein neues Fahrrad ab.'], ['murat', 'Dann eben am Wochenende!'], ['lena', 'Samstag passt gut. Lass uns grillen!']], Q: ['Montag', 'Dienstag', 'Mittwoch', 'Donnerstag', 'Freitag'].map((d, i) => [d, ['Besuch', 'Fahrrad', 'Kurs', 'Zahnarzt', 'Schwimmen', 'Grillen'], [3, 2, 4, 0, 1][i]]) },
  { t: 'Teil 3: Kurze Gespräche', sub: 'Her konuşmayı bir kez dinle.', max: 1, set: [
   [[['lena', 'Wo ist denn meine Brille? Sie lag doch auf dem Schreibtisch.'], ['murat', 'Schau mal, sie ist unter die Zeitung gerutscht.']], ['Wo ist die Brille?', ['Auf dem Schreibtisch, oben', 'Unter der Zeitung', 'In der Tasche'], 1]],
   [[['krause', 'Möchten Sie den Fisch oder das Schnitzel?'], ['murat', 'Eigentlich wollte ich Fisch, aber heute nehme ich nur die Gemüsesuppe.']], ['Was isst der Mann?', ['Fisch', 'Schnitzel', 'Suppe'], 2]],
   [[['murat', 'Wie war dein Urlaub in den Bergen?'], ['lena', 'Wir sind am Ende ans Meer gefahren, in den Bergen hat es nur geregnet.']], ['Wo war die Frau zum Schluss?', ['In den Bergen', 'Am Meer', 'Zu Hause'], 1]],
   [[['lena', 'Was schenkst du deinem Vater?'], ['murat', 'Ein Buch hat er schon bekommen, und Krawatten trägt er nicht. Er bekommt eine Karte fürs Theater.']], ['Was schenkt der Mann?', ['Ein Buch', 'Eine Krawatte', 'Eine Theaterkarte'], 2]],
   [[['murat', 'Arbeitest du noch in der Bäckerei?'], ['lena', 'Nein, seit März bin ich im Krankenhaus in der Küche. Vorher habe ich kurz in einem Hotel gearbeitet.']], ['Wo arbeitet die Frau jetzt?', ['In der Bäckerei', 'Im Hotel', 'Im Krankenhaus'], 2]]] },
  { t: 'Teil 4: Interview', sub: 'Röportajı iki kez dinleyebilirsin.', max: 2, say: [['krause', 'Herr Yılmaz, Sie haben vor einem Jahr ein Café eröffnet. Was haben Sie vorher gemacht?'], ['murat', 'Ich war zwanzig Jahre Busfahrer. Die Arbeit hat mir gefallen, aber ich wollte immer etwas Eigenes haben.'], ['krause', 'War der Anfang schwer?'], ['murat', 'Ja, sehr. In den ersten Monaten hatte ich kaum Gäste. Dann hat meine Tochter eine Seite im Internet gemacht, und plötzlich war das Café voll.'], ['krause', 'Arbeitet Ihre Familie mit?'], ['murat', 'Meine Frau backt die Kuchen. Meine Tochter studiert noch und hilft nur in den Ferien.'], ['krause', 'Haben Sie auch mal frei?'], ['murat', 'Montags haben wir geschlossen. Dann schlafe ich lange.'], ['krause', 'Möchten Sie noch ein zweites Café eröffnen?'], ['murat', 'Nein, eins ist genug!']], Q: [['Herr Yılmaz war früher Busfahrer.', ['Ja', 'Nein'], 0], ['Am Anfang kamen sofort viele Gäste.', ['Ja', 'Nein'], 1], ['Seine Frau macht die Kuchen.', ['Ja', 'Nein'], 0], ['Die Tochter arbeitet jeden Tag im Café.', ['Ja', 'Nein'], 1], ['Er plant ein zweites Café.', ['Ja', 'Nein'], 1]] }],
 L: [
  { t: 'Teil 1: Zeitungstext', text: 'Mit 60 noch einmal in die Schule\nSabine Roth hat vierzig Jahre in einem Blumenladen gearbeitet. Als sie in Rente ging, wollte sie nicht nur zu Hause sitzen. „Ich habe immer bedauert, dass ich kein Abitur habe“, erzählt sie. Also hat sie sich in einer Abendschule angemeldet. Dort ist sie die Älteste, ihre Mitschüler sind zwischen 19 und 35. „Am Anfang hatte ich Angst, aber alle waren sehr nett.“ Mathematik findet sie schwierig, aber ein junger Mann aus dem Kurs hilft ihr. Dafür erklärt sie ihm Englisch, das sie auf vielen Reisen gelernt hat. Nächstes Jahr macht sie die Prüfung. Und danach? „Vielleicht studiere ich Biologie. Pflanzen kenne ich ja schon!“', Q: [['Frau Roth hat früher …', ['Blumen verkauft.', 'in einer Schule gearbeitet.', 'studiert.'], 0], ['Sie geht in die Schule, weil …', ['sie mehr verdienen will.', 'sie kein Abitur hat.', 'ihr Mann das möchte.'], 1], ['Die anderen Schüler sind …', ['genauso alt.', 'älter.', 'jünger.'], 2], ['Der junge Mann hilft ihr …', ['in Englisch.', 'in Mathematik.', 'in Biologie.'], 1], ['Nach der Prüfung möchte sie …', ['vielleicht studieren.', 'wieder im Laden arbeiten.', 'nur noch reisen.'], 0]] },
  { t: 'Teil 2: Im Kaufhaus', text: 'Kaufhaus Neustadt\n4. Stock: Restaurant, Kundentoiletten, Friseur\n3. Stock: Möbel, Lampen, Teppiche, Bettwäsche\n2. Stock: Kindermode, Spielzeug, Sportartikel\n1. Stock: Damen- und Herrenmode, Schuhe, Koffer und Taschen\nErdgeschoss: Parfüm, Schmuck, Uhren, Zeitschriften, Schlüsseldienst\nUntergeschoss: Lebensmittel, Bäckerei, Haushaltsgeräte', Q: [['Sie suchen einen Fußball.', ['1. Stock', '2. Stock', 'anderer Stock'], 1], ['Sie möchten sich die Haare schneiden lassen.', ['Erdgeschoss', '3. Stock', 'anderer Stock'], 2], ['Sie brauchen eine Reisetasche.', ['1. Stock', '2. Stock', 'anderer Stock'], 0], ['Sie möchten eine Kaffeemaschine kaufen.', ['3. Stock', '4. Stock', 'anderer Stock'], 2], ['Sie brauchen einen zweiten Hausschlüssel.', ['Erdgeschoss', '1. Stock', 'anderer Stock'], 0]] },
  { t: 'Teil 3: E-Mail', text: 'Liebe Aylin,\nentschuldige, dass ich so lange nicht geschrieben habe. Wir sind im Mai umgezogen! Die neue Wohnung ist kleiner als die alte, aber sie liegt direkt am Park, und die Kinder können draußen spielen. Zur Arbeit brauche ich jetzt nur noch zehn Minuten mit dem Rad. Nur die Küche fehlt noch, sie kommt erst nächste Woche. Bis dahin essen wir oft bei meiner Mutter.\nAm 20. Juni wollen wir mit allen Freunden feiern. Du kommst doch? Du kannst bei uns im Wohnzimmer schlafen. Bring bitte warme Kleidung mit, wir grillen am Abend auf dem Balkon.\nHerzliche Grüße, Jonas', Q: [['Jonas schreibt, weil …', ['er umziehen will.', 'er umgezogen ist.', 'er Hilfe braucht.'], 1], ['Die neue Wohnung ist …', ['größer.', 'teurer.', 'näher an der Arbeit.'], 2], ['Die Familie isst oft bei der Mutter, weil …', ['die Küche noch nicht da ist.', 'sie besser kocht.', 'sie krank ist.'], 0], ['Am 20. Juni …', ['kommt die Küche.', 'gibt es ein Fest.', 'fährt Jonas weg.'], 1], ['Aylin soll …', ['Essen mitbringen.', 'im Hotel schlafen.', 'warme Sachen mitbringen.'], 2]] },
  { t: 'Teil 4: Anzeigen', sub: 'Kim için hangi ilan uygun? Birine uyan ilan yok.', ads: ['Tanzschule Takt: Kurse für Paare, jeden Freitagabend. Erste Stunde kostenlos.', 'Verkaufe Kinderfahrrad, rot, für 5 bis 7 Jahre, 40 Euro.', 'Babysitterin gesucht, zweimal pro Woche nachmittags.', 'Haustierhotel Pfote: Wir passen auf Ihren Hund oder Ihre Katze auf.', 'Computerhilfe für Senioren: Wir kommen zu Ihnen nach Hause.', 'Wanderung am Rhein, Sonntag 9 Uhr, 12 Kilometer, Treffpunkt Bahnhof.'], key: 'ABCDEF', Q: [['Herr Lang (74) versteht seinen neuen Laptop nicht.', 4], ['Eva fährt in den Urlaub und kann ihre Katze nicht mitnehmen.', 3], ['Tim und Sara möchten am Freitag zusammen etwas lernen.', 0], ['Studentin Mia möchte nachmittags Geld verdienen und mag Kinder.', 2], ['Paul möchte am Sonntag schwimmen gehen.', 6]].map(([q, k]) => [q, ['A', 'B', 'C', 'D', 'E', 'F', 'keine'], k]) }],
 S: { txt: [{ w: 25, reg: 'du', t: 'Du bist unterwegs in der Stadt und schreibst eine SMS an deinen Freund Murat.', p: ['Entschuldige dich, dass du zu spät kommst.', 'Schreibe, warum.', 'Nenne einen neuen Ort und eine neue Uhrzeit.'], model: 'Lieber Murat, es tut mir leid, ich komme zu spät. Mein Bus hatte einen Unfall. Treffen wir uns um 19 Uhr im Café am Markt? Bis gleich! Liebe Grüße, Deniz' }, { w: 35, reg: 'Sie', t: 'Deine Kursleiterin, Frau Berger, hat dich zu ihrem Abschiedsfest eingeladen. Schreibe ihr eine E-Mail.', p: ['Bedanke dich und sage, dass du kommst.', 'Informiere, dass du jemanden mitbringst.', 'Frage nach dem Weg.'], model: 'Sehr geehrte Frau Berger, vielen Dank für Ihre Einladung. Ich komme sehr gern. Darf ich meine Frau mitbringen? Sie möchte Sie auch kennenlernen. Können Sie mir bitte schreiben, wie ich zu Ihnen komme? Mit freundlichen Grüßen, Deniz Kaya' }] },
 P: [
  { t: 'Teil 1: Fragen zur Person', sub: 'Dört kart: her kelimeyle bir soru sor ve kendin de cevapla.', p: ['Geburtstag?', 'Wohnort?', 'Beruf?', 'Hobby?'], w: 35, ask: 'Bitte stellen Sie Fragen zur Person!', model: 'Wann haben Sie Geburtstag? – Ich habe am 4. Juli Geburtstag. Wo wohnen Sie? – Ich wohne seit drei Jahren in Mainz. Was sind Sie von Beruf? – Ich bin Koch. Was machen Sie gern in Ihrer Freizeit? – Ich fahre gern Rad und koche für Freunde.' },
  { t: 'Teil 2: Über sich erzählen', sub: 'Soru: Was machen Sie am Wochenende? Bu maddeler hakkında konuş.', p: ['Freunde treffen?', 'Sport?', 'Einkaufen?', 'Familie?'], w: 50, ask: 'Was machen Sie am Wochenende? Erzählen Sie!', model: 'Am Wochenende stehe ich spät auf. Am Samstag kaufe ich zuerst auf dem Markt ein, weil das Gemüse dort frisch ist. Danach treffe ich meine Freunde im Café. Sport mache ich nicht so oft, aber manchmal gehe ich schwimmen. Am Sonntag besuchen wir meine Eltern und essen zusammen. Letztes Wochenende haben wir gegrillt.' },
  { t: 'Teil 3: Etwas zusammen planen', sub: 'Partnerinle Murat için hediye alacaksınız. Takvimin: Mo 9–12 Arbeit, Di frei, Mi 14–16 Arzt. Bir zaman bul.', p: ['Tag und Uhrzeit vorschlagen', 'Auf den Vorschlag reagieren', 'Treffpunkt nennen'], w: 45, ask: 'Wann hast du Zeit? Am Montagvormittag könnte ich.', model: 'Am Montagvormittag kann ich leider nicht, weil ich bis zwölf Uhr arbeite. Hast du am Dienstag Zeit? Da habe ich frei. Wir könnten uns um zehn Uhr vor dem Kaufhaus treffen. Was hältst du davon? Gut, dann bis Dienstag um zehn!' }] }
};
/* konuların seviyesi: önce eski konular, sonra yenileri */
const GO_STUFE = { A1: 'aus ric kon unr sh v2 fra art nul plu num akk neg poss pro dat1 dem ind1 mod imp sep ort pa zei wob'.split(' '), A2: 'per par dat pd wo adj kom als neb obw hkon ref satz nst ind2 las hin part wel'.split(' '), B1: 'pra plq tem kau rel rpr kj pas pam gen gpr nde zu ifo ind paar vpr fut pad nom brl es'.split(' ') };
const GO_INFO = {
  A1: ['Dinleme 15, okuma 15 soru, bir form ve 30 kelimelik mesaj, kısa konuşma.', 'Toplam 100 puan, geçmek için en az 60. Bütün bölümlere girmen gerekir, sınav tek parça olarak tekrarlanır.', 'Dinleme yaklaşık 20, okuma 25, yazma 20, konuşma 15 dakika.'],
  A2: ['Okuma 20, dinleme 20 soru, iki kısa metin (SMS ve e-posta), üç bölümlü konuşma.', 'Toplam 100 puan, en az 60 gerekir. Yazılı bölümlerden (75 puan) en az 45, konuşmadan (25 puan) en az 15 almalısın.', 'Okuma, dinleme ve yazma yaklaşık 30’ar, konuşma 15 dakika.'],
  B1: ['Okuma 30, dinleme 30 soru, üç metin, üç bölümlü konuşma.', 'Dört ayrı modül var. Her birinde 100 üzerinden en az 60 gerekir, modüller ayrı ayrı alınabilir.', 'Okuma 65, dinleme 40, yazma 60, konuşma yaklaşık 15 dakika.']
};
/* game.js bölümleri kurarken çağırır */
const GO_T = Object.create(null), GO_S = [];
function goetheVor() { for (const i in GO_WORT) VOCAB[i] += '; ' + GO_WORT[i]; }
function goetheNach() {
  const lvOf = {}, mOf = {}; for (const [k, l, m] of GO_KONU) { lvOf[k] = l; mOf[k] = m; MIS[m].steps.splice(MIS[m].steps.length - 1, 0, { k: 'konu', t: k }); }
  for (const k in GO_TEST) GO_T[k] = GO_TEST[k].split('; ').map(x => { const [a, why] = x.split(' ~ '), [q, ...o] = a.split('|').map(y => y.trim()); return addItem(q.replace('___', o[0]).replace(/— /g, ''), '', 'q', lvOf[k], mOf[k], { o, why: why || '', npc: q, gap: 1, gk: k }); });
  for (const l of GO_SAGEN.split('\n')) { const [lv, t, r] = l.split('|'); GO_S.push({ lv, t, L: r.split(';').map(x => { const i = x.indexOf(' = '); return addItem(x.slice(0, i).trim(), x.slice(i + 3).trim(), 's', lv, { A1: 7, A2: 15, B1: 23 }[lv]); }) }); }
}
