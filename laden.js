/* Yeni dükkânlar ve mekânlar: kelimeler, kişiler, konuşmalar. world.js, places.js ve kurz.js bunları okur. */
/* Almanca = Türkçe = İngilizce = seviye */
const NEU_W = `der Tiger=kaplan=tiger=A1;der Leopard=leopar=leopard=A2;die Giraffe=zürafa=giraffe=A1;das Zebra=zebra=zebra=A1;das Nashorn=gergedan=rhinoceros=A2;das Nilpferd=su aygırı=hippopotamus=A2;das Krokodil=timsah=crocodile=A1;der Flamingo=flamingo=flamingo=A2;der Braunbär=boz ayı=brown bear=A2;der Eisbär=kutup ayısı=polar bear=A2;der Pinguin=penguen=penguin=A1;der Panda=panda=panda=A1;der Gorilla=goril=gorilla=A2;der Hirsch=geyik=deer=A2;das Kamel=deve=camel=A1;der Vogel Strauß=devekuşu=ostrich=B1;das Känguru=kanguru=kangaroo=A2;die Robbe=fok=seal=A2;die Schildkröte=kaplumbağa=tortoise=A2;der Pfau=tavus kuşu=peacock=B1;das Futter=yem=animal food=A2;der Bambus=bambu=bamboo=B1;der Rüssel=hortum (fil)=trunk=B1;das Fell=post, kürk=fur=A2;der Kaffee=kahve=coffee=A1;der Tee=çay=tea=A1;das Müsli=müsli=muesli=A1;die Chips=cips=crisps=A1;der Keks=kurabiye=biscuit=A1;der Zucker=şeker=sugar=A1;das Salz=tuz=salt=A1;das Öl=yağ=oil=A1;der Ketchup=ketçap=ketchup=A1;der Senf=hardal=mustard=A2;die Dose=konserve kutusu=tin=A2;der Thunfisch=ton balığı=tuna=A2;die Pizza=pizza=pizza=A1;der Joghurt=yoğurt=yoghurt=A1;die Cola=kola=cola=A1;das Bier=bira=beer=A1;der Wein=şarap=wine=A1;die Limonade=gazoz=lemonade=A1;der Fisch=balık=fish=A1;das Hähnchen=piliç=roast chicken=A1;die Süßigkeit=şekerleme=sweets=A2;der Kaugummi=sakız=chewing gum=A2;das Sandwich=sandviç=sandwich=A1;die Pommes=patates kızartması=chips=A1;der Döner=döner=doner kebab=A1;die Suppe=çorba=soup=A1;
das Waschmittel=çamaşır deterjanı=washing powder=A2;das Spülmittel=bulaşık deterjanı=washing-up liquid=A2;das Shampoo=şampuan=shampoo=A1;die Zahnpasta=diş macunu=toothpaste=A1;die Zahnbürste=diş fırçası=toothbrush=A1;die Seife=sabun=soap=A1;das Toilettenpapier=tuvalet kâğıdı=toilet paper=A2;das Deo=deodorant=deodorant=A2;die Windel=bebek bezi=nappy=A2;die Creme=krem=cream=A1;der Rasierer=tıraş makinesi=razor=A2;das Parfüm=parfüm=perfume=A2;das Taschentuch=mendil=tissue=A2;der Lippenstift=ruj=lipstick=A2;
der Schwamm=sünger=sponge=A2;der Besen=süpürge=broom=A2;der Eimer=kova=bucket=A2;der Topf=tencere=pot=A1;die Pfanne=tava=pan=A1;das Messer=bıçak=knife=A1;die Gabel=çatal=fork=A1;der Löffel=kaşık=spoon=A1;die Schüssel=kâse=bowl=A2;die Vase=vazo=vase=A1;der Wecker=çalar saat=alarm clock=A1;die Glühbirne=ampul=light bulb=A2;die Batterie=pil=battery=A1;der Regenschirm=şemsiye=umbrella=A1;der Bilderrahmen=çerçeve=picture frame=A2;das Kissen=yastık=cushion=A1;der Korb=sepet=basket=A2;der Kleiderbügel=elbise askısı=clothes hanger=B1;die Tischlampe=masa lambası=table lamp=A1;der Mülleimer=çöp kutusu=bin=A1;
die Säge=testere=saw=A2;die Zange=pense=pliers=B1;die Bohrmaschine=matkap=drill=B1;die Schraube=vida=screw=A2;der Nagel=çivi=nail=A2;der Pinsel=boya fırçası=paintbrush=A2;die Farbe=boya, renk=paint=A1;die Leiter=merdiven=ladder=A2;das Brett=tahta=board=B1;die Schaufel=kürek=shovel=B1;die Gießkanne=sulama kabı=watering can=B1;der Kleber=yapıştırıcı=glue=A2;das Klebeband=yapışkan bant=sticky tape=A2;die Taschenlampe=el feneri=torch=A2;der Werkzeugkasten=alet çantası=toolbox=B1;
das Handy=cep telefonu=mobile phone=A1;der Laptop=dizüstü bilgisayar=laptop=A1;der Fernseher=televizyon=television=A1;der Kopfhörer=kulaklık=headphones=A2;die Kamera=kamera=camera=A1;der Drucker=yazıcı=printer=A1;die Computermaus=bilgisayar faresi=computer mouse=A2;die Tastatur=klavye=keyboard=A2;das Radio=radyo=radio=A1;das Ladekabel=şarj kablosu=charging cable=A2;die Spielkonsole=oyun konsolu=games console=A2;der Staubsauger=elektrikli süpürge=vacuum cleaner=A2;der Toaster=ekmek kızartma makinesi=toaster=A2;der Wasserkocher=su ısıtıcısı=kettle=A2;die Mikrowelle=mikrodalga=microwave=A2;das Bügeleisen=ütü=iron=A2;der Mixer=mikser=mixer=A2;
der Ball=top=ball=A1;der Teddybär=oyuncak ayı=teddy bear=A1;die Puppe=oyuncak bebek=doll=A1;das Spielzeugauto=oyuncak araba=toy car=A1;die Eisenbahn=oyuncak tren, demiryolu=toy train=A2;das Puzzle=yapboz=jigsaw puzzle=A1;der Würfel=zar, küp=dice=A1;die Spielkarte=oyun kâğıdı=playing card=A2;der Bauklotz=tahta blok=building block=A2;der Luftballon=balon=balloon=A1;die Gummiente=plastik ördek=rubber duck=A1;der Roboter=robot=robot=A1;
der Bleistift=kurşun kalem=pencil=A1;der Kugelschreiber=tükenmez kalem=pen=A1;das Heft=defter=exercise book=A1;das Lineal=cetvel=ruler=A1;der Radiergummi=silgi=rubber=A1;der Rucksack=sırt çantası=backpack=A1;der Taschenrechner=hesap makinesi=calculator=A2;der Kalender=takvim=calendar=A1;der Umschlag=zarf=envelope=A2;die Briefmarke=pul=stamp=A1;das Paket=paket, koli=parcel=A1;die Postkarte=kartpostal=postcard=A1;
das T-Shirt=tişört=T-shirt=A1;das Kleid=elbise=dress=A1;der Rock=etek=skirt=A1;der Pullover=kazak=jumper=A1;die Socke=çorap=sock=A1;der Handschuh=eldiven=glove=A2;die Krawatte=kravat=tie=A2;der Gürtel=kemer=belt=A2;die Handtasche=el çantası=handbag=A1;
der Fußball=futbol topu=football=A1;der Basketball=basketbol topu=basketball=A1;der Tennisschläger=tenis raketi=tennis racket=A2;die Hantel=dambıl=dumbbell=B1;der Helm=kask=helmet=A2;die Matte=mat=mat=A2;der Schlafsack=uyku tulumu=sleeping bag=A2;das Zelt=çadır=tent=A2;die Trinkflasche=matara=water bottle=A2;der Schlitten=kızak=sledge=A2;
das Katzenfutter=kedi maması=cat food=A2;das Hundefutter=köpek maması=dog food=A2;der Knochen=kemik=bone=A2;die Leine=tasma kayışı=lead=A2;der Käfig=kafes=cage=B1;das Aquarium=akvaryum=aquarium=A2;der Vogel=kuş=bird=A1;das Kaninchen=tavşan=rabbit=A2;
die Kette=kolye, zincir=necklace=A2;der Ring=yüzük=ring=A1;der Sprungturm=atlama kulesi=diving tower=B1;das Sprungbrett=tramplen=diving board=B1;der Kopfsprung=balıklama atlayış=head-first dive=B1;der Salto=takla=somersault=B1;der Startblock=başlama taşı=starting block=B1;die Badekappe=yüzücü bonesi=swimming cap=A2;der Beckenrand=havuz kenarı=edge of the pool=B1;der Wimpel=flama=pennant=B1;das Schwimmshirt=yüzme tişörtü=swim shirt=B1;der Tauchring=dalış halkası=dive ring=B1;der Cowboyhut=kovboy şapkası=cowboy hat=B1;der Zylinder=silindir şapka=top hat=B1;die Baskenmütze=Fransız beresi=beret=B1;der Fischerhut=balıkçı şapkası=bucket hat=B1;der Fahrradhelm=bisiklet kaskı=bicycle helmet=A2;der Blumenkranz=çiçekten taç=flower crown=B1;die Weihnachtsmütze=Noel şapkası=Santa hat=A2;das Armband=bilezik=bracelet=A2;die Perlenkette=inci kolye=pearl necklace=B1;die Augenklappe=göz bandı=eye patch=B1;die Skibrille=kayak gözlüğü=ski goggles=B1;die Lederjacke=deri ceket=leather jacket=A2;die Jogginghose=eşofman altı=tracksuit bottoms=A2;die Leggings=tayt=leggings=A2;das Halstuch=fular=neckerchief=B1;die Smartwatch=akıllı saat=smartwatch=A2;der Partyhut=parti şapkası=party hat=A2;die Badehose=deniz şortu=swimming trunks=A2;die Glatze=kel kafa=bald head=B1;die Locken=bukleler, kıvırcık saç=curls=B1;der Pferdeschwanz=at kuyruğu=ponytail=B1;der Fahrgast=yolcu=passenger=A2;die Armbanduhr=kol saati=wristwatch=A1;der Ohrring=küpe=earring=A2;das Feuerzeug=çakmak=lighter=A2;die Vogelfigur=kuş heykelciği=bird figure=B1;die Maske=maske=mask=A2;die Krone=taç=crown=A2;die Statue=heykel=statue=A2;das Schwert=kılıç=sword=B1;der Dinosaurier=dinozor=dinosaur=A1;
der Einkaufskorb=alışveriş sepeti=shopping basket=A1;das Schwimmbecken=havuz=swimming pool=A2;die Rutsche=kaydırak=slide=A1;die Nestschaukel=yuva salıncak=nest swing=A2;das Federtier=yaylı hayvan=spring rider=B1;die Seilbahn=halatlı kayma, teleferik=zip line=A2;das Kletternetz=tırmanma ağı=climbing net=A2;schaukeln=sallanmak=to swing=A2;rutschen=kaymak=to slide=A2;der Salto=takla=somersault=B1;die Pfütze=su birikintisi=puddle=A2;der Radlader=yükleyici iş makinesi=wheel loader=B1;der Gabelstapler=forklift=forklift=B1;die Drohne=dron=drone=A2;der Rettungswagen=ambulans=ambulance=A2;der Zement=çimento=cement=B1;der Bauzaun=şantiye çiti=site fence=B1;der Betonmischer=beton karıştırıcı=concrete mixer=B1;der Baucontainer=şantiye konteyneri=site container=B1;das Lager=depo=store=B1;der Landeplatz=iniş yeri=landing pad=B1;die Trage=sedye=stretcher=B1;die Medizin=ilaç=medicine=A2;abkippen=boşaltmak, dökmek=to tip out=B1;der Queue=ıstaka=cue=B1;der Pfosten=direk=post=B1;die Tribüne=tribün=stand=B1;die Eckfahne=köşe bayrağı=corner flag=B1;das Flutlicht=saha ışığı=floodlight=B1;das Autowrack=araba enkazı=car wreck=B1;der Sandsack=kum torbası=sandbag=B1;die Kabelrolle=kablo makarası=cable reel=B1;das Billard=bilardo=billiards=A2;das Poolbillard=8 top bilardo=eight-ball pool=A2;das Karambolbillard=üç top bilardo=carom billiards=B1;das Dreiband=üç bant=three-cushion billiards=B1;der Billardtisch=bilardo masası=pool table=A2;das Brettspiel=masa oyunu=board game=A2;das Backgammon=tavla=backgammon=B1;würfeln=zar atmak=to roll the dice=A2;der Schiedsrichter=hakem=referee=B1;der Einwurf=taç atışı=throw-in=B1;der Eckball=korner=corner=A2;der Abstoß=kale vuruşu=goal kick=B1;das Foul=faul=foul=A2;der Freistoß=serbest vuruş=free kick=B1;der Elfmeter=penaltı=penalty=A2;der Torwart=kaleci=goalkeeper=A2;die Flanke=orta=cross=B1;der Schuss=şut=shot=A2;die Halbzeit=devre arası=half-time=A2;die Grätsche=kayarak müdahale=sliding tackle=B1;der Verteidiger=savunmacı=defender=B1;das Trikot=forma=football shirt=A2;die Latte=üst direk=crossbar=B1;der Zweikampf=ikili mücadele=duel=B1;der Steilpass=ara pas=through ball=B1;der Trick=çalım, numara=trick=A2;der Sprint=depar, hızlı koşu=sprint=B1;das Pressing=baskı=pressing=B1;die Gelbe Karte=sarı kart=yellow card=B1;unentschieden=berabere=draw=B1;das Paintball=paintball=paintball=B1;die Deckung=siper=cover=B1;der Fußballplatz=futbol sahası=football pitch=A2;der Basketballplatz=basketbol sahası=basketball court=A2;der Basketballkorb=basketbol potası=basketball hoop=A2;die Anzeigetafel=skor tabelası=scoreboard=B1;das Netz=file, ağ=net=A2;das Laufband=koşu bandı=treadmill=A2;der Spind=soyunma dolabı=locker=A2;die Zapfsäule=benzin pompası=petrol pump=B1;das Benzin=benzin=petrol=A2;die Kasse=kasa=till=A1;das Trampolin=trambolin=trampoline=A2;der Boxsack=kum torbası=punch bag=B1;die Säule=sütun=column=B1;der Krebs=yengeç=crab=A2;der Anker=çapa=anchor=B1;das Seegras=deniz otu=seaweed=B1;die Koralle=mercan=coral=B1;der Hai=köpekbalığı=shark=A2;der Delfin=yunus=dolphin=A2;der Rochen=vatoz=ray=B1;die Qualle=denizanası=jellyfish=B1;die Meeresschildkröte=deniz kaplumbağası=sea turtle=B1;die Forelle=alabalık=trout=B1;der Karpfen=sazan=carp=B1;der Clownfisch=palyaço balığı=clownfish=B1;der Doktorfisch=cerrah balığı=surgeonfish=B1;die Makrele=uskumru=mackerel=B1;der Barsch=tatlı su levreği=perch=B1;der Schatz=hazine=treasure=A2;die Krake=ahtapot=octopus=A2;der Pfeil=ok=arrow=A2;die Zielscheibe=hedef tahtası=target=B1;treffen=isabet ettirmek, buluşmak=to hit, to meet=A2;die Stange=çubuk, direk=bar=B1;der Klimmzug=barfiks çekme=pull-up=B1;die Kniebeuge=çömelme=squat=B1;der Liegestütz=şınav=push-up=B1;der Sit-up=mekik=sit-up=B1;der Hampelmann=açıl kapan zıplama=jumping jack=B1;das Trimmrad=kondisyon bisikleti=exercise bike=B1;sich bücken=eğilmek=to bend down=B1;der Paketschalter=koli gişesi=parcel counter=B1;der Grill=ızgara=grill=A2;das Menü=menü=set meal=A1;der Zapfhahn=musluk, tabanca=nozzle=B1;die Kasse=kasa=till=A1;die Vitrine=camekân=display case=A2;die Umkleidekabine=kabin=changing cubicle=A2;
der Wald=orman=forest=A1;der Waldweg=orman yolu=forest path=A2;der Fluss=nehir=river=A1;die Brücke=köprü=bridge=A1;die Hütte=kulübe=hut=A2;der Berg=dağ=mountain=A1;das Gebirge=sıradağ=mountain range=B1;das Ufer=kıyı=riverbank=B1;das Ausflugsschiff=gezi teknesi=excursion boat=B1;der Freizeitpark=lunapark=amusement park=A2;das Riesenrad=dönme dolap=Ferris wheel=A2;das Karussell=atlıkarınca=merry-go-round=A2;die Achterbahn=hız treni=roller coaster=A2;das Kettenkarussell=zincirli salıncak=chair swing ride=B1;die Schiffschaukel=gondol, sallanan gemi=swing boat=B1;der Autoscooter=çarpışan araba=bumper car=B1;die Losbude=çekiliş tezgâhı=raffle booth=B1;die Schießbude=atış tezgâhı=shooting gallery=B1;die Zuckerwatte=pamuk şeker=candyfloss=A2;die Geisterbahn=korku tüneli=ghost train=B1;die Hüpfburg=şişme oyun parkı=bouncy castle=B1;das Kassenhäuschen=bilet kulübesi=ticket booth=B1;die Gondel=kabin, gondol=cabin=B1;die Lichterkette=ışık zinciri=fairy lights=B1;die Zucchini=kabak=courgette=A2;der Blumenkohl=karnabahar=cauliflower=A2;die Avocado=avokado=avocado=A2;die Mandarine=mandalina=mandarin=A1;die Himbeere=ahududu=raspberry=A2;der Spinat=ıspanak=spinach=A2;die Garnele=karides=prawn=B1;der Speck=domuz pastırması=bacon=A2;die Salami=salam=salami=A1;der Quark=lor peyniri=quark=A2;der Pudding=puding=pudding=A1;die Mayonnaise=mayonez=mayonnaise=A1;die Olive=zeytin=olive=A2;der Pfeffer=karabiber=pepper=A1;der Essig=sirke=vinegar=A2;die Sahne=krema=cream=A2;der Toast=tost ekmeği=toast bread=A1;das Baguette=baget ekmek=baguette=A1;der Muffin=muffin kek=muffin=A1;der Donut=donut=doughnut=A1;die Waffel=waffle=waffle=A1;der Energydrink=enerji içeceği=energy drink=A1;das Mineralwasser=maden suyu=mineral water=A1;die Sonnencreme=güneş kremi=sun cream=A2;die Haarbürste=saç fırçası=hairbrush=A2;der Nagellack=oje=nail polish=A2;das Thermometer=termometre=thermometer=A2;die Kanne=sürahi, demlik=jug=A2;der Schneebesen=çırpıcı=whisk=B1;das Schneidebrett=kesme tahtası=chopping board=A2;die Wanduhr=duvar saati=wall clock=A2;die Spardose=kumbara=money box=A2;das Skateboard=kaykay=skateboard=A1;das Springseil=atlama ipi=skipping rope=A2;der Volleyball=voleybol topu=volleyball=A1;der Tischtennisschläger=masa tenisi raketi=table tennis bat=A2;der Drachen=uçurtma=kite=A2;die Gitarre=gitar=guitar=A1;der Kreisel=topaç=spinning top=B1;das Tablet=tablet=tablet=A1;der Lautsprecher=hoparlör=loudspeaker=A2;der Ventilator=vantilatör=fan=A2;der Textmarker=fosforlu kalem=highlighter=B1;der Spitzer=kalemtıraş=pencil sharpener=A2;der Tacker=zımba=stapler=B1;die Schwimmbrille=yüzücü gözlüğü=swimming goggles=A2;das Hemd=gömlek=shirt=A1;die Bluse=bluz=blouse=A1;die Jeans=kot pantolon=jeans=A1;die Jeansjacke=kot ceket=denim jacket=A2;das Sakko=blazer ceket=suit jacket=A2;das Sweatshirt=sweatshirt=sweatshirt=A1;die Strickjacke=hırka=cardigan=B1;die Shorts=şort=shorts=A1;die Baseballkappe=beyzbol şapkası=baseball cap=A2;der Strohhut=hasır şapka=straw hat=B1;das Stirnband=saç bandı=headband=B1;die Fliege=papyon=bow tie=B1;die Sandale=sandalet=sandal=A2;die Latzhose=bahçıvan pantolon=dungarees=B1;der Kittel=önlük=white coat=B1;der Fallschirm=paraşüt=parachute=B1;die Welle=dalga=wave=A2;die Seebrücke=deniz iskelesi=pier=B1;der Leuchtturm=deniz feneri=lighthouse=B1;der Rettungsring=can simidi=lifebuoy=B1;der Rettungsturm=cankurtaran kulesi=lifeguard tower=B1;die Boje=şamandıra=buoy=B1;das Segelboot=yelkenli=sailing boat=A2;die Muschel=deniz kabuğu=shell=A2;der Seestern=denizyıldızı=starfish=B1;die Sandburg=kumdan kale=sandcastle=A2;der Jetski=jet ski=jet ski=B1;der Lieferwagen=panelvan=van=B1;der Geländewagen=arazi aracı=off-road car=B1;das Elektroauto=elektrikli araba=electric car=A2;die Laterne=sokak lambası=street lamp=A2;das Netz=file, ağ=net=A2;die Treppe=merdiven=stairs=A1;der Bahnsteig=peron, platform=platform=A2;die Fahne=bayrak=flag=A2;das Zirkuszelt=sirk çadırı=circus tent=A2;das Industriegebiet=sanayi bölgesi=industrial estate=B1;das Stahlwerk=çelik fabrikası=steelworks=B1;das Bergwerk=maden ocağı=mine=B1;das Lager=depo=warehouse=A2;der Schornstein=baca=chimney=A2;der Container=konteyner=container=A2;der Kran=vinç=crane=A2;der Lastwagen=kamyon=lorry=A2;der Tank=tank=tank=A2;das Rohr=boru=pipe=B1;das Silo=silo=silo=B1;der Förderturm=maden asansör kulesi=pithead tower=B1;das Förderband=taşıma bandı=conveyor belt=B1;die Kohle=kömür=coal=A2;die Lore=maden vagonu=mine cart=B1;das Gleis=ray=track=A2;der Strommast=elektrik direği=power pylon=B1;der Schmelzofen=eritme ocağı=furnace=B1;der Stahl=çelik=steel=B1;die Rolle=rulo, rol=roll=B1;der Stempel=maden direği, damga=pit prop=B1;die Grubenlampe=madenci lambası=miner's lamp=B1;der Bergmann=madenci=miner=B1;der Stollen=galeri, tünel=mine tunnel=B1;das Gasmessgerät=gaz ölçüm cihazı=gas detector=B1;der Selbstretter=ferdi kurtarıcı=self-rescuer=B1;die Lüftung=havalandırma=ventilation=B1;der Bagger=kepçe, ekskavatör=excavator=A2;die Schranke=bariyer=barrier=B1;der Pförtner=kapı görevlisi=gatekeeper=B1;der Schaltschrank=elektrik panosu=switch cabinet=B1;das Hochregal=yüksek raf=high rack=B1;
der Pokal=kupa=cup, trophy=B1;das Halbfinale=yarı final=semi-final=B1;das Finale=final=final=A2;das Elfmeterschießen=seri penaltı atışı=penalty shoot-out=B1;die Ersatzbank=yedek kulübesi=substitutes' bench=B1;der Sitz=koltuk=seat=A2;das Geländer=korkuluk=railing=B1;der Blumenkasten=çiçeklik=flower box=B1;die Kaue=madenci soyunma yeri=miners' changing room=B1;der Abbau=kazı yeri, çıkarma=coal face=B1;die Fluchtkammer=sığınma odası=refuge chamber=B1;der Ausbau=tahkimat=roof support=B1;das Gestein=kayaç=rock=B1;der Fluchtweg=kaçış yolu=escape route=B1;die Elektrizität=elektrik=electricity=B1;die Gießpfanne=döküm potası=casting ladle=B1;das Röntgen=röntgen=X-ray=B1;die Station=servis, koğuş=ward=B1;der Labortisch=laboratuvar masası=lab bench=B1;das Spielzeugregal=oyuncak rafı=toy shelf=A2;die Schwimmhalle=kapalı havuz=swimming hall=B1;die Hantelbank=halter sehpası=weight bench=B1;das Paketregal=koli rafı=parcel shelf=B1;die Haushaltsabteilung=ev eşyası reyonu=household department=B1;die Spielwarenabteilung=oyuncak reyonu=toy department=B1;der Kleiderständer=elbise askılığı=clothes rail=B1;das Farbenregal=boya rafı=paint shelf=B1;das Weinregal=şarap rafı=wine rack=B1;das Geschirrregal=tabak rafı=dish rack=B1;die Tiefkühltruhe=derin dondurucu=chest freezer=B1;die Ausleihe=ödünç bankosu=loan desk=B1;die Notaufnahme=acil servis=emergency room=A2;der Operationssaal=ameliyathane=operating theatre=B1;das Labor=laboratuvar=laboratory=B1;das Röntgengerät=röntgen cihazı=X-ray machine=B1;die Kinderstation=çocuk servisi=children's ward=B1;die Intensivstation=yoğun bakım=intensive care unit=B1;das Wartezimmer=bekleme odası=waiting room=A1;der Krankenwagen=ambulans=ambulance=A1;der Hubschrauber=helikopter=helicopter=A2;das Blaulicht=tepe lambası, siren ışığı=blue light=B1;der Hubschrauberlandeplatz=helikopter pisti=helipad=B1;der Rotor=pervane=rotor=B1;der Rollstuhl=tekerlekli sandalye=wheelchair=A2;die Trage=sedye=stretcher=B1;das Mikroskop=mikroskop=microscope=B1;das Reagenzglas=deney tüpü=test tube=B1;die OP-Lampe=ameliyat lambası=surgical lamp=B1;der Operationstisch=ameliyat masası=operating table=B1;das Beatmungsgerät=solunum cihazı=ventilator=B1;der Chirurg=cerrah=surgeon=B1;das Babybett=bebek yatağı=cot=A2;das Ultraschallgerät=ultrason cihazı=ultrasound machine=B1;die Spritze=şırınga, iğne=syringe=A2;der Verband=sargı bezi=bandage=A2;die Krücke=koltuk değneği=crutch=B1;der Tunnel=tünel=tunnel=A2;die Überführung=üst geçit=overpass=B1;der Pfeiler=köprü ayağı, kolon=pillar=B1;
das Lenkrad=direksiyon=steering wheel=A2;kitzeln=gıdıklamak=to tickle=B1;hochwerfen=havaya atmak=to throw up=B1;der Purzelbaum=takla=somersault=B1;der Handstand=amuda kalkma=handstand=B1;der Salto rückwärts=geriye salto=backflip=B1;der Walzer=vals=waltz=B1;die Pirouette=piruet=pirouette=B1;der Bocksprung=birdirbir=leapfrog=B1;herumwirbeln=döndürmek, savurmak=to whirl around=B1;die Zelle=hücre=cell=B1;das Gitter=parmaklık=bars=B1;der Suchscheinwerfer=arama ışığı=searchlight=B1;das Seil=halat, ip=rope=A2;der Seitenspiegel=yan ayna=wing mirror=A2;der Scheibenwischer=cam sileceği=windscreen wiper=B1;der Sicherheitsgurt=emniyet kemeri=seat belt=A2;das Navi=navigasyon=satnav=A2;das Pedal=pedal=pedal=A2;das Gaspedal=gaz pedalı=accelerator=B1;der Türgriff=kapı kolu=door handle=B1;die Sonnenblende=güneşlik=sun visor=B1;das Warnblinklicht=dörtlü flaşör=hazard lights=B1;das Armaturenbrett=gösterge paneli=dashboard=B1;der Tacho=hız göstergesi=speedometer=B1;der Rückspiegel=dikiz aynası=rear-view mirror=B1;die Hupe=korna=horn=A2;das Handschuhfach=torpido gözü=glove compartment=B1;die Lenkstange=gidon=handlebars=B1;der Schaltknüppel=vites kolu=gear lever=B1;der Bauernhof=çiftlik=farm=A2;die Scheune=ahır, samanlık=barn=B1;die Kuh=inek=cow=A1;das Schaf=koyun=sheep=A1;das Huhn=tavuk=chicken=A1;das Pferd=at=horse=A1;das Schwein=domuz=pig=A1;das Reh=karaca=deer=A2;der Fliegenpilz=kırmızı benekli mantar=fly agaric=B1;der Steinpilz=ayı mantarı=porcini mushroom=B1;der Stein=taş=stone=A2;der Baumstumpf=ağaç kütüğü=tree stump=B1;der Wegweiser=yön levhası=signpost=A2;der Aussichtsturm=seyir kulesi=lookout tower=B1;der Badesee=yüzme gölü=bathing lake=B1;der Steg=iskele=jetty=B1;das Boot=tekne, kayık=boat=A2;der Strand=plaj=beach=A1;der Liegestuhl=şezlong=deckchair=B1;das Windrad=rüzgâr türbini=wind turbine=B1;das Reh=karaca=deer=A2;der Fußballplatz=futbol sahası=football pitch=A2;die Blume=çiçek=flower=A1;der Pilz=mantar=mushroom=A2;das Gras=çimen=grass=A2;das Feld=tarla=field=A2;der Traktor=traktör=tractor=A2;der Zaun=çit=fence=A2;das Heu=saman=hay=B1;das Lagerfeuer=kamp ateşi=campfire=A2;die Schatzkiste=hazine sandığı=treasure chest=B1;der Busch=çalı=bush=A2;die Beere=böğürtlen, meyve=berry=A2;der Pilzkorb=mantar sepeti=mushroom basket=B1;der Förster=orman korucusu=forester=B1;die Bäuerin=çiftçi kadın=farmer=A2;
der Discounter=indirim marketi=discount supermarket=A2;der Bioladen=organik market=organic shop=A2;der Getränkemarkt=içecek marketi=drinks shop=A2;das Kaufhaus=büyük mağaza=department store=A2;die Drogerie=kozmetik ve temizlik marketi=chemist's=A2;der Baumarkt=yapı market=DIY store=A2;der Elektronikmarkt=elektronik mağazası=electronics store=A2;das Möbelhaus=mobilya mağazası=furniture store=A2;das Sportgeschäft=spor mağazası=sports shop=A2;die Bibliothek=kütüphane=library=A2;das Restaurant=restoran=restaurant=A1;die Post=postane=post office=A1;das Schwimmbad=yüzme havuzu=swimming pool=A2;das Museum=müze=museum=A1;die Tankstelle=benzin istasyonu=petrol station=A2;das Fitnessstudio=spor salonu=gym=A2;der Spielzeugladen=oyuncakçı=toy shop=A1;die Tierhandlung=evcil hayvan dükkânı=pet shop=A2;das Modegeschäft=giyim mağazası=clothes shop=A2;der Schreibwarenladen=kırtasiye=stationery shop=A2;der Imbiss=büfe, ayaküstü lokanta=snack bar=A2;das Regalbrett=raf tahtası=shelf board=B1;der Handyladen=telefoncu=phone shop=A2;der Kiosk=büfe=kiosk=A1;der Juwelier=kuyumcu=jeweller=B1`.replace(/\n/g, '');
{ const L = { A1: '', A2: '', B1: '' }; for (const x of NEU_W.split(';')) { const [de, tr, en, lv] = x.split('='); if (!lv) continue; L[lv] += `; ${de}=${tr}`; if (!EN[de]) EN[de] = en; const m = /^(der|die|das) (.+)$/.exec(de); if (m && !ENN[m[2]]) ENN[m[2]] = en; } window.NEU_L = L; }
/* büyük dükkânlar: [blok, Almanca, Türkçe, tabela, yükseklik, renk, modern] */
const NEU_P = {
  discounter: [[0, 1], 'der Discounter', 'indirim marketi', 'PREISKNÜLLER', 7.2, '#e6e2d6', 1], bioladen: [[7, 2], 'der Bioladen', 'organik market', 'BIOLADEN', 9.6, '#dfe8d2', 0], getraenke: [[7, 6], 'der Getränkemarkt', 'içecek marketi', 'GETRÄNKE', 7.2, '#d9dfe6', 1], kaufhaus: [[2, 0], 'das Kaufhaus', 'büyük mağaza, her şey var', 'KAUFHAUS ALLERLEI', 12.8, '#e8dcc8', 1], drogerie: [[5, 0], 'die Drogerie', 'kozmetik ve temizlik marketi', 'DROGERIE', 9.6, '#efe3e6', 0], baumarkt: [[0, 6], 'der Baumarkt', 'yapı market', 'BAUMARKT', 9.6, '#d8c9a8', 1], elektro: [[7, 4], 'der Elektronikmarkt', 'elektronik mağazası', 'ELEKTRO BLITZ', 9.6, '#c9d2da', 1], moebel: [[3, 7], 'das Möbelhaus', 'mobilya mağazası', 'MÖBELHAUS', 12.8, '#dcd6c4', 1], sport: [[6, 7], 'das Sportgeschäft', 'spor mağazası', 'SPORT KÖNIG', 9.6, '#e2ddd2', 0], bibliothek: [[0, 3], 'die Bibliothek', 'kütüphane', 'BIBLIOTHEK', 12.8, '#d7c3a0', 0], restaurant: [[4, 0], 'das Restaurant', 'restoran', 'RESTAURANT ZUR LINDE', 9.6, '#ecd9b8', 0], post: [[7, 0], 'die Post', 'postane', 'POST', 9.6, '#efdfa0', 0], schwimmbad: [[1, 7], 'das Schwimmbad', 'yüzme havuzu', 'SCHWIMMBAD', 7.2, '#cfe2ea', 1], museum: [[0, 5], 'das Museum', 'müze', 'MUSEUM', 12.8, '#e6dcc6', 0], tankstelle: [[7, 7], 'die Tankstelle', 'benzin istasyonu', 'TANKSTELLE', 6.4, '#e3e6e8', 1], fitness: [[4, 7], 'das Fitnessstudio', 'spor salonu', 'FITNESS', 9.6, '#c8cdd2', 1]
};
/* küçük dükkân cepheleri: tabela, artikel, mekân adı, STOCK anahtarı */
const NEU_S = [['SPIELZEUG', 'der', 'spielzeug', 'der Spielzeugladen'], ['TIERHANDLUNG', 'die', 'tier', 'die Tierhandlung'], ['MODE', 'das', 'mode', 'das Modegeschäft'], ['SCHREIBWAREN', 'der', 'schreib', 'der Schreibwarenladen'], ['IMBISS', 'der', 'imbiss', 'der Imbiss'], ['HANDYLADEN', 'der', 'handy', 'der Handyladen'], ['KIOSK', 'der', 'kiosk', 'der Kiosk'], ['JUWELIER', 'der', 'juwelier', 'der Juwelier']];
Object.assign(PEOPLE, {
  disco: { name: 'Frau Yıldız, Filialleiterin', f: 1, model: 'p_bluse', pitch: 1.1 }, bio: { name: 'Jonas, Bioladen', f: 0, model: 'p_kariert', pitch: 1 }, getr: { name: 'Herr Brandt', f: 0, model: 'p_weste', pitch: .85 }, kauf: { name: 'Frau Neumann, Verkäuferin', f: 1, model: 'p_blazer', pitch: 1.05 }, drog: { name: 'Selin, Drogistin', f: 1, model: 'p_rock', pitch: 1.15 }, bau: { name: 'Herr Hartmann, Fachberater', f: 0, model: 'arbeiter', pitch: .8 }, elek: { name: 'Tim, Technikberater', f: 0, model: 'p_shirt', pitch: 1.05 }, moeb: { name: 'Frau Vogt, Einrichtung', f: 1, model: 'p_blazer', pitch: 1 }, spor: { name: 'Lukas, Sportverkäufer', f: 0, model: 'p_jeans', pitch: 1 }, bibl: { name: 'Frau Sommer, Bibliothekarin', f: 1, model: 'lehrerin', pitch: 1.05 }, kell: { name: 'Kellner Paul', f: 0, model: 'beamter', pitch: .95 }, posta: { name: 'Herr Engel, Postbeamter', f: 0, model: 'p_lehrer', pitch: .9 }, badem: { name: 'Bademeister Max', f: 0, model: 'p_shirt', pitch: .9 }, muse: { name: 'Dr. Stein, Museumsführer', f: 0, model: 'p_sakko', pitch: .9 }, tank: { name: 'Tankwart Uwe', f: 0, model: 'meister', pitch: .8 }, trai: { name: 'Trainerin Kira', f: 1, model: 'p_pullover', pitch: 1.15 }, spie: { name: 'Frau Bunt', f: 1, model: 'p_bluse', pitch: 1.2 }, tiere: { name: 'Emil, Tierpfleger', f: 0, model: 'p_kariert', pitch: 1 }, modi: { name: 'Modeberaterin Lea', f: 1, model: 'p_rock', pitch: 1.1 }, schr: { name: 'Herr Tinte', f: 0, model: 'p_lehrer', pitch: .9 }, imbi: { name: 'Ali vom Imbiss', f: 0, model: 'murat', pitch: .9 }, hand: { name: 'Can, Handyprofi', f: 0, model: 'p_jeans', pitch: 1.1 }, kios: { name: 'Frau Wagner, Kiosk', f: 1, model: 'hilde', pitch: 1 }, juwe: { name: 'Herr Goldmann, Juwelier', f: 0, model: 'p_sakko', pitch: .85 }, zoow: { name: 'Frau Berger, Tierpflegerin', f: 1, model: 'p_bluse', pitch: 1.08 }, schausteller: { name: 'Schausteller Rico', f: 0, model: 'p_weste', pitch: 1.05 }, schmelzer: { name: 'Schmelzer Horst', f: 0, model: 'arbeiter', pitch: .75 }, lagerist: { name: 'Mehmet, Lagerist', f: 0, model: 'sifa', pitch: .95 }, steiger: { name: 'Steiger Karl', f: 0, model: 'meister', pitch: .75 }, chirurg: { name: 'Dr. Winter, Chirurg', f: 0, model: 'arzt', pitch: .85 }, laborantin: { name: 'Frau Roth, Labor', f: 1, model: 'mtr', pitch: 1.1 }, notarzt: { name: 'Dr. Sahin, Notarzt', f: 0, model: 'arzt', pitch: 1 }, kinderpfl: { name: 'Schwester Mia', f: 1, model: 'pflege', pitch: 1.2 }, foerster: { name: 'Förster Bruno', f: 0, model: 'p_weste', pitch: .8 }, baeuerin: { name: 'Bäuerin Greta', f: 1, model: 'krause', pitch: 1 }
});
const NEU_ROLE = { disco: 'die Verkäuferin', bio: 'der Verkäufer', getr: 'der Verkäufer', kauf: 'die Verkäuferin', drog: 'die Verkäuferin', bau: 'der Verkäufer', elek: 'der Verkäufer', moeb: 'die Verkäuferin', spor: 'der Verkäufer', bibl: 'die Frau', kell: 'der Mann', posta: 'der Beamte', badem: 'der Mann', muse: 'der Mann', tank: 'der Mann', trai: 'die Frau', spie: 'die Verkäuferin', tiere: 'der Verkäufer', modi: 'die Verkäuferin', schr: 'der Verkäufer', imbi: 'der Verkäufer', hand: 'der Verkäufer', kios: 'die Verkäuferin', juwe: 'der Verkäufer', zoow: 'die Frau', schausteller: 'der Mann', schmelzer: 'der Arbeiter', lagerist: 'der Arbeiter', steiger: 'der Bergmann', chirurg: 'der Chirurg', laborantin: 'die Ärztin', notarzt: 'der Arzt', kinderpfl: 'die Krankenschwester', foerster: 'der Förster', baeuerin: 'die Bäuerin' };
const ORTE3_TXT = String.raw`

@ discounter | Im Discounter | İndirim marketinde
w A1: billig=ucuz; teuer=pahalı; der Preis=fiyat; die Packung=paket
w A2: das Kühlregal=soğutucu raf; der Rabatt=indirim; der Gang=koridor
p: Was kostet das zusammen? = Hepsi birlikte ne tutuyor?
p: Gibt es das auch billiger? = Bunun daha ucuzu var mı?
# A1 | disco | Was ist im Angebot? | Bugün ne indirimde?
i: Haftalık alışveriş yapacaksın. Ucuz olanları öğren.
> Guten Tag! Suchen Sie etwas? = İyi günler! Bir şey mi arıyorsunuz?
? Ja, ich suche den Kaffee. | Ja, ich suche der Kaffee. | Ja, ich suchen den Kaffee. ~ suchen + Akkusativ: der Kaffee → den Kaffee.
> Der Kaffee steht im zweiten Gang. Heute kostet er nur 4 Euro. = Kahve ikinci koridorda. Bugün sadece 4 euro.
? Super! Dann nehme ich zwei Packungen. | Super! Dann ich nehme zwei Packungen. | Super! Dann nehme ich zwei Packung. ~ Dann başta olunca fiil 2. sırada; Packung → Packungen.
> Brauchen Sie noch etwas? = Başka bir şey lazım mı?
? Nein danke, das ist alles. | Nein danke, das sind alles. | Nein danke, das ist alle. ~ das ist alles = hepsi bu.

@ bioladen | Im Bioladen | Organik markette
w A2: gesund=sağlıklı; frisch=taze; die Region=bölge; der Bauer=çiftçi; vegan=vegan
p: Woher kommt das Gemüse? = Sebzeler nereden geliyor?
p: Ist das vegan? = Bu vegan mı?
# A2 | bio | Woher kommt das? | Bu nereden geliyor?
i: Sebzelerin nereden geldiğini merak ediyorsun.
> Unsere Äpfel sind heute ganz frisch. = Elmalarımız bugün çok taze.
? Schön! Woher kommen die Äpfel? | Schön! Wohin kommen die Äpfel? | Schön! Woher kommt die Äpfel? ~ woher = nereden; die Äpfel çoğul → kommen.
> Vom Bauernhof von Frau Greta, direkt vor der Stadt. = Greta Hanım'ın çiftliğinden, şehrin hemen dışından.
? Dann sind sie bestimmt gesünder als andere. | Dann sind sie bestimmt gesünder wie andere. | Dann sind sie bestimmt mehr gesund als andere. ~ Komparativ + als.
> Genau. Probieren Sie doch einen! = Aynen. Bir tane deneyin!
? Gern! Der schmeckt wirklich gut. | Gern! Der schmeckt wirklich guten. | Gern! Den schmeckt wirklich gut. ~ Özne: der (Apfel) schmeckt.

@ getraenke | Im Getränkemarkt | İçecek marketinde
w A1: die Flasche=şişe; trinken=içmek; kalt=soğuk
w A2: der Kasten=kasa; das Pfand=depozito; das Mineralwasser=maden suyu; ohne Kohlensäure=gazsız
p: Einen Kasten Wasser, bitte. = Bir kasa su lütfen.
p: Ist da Pfand drauf? = Bunda depozito var mı?
# A2 | getr | Ein Kasten Wasser | Bir kasa su
i: Parti için içecek alacaksın.
> Was darf es sein? = Ne alırdınız?
? Ich hätte gern einen Kasten Wasser. | Ich hätte gern ein Kasten Wasser. | Ich hatte gern einen Kasten Wasser. ~ der Kasten → einen; ich hätte gern (nazik).
> Mit oder ohne Kohlensäure? = Gazlı mı gazsız mı?
? Ohne, bitte. Und wie hoch ist das Pfand? | Ohne, bitte. Und wie groß ist das Pfand? | Ohne, bitte. Und wie hoch das Pfand ist? ~ hoch = miktar için; soruda fiil öne.
> Drei Euro dreißig. Soll ich Ihnen helfen? Der ist schwer. = Üç euro otuz. Yardım edeyim mi? Ağırdır.
? Das wäre sehr nett von Ihnen. | Das wäre sehr nett von Sie. | Das würde sehr nett von Ihnen. ~ von + Dativ: Ihnen.

@ kaufhaus | Im Kaufhaus | Büyük mağazada
w A1: das Geschenk=hediye; schön=güzel; klein=küçük; groß=büyük
w A2: die Rolltreppe=yürüyen merdiven; der Haushalt=ev işleri; die Dekoration=süs; umtauschen=değiştirmek
p: Ich suche ein Geschenk. = Bir hediye arıyorum.
p: Kann ich das umtauschen? = Bunu değiştirebilir miyim?
# A2 | kauf | Ein Geschenk für Lena | Lena'ya hediye
i: Lena'nın doğum günü var. Ona küçük bir hediye bul.
> Hallo! Kann ich Ihnen helfen? = Merhaba! Yardımcı olabilir miyim?
? Ja, ich suche ein Geschenk für eine Freundin. | Ja, ich suche ein Geschenk für einer Freundin. | Ja, ich suche einen Geschenk für eine Freundin. ~ für + Akkusativ: eine; das Geschenk → ein.
> Mag sie Blumen? Diese Vase ist sehr beliebt. = Çiçek sever mi? Bu vazo çok seviliyor.
? Die gefällt mir. Haben Sie die auch in Blau? | Die gefällt mich. Haben Sie die auch in Blau? | Die gefallen mir. Haben Sie die auch in Blau? ~ gefallen + Dativ: mir.
> Leider nur in Weiß. Aber Sie können sie umtauschen. = Maalesef yalnız beyaz. Ama değiştirebilirsiniz.
? Gut, dann nehme ich die weiße. | Gut, dann nehme ich die weißen. | Gut, dann ich nehme die weiße. ~ die weiße (Vase): sıfat -e.

@ drogerie | In der Drogerie | Kozmetik marketinde
w A2: die Haut=cilt; trocken=kuru; die Größe=boy, beden; der Duft=koku
p: Haben Sie etwas für trockene Haut? = Kuru cilt için bir şeyiniz var mı?
p: Wo stehen die Windeln? = Bebek bezleri nerede?
# A2 | drog | Trockene Haut | Kuru cilt
i: Hava soğudu, ellerin kurudu.
> Hallo! Was suchen Sie? = Merhaba! Ne arıyorsunuz?
? Ich brauche eine Creme für meine Hände. | Ich brauche ein Creme für meine Hände. | Ich brauche eine Creme für meinen Hände. ~ die Creme → eine; meine Hände (çoğul).
> Ist Ihre Haut sehr trocken? = Cildiniz çok mu kuru?
? Ja, besonders wenn es kalt ist. | Ja, besonders wenn es ist kalt. | Ja, besonders wann es kalt ist. ~ wenn-cümlesinde fiil sonda.
> Dann empfehle ich Ihnen diese hier. = O zaman size bunu öneririm.
? Danke. Wie oft soll ich sie benutzen? | Danke. Wie oft soll ich ihn benutzen? | Danke. Wie viel soll ich sie benutzen? ~ die Creme → sie; wie oft = ne sıklıkla.

@ baumarkt | Im Baumarkt | Yapı markette
w A2: reparieren=tamir etmek; kaputt=bozuk; das Holz=ahşap; messen=ölçmek
w B1: die Anleitung=kullanma kılavuzu; befestigen=sabitlemek; der Dübel=dübel
p: Ich möchte ein Regal aufhängen. = Bir raf asmak istiyorum.
p: Welche Schrauben brauche ich dafür? = Bunun için hangi vidalar lazım?
# B1 | bau | Das Regal hält nicht | Raf durmuyor
i: Evde astığın raf düştü.
> Na, was ist passiert? = Eee, ne oldu?
? Das Regal, das ich aufgehängt habe, ist heruntergefallen. | Das Regal, der ich aufgehängt habe, ist heruntergefallen. | Das Regal, das ich habe aufgehängt, ist heruntergefallen. ~ Relativsatz: das Regal, das …; fiil sonda.
> Haben Sie Dübel benutzt? = Dübel kullandınız mı?
? Nein, ich wusste nicht, dass man die braucht. | Nein, ich wusste nicht, dass man braucht die. | Nein, ich weißte nicht, dass man die braucht. ~ wissen → wusste; dass + fiil sonda.
> Ohne Dübel hält das nicht. Hier, damit wird es fest. = Dübelsiz tutmaz. Buyurun, bununla sağlam olur.
? Vielen Dank, dann versuche ich es noch einmal. | Vielen Dank, dann ich versuche es noch einmal. | Vielen Dank, dann versuche ich es noch einmals. ~ dann + fiil + özne.

@ elektro | Im Elektronikmarkt | Elektronik mağazasında
w A2: der Bildschirm=ekran; die Garantie=garanti; laden=şarj etmek; funktionieren=çalışmak
p: Wie lange habe ich Garantie? = Garantim ne kadar?
p: Das Gerät funktioniert nicht. = Cihaz çalışmıyor.
# A2 | elek | Der Kopfhörer ist kaputt | Kulaklık bozuk
i: Geçen hafta aldığın kulaklık çalışmıyor.
> Hi! Was ist das Problem? = Selam! Sorun ne?
? Der Kopfhörer funktioniert nicht mehr. | Der Kopfhörer funktioniert nicht mehrere. | Den Kopfhörer funktioniert nicht mehr. ~ nicht mehr = artık değil; özne: der.
> Wann haben Sie ihn gekauft? = Ne zaman aldınız?
? Ich habe ihn letzte Woche gekauft. | Ich habe er letzte Woche gekauft. | Ich bin ihn letzte Woche gekauft. ~ der Kopfhörer → ihn; kaufen haben ile.
> Mit Kassenbon bekommen Sie einen neuen. = Fişle yenisini alırsınız.
? Hier ist der Bon. Vielen Dank! | Hier ist den Bon. Vielen Dank! | Hier sind der Bon. Vielen Dank! ~ Hier ist + Nominativ.

@ moebel | Im Möbelhaus | Mobilya mağazasında
w A1: das Bett=yatak; der Schrank=dolap; bequem=rahat
w A2: die Lieferung=teslimat; breit=geniş; hoch=yüksek; aufbauen=kurmak
p: Wie breit ist der Schrank? = Dolap ne kadar geniş?
p: Können Sie das liefern? = Bunu teslim edebilir misiniz?
# A2 | moeb | Ein neues Sofa | Yeni kanepe
i: Dairene kanepe bakıyorsun.
> Setzen Sie sich ruhig! Wie finden Sie es? = Rahatça oturun! Nasıl buldunuz?
? Es ist bequemer als mein altes Sofa. | Es ist bequemer wie mein altes Sofa. | Es ist mehr bequem als mein altes Sofa. ~ Komparativ: bequemer als.
> Wo soll es stehen? = Nerede duracak?
? Im Wohnzimmer, zwischen dem Fenster und der Tür. | Im Wohnzimmer, zwischen das Fenster und die Tür. | Im Wohnzimmer, zwischen dem Fenster und die Tür. ~ zwischen + Dativ (yer).
> Wir liefern es am Freitag. = Cuma günü teslim ederiz.
? Am Freitag bin ich leider nicht zu Hause. | Am Freitag bin ich leider nicht nach Hause. | Am Freitag ich bin leider nicht zu Hause. ~ zu Hause = evde.

@ sport | Im Sportgeschäft | Spor mağazasında
w A1: spielen=oynamak; laufen=koşmak; schwimmen=yüzmek
w A2: die Größe=beden; anprobieren=denemek; die Ausrüstung=ekipman; wandern=doğa yürüyüşü yapmak
p: Ich gehe gern wandern. = Doğa yürüyüşünü severim.
p: Kann ich die anprobieren? = Bunları deneyebilir miyim?
# A2 | spor | Zelten im Wald | Ormanda kamp
i: Şehrin dışındaki ormanda kamp yapmak istiyorsun.
> Hey! Was hast du vor? = Hey! Ne yapacaksın?
? Ich will am Wochenende im Wald zelten. | Ich will am Wochenende im Wald zu zelten. | Ich will zelten am Wochenende im Wald. ~ wollen + yalın fiil sonda.
> Dann brauchst du ein Zelt und einen Schlafsack. = O zaman çadır ve uyku tulumu lazım.
? Welches Zelt ist am leichtesten? | Welcher Zelt ist am leichtesten? | Welches Zelt ist am leichtesten von? ~ das Zelt → welches; am … -sten.
> Dieses hier wiegt nur zwei Kilo. = Bu yalnız iki kilo.
? Perfekt, das nehme ich. | Perfekt, den nehme ich. | Perfekt, das ich nehme. ~ das Zelt → das; fiil 2. sırada.

@ bibliothek | In der Bibliothek | Kütüphanede
w A2: ausleihen=ödünç almak; zurückgeben=geri vermek; der Ausweis=kimlik, kart; leise=sessiz
w B1: verlängern=uzatmak; die Frist=süre; die Gebühr=ücret
p: Wie lange kann ich das Buch behalten? = Kitap bende ne kadar kalabilir?
p: Ich möchte dieses Buch ausleihen. = Bu kitabı ödünç almak istiyorum.
# B1 | bibl | Zu spät zurückgebracht | Geç getirilen kitap
i: Kitabı iki hafta geç getirdin.
> Guten Tag. Das Buch war schon am Ersten fällig. = İyi günler. Kitabın süresi ayın birinde dolmuştu.
? Es tut mir leid, ich habe die Frist vergessen. | Es tut mich leid, ich habe die Frist vergessen. | Es tut mir leid, ich bin die Frist vergessen. ~ Es tut mir leid (Dativ); vergessen haben ile.
> Das macht zwei Euro Gebühr. = İki euro ücreti var.
? Natürlich. Hätte ich es online verlängern können? | Natürlich. Hätte ich es online verlängern gekonnt? | Natürlich. Hatte ich es online verlängern können? ~ Konjunktiv II geçmiş: hätte … verlängern können.
> Ja, bis zu dreimal. Möchten Sie noch etwas ausleihen? = Evet, üç kereye kadar. Başka ödünç almak ister misiniz?
? Ja, einen Krimi, bitte. | Ja, ein Krimi, bitte. | Ja, einer Krimi, bitte. ~ der Krimi → einen (Akkusativ).

@ restaurant | Im Restaurant | Restoranda
w A1: bestellen=sipariş etmek; bezahlen=ödemek; das Essen=yemek; lecker=lezzetli
w A2: die Vorspeise=başlangıç; der Nachtisch=tatlı; das Trinkgeld=bahşiş; reservieren=rezervasyon yapmak
p: Die Rechnung, bitte! = Hesap lütfen!
p: Einen Tisch für zwei Personen, bitte. = İki kişilik bir masa lütfen.
# A2 | kell | Einen Tisch für zwei | İki kişilik masa
i: Lena ile yemeğe geldin.
> Guten Abend! Haben Sie reserviert? = İyi akşamlar! Rezervasyonunuz var mı?
? Ja, einen Tisch für zwei Personen. | Ja, ein Tisch für zwei Personen. | Ja, einen Tisch für zwei Person. ~ der Tisch → einen; zwei Personen.
> Was möchten Sie essen? = Ne yemek istersiniz?
? Ich nehme die Suppe und danach das Hähnchen. | Ich nehme der Suppe und danach das Hähnchen. | Ich nehme die Suppe und danach den Hähnchen. ~ die Suppe, das Hähnchen değişmez.
> Hat es Ihnen geschmeckt? = Beğendiniz mi?
? Ja, es war sehr lecker. Die Rechnung, bitte! | Ja, es hat sehr lecker. Die Rechnung, bitte! | Ja, es war sehr lecker. Der Rechnung, bitte! ~ sein geçmişi: war; die Rechnung.

@ post | Auf der Post | Postanede
w A1: der Brief=mektup; schicken=göndermek; die Adresse=adres
w A2: der Absender=gönderen; der Empfänger=alıcı; wiegen=tartmak; das Einschreiben=taahhütlü mektup
p: Ich möchte ein Paket in die Türkei schicken. = Türkiye'ye bir paket göndermek istiyorum.
p: Wie lange dauert das? = Bu ne kadar sürer?
# A2 | posta | Ein Paket in die Türkei | Türkiye'ye paket
i: Ailene bir paket göndereceksin.
> Der Nächste, bitte! = Sıradaki lütfen!
? Guten Tag, ich möchte dieses Paket in die Türkei schicken. | Guten Tag, ich möchte dieses Paket nach Türkei schicken. | Guten Tag, ich möchte diesen Paket in die Türkei schicken. ~ in die Türkei; das Paket → dieses.
> Legen Sie es bitte auf die Waage. Drei Kilo. = Lütfen tartıya koyun. Üç kilo.
? Was kostet das und wie lange dauert es? | Was kosten das und wie lange dauert es? | Was kostet das und wie lang dauert es? ~ wie lange = ne kadar süre.
> 19 Euro, ungefähr eine Woche. = 19 euro, yaklaşık bir hafta.
? In Ordnung. Wo schreibe ich den Absender hin? | In Ordnung. Wo schreibe ich der Absender hin? | In Ordnung. Woher schreibe ich den Absender? ~ den Absender (Akkusativ); wo … hin.

@ schwimmbad | Im Schwimmbad | Yüzme havuzunda
w A1: das Wasser=su; nass=ıslak; springen=atlamak
w A2: der Bademeister=cankurtaran; der Badeanzug=mayo; tief=derin; die Dusche=duş
p: Wie tief ist das Becken? = Havuz ne kadar derin?
p: Wo sind die Umkleiden? = Soyunma kabinleri nerede?
# A1 | badem | Nicht rennen! | Koşma!
i: Havuz kenarında kuralları öğren.
> Halt! Hier darf man nicht rennen! = Dur! Burada koşulmaz!
? Entschuldigung! Darf ich hier springen? | Entschuldigung! Darf ich hier springe? | Entschuldigung! Dürfe ich hier springen? ~ dürfen: ich darf + yalın fiil.
> Ja, aber nur ins große Becken. = Evet, ama yalnız büyük havuza.
? Gut. Wo kann ich duschen? | Gut. Wo ich kann duschen? | Gut. Wohin kann ich duschen? ~ wo = nerede; fiil 2. sırada.
> Dort hinten, neben den Umkleiden. = Şurada arkada, kabinlerin yanında.
? Vielen Dank! | Viele Dank! | Vielen danke! ~ der Dank → vielen Dank.

@ museum | Im Museum | Müzede
w A2: der Eintritt=giriş; die Ausstellung=sergi; alt=eski; berühmt=ünlü
w B1: das Jahrhundert=yüzyıl; entdecken=keşfetmek; wertvoll=değerli
p: Wie alt ist diese Statue? = Bu heykel kaç yaşında?
p: Darf man hier fotografieren? = Burada fotoğraf çekilebilir mi?
# B1 | muse | Die goldene Krone | Altın taç
i: Müze rehberi sana en değerli parçayı gösteriyor.
> Diese Krone wurde 1903 in Neustadt gefunden. = Bu taç 1903'te Neustadt'ta bulundu.
? Von wem wurde sie gefunden? | Von wer wurde sie gefunden? | Von wem hat sie gefunden? ~ von + Dativ: wem; Passiv: wurde … gefunden.
> Von einem Bauern, während er sein Feld bearbeitete. = Tarlasını işlerken bir çiftçi tarafından.
? Unglaublich! Wie viel ist sie wert? | Unglaublich! Wie viel hat sie wert? | Unglaublich! Wie viel ist sie Wert? ~ wert sein = değerinde olmak.
> Sie ist unbezahlbar. Bitte nicht berühren! = Paha biçilemez. Lütfen dokunmayın!
? Keine Sorge, ich schaue sie nur an. | Keine Sorge, ich anschaue sie nur. | Keine Sorge, ich schaue nur sie an an. ~ anschauen ayrılır: schaue … an.

@ tankstelle | An der Tankstelle | Benzin istasyonunda
w A2: tanken=yakıt almak; voll=dolu; der Reifendruck=lastik basıncı; die Säule=pompa
p: Einmal volltanken, bitte. = Depoyu doldurun lütfen.
p: Säule drei, bitte. = Üç numaralı pompa lütfen.
# A2 | tank | Säule drei | Üç numaralı pompa
i: Arabana benzin aldın, şimdi ödeyeceksin.
> Welche Säule? = Hangi pompa?
? Säule drei. Und ich brauche noch Öl. | Säule dritte. Und ich brauche noch Öl. | Säule drei. Und ich brauche noch einen Öl. ~ Sayı yalın: Säule drei; Öl artikelsiz.
> Das Öl steht da vorne. Zahlen Sie bar? = Yağ şurada önde. Nakit mi?
? Nein, mit Karte, bitte. | Nein, bei Karte, bitte. | Nein, mit der Karte zahlt, bitte. ~ mit Karte = kartla.
> Ihr Reifen hinten links sieht etwas platt aus. = Sol arka lastiğiniz biraz inik görünüyor.
? Danke für den Hinweis, ich prüfe ihn gleich. | Danke für der Hinweis, ich prüfe ihn gleich. | Danke für den Hinweis, ich prüfe er gleich. ~ für + Akkusativ: den; ihn.

@ fitness | Im Fitnessstudio | Spor salonunda
w A1: stark=güçlü; müde=yorgun; schnell=hızlı
w A2: das Training=antrenman; schwitzen=terlemek; die Übung=egzersiz; der Muskel=kas
p: Wie viele Wiederholungen soll ich machen? = Kaç tekrar yapayım?
p: Ich möchte fitter werden. = Daha formda olmak istiyorum.
# A2 | trai | Das Probetraining | Deneme antrenmanı
i: İlk antrenmanın. Trainerin seni tanımak istiyor.
> Hi! Wie oft machst du Sport? = Selam! Ne sıklıkla spor yaparsın?
? Zweimal pro Woche, meistens am Abend. | Zweimal pro Woche, meistens an Abend. | Zwei mal pro Wochen, meistens am Abend. ~ zweimal pro Woche; am Abend.
> Super! Tut dir etwas weh? = Süper! Bir yerin ağrıyor mu?
? Ja, manchmal tut mir der Rücken weh. | Ja, manchmal tut mich der Rücken weh. | Ja, manchmal tut mir den Rücken weh. ~ wehtun + Dativ: mir; özne: der Rücken.
> Dann fangen wir langsam an. = O zaman yavaş başlayalım.
? Einverstanden, los geht's! | Einverstehen, los geht's! | Einverstanden, los gehen's! ~ einverstanden = anlaştık.

@ spielzeug | Im Spielzeugladen | Oyuncakçıda
w A1: das Spielzeug=oyuncak; das Kind=çocuk; bunt=rengârenk; das Spiel=oyun
p: Ab wie viel Jahren ist das? = Bu kaç yaştan itibaren?
p: Das ist für mein Kind. = Bu çocuğum için.
# A1 | spie | Für ein Kind | Bir çocuk için
i: Komşunun çocuğuna hediye alacaksın.
> Hallo! Wie alt ist das Kind? = Merhaba! Çocuk kaç yaşında?
? Es ist fünf Jahre alt. | Es hat fünf Jahre alt. | Es ist fünf Jahr alt. ~ Yaş sein ile; fünf Jahre.
> Spielt es gern mit Autos? = Arabalarla oynamayı sever mi?
? Ja, es liebt Autos. | Ja, es lieben Autos. | Ja, es liebt Auto. ~ es liebt; çoğul Autos.
> Dann nehmen Sie dieses rote Auto! = O zaman bu kırmızı arabayı alın!
? Sehr schön. Was kostet es? | Sehr schön. Was kostet er? | Sehr schön. Was es kostet? ~ das Auto → es; soruda fiil öne.

@ tier | In der Tierhandlung | Evcil hayvan dükkânında
w A1: der Hund=köpek; die Katze=kedi; süß=tatlı
w A2: das Haustier=evcil hayvan; füttern=beslemek; streicheln=okşamak
p: Darf ich das Kaninchen streicheln? = Tavşanı okşayabilir miyim?
p: Was frisst das Tier? = Bu hayvan ne yer?
# A2 | tiere | Das Kaninchen | Tavşan
i: Tavşana bakmak ne kadar iş, öğren.
> Na, gefällt es dir? = Eee, hoşuna gitti mi?
? Ja, es ist so süß! Was frisst es? | Ja, es ist so süß! Was isst es? | Ja, es ist so süß! Was fressen es? ~ Hayvan için fressen: es frisst.
> Heu, Karotten und Salat. = Saman, havuç ve salata.
? Und wie oft muss man es füttern? | Und wie oft muss man es zu füttern? | Und wie oft man muss es füttern? ~ müssen + yalın fiil; fiil 2. sırada.
> Jeden Tag. Und es braucht viel Platz. = Her gün. Ve çok yer ister.
? Dann muss ich noch darüber nachdenken. | Dann muss ich noch über das nachdenken. | Dann ich muss noch darüber nachdenken. ~ nachdenken über → darüber.

@ mode | Im Modegeschäft | Giyim mağazasında
w A1: die Farbe=renk; anziehen=giymek; eng=dar; weit=bol
w A2: die Größe=beden; anprobieren=denemek; passen=uymak; stehen=yakışmak
p: Haben Sie das in Größe M? = Bunun M bedeni var mı?
p: Das steht Ihnen gut! = Size çok yakıştı!
# A2 | modi | Passt der Pullover? | Kazak oldu mu?
i: Bir kazak deniyorsun.
> Und? Passt der Pullover? = Eee? Kazak oldu mu?
? Nein, er ist mir zu eng. | Nein, er ist mich zu eng. | Nein, es ist mir zu eng. ~ der Pullover → er; mir (Dativ).
> Ich hole Ihnen eine Größe größer. Welche Farbe? = Bir beden büyüğünü getireyim. Hangi renk?
? Am liebsten den blauen. | Am liebsten der blauen. | Am liebsten den blaue. ~ Akkusativ eril: den blauen.
> Bitte schön. Der steht Ihnen wirklich gut! = Buyurun. Size gerçekten yakıştı!
? Danke, den nehme ich. | Danke, der nehme ich. | Danke, den ich nehme. ~ der Pullover → den nehme ich.

@ schreib | Im Schreibwarenladen | Kırtasiyede
w A1: schreiben=yazmak; das Papier=kâğıt; malen=boyamak, resim yapmak
p: Ich brauche etwas für die Schule. = Okul için bir şey lazım.
p: Haben Sie auch rote Stifte? = Kırmızı kaleminiz de var mı?
# A1 | schr | Für den Deutschkurs | Almanca kursu için
i: Kursa başlıyorsun, eşyaların eksik.
> Guten Tag! Was brauchen Sie? = İyi günler! Ne lazım?
? Ich brauche ein Heft und einen Kugelschreiber. | Ich brauche einen Heft und ein Kugelschreiber. | Ich brauche ein Heft und ein Kugelschreiber. ~ das Heft → ein; der Kugelschreiber → einen.
> Blau oder schwarz? = Mavi mi siyah mı?
? Blau, bitte. Und noch einen Bleistift. | Blau, bitte. Und noch ein Bleistift. | Blau, bitte. Und noch eine Bleistift. ~ der Bleistift → einen.
> Viel Erfolg im Kurs! = Kursta başarılar!
? Danke, das ist nett! | Danke, das ist nette! | Danke, der ist nett! ~ das ist nett.

@ imbiss | Am Imbiss | Büfede
w A1: der Hunger=açlık; scharf=acı; die Soße=sos; mitnehmen=yanına almak
p: Einmal Pommes mit Ketchup, bitte. = Bir patates, ketçaplı lütfen.
p: Zum Mitnehmen, bitte. = Paket olsun lütfen.
# A1 | imbi | Einmal Döner, bitte! | Bir döner lütfen!
i: Acıktın, sıra sende.
> Hallo! Was darf es sein? = Merhaba! Ne alırsın?
? Einen Döner, bitte. | Ein Döner, bitte. | Eine Döner, bitte. ~ der Döner → einen (Akkusativ).
> Mit alles? Scharf? = Her şey olsun mu? Acı?
? Ohne Zwiebeln, bitte. Und ein bisschen scharf. | Ohne Zwiebeln, bitte. Und ein bisschen Schärfe scharf. | Ohne den Zwiebeln, bitte. Und ein bisschen scharf. ~ ohne + artikelsiz çoğul: Zwiebeln.
> Hier essen oder mitnehmen? = Burada mı, paket mi?
? Zum Mitnehmen, bitte. | Zu mitnehmen, bitte. | Zum mitgenommen, bitte. ~ zum + isimleşmiş fiil: Mitnehmen.

@ handy | Im Handyladen | Telefoncuda
w A2: der Vertrag=sözleşme; der Tarif=tarife; das Datenvolumen=internet paketi; kündigen=iptal etmek
p: Mein Akku ist leer. = Şarjım bitti.
p: Ich möchte den Vertrag kündigen. = Sözleşmeyi iptal etmek istiyorum.
# B1 | hand | Der richtige Tarif | Doğru tarife
i: Yeni hat alacaksın, tarifeleri sor.
> Hey! Prepaid oder Vertrag? = Hey! Ön ödemeli mi sözleşmeli mi?
? Kommt darauf an, wie lange der Vertrag läuft. | Kommt darauf an, wie lange läuft der Vertrag. | Kommt darüber an, wie lange der Vertrag läuft. ~ es kommt darauf an; dolaylı soruda fiil sonda.
> Zwei Jahre, dafür bekommst du ein neues Handy. = İki yıl, karşılığında yeni telefon alırsın.
? Kann ich ihn auch früher kündigen? | Kann ich er auch früher kündigen? | Kann ich ihn auch früher zu kündigen? ~ der Vertrag → ihn; modal + yalın fiil.
> Leider nicht. Aber Prepaid geht jederzeit. = Maalesef hayır. Ama ön ödemeli her zaman olur.
? Dann entscheide ich mich für Prepaid. | Dann entscheide ich mir für Prepaid. | Dann entscheide ich mich auf Prepaid. ~ sich entscheiden für + Akkusativ.

@ kiosk | Am Kiosk | Büfede, gazetecide
w A1: die Zeitung=gazete; das Ticket=bilet; das Kleingeld=bozuk para
p: Haben Sie Kleingeld? = Bozuk paranız var mı?
p: Eine Fahrkarte, bitte. = Bir bilet lütfen.
# A1 | kios | Haben Sie Kleingeld? | Bozuk paran var mı?
i: Bir gazete ve su almak istiyorsun.
> Morgen! Was brauchst du? = Günaydın! Ne lazım?
? Eine Zeitung und ein Wasser, bitte. | Einen Zeitung und ein Wasser, bitte. | Eine Zeitung und eine Wasser, bitte. ~ die Zeitung → eine; das Wasser → ein.
> Drei Euro. Oh, fünfzig Euro? Hast du es kleiner? = Üç euro. Oo, elli euro mu? Daha ufak var mı?
? Einen Moment, ich habe hier fünf Euro. | Ein Moment, ich habe hier fünf Euro. | Einen Moment, ich habe hier fünf Euros. ~ der Moment → einen; Euro çoğulda değişmez.
> Perfekt. Zwei Euro zurück. = Mükemmel. İki euro üstü.
? Danke! Schönen Tag noch! | Danke! Schöner Tag noch! | Danke! Schön Tag noch! ~ Schönen Tag (Akkusativ).

@ juwelier | Beim Juwelier | Kuyumcuda
w A2: das Gold=altın; das Silber=gümüş; glänzen=parlamak
w B1: der Schmuck=takı; die Gravur=yazı kazıma; echt=gerçek
p: Ist das echtes Gold? = Bu gerçek altın mı?
p: Können Sie die Uhr reparieren? = Saati tamir edebilir misiniz?
# B1 | juwe | Opas Uhr | Dedenin saati
i: Dedenden kalan saat durdu.
> Oh, eine sehr schöne alte Uhr! = Oo, çok güzel eski bir saat!
? Sie hat meinem Großvater gehört. | Sie hat meinen Großvater gehört. | Sie hat meinem Großvater gehören. ~ gehören + Dativ: meinem.
> Sie geht nicht mehr, nicht wahr? = Artık çalışmıyor, değil mi?
? Nein, seit gestern steht sie still. | Nein, vor gestern steht sie still. | Nein, seit gestern sie steht still. ~ seit + şimdiki zaman; fiil 2. sırada.
> Das kann ich bis morgen reparieren. = Yarına kadar tamir edebilirim.
? Das wäre wunderbar, ich hänge sehr an ihr. | Das wäre wunderbar, ich hänge sehr an sie. | Das würde wunderbar, ich hänge sehr an ihr. ~ hängen an + Dativ: ihr.

@ wald | Im Wald | Ormanda
w A1: der Baum=ağaç; das Tier=hayvan; ruhig=sakin
w A2: der Pilz=mantar; giftig=zehirli; essbar=yenir; das Reh=karaca; der Pfad=patika
p: Ist dieser Pilz giftig? = Bu mantar zehirli mi?
p: Bleiben Sie bitte auf dem Weg! = Lütfen yoldan ayrılmayın!
# A2 | foerster | Pilze sammeln | Mantar toplamak
i: Ormanda ilk kez mantar toplayacaksın, korucuya sor.
> Guten Tag! Suchen Sie Pilze? = İyi günler! Mantar mı arıyorsunuz?
? Ja, aber ich kenne mich nicht gut aus. | Ja, aber ich kenne mich nicht gut an. | Ja, aber ich kenne mir nicht gut aus. ~ sich auskennen: ich kenne mich aus.
> Vorsicht! Die roten mit den weißen Punkten sind giftig. = Dikkat! Beyaz benekli kırmızılar zehirli.
? Danke. Dann nehme ich nur die braunen. | Danke. Dann nehme ich nur den braunen. | Danke. Dann ich nehme nur die braunen. ~ çoğul Akkusativ: die braunen.
> Und bitte leise sein, hier leben Rehe. = Ve lütfen sessiz olun, burada karacalar yaşıyor.
? Natürlich, ich störe die Tiere nicht. | Natürlich, ich störe den Tieren nicht. | Natürlich, ich nicht störe die Tiere. ~ stören + Akkusativ; nicht sonda.

@ bauernhof | Auf dem Bauernhof | Çiftlikte
w A1: die Kuh=inek; das Huhn=tavuk; das Pferd=at; das Ei=yumurta
w A2: der Stall=ahır; füttern=beslemek; melken=sağmak; ernten=hasat etmek
p: Darf ich die Tiere füttern? = Hayvanları besleyebilir miyim?
p: Haben Sie frische Eier? = Taze yumurtanız var mı?
# A1 | baeuerin | Frische Eier | Taze yumurta
i: Çiftlikten yumurta almak istiyorsun.
> Hallo! Willkommen auf meinem Hof! = Merhaba! Çiftliğime hoş geldiniz!
? Danke! Haben Sie frische Eier? | Danke! Haben Sie frisch Eier? | Danke! Hast Sie frische Eier? ~ çoğul: frische Eier; Sie haben.
> Ja, von heute Morgen. Wie viele möchten Sie? = Evet, bu sabahtan. Kaç tane istersiniz?
? Zehn Eier, bitte. | Zehn Ei, bitte. | Zehn Eiern, bitte. ~ das Ei → die Eier.
> Gern. Möchten Sie auch die Tiere sehen? = Memnuniyetle. Hayvanları da görmek ister misiniz?
? Ja, ich mag Tiere sehr. | Ja, ich mag Tier sehr. | Ja, ich möge Tiere sehr. ~ mögen: ich mag.

@ lunapark | Im Freizeitpark | Lunaparkta
w A1: das Ticket=bilet; Spaß haben=eğlenmek; laut=gürültülü
w A2: die Fahrt=tur, biniş; mutig=cesur; schwindelig=başı dönen; der Gewinn=kazanç, ödül
p: Einmal Achterbahn, bitte! = Hız trenine bir bilet lütfen!
p: Mir ist schwindelig. = Başım dönüyor.
# A2 | schausteller | Traust du dich? | Cesaretin var mı?
i: Hız trenine binmek istiyorsun.
> Hereinspaziert! Wollen Sie mit der Achterbahn fahren? = Buyurun, buyurun! Hız trenine binmek ister misiniz?
? Ja, aber ich habe ein bisschen Angst. | Ja, aber ich bin ein bisschen Angst. | Ja, aber ich habe ein bisschen ängstlich. ~ Angst haben = korkmak.
> Keine Sorge, sie ist ganz sicher. Allein oder zu zweit? = Merak etmeyin, çok güvenli. Tek mi, iki kişi mi?
? Allein. Wie lange dauert die Fahrt? | Allein. Wie lange dauert der Fahrt? | Allein. Wie lange die Fahrt dauert? ~ die Fahrt; soruda fiil öne.
> Ungefähr eine Minute. Bitte festhalten! = Yaklaşık bir dakika. Lütfen sıkı tutunun!
? Super, los geht's! | Super, los gehen's! | Super, geht los's! ~ los geht's = hadi başlayalım.

@ stahlwerk | Im Stahlwerk | Çelik fabrikasında
w A2: heiß=sıcak; gefährlich=tehlikeli; die Schicht=vardiya
w B1: schmelzen=eritmek; der Hitzeschutz=ısıdan korunma; die Vorschrift=kural, yönetmelik; schützen=korumak
p: Ohne Schutzkleidung dürfen Sie hier nicht rein. = Koruyucu kıyafet olmadan buraya giremezsiniz.
p: Halten Sie bitte Abstand! = Lütfen mesafenizi koruyun!
# B1 | schmelzer | Abstand zum Ofen | Ocağa mesafe
i: Çelikhanede iş güvenliği turundasın.
> Stopp! Hier beginnt der Hitzebereich. = Dur! Burada sıcak bölge başlıyor.
? Welche Schutzkleidung muss getragen werden? | Welche Schutzkleidung muss tragen werden? | Welche Schutzkleidung muss getragen worden? ~ modal + Passiv: getragen werden.
> Helm, Schutzbrille und ein Mantel, der vor Hitze schützt. = Baret, gözlük ve ısıdan koruyan bir önlük.
? Was passiert, wenn Wasser in den Ofen kommt? | Was passiert, wenn Wasser kommt in den Ofen? | Was passiert, wenn Wasser in dem Ofen kommt? ~ wenn + fiil sonda; kommen in + Akkusativ.
> Dann explodiert es. Deshalb muss der Schrott trocken sein. = O zaman patlar. Bu yüzden hurda kuru olmalı.
? Ich verstehe, das wird also immer kontrolliert. | Ich verstehe, das ist also immer kontrollieren. | Ich verstehe, das wird also immer kontrollieren. ~ Passiv: wird … kontrolliert.

@ zoo | Im Zoo | Hayvanat bahçesinde
w A1: das Tier=hayvan; groß=büyük; klein=küçük; füttern=beslemek
w A2: das Gehege=hayvan bölmesi; gefährlich=tehlikeli; fressen=yemek (hayvan)
w B1: der Tierpfleger=hayvan bakıcısı; vom Aussterben bedroht=nesli tükenmekte; die Art=tür
p: Wo sind die Elefanten? = Filler nerede?
p: Wann werden die Tiere gefüttert? = Hayvanlar ne zaman besleniyor?
p: Bitte nicht an die Scheibe klopfen! = Lütfen cama vurmayın!
# A1 | zoow | Wo ist der Löwe? | Aslan nerede?
i: Hayvanat bahçesindesin, aslanları görmek istiyorsun.
> Willkommen im Zoo! Kann ich dir helfen? = Hayvanat bahçesine hoş geldin! Yardım edebilir miyim?
? Ja, wo ist der Löwe? | Ja, wo ist den Löwe? | Ja, wo sind der Löwe? ~ özne: der Löwe, tekil: ist.
> Der Löwe ist gleich hier links. Er schläft gern. = Aslan hemen burada solda. Uyumayı sever.
? Danke! Und was frisst er? | Danke! Und was fressen er? | Danke! Und was fresst er? ~ fressen: er frisst.
> Er frisst Fleisch, sechs Kilo am Tag! = Et yer, günde altı kilo!
? So viel! Ich mag Tiere. | So viel! Ich mag Tier. | So viel! Ich möge Tiere. ~ mögen: ich mag; çoğul: Tiere.
# A2 | zoow | Darf ich füttern? | Besleyebilir miyim?
i: Hayvanları beslemek istiyorsun.
> Hallo! Hast du schon alle Tiere gesehen? = Merhaba! Bütün hayvanları gördün mü?
? Nein, ich bin gerade erst gekommen. | Nein, ich habe gerade erst gekommen. | Nein, ich bin gerade erst gekommt. ~ kommen → ist gekommen.
> Dann fang bei den Elefanten an. Sie sind hinten links. = O zaman fillerden başla. Arkada solda.
? Darf ich den Elefanten etwas geben? | Darf ich die Elefanten etwas geben? | Darf ich der Elefanten etwas geben? ~ geben + Dativ, çoğul: den Elefanten.
> Ja, aber nur das Futter aus dem Eimer am Gehege. = Evet, ama yalnızca bölmenin yanındaki kovadaki yemi.
? Gut, ich gebe ihnen nur das Futter. | Gut, ich gebe sie nur das Futter. | Gut, ich gebe ihr nur das Futter. ~ sie (çoğul) → Dativ: ihnen.
# B1 | zoow | Warum gibt es Zoos? | Hayvanat bahçeleri neden var?
i: Bakıcıyla hayvanat bahçelerinin görevini konuşuyorsun.
> Manche Leute finden, dass Tiere nicht in den Zoo gehören. Was meinst du? = Bazı insanlar hayvanların hayvanat bahçesine ait olmadığını düşünüyor. Sen ne dersin?
? Ich finde es wichtig, dass die Gehege groß genug sind. | Ich finde es wichtig, dass die Gehege sind groß genug. | Ich finde es wichtig, weil die Gehege groß genug sind. ~ dass + fiil sonda.
> Da hast du recht. Wir haben das Löwengehege deshalb vergrößert. = Haklısın. Bu yüzden aslan bölmesini büyüttük.
? Außerdem hilft der Zoo Arten, die vom Aussterben bedroht sind. | Außerdem hilft der Zoo Arten, die vom Aussterben bedroht ist. | Außerdem der Zoo hilft Arten, die vom Aussterben bedroht sind. ~ Relativsatz çoğul: die … sind; Außerdem + fiil.
> Genau, einige Tiere werden sogar wieder ausgewildert. = Aynen, bazı hayvanlar yeniden doğaya bile salınıyor.
? Trotzdem würde ich sie lieber in der Natur sehen. | Trotzdem ich würde sie lieber in der Natur sehen. | Trotzdem würde ich sie lieber in die Natur sehen. ~ Trotzdem + fiil; nerede → in der Natur.

@ lager | Im Lager | Depoda
w A2: schwer=ağır; liefern=teslim etmek; die Bestellung=sipariş; die Kiste=sandık, kasa
w B1: der Gabelstapler=forklift; die Lieferung=teslimat; stapeln=istiflemek
p: Wohin kommt diese Kiste? = Bu kasa nereye konacak?
p: Vorsicht, Stapler! = Dikkat, forklift!
# A2 | lagerist | Wohin mit der Kiste? | Kasa nereye?
i: Depoda ilk günün.
> Morgen! Bist du der Neue? = Günaydın! Yeni gelen sen misin?
? Ja, heute ist mein erster Tag. | Ja, heute ist meiner erster Tag. | Ja, heute ist mein erste Tag. ~ der Tag: mein erster Tag.
> Gut. Stell die Kiste bitte auf die Palette. = İyi. Kasayı paletin üstüne koy lütfen.
? Auf diese hier oder auf die andere? | Auf dieser hier oder auf die andere? | Auf diese hier oder auf der andere? ~ stellen auf + Akkusativ: diese, die andere.
> Auf diese. Und geh nie unter die Gabel! = Buna. Ve çatalın altına asla girme!
? Alles klar, ich passe auf. | Alles klar, ich aufpasse. | Alles klar, ich passe an. ~ aufpassen ayrılır: ich passe auf.

@ bergwerk | Im Bergwerk | Maden ocağında
w A2: dunkel=karanlık; tief=derin; die Luft=hava
w B1: das Methan=metan; der Bohrer=burgu, matkap; der Notausgang=acil çıkış; einstürzen=göçmek; messen=ölçmek
p: Glück auf! = Rast gele! (madenci selamı)
p: Der Methangehalt ist zu hoch. = Metan oranı çok yüksek.
# B1 | steiger | Glück auf! | Rast gele!
i: Ocakta denetim yapıyorsun. Nezaretçi seni karşılıyor.
> Glück auf! Haben Sie Ihren Selbstretter dabei? = Rast gele! Ferdi kurtarıcınız yanınızda mı?
? Ja, ich trage ihn immer am Gürtel. | Ja, ich trage er immer am Gürtel. | Ja, ich trage ihn immer an Gürtel. ~ der Selbstretter → ihn; am Gürtel.
> Gut. Das Gasmessgerät zeigt 0,4 Prozent Methan. = İyi. Gaz ölçer yüzde 0,4 metan gösteriyor.
? Ab welchem Wert muss die Arbeit gestoppt werden? | Ab welcher Wert muss die Arbeit gestoppt werden? | Ab welchem Wert muss die Arbeit stoppen werden? ~ ab + Dativ: welchem Wert; Passiv: gestoppt werden.
> Das steht in der Betriebsanweisung. Die Lüftung läuft immer. = İşletme talimatında yazıyor. Havalandırma hep çalışır.
? Und wo befindet sich der zweite Fluchtweg? | Und wo befindet der zweite Fluchtweg? | Und wo befindet sich den zweiten Fluchtweg? ~ sich befinden; özne Nominativ: der zweite.

@ krankenhaus | Im Krankenhaus | Hastanede
w A2: der Verband=sargı bezi; die Spritze=iğne; das Blaulicht=tepe lambası, siren ışığı=blue light=B1;der Hubschrauberlandeplatz=helikopter pisti=helipad=B1;der Rotor=pervane=rotor=B1;der Rollstuhl=tekerlekli sandalye; das Fieber=ateş
w B1: die Narkose=narkoz; die Blutprobe=kan örneği; der Bruch=kırık; der Gips=alçı
# A2 | notarzt | In der Notaufnahme | Acil serviste
i: Arkadaşın kolunu incitti, acile getirdin.
> Was ist passiert? = Ne oldu?
? Er ist vom Fahrrad gefallen. | Er hat vom Fahrrad gefallen. | Er ist von Fahrrad gefallen. ~ fallen → ist gefallen; vom = von dem.
> Kann er den Arm bewegen? = Kolunu oynatabiliyor mu?
? Nein, er hat starke Schmerzen. | Nein, er ist starke Schmerzen. | Nein, er hat stark Schmerzen. ~ Schmerzen haben; çoğul: starke.
> Wir machen sofort ein Röntgenbild. = Hemen röntgen çekiyoruz.
? Danke. Kann ich hier warten? | Danke. Kann ich hier zu warten? | Danke. Ich kann hier warten? ~ modal + yalın fiil; soruda fiil başta.
# A1 | kinderpfl | Das kranke Kind | Hasta çocuk
i: Komşunun kızını ziyarete geldin.
> Hallo! Wen möchten Sie besuchen? = Merhaba! Kimi ziyaret edeceksiniz?
? Ich möchte Mia besuchen. | Ich möchte Mia besuche. | Ich möchten Mia besuchen. ~ ich möchte + yalın fiil.
> Sie hat noch ein bisschen Fieber. = Hâlâ biraz ateşi var.
? Darf ich ihr ein Geschenk geben? | Darf ich sie ein Geschenk geben? | Darf ich ihr einen Geschenk geben? ~ geben + Dativ: ihr; das Geschenk → ein.
> Natürlich! Sie freut sich bestimmt. = Tabii! Kesin sevinir.
? Hier ist ein Teddybär für sie. | Hier ist ein Teddybär für ihr. | Hier ist einen Teddybär für sie. ~ für + Akkusativ: sie.
# B1 | chirurg | Vor der Operation | Ameliyattan önce
i: Yarın ameliyat olacak yakının için doktorla konuşuyorsun.
> Die Operation dauert ungefähr zwei Stunden. = Ameliyat yaklaşık iki saat sürer.
? Was muss vor der Operation beachtet werden? | Was muss vor die Operation beachtet werden? | Was muss vor der Operation beachten werden? ~ vor (zaman) + Dativ; Passiv: beachtet werden.
> Sie darf ab Mitternacht nichts mehr essen. = Gece yarısından sonra bir şey yememeli.
? Und wann wacht sie aus der Narkose auf? | Und wann wacht sie aus die Narkose auf? | Und wann aufwacht sie aus der Narkose? ~ aus + Dativ; aufwachen ayrılır.
> Meistens nach einer halben Stunde. = Çoğunlukla yarım saat sonra.
? Gut, dann bin ich beruhigt. | Gut, dann ich bin beruhigt. | Gut, dann habe ich beruhigt. ~ beruhigt sein = içi rahat olmak.
# B1 | laborantin | Im Labor | Laboratuvarda
i: Kan sonuçlarını soruyorsun.
> Ihre Blutwerte sind fertig. = Kan değerleriniz hazır.
? Ist alles in Ordnung oder fehlt mir etwas? | Ist alles in Ordnung oder fehlt mich etwas? | Ist alles in Ordnung oder fehle mir etwas? ~ fehlen + Dativ: mir fehlt etwas.
> Der Eisenwert ist etwas zu niedrig. = Demir değeri biraz düşük.
? Sollte ich deshalb mit dem Arzt sprechen? | Sollte ich deshalb mit den Arzt sprechen? | Sollte ich deshalb mit dem Arzt zu sprechen? ~ mit + Dativ: dem Arzt.
> Ja, er erklärt Ihnen alles ganz genau. = Evet, size her şeyi ayrıntılı anlatır.
? Vielen Dank für die Auskunft. | Vielen Dank für der Auskunft. | Viele Dank für die Auskunft. ~ für + Akkusativ; vielen Dank.
`;
const ORT3_TXT = `
discounter | disco | Was suchst du? = What are you looking for? = Ne arıyorsun? | Ich suche die Kekse. = I am looking for the biscuits. = Kurabiyeleri arıyorum. | Ich suche den Mond. = I am looking for the moon. = Ay'ı arıyorum. | Ich suchen die Kekse. ; Ich suche der Kekse. | I looking for the biscuits. ; I am look for the biscuits.
bioladen | bio | Möchtest du einen Apfel? = Would you like an apple? = Elma ister misin? | Ja, gern! = Yes, please! = Evet, memnuniyetle! | Ja, ein Auto! = Yes, a car! = Evet, bir araba! | Ja, gerne ich! ; Ja, gut bitte! | Yes, I like please! ; Yes, I am please!
getraenke | getr | Was trinkst du gern? = What do you like to drink? = Ne içmeyi seversin? | Ich trinke gern Limonade. = I like lemonade. = Gazoz severim. | Ich trinke gern Schuhe. = I like drinking shoes. = Ayakkabı içmeyi severim. | Ich trinken gern Limonade. ; Ich gern trinke Limonade. | I likes lemonade. ; I am like lemonade.
kaufhaus | kauf | Suchst du ein Geschenk? = Are you looking for a present? = Hediye mi arıyorsun? | Ja, für meine Mutter. = Yes, for my mother. = Evet, annem için. | Ja, für den Regen. = Yes, for the rain. = Evet, yağmur için. | Ja, für mein Mutter. ; Ja, für meiner Mutter. | Yes, for me mother. ; Yes, to my mother for.
drogerie | drog | Was brauchst du? = What do you need? = Ne lazım? | Ich brauche Seife. = I need soap. = Sabun lazım. | Ich brauche eine Kuh. = I need a cow. = İnek lazım. | Ich brauchst Seife. ; Ich brauchen Seife. | I needs soap. ; I am need soap.
baumarkt | bau | Was ist kaputt? = What is broken? = Ne bozuk? | Der Stuhl ist kaputt. = The chair is broken. = Sandalye bozuk. | Die Sonne ist kaputt. = The sun is broken. = Güneş bozuk. | Der Stuhl sind kaputt. ; Den Stuhl ist kaputt. | The chair are broken. ; The chair is break.
elektro | elek | Brauchst du ein Handy? = Do you need a phone? = Telefon mu lazım? | Nein, ich brauche einen Kopfhörer. = No, I need headphones. = Hayır, kulaklık lazım. | Nein, ich brauche einen Elefanten. = No, I need an elephant. = Hayır, fil lazım. | Nein, ich brauche ein Kopfhörer. ; Nein, ich brauchen einen Kopfhörer. | No, I needs headphones. ; No, I need a headphones.
moebel | moeb | Ist das Bett bequem? = Is the bed comfortable? = Yatak rahat mı? | Ja, es ist sehr weich. = Yes, it is very soft. = Evet, çok yumuşak. | Ja, es ist sehr laut. = Yes, it is very loud. = Evet, çok gürültülü. | Ja, er ist sehr weich. ; Ja, es sind sehr weich. | Yes, it are very soft. ; Yes, it is much soft.
sport | spor | Welchen Sport magst du? = Which sport do you like? = Hangi sporu seversin? | Ich spiele gern Fußball. = I like playing football. = Futbol oynamayı severim. | Ich spiele gern Suppe. = I like playing soup. = Çorba oynamayı severim. | Ich spielen gern Fußball. ; Ich spiele gern der Fußball. | I like play football. ; I likes playing football.
bibliothek | bibl | Magst du Bücher? = Do you like books? = Kitap sever misin? | Ja, ich lese jeden Tag. = Yes, I read every day. = Evet, her gün okurum. | Ja, ich esse sie. = Yes, I eat them. = Evet, onları yerim. | Ja, ich lesen jeden Tag. ; Ja, ich lese jeder Tag. | Yes, I reads every day. ; Yes, I am read every day.
restaurant | kell | Was möchtest du essen? = What would you like to eat? = Ne yemek istersin? | Eine Suppe, bitte. = A soup, please. = Bir çorba lütfen. | Einen Stuhl, bitte. = A chair, please. = Bir sandalye lütfen. | Einen Suppe, bitte. ; Ein Suppe, bitte. | An soup, please. ; A soups, please.
post | posta | Wohin geht der Brief? = Where is the letter going? = Mektup nereye gidiyor? | In die Türkei. = To Turkey. = Türkiye'ye. | In den Käse. = Into the cheese. = Peynirin içine. | Nach die Türkei. ; In der Türkei. | At Turkey. ; To the Turkey.
schwimmbad | badem | Kannst du schwimmen? = Can you swim? = Yüzebiliyor musun? | Ja, ich kann schwimmen. = Yes, I can swim. = Evet, yüzebilirim. | Ja, ich kann fliegen. = Yes, I can fly. = Evet, uçabilirim. | Ja, ich kann schwimme. ; Ja, ich kannst schwimmen. | Yes, I can to swim. ; Yes, I can swimming.
museum | muse | Was ist das? = What is that? = Bu ne? | Das ist ein Dinosaurier. = That is a dinosaur. = Bu bir dinozor. | Das ist ein Brot. = That is a loaf of bread. = Bu bir ekmek. | Das ist eine Dinosaurier. ; Das sind ein Dinosaurier. | That is an dinosaur. ; That are a dinosaur.
tankstelle | tank | Was braucht das Auto? = What does the car need? = Arabaya ne lazım? | Das Auto braucht Benzin. = The car needs petrol. = Arabaya benzin lazım. | Das Auto braucht Milch. = The car needs milk. = Arabaya süt lazım. | Das Auto brauchen Benzin. ; Der Auto braucht Benzin. | The car need petrol. ; The car is needs petrol.
fitness | trai | Bist du müde? = Are you tired? = Yoruldun mu? | Nein, ich bin stark! = No, I am strong! = Hayır, güçlüyüm! | Nein, ich bin ein Tisch! = No, I am a table! = Hayır, ben masayım! | Nein, ich habe stark! ; Nein, ich ist stark! | No, I is strong! ; No, I have strong!
spielzeug | spie | Womit spielst du gern? = What do you like to play with? = Neyle oynamayı seversin? | Mit dem Ball! = With the ball! = Topla! | Mit der Wolke! = With the cloud! = Bulutla! | Mit der Ball! ; Mit den Ball! | With ball the! ; With an ball!
tier | tiere | Welches Tier magst du? = Which animal do you like? = Hangi hayvanı seversin? | Ich mag das Kaninchen. = I like the rabbit. = Tavşanı severim. | Ich mag den Löffel. = I like the spoon. = Kaşığı severim. | Ich mögen das Kaninchen. ; Ich mag der Kaninchen. | I likes the rabbit. ; I am like the rabbit.
mode | modi | Welche Farbe möchtest du? = Which colour would you like? = Hangi rengi istersin? | Ich möchte Rot. = I would like red. = Kırmızı isterim. | Ich möchte Montag. = I would like Monday. = Pazartesi isterim. | Ich möchten Rot. ; Ich möchte rote. | I would like reds. ; I would likes red.
schreib | schr | Was brauchst du für die Schule? = What do you need for school? = Okul için ne lazım? | Einen Bleistift. = A pencil. = Bir kurşun kalem. | Einen Fisch. = A fish. = Bir balık. | Eine Bleistift. ; Ein Bleistift. | An pencil. ; A pencils.
imbiss | imbi | Hast du Hunger? = Are you hungry? = Acıktın mı? | Ja, einen Döner, bitte! = Yes, a doner kebab, please! = Evet, bir döner lütfen! | Ja, einen Hut, bitte! = Yes, a hat, please! = Evet, bir şapka lütfen! | Ja, eine Döner, bitte! ; Ja, ein Döner, bitte! | Yes, an doner kebab, please! ; Yes, a doner kebabs, please!
handy | hand | Ist dein Akku leer? = Is your battery empty? = Şarjın bitti mi? | Ja, ich brauche ein Ladekabel. = Yes, I need a charging cable. = Evet, şarj kablosu lazım. | Ja, ich brauche einen Kuchen. = Yes, I need a cake. = Evet, pasta lazım. | Ja, ich brauche einen Ladekabel. ; Ja, ich brauchen ein Ladekabel. | Yes, I needs a charging cable. ; Yes, I need an charging cable.
kiosk | kios | Was möchtest du? = What would you like? = Ne istersin? | Eine Zeitung, bitte. = A newspaper, please. = Bir gazete lütfen. | Einen Regenbogen, bitte. = A rainbow, please. = Bir gökkuşağı lütfen. | Einen Zeitung, bitte. ; Ein Zeitung, bitte. | An newspaper, please. ; A newspapers, please.
juwelier | juwe | Gefällt dir der Ring? = Do you like the ring? = Yüzüğü beğendin mi? | Ja, er ist sehr schön. = Yes, it is very beautiful. = Evet, çok güzel. | Ja, er ist sehr müde. = Yes, it is very tired. = Evet, çok yorgun. | Ja, sie ist sehr schön. ; Ja, er sind sehr schön. | Yes, it are very beautiful. ; Yes, it very beautiful.
wald | foerster | Was siehst du im Wald? = What do you see in the forest? = Ormanda ne görüyorsun? | Ich sehe ein Reh. = I see a deer. = Bir karaca görüyorum. | Ich sehe einen Toaster. = I see a toaster. = Bir tost makinesi görüyorum. | Ich sehen ein Reh. ; Ich sehe eine Reh. | I sees a deer. ; I see an deer.
bauernhof | baeuerin | Welches Tier macht „Muh“? = Which animal says "moo"? = Hangi hayvan möö der? | Die Kuh! = The cow! = İnek! | Der Traktor! = The tractor! = Traktör! | Der Kuh! ; Das Kuh! | A cows! ; An cow!
lunapark | schausteller | Womit möchtest du fahren? = What would you like to ride? = Neye binmek istersin? | Mit dem Riesenrad! = The Ferris wheel! = Dönme dolaba! | Mit der Suppe! = The soup! = Çorbaya! | Mit den Riesenrad! ; Mit die Riesenrad! | An Ferris wheel the! ; The Ferris wheels one!
zoo | zoow | Welches Tier ist sehr groß? = Which animal is very big? = Hangi hayvan çok büyük? | Der Elefant! = The elephant! = Fil! | Die Banane! = The banana! = Muz! | Die Elefant! ; Das Elefant! | A elephants! ; Elephant the!
stahlwerk | schmelzer | Ist der Ofen heiß? = Is the furnace hot? = Ocak sıcak mı? | Ja, er ist sehr heiß! = Yes, it is very hot! = Evet, çok sıcak! | Ja, er ist sehr nett! = Yes, it is very nice! = Evet, çok kibar! | Ja, es ist sehr heißen! ; Ja, er sind sehr heiß! | Yes, it are very hot! ; Yes, it very hot!
lager | lagerist | Was ist in der Kiste? = What is in the box? = Kasada ne var? | In der Kiste sind Bücher. = There are books in the box. = Kasada kitaplar var. | In der Kiste ist der Mond. = The moon is in the box. = Kasada ay var. | In der Kiste ist Bücher. ; In die Kiste sind Bücher. | There is books in the box. ; There are book in the box.
bergwerk | steiger | Was brauchst du im Bergwerk? = What do you need in the mine? = Madende ne lazım? | Ich brauche einen Helm. = I need a helmet. = Baret lazım. | Ich brauche einen Kuchen. = I need a cake. = Pasta lazım. | Ich brauche ein Helm. ; Ich brauche eine Helm. | I needs a helmet. ; I need an helmet.`;
const OUTK = { rentner: 'park', hund: 'park', foerster: 'wald', baeuerin: 'bauernhof', schausteller: 'lunapark', zoow: 'zoo' }, OUTM = {}; let drau = k => k === 'park' || k === 'wald' || k === 'bauernhof' || k === 'lunapark' || k === 'zoo';