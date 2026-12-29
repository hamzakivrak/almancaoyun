/* Şehre eklenenler (veri): boş adalar, 16 yeni dükkân türü, kişiler, konuşmalar, kelimeler. Çizim stadt3.js'te, odalar laden4.js'te. */
/* bu adalarda evlerin yerine araba işleri var */
const AUTOB = { '1,1': 'tanke', '5,4': 'parkhaus', '2,1': 'park', '3,6': 'park', '0,4': 'kfz' };
/* [tabela, artikel, anahtar, ad]: dükkân sırası world.js'deki tabela sayfasıyla aynı */
const BARS = new Set(['bar', 'kneipe', 'cocktail', 'weinlokal']);
NEU_S.push(['BOUTIQUE', 'die', 'boutique', 'die Boutique'], ['HERRENMODE', 'die', 'herren', 'die Herrenmode'], ['JEANSLADEN', 'der', 'jeans', 'der Jeansladen'], ['KINDERMODE', 'die', 'kindermode', 'die Kindermode'], ['HUTLADEN', 'der', 'hut', 'der Hutladen'], ['SECONDHAND', 'der', 'second', 'der Secondhandladen'],
  ['BAR', 'die', 'bar', 'die Bar'], ['KNEIPE', 'die', 'kneipe', 'die Kneipe'], ['COCKTAILBAR', 'die', 'cocktail', 'die Cocktailbar'], ['WEINLOKAL', 'das', 'weinlokal', 'das Weinlokal'],
  ['PIZZERIA', 'die', 'pizzeria', 'die Pizzeria'], ['SÜSSWAREN', 'der', 'suess', 'der Süßwarenladen'], ['MUSIKHAUS', 'das', 'musik', 'das Musikhaus'], ['FAHRRÄDER', 'der', 'fahrrad', 'der Fahrradladen'], ['WASCHSALON', 'der', 'waschsalon', 'der Waschsalon'], ['REISEBÜRO', 'das', 'reise', 'das Reisebüro']);
/* köşe başındaki eski türlerin yarısı yenisine döner; arka cephelere de dükkân gelir. Çocuk kursunda bar yok */
const S2 = { n: 0, h: 0, neu: [], alle: [] }; { const kd = typeof KID !== 'undefined' && KID; for (let i = 0; i < NEU_S.length + 8; i++) { const bar = i >= 8 && BARS.has(NEU_S[i - 8][2]); if (bar && kd) continue; S2.alle.push(i); if (i >= 16) S2.neu.push(i); } }
const s2Art = i => S2.n++ % 2 ? S2.neu[S2.h++ * 5 % S2.neu.length] : i, s2Hint = () => S2.alle[(S2.b = (S2.b || 0) + 11) % S2.alle.length];
{ const W5 = `die Boutique=butik=boutique=A2;die Herrenmode=erkek giyim=menswear=A2;der Jeansladen=kot mağazası=jeans shop=A2;die Kindermode=çocuk giyim=children's clothes=A2;der Hutladen=şapkacı=hat shop=A2;der Secondhandladen=ikinci el mağazası=second-hand shop=B1;die Bar=bar=bar=A2;die Kneipe=meyhane, birahane=pub=A2;die Cocktailbar=kokteyl barı=cocktail bar=B1;das Weinlokal=şarap evi=wine tavern=B1;die Pizzeria=pizzacı=pizzeria=A1;der Süßwarenladen=şekerlemeci=sweet shop=A2;das Musikhaus=müzik mağazası=music shop=A2;der Fahrradladen=bisikletçi=bike shop=A2;der Waschsalon=çamaşırhane=launderette=A2;das Reisebüro=seyahat acentesi=travel agency=A2;
der Cocktail=kokteyl=cocktail=A2;der Fruchtcocktail=meyve kokteyli=fruit cocktail=A2;der Sekt=köpüklü şarap=sparkling wine=A2;das Weißbier=buğday birası=wheat beer=B1;die Apfelschorle=sodalı elma suyu=apple spritzer=A2;der Schnaps=sert içki=schnapps=B1;der Barkeeper=barmen=bartender=B1;der Wirt=meyhaneci=landlord=B1;die Rechnung=hesap, fatura=bill=A2;das Trinkgeld=bahşiş=tip=A2;der Alkohol=alkol=alcohol=A2;betrunken=sarhoş=drunk=B1;nüchtern=ayık=sober=B1;
die Gitarre=gitar=guitar=A1;die Geige=keman=violin=A2;das Schlagzeug=bateri=drums=A2;die Flöte=flüt=flute=A2;die Trommel=davul=drum=A2;das Instrument=çalgı=instrument=A2;der Fahrradhelm=bisiklet kaskı=bike helmet=A2;die Luftpumpe=pompa=air pump=B1;die Reise=seyahat=trip=A2;der Strandurlaub=deniz tatili=beach holiday=B1;der Reiseführer=gezi rehberi=travel guide=B1;die Wäsche=çamaşır=laundry=A2;der Trockner=kurutma makinesi=dryer=B1;die Anzugjacke=takım ceketi=suit jacket=B1;der Anzug=takım elbise=suit=A2;
das Parkhaus=katlı otopark=multi-storey car park=A2;der Parkplatz=otopark=car park=A2;die Schranke=bariyer=barrier=B1;der Parkschein=park fişi=parking ticket=A2;der Kassenautomat=ödeme makinesi=pay machine=B1;die Ebene=kat, seviye=level=B1;die Rampe=rampa=ramp=B1;die Ausfahrt=çıkış (araç)=exit=A2;die Einfahrt=giriş (araç)=entrance=A2;
die Autowerkstatt=oto tamirhane=garage=A2;die Hebebühne=araç lifti=car lift=B1;die Bremse=fren=brake=A2;der Ölwechsel=yağ değişimi=oil change=B1;die Inspektion=bakım=service=B1;der Kostenvoranschlag=fiyat teklifi=estimate=B1;die Panne=araç arızası=breakdown=B1;der Pannendienst=yol yardım=breakdown service=B1;die Garantie=garanti=guarantee=B1;reparieren=tamir etmek=to repair=A2;
die Waschanlage=oto yıkama=car wash=A2;die Bürste=fırça=brush=A2;der Schaum=köpük=foam=B1;der Kofferraum=bagaj=boot=A2;tanken=yakıt almak=to fill up=A2;der Diesel=dizel=diesel=A2;das Superbenzin=kurşunsuz benzin=petrol=A2;die Ladesäule=şarj istasyonu=charging point=B1;der Liter=litre=litre=A1;volltanken=depoyu doldurmak=to fill the tank=B1;
das Rezept=reçete=prescription=A2;die Versichertenkarte=sigorta kartı=insurance card=A2;das Wartezimmer=bekleme odası=waiting room=A2;die Untersuchung=muayene=examination=B1;der Blutdruck=tansiyon=blood pressure=B1;das Stethoskop=stetoskop=stethoscope=B1;die Halsschmerzen=boğaz ağrısı=sore throat=A1;die Kopfschmerzen=baş ağrısı=headache=A1;die Bauchschmerzen=karın ağrısı=stomach ache=A1;die Rückenschmerzen=sırt ağrısı=back pain=A2;der Husten=öksürük=cough=A2;die Allergie=alerji=allergy=A2;die Krankmeldung=hastalık raporu=sick note=B1;die Beschwerden=şikâyetler=symptoms=B1;
die Feuerleiter=yangın merdiveni=fire escape=B1;das Dach=çatı=roof=A1;die Yacht=yat=yacht=A2;das Motorboot=motorlu tekne=motorboat=A2;das Sportboot=sürat teknesi=speedboat=B1;der Yachthafen=yat limanı=marina=B1;der Hafen=liman=harbour=A2;das Autohaus=oto galerisi=car dealership=A2;der Verkäufer=satıcı=salesman=A1;der Kaufvertrag=satış sözleşmesi=purchase contract=B1;die Probefahrt=deneme sürüşü=test drive=B1;der Scheinwerfer=far=headlight=B1;die Felge=jant=wheel rim=B1;der Auspuff=egzoz=exhaust=B1;der Motor=motor=engine=A2;die Motorhaube=kaput=bonnet=B1;die Windschutzscheibe=ön cam=windscreen=B1;der Pilot=pilot=pilot=A1;das Flugtaxi=uçan taksi, insan taşıyan dron=air taxi=B1;der Propeller=pervane=propeller=B1;das Deck=güverte=deck=B1;die Kabine=kabin, kamara=cabin=A2;die Reling=küpeşte=railing=B1;das Steuerrad=dümen=helm=B1;
die Anmeldung=kayıt, adres kaydı=registration=A1;die Ummeldung=adres değişikliği kaydı=change of address=B1;der Mietvertrag=kira sözleşmesi=rental contract=A2;die Wohnungsgeberbestätigung=ev sahibinin oturum onayı=landlord's confirmation=B1;die Meldebestätigung=ikamet kayıt belgesi=proof of registration=B1;der Wohnsitz=ikametgâh=place of residence=B1;der Vermieter=ev sahibi=landlord=A2;der Reisepass=pasaport=passport=A1;der Ausweis=kimlik=ID card=A1;die Aufenthaltserlaubnis=oturma izni=residence permit=A2;die Arbeitserlaubnis=çalışma izni=work permit=A2;der Aufenthaltstitel=oturum belgesi=residence title=B1;die Ausländerbehörde=yabancılar dairesi=immigration office=A2;das Bürgeramt=vatandaş bürosu=citizens' office=A2;die Behörde=resmî daire=authority=B1;das Formular=form=form=A1;die Unterschrift=imza=signature=A1;die Wartenummer=sıra numarası=queue number=A2;das Passfoto=vesikalık fotoğraf=passport photo=A1;der Fingerabdruck=parmak izi=fingerprint=B1;die Gebühr=harç, ücret=fee=A2;die Frist=son süre=deadline=B1;das Girokonto=vadesiz hesap=current account=A2;die Krankenversicherung=sağlık sigortası=health insurance=A2;die Steuernummer=vergi numarası=tax number=B1;die Steuer=vergi=tax=A2;das Finanzamt=vergi dairesi=tax office=B1;der Arbeitsvertrag=iş sözleşmesi=employment contract=A2;die Lohnabrechnung=maaş bordrosu=payslip=B1;das Gehalt=maaş=salary=A2;die Probezeit=deneme süresi=probation period=B1;die Kündigungsfrist=ihbar süresi=notice period=B1;der Rundfunkbeitrag=radyo ve televizyon katkı payı=broadcasting fee=B1;der Führerschein=ehliyet=driving licence=A2;der Integrationskurs=uyum kursu=integration course=A2;die Kaution=depozito=deposit=A2;der Bescheid=resmî karar yazısı=official notice=B1;der Briefkasten=posta kutusu=letterbox=A1;die Unterlagen=belgeler, evrak=documents=B1;die Versicherung=sigorta=insurance=A2;der Antrag=başvuru, dilekçe=application=A2;beantragen=başvurmak=to apply for=B1;ausfüllen=doldurmak=to fill in=A2;unterschreiben=imzalamak=to sign=A2;gültig=geçerli=valid=A2`;
  for (const x of W5.replace(/\n/g, '').split(';')) { const [de, tr, en, lv] = x.split('='); if (!lv) { if (x) console.error('W5', x); continue; } NEU_L[lv] += `; ${de}=${tr}`; if (!EN[de]) EN[de] = en; const m = /^(der|die|das) (.+)$/.exec(de); if (m && !ENN[m[2]]) ENN[m[2]] = en; } }
Object.assign(PEOPLE, {
  boutiq: { name: 'Frau Laurent, Boutique', f: 1, model: 'p_blazer', pitch: 1.12 }, herrn: { name: 'Herr Schneider, Herrenmode', f: 0, model: 'p_sakko', pitch: .85 }, jeansv: { name: 'Nico, Jeansladen', f: 0, model: 'p_jeans', pitch: 1.05 }, kinderm: { name: 'Frau Engel, Kindermode', f: 1, model: 'p_bluse', pitch: 1.2 }, hutm: { name: 'Herr Filz, Hutmacher', f: 0, model: 'p_weste', pitch: .8 }, secon: { name: 'Mila, Secondhand', f: 1, model: 'p_pullover', pitch: 1.1 },
  barkeep: { name: 'Barkeeper Leon', f: 0, model: 'p_weste', pitch: .95 }, wirt: { name: 'Wirt Alfred', f: 0, model: 'p_kariert', pitch: .75 }, mixer: { name: 'Barkeeperin Zoe', f: 1, model: 'p_rock', pitch: 1.1 }, somm: { name: 'Herr Traube, Weinlokal', f: 0, model: 'p_sakko', pitch: .85 },
  pizz: { name: 'Luigi, Pizzabäcker', f: 0, model: 'murat', pitch: .95 }, suessv: { name: 'Frau Zucker', f: 1, model: 'hilde', pitch: 1.1 }, musikv: { name: 'Jan, Musikhaus', f: 0, model: 'p_shirt', pitch: 1 }, radv: { name: 'Kai, Fahrradladen', f: 0, model: 'p_kariert', pitch: 1 }, waschs: { name: 'Frau Demir, Waschsalon', f: 1, model: 'p_pullover', pitch: 1 }, reiseb: { name: 'Frau Sonntag, Reisebüro', f: 1, model: 'p_blazer', pitch: 1.05 },
  kfz: { name: 'Kfz-Meister Ralf', f: 0, model: 'meister', pitch: .85 }, parkw: { name: 'Herr Lorenz, Parkhaus', f: 0, model: 'beamter', pitch: .85 }
});

Object.assign(NEU_ROLE, { boutiq: 'die Verkäuferin', herrn: 'der Verkäufer', jeansv: 'der Verkäufer', kinderm: 'die Verkäuferin', hutm: 'der Verkäufer', secon: 'die Verkäuferin', barkeep: 'der Barkeeper', wirt: 'der Wirt', mixer: 'die Verkäuferin', somm: 'der Wirt', pizz: 'der Verkäufer', suessv: 'die Verkäuferin', musikv: 'der Verkäufer', radv: 'der Verkäufer', waschs: 'die Verkäuferin', reiseb: 'die Verkäuferin', kfz: 'der Mechaniker', parkw: 'der Mann' });
/* dışarıda duranlar */
Object.assign(OUTK, { kfz: 'autowerk', parkw: 'parkhaus' }); { const L = new Set(['park', 'wald', 'bauernhof', 'lunapark', 'zoo', 'autowerk', 'parkhaus']); drau = k => L.has(k); }
const ORTE4_TXT = String.raw`

@ boutique | In der Boutique | Butikte
w A2: das Muster=desen; der Stoff=kumaş; elegant=zarif; der Ausverkauf=sezon sonu indirimi
p: Ich suche ein Kleid für eine Hochzeit. = Düğün için bir elbise arıyorum.
p: Gibt es das auch in einer anderen Farbe? = Bunun başka rengi var mı?
# A2 | boutiq | Ein Kleid für die Hochzeit | Düğün için elbise
i: Bir düğüne davetlisin, şık bir şey arıyorsun.
> Guten Tag! Suchen Sie etwas Bestimmtes? = İyi günler! Belirli bir şey mi arıyorsunuz?
? Ja, ich suche etwas Elegantes für eine Hochzeit. | Ja, ich suche etwas eleganten für eine Hochzeit. | Ja, ich suche etwas Elegantes für einer Hochzeit. ~ etwas + büyük harfli sıfat + -es; für + Akkusativ: eine.
> Wie gefällt Ihnen dieses blaue Kleid? = Bu mavi elbise hoşunuza gidiyor mu?
? Es gefällt mir sehr gut. Kann ich es anprobieren? | Es gefällt mich sehr gut. Kann ich es anprobieren? | Es gefällt mir sehr gut. Kann ich es anprobiere? ~ gefallen + Dativ: mir.
> Natürlich, die Umkleidekabine ist dort hinten. = Tabii, kabin şurada arkada.
? Danke. Passen diese Schuhe zu dem Kleid? | Danke. Passen diese Schuhe zu das Kleid? | Danke. Passt diese Schuhe zu dem Kleid? ~ passen zu + Dativ: dem Kleid.
# B1 | boutiq | Eine Reklamation | Kusurlu ürün
i: Dün aldığın bluzun düğmesi kopmuş.
> Was kann ich für Sie tun? = Sizin için ne yapabilirim?
? Ich möchte diese Bluse umtauschen, weil ein Knopf fehlt. | Ich möchte diese Bluse umtauschen, weil fehlt ein Knopf. | Ich möchte diese Bluse umzutauschen, weil ein Knopf fehlt. ~ weil → fiil sonda.
> Haben Sie den Kassenbon noch? = Fişiniz duruyor mu?
? Ja, hier ist der Bon, den ich gestern bekommen habe. | Ja, hier ist der Bon, der ich gestern bekommen habe. | Ja, hier ist der Bon, den ich habe gestern bekommen. ~ Relativsatz: den (Akkusativ), fiil sonda.
> Möchten Sie eine neue Bluse oder das Geld zurück? = Yeni bluz mu istersiniz, paranızı mı?
? Wenn es möglich ist, hätte ich gern das Geld zurück. | Wenn es möglich ist, ich hätte gern das Geld zurück. | Wenn ist es möglich, hätte ich gern das Geld zurück. ~ wenn cümlesinden sonra hemen fiil gelir.

@ herren | In der Herrenmode | Erkek giyim mağazasında
w A2: das Hemd=gömlek; die Größe=beden; der Ärmel=kol (giysi); kurz=kısa
p: Welche Größe haben Sie? = Bedeniniz kaç?
p: Die Ärmel sind zu lang. = Kolları çok uzun.
# A2 | herrn | Ein Hemd fürs Büro | Ofis için gömlek
i: Yeni işin için gömlek alacaksın.
> Guten Tag! Welche Größe tragen Sie? = İyi günler! Kaç beden giyiyorsunuz?
? Ich trage Größe 40. | Ich trage Größe von 40. | Ich trägt Größe 40. ~ ich trage.
> Lieber ein weißes oder ein blaues Hemd? = Beyaz mı, mavi gömlek mi?
? Lieber ein weißes Hemd, bitte. | Lieber ein weißer Hemd, bitte. | Lieber einen weißen Hemd, bitte. ~ das Hemd → ein weißes Hemd.
> Dazu passt diese Krawatte sehr gut. = Bu kravat ona çok yakışır.
? Gut, dann nehme ich beides. | Gut, dann ich nehme beides. | Gut, dann nehme ich beide es. ~ dann → fiil 2. sırada; beides = ikisini de.

@ jeans | Im Jeansladen | Kot mağazasında
w A1: die Hose=pantolon; eng=dar; lang=uzun; blau=mavi
p: Die Jeans ist mir zu eng. = Kot bana çok dar.
p: Haben Sie die auch in Schwarz? = Bunun siyahı da var mı?
# A1 | jeansv | Die Jeans ist zu lang | Kot çok uzun
i: Bir kot deniyorsun ama tam olmadı.
> Hi! Passt dir die Jeans? = Selam! Kot oldu mu?
? Nein, sie ist zu lang. | Nein, er ist zu lang. | Nein, sie ist zu langen. ~ die Jeans → sie.
> Möchtest du eine kürzere? = Daha kısasını ister misin?
? Ja, bitte. Haben Sie die auch in Schwarz? | Ja, bitte. Haben Sie der auch in Schwarz? | Ja, bitte. Hast Sie die auch in Schwarz? ~ die Jeans → die; Sie haben.
> Klar, hier ist sie. Sie kostet 18 Euro. = Tabii, işte burada. 18 euro.
? Super, die nehme ich. | Super, die ich nehme. | Super, der nehme ich. ~ die (Jeans) başta → fiil 2. sırada.

@ kindermode | In der Kindermode | Çocuk giyim mağazasında
w A1: das Kind=çocuk; klein=küçük; groß=büyük; warm=sıcak
p: Mein Sohn ist fünf Jahre alt. = Oğlum beş yaşında.
p: Er braucht eine warme Jacke. = Ona sıcak tutan bir ceket lazım.
# A1 | kinderm | Eine Jacke für ein Kind | Çocuk için ceket
i: Küçük yeğenine hediye ceket alacaksın.
> Guten Tag! Wie alt ist das Kind? = İyi günler! Çocuk kaç yaşında?
? Es ist fünf Jahre alt. | Es hat fünf Jahre alt. | Es ist fünf Jahr alt. ~ Yaş: sein + Jahre alt.
> Welche Farbe mag es? = Hangi rengi seviyor?
? Es mag Rot und Gelb. | Es mögt Rot und Gelb. | Es mage Rot und Gelb. ~ mögen → es mag.
> Dann ist diese rote Jacke perfekt. = O zaman bu kırmızı ceket tam uygun.
? Sehr schön! Können Sie sie bitte einpacken? | Sehr schön! Können Sie sie bitte einzupacken? | Sehr schön! Können Sie er bitte einpacken? ~ die Jacke → sie; können + yalın fiil.

@ hut | Im Hutladen | Şapkacıda
w A2: aufsetzen=takmak (şapka); der Spiegel=ayna; bequem=rahat; modisch=modaya uygun
p: Setzen Sie den Hut mal auf! = Şapkayı bir takın!
p: Der Hut ist mir zu groß. = Şapka bana büyük.
# A2 | hutm | Der richtige Hut | Doğru şapka
i: Güneşten korunmak için şapka bakıyorsun.
> Setzen Sie den Strohhut ruhig einmal auf! = Hasır şapkayı çekinmeden bir takın!
? Gern. Wo ist denn der Spiegel? | Gern. Wo ist denn den Spiegel? | Gern. Wohin ist denn der Spiegel? ~ wo ist + Nominativ: der Spiegel.
> Gleich neben der Tür. Und, wie sitzt er? = Hemen kapının yanında. Nasıl oturdu?
? Er ist bequem, aber ein bisschen zu groß. | Er ist bequem, aber ein bisschen zu größer. | Es ist bequem, aber ein bisschen zu groß. ~ der Hut → er; zu + yalın sıfat.
> Dann gebe ich Ihnen eine Nummer kleiner. = O zaman bir numara küçüğünü vereyim.
? Ja, der sitzt viel besser als der andere. | Ja, der sitzt viel besser wie der andere. | Ja, der sitzt viel guter als der andere. ~ gut → besser als.

@ second | Im Secondhandladen | İkinci el mağazasında
w B1: gebraucht=kullanılmış; der Zustand=durum; handeln=pazarlık etmek; nachhaltig=sürdürülebilir
p: Kann man über den Preis noch reden? = Fiyatta pazarlık olur mu?
p: Die Jacke ist gebraucht, aber wie neu. = Ceket kullanılmış ama yeni gibi.
# B1 | secon | Über den Preis reden | Pazarlık
i: Beğendiğin ceket biraz pahalı. Pazarlık yapacaksın.
> Die Jacke ist gebraucht, aber in sehr gutem Zustand. = Ceket kullanılmış ama durumu çok iyi.
? Sie gefällt mir, obwohl sie ein bisschen teuer ist. | Sie gefällt mir, obwohl sie ist ein bisschen teuer. | Sie gefällt mich, obwohl sie ein bisschen teuer ist. ~ obwohl → fiil sonda; gefallen + Dativ.
> Sie kostet 20 Euro. An welchen Preis haben Sie gedacht? = 20 euro. Aklınızda nasıl bir fiyat vardı?
? Wären Sie mit 15 Euro einverstanden? | Wären Sie mit 15 Euro einverstanden sein? | Würden Sie mit 15 Euro einverstanden? ~ einverstanden sein mit → wären Sie … einverstanden?
> Sagen wir 17, dann gehört sie Ihnen. = 17 diyelim, sizin olsun.
? Abgemacht! Gebrauchte Kleidung zu kaufen ist auch gut für die Umwelt. | Abgemacht! Gebrauchte Kleidung kaufen zu ist auch gut für die Umwelt. | Abgemacht! Gebrauchte Kleidung zu kaufen ist auch gut für der Umwelt. ~ zu + Infinitiv; für + Akkusativ: die Umwelt.

@ bar | In der Bar | Barda
w A2: bestellen=sipariş etmek; bezahlen=ödemek; Prost!=Şerefe!; der Gast=müşteri, konuk
p: Ich möchte bitte etwas ohne Alkohol. = Alkolsüz bir şey istiyorum lütfen.
p: Zusammen oder getrennt? = Birlikte mi, ayrı ayrı mı?
# A2 | barkeep | Etwas ohne Alkohol | Alkolsüz bir şey
i: Arabayla geldin, alkolsüz bir şey istiyorsun.
> Guten Abend! Was darf es sein? = İyi akşamlar! Ne alırdınız?
? Ich muss noch fahren. Haben Sie etwas ohne Alkohol? | Ich muss noch zu fahren. Haben Sie etwas ohne Alkohol? | Ich muss noch fahren. Haben Sie etwas ohne den Alkohol nicht? ~ müssen + yalın fiil; ohne + isim.
> Klar, ich empfehle Ihnen unseren Fruchtcocktail. = Tabii, meyve kokteylimizi öneririm.
? Der klingt gut. Den nehme ich. | Der klingt gut. Der nehme ich. | Den klingt gut. Den nehme ich. ~ Özne: der; nesne: den.
> Zahlen Sie bar oder mit Karte? = Nakit mi, kartla mı ödersiniz?
? Mit Karte, bitte. Stimmt so. | Mit der Karten, bitte. Stimmt so. | Mit Karte, bitte. Stimme so. ~ Stimmt so! = Üstü kalsın!
# B1 | barkeep | Wie kommst du nach Hause? | Eve nasıl gideceksin?
i: Barmen, içki içen bir müşteriyi eve göndermeye çalışıyor. Ona katıl.
> Ihr Freund hat getrunken und will noch fahren. = Arkadaşınız içki içti ve araba kullanmak istiyor.
? Das lasse ich nicht zu. Wer trinkt, darf nicht fahren. | Das lasse ich nicht zu. Wer trinkt, darf nicht zu fahren. | Das zulasse ich nicht. Wer trinkt, darf nicht fahren. ~ zulassen ayrılır: lasse … zu; dürfen + yalın fiil.
> Soll ich ihm ein Taxi rufen? = Ona taksi çağırayım mı?
? Ja, das wäre sehr nett von Ihnen. | Ja, das wäre sehr nett bei Ihnen. | Ja, das würde sehr nett von Ihnen. ~ nett von + Dativ; wäre = olurdu.
> Das Auto kann er morgen abholen. = Arabayı yarın alabilir.
? Genau. Hauptsache, er kommt sicher nach Hause. | Genau. Hauptsache, er kommt sicher zu Hause. | Genau. Hauptsache, kommt er sicher nach Hause. ~ nach Hause = eve (yön).

@ kneipe | In der Kneipe | Meyhanede
w A2: der Tisch=masa; frei=boş; reserviert=ayrılmış; die Runde=tur (içki)
p: Ist hier noch frei? = Burası boş mu?
p: Die nächste Runde geht auf mich. = Sıradaki tur benden.
# A2 | wirt | Ist hier noch frei? | Burası boş mu?
i: Kalabalık bir meyhanede yer arıyorsun.
> Abend! Suchst du einen Platz? = İyi akşamlar! Yer mi arıyorsun?
? Ja. Ist der Tisch am Fenster noch frei? | Ja. Ist den Tisch am Fenster noch frei? | Ja. Ist der Tisch an dem Fenster noch freie? ~ Özne Nominativ: der Tisch.
> Der ist ab acht Uhr reserviert. Bis dahin kannst du dort sitzen. = Saat sekizden itibaren ayrılmış. O zamana kadar oturabilirsin.
? Kein Problem, ich bleibe nur eine Stunde. | Kein Problem, ich bleibe nur ein Stunde. | Kein Problem, ich bleiben nur eine Stunde. ~ die Stunde → eine.
> Heute Abend zeigen wir das Fußballspiel. = Bu akşam maçı gösteriyoruz.
? Toll! Dann komme ich später mit Freunden wieder. | Toll! Dann ich komme später mit Freunden wieder. | Toll! Dann komme ich später mit Freunde wieder. ~ mit + Dativ çoğul: Freunden.

@ cocktail | In der Cocktailbar | Kokteyl barında
w B1: mischen=karıştırmak; die Zutat=malzeme; die Minze=nane; süß=tatlı
p: Was ist da alles drin? = İçinde neler var?
p: Bitte nicht zu süß! = Çok tatlı olmasın lütfen!
# B1 | mixer | Was ist da drin? | İçinde ne var?
i: Menüdeki kokteylin içindekileri merak ediyorsun.
> Möchtest du unseren Hauscocktail probieren? = Ev kokteylimizi denemek ister misin?
? Kommt darauf an, was drin ist. | Kommt darauf an, was ist drin. | Kommt darüber an, was drin ist. ~ es kommt darauf an + yan cümle: fiil sonda.
> Minze, Limette und Ananassaft. Man kann ihn auch ohne Alkohol bestellen. = Nane, limon ve ananas suyu. Alkolsüz de istenebilir.
? Dann bitte einen, der nicht zu süß ist. | Dann bitte einen, der ist nicht zu süß. | Dann bitte einen, den nicht zu süß ist. ~ Relativsatz: der (özne), fiil sonda.
> Den mache ich dir gern. Setz dich doch! = Seve seve yaparım. Otursana!
? Danke, ich setze mich an die Theke. | Danke, ich setze mich an der Theke. | Danke, ich sitze mich an die Theke. ~ sich setzen + Akkusativ (yön): an die Theke.

@ weinlokal | Im Weinlokal | Şarap evinde
w B1: trocken=sek; empfehlen=önermek; die Traube=üzüm; die Region=bölge
p: Welchen Wein empfehlen Sie zum Käse? = Peynirin yanına hangi şarabı önerirsiniz?
p: Der Wein kommt aus der Region. = Şarap bu bölgeden.
# B1 | somm | Eine Empfehlung | Öneri istemek
i: Yemeğe uygun içecek soruyorsun.
> Guten Abend! Essen Sie auch etwas? = İyi akşamlar! Yemek de yiyecek misiniz?
? Ja, was würden Sie zum Käse empfehlen? | Ja, was würden Sie zum Käse zu empfehlen? | Ja, was wären Sie zum Käse empfehlen? ~ würden + yalın fiil.
> Dazu passt unser Wein, der hier in der Region gemacht wird. = Yanına bu bölgede yapılan şarabımız uyar.
? Interessant. Seit wann wird hier Wein gemacht? | Interessant. Seit wann wird hier Wein machen? | Interessant. Seit wann werdet hier Wein gemacht? ~ Passiv: wird … gemacht.
> Seit über zweihundert Jahren. Für Autofahrer gibt es Traubensaft. = İki yüz yılı aşkındır. Araba kullananlara üzüm suyu var.
? Gut, dass Sie auch an die Autofahrer denken. | Gut, dass Sie denken auch an die Autofahrer. | Gut, dass Sie auch an den Autofahrern denken. ~ dass → fiil sonda; denken an + Akkusativ.

@ pizzeria | In der Pizzeria | Pizzacıda
w A1: der Käse=peynir; die Tomate=domates; der Pilz=mantar; scharf=acı
p: Eine Pizza mit Pilzen, bitte. = Mantarlı bir pizza lütfen.
p: Zum Mitnehmen, bitte. = Paket olsun lütfen.
# A1 | pizz | Eine Pizza zum Mitnehmen | Paket pizza
i: Akşam için pizza alacaksın.
> Ciao! Welche Pizza möchtest du? = Merhaba! Hangi pizzayı istersin?
? Eine Pizza mit Käse und Tomaten, bitte. | Ein Pizza mit Käse und Tomaten, bitte. | Eine Pizza mit Käse und Tomate sind, bitte. ~ die Pizza → eine.
> Möchtest du sie scharf? = Acılı mı istersin?
? Nein, bitte nicht scharf. | Nein, bitte kein scharf. | Nein, bitte nicht scharfe. ~ Sıfatı nicht ile olumsuzlarız.
> Hier essen oder mitnehmen? = Burada mı yersin, götürür müsün?
? Zum Mitnehmen, bitte. | Zu Mitnehmen, bitte. | Für mitnehmen, bitte. ~ zum Mitnehmen = paket.

@ suess | Im Süßwarenladen | Şekerlemecide
w A1: süß=tatlı; lecker=lezzetli; die Schokolade=çikolata; die Tüte=poşet
p: Ich hätte gern 100 Gramm davon. = Bundan 100 gram istiyorum.
p: Was schmeckt am besten? = En lezzetlisi hangisi?
# A1 | suessv | Eine Tüte Süßigkeiten | Bir poşet şekerleme
i: Doğum günü için şekerleme alıyorsun.
> Guten Tag! Was möchtest du? = İyi günler! Ne istersin?
? Ich möchte eine Tüte Süßigkeiten. | Ich möchte ein Tüte Süßigkeiten. | Ich möchten eine Tüte Süßigkeiten. ~ die Tüte → eine.
> Magst du Schokolade? = Çikolata sever misin?
? Ja, ich esse sehr gern Schokolade. | Ja, ich esse sehr gut Schokolade. | Ja, ich isst sehr gern Schokolade. ~ gern + fiil = severek; ich esse.
> Das macht drei Euro. = Üç euro tutuyor.
? Hier, bitte. Ist das ein Geschenk für mich? | Hier, bitte. Ist das ein Geschenk für ich? | Hier, bitte. Ist das einen Geschenk für mich? ~ für + Akkusativ: mich.

@ musik | Im Musikhaus | Müzik mağazasında
w A2: spielen=çalmak; üben=alıştırma yapmak; laut=yüksek sesli; leise=kısık
p: Spielen Sie ein Instrument? = Bir çalgı çalıyor musunuz?
p: Ich lerne seit einem Jahr Gitarre. = Bir yıldır gitar öğreniyorum.
# A2 | musikv | Welches Instrument? | Hangi çalgı?
i: Yeni bir çalgıya başlamak istiyorsun.
> Hallo! Spielst du schon ein Instrument? = Merhaba! Bir çalgı çalıyor musun?
? Ich spiele seit zwei Jahren Gitarre. | Ich spiele seit zwei Jahre Gitarre. | Ich spiele für zwei Jahren Gitarre. ~ seit + Dativ çoğul: Jahren.
> Super! Willst du diese hier mal ausprobieren? = Harika! Şunu bir denemek ister misin?
? Gern, aber ich will nicht zu laut spielen. | Gern, aber ich will nicht zu laut zu spielen. | Gern, aber ich wille nicht zu laut spielen. ~ wollen + yalın fiil; ich will.
> Hier stört es niemanden. = Burada kimseyi rahatsız etmez.
? Sie klingt viel schöner als meine alte. | Sie klingt viel schöner wie meine alte. | Sie klingt viel mehr schön als meine alte. ~ Komparativ + als.

@ fahrrad | Im Fahrradladen | Bisikletçide
w A2: der Reifen=lastik; platt=patlak, sönük; der Sattel=sele; die Klingel=zil
p: Mein Reifen ist platt. = Lastiğim patlak.
p: Wann ist das Fahrrad fertig? = Bisiklet ne zaman hazır olur?
# A2 | radv | Ein platter Reifen | Patlak lastik
i: Bisikletinin lastiği patladı.
> Hallo! Was ist denn mit dem Fahrrad los? = Merhaba! Bisikletin nesi var?
? Der Reifen ist platt und die Bremse funktioniert nicht. | Den Reifen ist platt und die Bremse funktioniert nicht. | Der Reifen ist platt und die Bremse nicht funktioniert. ~ Nominativ: der Reifen; nicht sonda.
> Das kann ich reparieren. Brauchst du es heute noch? = Onu tamir ederim. Bugün lazım mı?
? Nein, ich kann es morgen abholen. | Nein, ich kann es morgen abhole. | Nein, ich kann ihn morgen abholen. ~ das Fahrrad → es; kann + yalın fiil.
> Und fahr bitte immer mit Helm! = Ve lütfen hep kaskla sür!
? Ja, einen Helm brauche ich auch noch. | Ja, ein Helm brauche ich auch noch. | Ja, einen Helm ich brauche auch noch. ~ der Helm → einen Helm (Akkusativ).

@ waschsalon | Im Waschsalon | Çamaşırhanede
w A2: waschen=yıkamak; trocknen=kurutmak; die Münze=bozuk para; sauber=temiz
p: Wie funktioniert die Maschine? = Makine nasıl çalışıyor?
p: Die Wäsche ist in einer Stunde fertig. = Çamaşır bir saatte hazır.
# A2 | waschs | Wie funktioniert die Maschine? | Makine nasıl çalışıyor?
i: Evdeki makinen bozuldu, çamaşırhaneye geldin.
> Kann ich Ihnen helfen? = Yardım edebilir miyim?
? Ja, wie funktioniert diese Waschmaschine? | Ja, wie diese Waschmaschine funktioniert? | Ja, wie funktionieren diese Waschmaschine? ~ Soruda fiil 2. sırada.
> Zuerst werfen Sie vier Euro ein, dann drücken Sie auf Start. = Önce dört euro atın, sonra başlata basın.
? Und wohin kommt das Waschmittel? | Und wo kommt das Waschmittel? | Und wohin kommt die Waschmittel? ~ Yön: wohin; das Waschmittel.
> In das kleine Fach oben. Bitte bei 40 Grad waschen! = Üstteki küçük göze. 40 derecede yıkayın lütfen!
? Danke, dass Sie mir geholfen haben. | Danke, dass Sie mich geholfen haben. | Danke, dass Sie haben mir geholfen. ~ helfen + Dativ: mir; dass → fiil sonda.

@ reise | Im Reisebüro | Seyahat acentesinde
w A2: buchen=rezervasyon yapmak; der Flug=uçuş; das Meer=deniz; die Berge=dağlar
p: Wir möchten im Sommer ans Meer fahren. = Yazın denize gitmek istiyoruz.
p: Ist das Frühstück inklusive? = Kahvaltı dahil mi?
# A2 | reiseb | Urlaub am Meer | Deniz tatili
i: Yaz tatili planlıyorsun.
> Guten Tag! Wohin möchten Sie reisen? = İyi günler! Nereye gitmek istersiniz?
? Wir möchten im August ans Meer fahren. | Wir möchten am August ans Meer fahren. | Wir möchten im August am Meer zu fahren. ~ Aylarda im; yön: ans Meer.
> Für wie viele Personen? = Kaç kişi için?
? Für zwei Erwachsene und ein Kind. | Für zwei Erwachsene und einen Kind. | Für zwei Erwachsener und ein Kind. ~ für + Akkusativ: ein Kind.
> In diesem Hotel ist das Frühstück inklusive. = Bu otelde kahvaltı dahil.
? Schön. Wie weit ist es vom Hotel zum Strand? | Schön. Wie weit ist es vom Hotel zu Strand? | Schön. Wie weit es ist vom Hotel zum Strand? ~ zu + dem = zum.
# B1 | reiseb | Der Flug wurde verschoben | Uçuş ertelendi
i: Uçuşun değişti, çözüm arıyorsun.
> Leider wurde Ihr Flug auf Sonntag verschoben. = Maalesef uçuşunuz pazara ertelendi.
? Das ist schlecht, denn ich muss am Montag arbeiten. | Das ist schlecht, denn ich am Montag arbeiten muss. | Das ist schlecht, weil ich muss am Montag arbeiten. ~ denn → normal sıra; weil → fiil sonda.
> Sie könnten auch einen Tag früher fliegen. = Bir gün önce de uçabilirsiniz.
? Müsste ich dafür etwas extra bezahlen? | Müsste ich dafür etwas extra zu bezahlen? | Müsste ich für das etwas extra bezahle? ~ für das → dafür; müssen + yalın fiil.
> Nein, die Fluggesellschaft übernimmt die Kosten. = Hayır, masrafı havayolu karşılıyor.
? Dann buchen Sie mich bitte um. | Dann umbuchen Sie mich bitte. | Dann buchen Sie mir bitte um. ~ umbuchen ayrılır: buchen … um; mich.

@ autowerk | In der Autowerkstatt | Oto tamirhanede
w A2: der Motor=motor; das Öl=yağ; kaputt=bozuk; der Termin=randevu
w B1: das Geräusch=ses, gürültü; die Rechnung=fatura; abholen=teslim almak; der Schaden=hasar
p: Mein Auto macht komische Geräusche. = Arabam garip sesler çıkarıyor.
p: Was wird das ungefähr kosten? = Bu yaklaşık ne tutar?
# A2 | kfz | Das Auto macht Geräusche | Arabadan ses geliyor
i: Arabandan tuhaf sesler geliyor, ustaya anlat.
> Tag! Was ist denn kaputt? = İyi günler! Ne bozuldu?
? Mein Auto macht komische Geräusche. | Mein Auto macht komischen Geräusche. | Mein Auto machen komische Geräusche. ~ das Auto macht; çoğul Akkusativ: komische.
> Seit wann hören Sie das Geräusch? = Bu sesi ne zamandır duyuyorsunuz?
? Seit gestern, und nur beim Bremsen. | Seit gestern, und nur bei Bremsen. | Vor gestern, und nur beim Bremsen. ~ seit = -den beri; beim Bremsen = fren yaparken.
> Dann sind es die Bremsen. Ich sehe sie mir an. = O zaman frenlerdir. Bir bakayım.
? Wann kann ich das Auto wieder abholen? | Wann kann ich das Auto wieder abzuholen? | Wann ich kann das Auto wieder abholen? ~ Soruda fiil 2. sırada; können + yalın fiil.
# B1 | kfz | Der Kostenvoranschlag | Fiyat teklifi
i: Tamir pahalı olabilir, önce fiyat soruyorsun.
> Die Bremsen müssen erneuert werden. = Frenlerin yenilenmesi gerekiyor.
? Könnten Sie mir vorher sagen, was das kostet? | Könnten Sie mir vorher sagen, was kostet das? | Könnten Sie mich vorher sagen, was das kostet? ~ Dolaylı soru: fiil sonda; sagen + Dativ: mir.
> Mit Arbeitszeit ungefähr 80 Euro. = İşçilikle yaklaşık 80 euro.
? Gut. Rufen Sie mich bitte an, falls es teurer wird. | Gut. Rufen Sie mich bitte an, falls es wird teurer. | Gut. Anrufen Sie mich bitte, falls es teurer wird. ~ falls → fiil sonda; anrufen ayrılır.
> Mache ich. Auf die Reparatur haben Sie zwei Jahre Garantie. = Tamam. Tamirin iki yıl garantisi var.
? Das beruhigt mich. Vielen Dank! | Das beruhigt mir. Vielen Dank! | Das mich beruhigt. Vielen Dank! ~ beruhigen + Akkusativ: mich.

@ parkhaus | Im Parkhaus | Katlı otoparkta
w A2: parken=park etmek; besetzt=dolu; das Stockwerk=kat; die Stunde=saat (süre)
p: Wo kann ich den Parkschein bezahlen? = Park fişini nerede ödeyebilirim?
p: Auf welcher Ebene steht mein Auto? = Arabam hangi katta?
# A2 | parkw | Ich finde mein Auto nicht | Arabamı bulamıyorum
i: Arabanı hangi kata bıraktığını unuttun.
> Kann ich Ihnen helfen? Sie suchen doch etwas. = Yardım edeyim mi? Bir şey arıyorsunuz galiba.
? Ja, ich finde mein Auto nicht mehr. | Ja, ich finde meinen Auto nicht mehr. | Ja, ich nicht mehr finde mein Auto. ~ das Auto → mein Auto.
> Wissen Sie noch, auf welcher Ebene Sie geparkt haben? = Hangi kata park ettiğinizi hatırlıyor musunuz?
? Ich glaube, auf der zweiten Ebene. | Ich glaube, auf die zweite Ebene. | Ich glaube, auf der zwei Ebene. ~ Yer bildirir: auf + Dativ: der zweiten Ebene.
> Dann fahren Sie die Rampe hoch und schauen Sie rechts. = O zaman rampadan çıkıp sağa bakın.
? Danke! Und wo bezahle ich den Parkschein? | Danke! Und wo bezahle ich der Parkschein? | Danke! Und wohin bezahle ich den Parkschein? ~ bezahlen + Akkusativ: den Parkschein.
`;
/* çocuk ve kısa kurslar için birer kısa konuşma */
const ORT4_TXT = `
boutique | boutiq | Gefällt dir das Kleid? = Do you like the dress? = Elbiseyi beğendin mi? | Ja, es ist schön! = Yes, it is beautiful! = Evet, çok güzel! | Ja, es ist ein Bus! = Yes, it is a bus! = Evet, o bir otobüs! | Ja, es sind schön! ; Ja, es schön ist! | Yes, it are beautiful! ; Yes, is it beautiful!
herren | herrn | Suchst du ein Hemd? = Are you looking for a shirt? = Gömlek mi arıyorsun? | Ja, ein blaues Hemd. = Yes, a blue shirt. = Evet, mavi bir gömlek. | Ja, ein Hemd zum Essen. = Yes, a shirt to eat. = Evet, yemek için bir gömlek. | Ja, einen blau Hemd. ; Ja, ein Hemd blaue. | Yes, a shirt blue. ; Yes, an blue shirt.
jeans | jeansv | Passt die Hose? = Do the trousers fit? = Pantolon oldu mu? | Nein, sie ist zu lang. = No, they are too long. = Hayır, çok uzun. | Nein, sie ist zu müde. = No, they are too tired. = Hayır, çok yorgun. | Nein, sie sind zu lange. ; Nein, sie zu lang ist. | No, they is too long. ; No, they are to long.
kindermode | kinderm | Welche Farbe magst du? = Which colour do you like? = Hangi rengi seversin? | Ich mag Rot. = I like red. = Kırmızıyı severim. | Ich mag Montag. = I like Monday. = Pazartesiyi severim. | Ich mage Rot. ; Ich mögen Rot. | I likes red. ; I am like red.
hut | hutm | Möchtest du den Hut? = Would you like the hat? = Şapkayı ister misin? | Ja, bitte! = Yes, please! = Evet, lütfen! | Ja, gute Nacht! = Yes, good night! = Evet, iyi geceler! | Ja, bitten! ; Ja, ich bitte Hut! | Yes, I please! ; Yes, pleased!
second | secon | Ist die Jacke warm? = Is the jacket warm? = Ceket sıcak tutuyor mu? | Ja, sie ist warm. = Yes, it is warm. = Evet, sıcak tutuyor. | Ja, sie ist eine Suppe. = Yes, it is a soup. = Evet, o bir çorba. | Ja, er ist warm. ; Ja, sie warm. | Yes, it warm. ; Yes, she is warm it.
bar | barkeep | Möchtest du einen Saft? = Would you like some juice? = Meyve suyu ister misin? | Ja, einen Saft, bitte. = Yes, some juice, please. = Evet, bir meyve suyu lütfen. | Ja, einen Schuh, bitte. = Yes, a shoe, please. = Evet, bir ayakkabı lütfen. | Ja, ein Saft, bitten. ; Ja, eine Saft, bitte. | Yes, some juices please it. ; Yes, a juice some, please.
kneipe | wirt | Hast du Hunger? = Are you hungry? = Aç mısın? | Ja, ich habe Hunger. = Yes, I am hungry. = Evet, açım. | Ja, ich habe eine Kuh. = Yes, I have a cow. = Evet, bir ineğim var. | Ja, ich bin Hunger. ; Ja, ich hat Hunger. | Yes, I have hungry. ; Yes, I is hungry.
cocktail | mixer | Möchtest du etwas Süßes? = Would you like something sweet? = Tatlı bir şey ister misin? | Ja, sehr gern! = Yes, very much! = Evet, çok isterim! | Ja, sehr alt! = Yes, very old! = Evet, çok yaşlı! | Ja, viel gern! ; Ja, sehr gerne ich! | Yes, very many! ; Yes, much very!
weinlokal | somm | Trinkst du Traubensaft? = Do you drink grape juice? = Üzüm suyu içer misin? | Ja, der ist lecker. = Yes, it is tasty. = Evet, çok lezzetli. | Ja, der ist traurig. = Yes, it is sad. = Evet, çok üzgün. | Ja, der sind lecker. ; Ja, den ist lecker. | Yes, it are tasty. ; Yes, it tasty is.
pizzeria | pizz | Magst du Pizza? = Do you like pizza? = Pizza sever misin? | Ja, mit viel Käse! = Yes, with lots of cheese! = Evet, bol peynirli! | Ja, mit viel Sand! = Yes, with lots of sand! = Evet, bol kumlu! | Ja, mit vielen Käse! ; Ja, viel mit Käse! | Yes, with lots cheese! ; Yes, with many cheese!
suess | suessv | Möchtest du einen Keks? = Would you like a biscuit? = Kurabiye ister misin? | Ja, einen Keks, bitte. = Yes, a biscuit, please. = Evet, bir kurabiye lütfen. | Ja, ein Haus, bitte. = Yes, a house, please. = Evet, bir ev lütfen. | Ja, eine Keks, bitte. ; Ja, Keks ein, bitte. | Yes, an biscuit, please. ; Yes, biscuit a, please.
musik | musikv | Spielst du Gitarre? = Do you play the guitar? = Gitar çalar mısın? | Ja, ich spiele gern. = Yes, I like playing. = Evet, severek çalarım. | Ja, ich esse sie gern. = Yes, I like eating it. = Evet, onu severek yerim. | Ja, ich spielen gern. ; Ja, ich spiele gerne es ist. | Yes, I likes playing. ; Yes, I like play it is.
fahrrad | radv | Kannst du Rad fahren? = Can you ride a bike? = Bisiklete binebilir misin? | Ja, ich kann das gut. = Yes, I can do that well. = Evet, iyi yapabilirim. | Ja, ich bin ein Rad. = Yes, I am a bike. = Evet, ben bir bisikletim. | Ja, ich kannst das gut. ; Ja, ich kann das guter. | Yes, I can that good do. ; Yes, I cans do that well.
waschsalon | waschs | Ist dein T-Shirt sauber? = Is your T-shirt clean? = Tişörtün temiz mi? | Nein, es ist schmutzig. = No, it is dirty. = Hayır, kirli. | Nein, es ist ein Hund. = No, it is a dog. = Hayır, o bir köpek. | Nein, er sind schmutzig. ; Nein, es schmutzig ist. | No, it are dirty. ; No, it dirty is.
reise | reiseb | Wohin möchtest du fahren? = Where would you like to go? = Nereye gitmek istersin? | Ans Meer, bitte! = To the sea, please! = Denize, lütfen! | In die Tasse, bitte! = Into the cup, please! = Fincanın içine, lütfen! | An Meer das, bitte! ; Zu Meer, bitte! | At sea to, please! ; In the sea to, please!
autowerk | kfz | Ist dein Auto kaputt? = Is your car broken? = Araban bozuk mu? | Ja, bitte hilf mir! = Yes, please help me! = Evet, lütfen yardım et! | Ja, bitte iss es! = Yes, please eat it! = Evet, lütfen onu ye! | Ja, bitte hilf mich! ; Ja, bitte helfe ich! | Yes, please help I! ; Yes, please helps me!
parkhaus | parkw | Wo ist dein Auto? = Where is your car? = Araban nerede? | Es ist oben. = It is upstairs. = Yukarıda. | Es ist im Käse. = It is in the cheese. = Peynirin içinde. | Es sind oben. ; Er oben ist. | It are upstairs. ; It is upstair the.
`;
/* giriş ve çıkış şeritleri (ada ortasına göre x), güney kaldırımından */
const AUTOL = { tanke: [-12, 12], parkhaus: [-17.5, 17.5], park: [-17, 17], kfz: [-7, 7] }, s2Lane = (() => { const L = []; for (const k in AUTOB) { const [i, j] = k.split(',').map(Number); L.push([i, j, AUTOL[AUTOB[k]]]); } L.push([7, 7, AUTOL.tanke]); return L; })();
const s2Frei = (x, z) => s2Lane.some(([i, j, L]) => { const dx = x - (i - 3.5) * 64, dz = z - (j - 3.5) * 64; return dz > 19 && dz < 28 && Math.abs(dx) < 26 && L.some(l => Math.abs(dx - l) < 5.2); });
