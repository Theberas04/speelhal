#!/usr/bin/env python3
# Maakt de vierde werkvoorraad: 2.132 spellen (nummers 951-3082), zodat het
# totaal op 3.000 komt.
#
# De lijst wordt samengesteld uit met de hand gekozen thema's, varianten en
# spelvormen -- geen reeks ophogingen zoals "sudoku 5x5, sudoku 6x6, ..." die
# niemand wil spelen. Dubbele namen worden eruit gefilterd, ook tegen de
# bestaande lijsten.
#
# Gebruik: python3 scripts/genereer-3000.py
import csv
import glob
import json
import os
import re
import unicodedata

WORTEL = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DOCS = os.path.join(WORTEL, "docs")
DOEL_AANTAL = 2132
EERSTE_NUMMER = 951

# ---------------------------------------------------------------- thema's ----
DIEREN = """leeuw tijger olifant giraffe zebra neushoorn nijlpaard krokodil aap gorilla chimpansee
orang-oetan luipaard cheetah hyena jakhals wolf vos beer ijsbeer panda koala kangoeroe wombat
luiaard miereneter gordeldier stekelvarken egel mol eekhoorn haas konijn muis rat hamster gerbil
cavia fret wezel bunzing das otter bever muskusrat bruine rat egelbosvleermuis vleermuis egel
paard ezel pony veulen koe stier kalf schaap ram lam geit bok big varken everzwijn
kip haan kuiken eend woerd gans zwaan kalkoen pauw fazant patrijs korhoen houtsnip
meeuw alk zeemeeuw stormvogel pelikaan flamingo ooievaar reiger kraanvogel ibis lepelaar
arend valk buizerd uil steenuil ransuil kerkuil sperwer havik kiekendief torenvalk
sperweruil roodborst merel lijster mus vink sijs putter groenling kneu keep huismus koolmees
pimpelmees staartmees boomklever boomkruiper specht draaihals ijsvogel bijeneter scharrelaar
hop wielewaal nachtegaal zanglijster tapuit roodstaart gekraagde roodstaart blauwborst
zwaluw gierzwaluw huiszwaluw oeverzwaluw boerenzwaluw
hagedis slang python cobra adder ringslang hazelworm kameleon leguaan gekko skink agame
kikker pad salamander watersalamander vuursalamander boomkikker
haai dolfijn walvis orka bruinvis zeehond zeeleeuw walrus narwal beloega
krab kreeft garnaal lobster krabspin heremietkreeft zeepaard zeester zee-egel kwal
octopus inktvis nautilus zeenaaktslak mossel oester kokkel
vlinder nachtvlinder mot libelle juffer waterjuffer bij hommel wesp horzel mier termiet
kevers: lieveheersbeestje meikever neushoornkever vliegend hert hertkever junikever
sprinkhaan krekel bidsprinkhaan oorworm kakkerlak wandelende tak
spin kruisspin vogelspin wolfsspin hooiwagen teek mijt schorpioen
duizendpoot miljoenpoot pissebed
dinosaurus tyrannosaurus triceratops stegosaurus velociraptor brachiosaurus
mammoet sabeltandtijger dodo moa kiwi emoe nandoe kasuaris struisvogel""".split()

ETEN = """brood witbrood bruinbrood volkoren broodje stokbrood baguette croissant krentenbol
kaas jong belegen oude kaas geitenkaas blauwe kaas brie camembert mozzarella feta
worst salami chorizo leverworst rookworst braadworst knakworst boterhamworst
ham spek bacon gehakt bal gehakt frikandel kroket bitterbal kaassouffle
haring kibbeling lekkerbek makreel zalm tonijn kabeljauw schol tong
ei omelet spiegelei gekookt ei roerei
soep tomatensoep erwtensoep bruine bonensoep uiensoep champignonsoep groentesoep
stamppot boerenkool hutspot zuurkool andijvie
appel peer banaan sinaasappel mandarijn citroen limoen grapefruit kiwi mango papaja
ananas meloen watermeloen aardbei framboos braam bosbes blauwe bes kers pruim perzik
abrikoos nectarine druif rozijn dadel vijg granaatappel
aardappel pieper patat friet chips
wortel peen ui prei knoflook sjalot
tomaat komkommer paprika courgette aubergine
bloemkool broccoli spruitjes kool witte kool rode kool savooiekool boerenkool
spinazie sla andijvie rucola veldsalade witlof
boon sperzieboon snijboon tuinboon kikkererwt linze
doperwt suikererwt kapucijner
rijst pasta spaghetti macaroni penne fusilli lasagne noedel mie
pizza pannenkoek poffertje wafel stroopwafel oliebol appelflap appeltaart
vla pudding yoghurt kwark ijs roomijs waterijs sorbet
chocola pure melk witte hazelnoot
koek biscuit speculaas pepernoot taai-taai
snoep drop zuurtje lolly toffee kauwgom marshmallow bonbon truffel
noten amandel hazelnoot walnoot cashew pistache pinda pecannoot
drank melk karnemelk chocolademelk koffie thee kruidenthee sinaasappelsap appelsap
limonade ranja siroop water spa rood mineraalwater
honing jam pindakaas chocopasta hagelslag muisjes
azijn olie mayonaise ketchup mosterd curry saus
zout peper nootmuskaat kaneel kruidnagel gember paprikapoeder kerrie
basilicum oregano tijm rozemarijn peterselie bieslook dille
barbecue snack shoarma kebab doner falafel hummus tzatziki
sushi wok noodles ramen currypad thai kip tandoori""".split()

LANDEN = """Nederland Belgie Duitsland Frankrijk Engeland Ierland Schotland Wales Spanje Portugal
Italie Griekenland Turkije Marokko Egypte Tunesie Algerije Libie
Noorwegen Zweden Denemarken Finland IJsland Estland Letland Litouwen
Polen Tsjechie Slowakije Hongarije Oostenrijk Zwitserland Slovenie Kroatie Servie
Bulgarije Roemenie Moldavie Oekraine Rusland Wit-Rusland Georgie Armenie
China Japan Korea Thailand Vietnam Cambodja Laos Myanmar Maleisie Singapore
Indonesie Filipijnen Australie Nieuw-Zeeland Fiji Papoea-Nieuw-Guinea
India Pakistan Bangladesh Nepal Sri Lanka Bhutan Afghanistan Iran Irak
Syrie Libanon Israel Jordanie Saudi-Arabie Jemen Oman
Kenia Tanzania Oeganda Ethiopie Nigeria Ghana Senegal Mali Soedan
Zuid-Afrika Namibie Botswana Zimbabwe Zambia Mozambique Madagascar
Canada Verenigde-Staten Mexico Guatemala Cuba Jamaica Haiti
Brazilie Argentinie Chili Peru Bolivia Colombia Venezuela Ecuador Uruguay Paraguay
IJsland Groenland Luxemburg Monaco Malta Cyprus""".split()

BEROEPEN = """bakker slager groenteboer vishandelaar kaasboer bloemist postbode krantenbezorger
timmerman metselaar stukadoor schilder loodgieter elektricien dakdekker stratenmaker
monteur automonteur fietsenmaker lasser draaier bankwerker
boer tuinder veeboer imker visser jager boswachter hovenier
verpleegkundige arts tandarts apotheker verloskundige fysiotherapeut diëtist opticien
dierenarts doktersassistente ambulancemedewerker
leraar meester juf directeur conciërge bibliothecaris
politieagent rechercheur brandweerman ambulancechauffeur beveiliger militair
buschauffeur trambestuurder treinmachinist piloot stewardess kapitein matroos
taxichauffeur vrachtwagenchauffeur kraanmachinist heftruckchauffeur
kok ober serveerster afwasser keukenhulp hotelmanager receptionist
kapper schoonheidsspecialist manicure pedicure
verkoper winkelmanager vakkenvuller caissière marktkoopman
accountant boekhouder bankier verzekeringsagent makelaar
advocaat notaris rechter deurwaarder
journalist fotograaf cameraman regisseur acteur zanger muzikant dirigent
schrijver vertaler tolk tekstschrijver redacteur
programmeur systeembeheerder netwerkbeheerder webdesigner datawetenschapper
ingenieur architect landmeter tekenaar ontwerper
wetenschapper scheikundige bioloog natuurkundige wiskundige historicus
psycholoog maatschappelijk werker jeugdwerker
schoonmaker glazenwasser vuilnisman rioolwerker
tandtechnicus opticien instrumentmaker goudsmid klokkenmaker
luchtverkeersleider conducteur havenarbeider
secretaresse telefonist receptioniste archivaris
poetsvrouw oppas kinderoppas begeleider""".split()

SPORTEN = """voetbal zaalvoetbal handbal basketbal volleybal korfbal tennis tafeltennis badminton
squash padel golf hockey ijshockey schaatsen kunstschaatsen langebaan shorttrack
zwemmen waterpolo schoonspringen synchroonzwemmen roeien kanoen zeilen surfen windsurfen
kitesurfen suppen duiken snorkelen vissen hengelen
atletiek sprint marathon hordelopen hoogspringen verspringen polsstokhoogspringen kogelstoten
speerwerpen discuswerpen hink-stap-springen meerkamp wandelen
wielrennen baanwielrennen mountainbiken veldrijden BMX toerfietsen
motorracen karting autoracen rally formule-rijden
judo karate taekwondo aikido kungfu boksen kickboksen worstelen schermen
gewichtheffen powerliften crossfit turnen gymnastiek ritmische-gymnastiek trampolinespringen
klimmen boulderen bergbeklimmen oriëntatielopen
paardrijden dressuur springconcours mensport drafrennen
schaak dammen go bridge poker darts biljart snooker pool kegelen
curling ijshockey rolhockey floorball lacrosse
frisbee ultimate discgolf boogschieten kleiduifschieten
skateboarden snowboarden skiën langlaufen alpineskiën skispringen
survival obstacle-run trailrunning bootcamp yoga pilates fitness
zaalhandbal rugby american-football cricket honkbal softbal
touwtjespringen hoelahoepen""".split()

MUZIEK = """piano vleugel keyboard orgel accordeon harmonium
gitaar akoestisch elektrisch basgitaar ukelele banjo mandoline luit
viool altviool cello contrabas harp
trompet bugel trombone hoorn tuba
dwarsfluit blokfluit piccolo hobo althobo klarinet basklarinet fagot saxofoon
drums drumstel djembe conga bongo timbales pauken xylofoon marimba glockenspiel
triangel bekken gong tamboerijn castagnetten maracas woodblock
mondharmonica didgeridoo panfluit ocarina
stem sopraan alt tenor bas koor
noten: hele noot halve noot kwartnoot achtste noot zestiende noot
maatsoort: tweekwarts driekwarts vierkwarts zesachtste
toonaard majeur mineur akkoord mineurakkoord septiemakkoord
muziekstijl klassiek barok romantiek jazz blues rock pop folk country reggae salsa
techno house disco funk soul gospel opera operette musical cabaret
koorlied wiegenlied volkslied meezinger smartlap levenslied
dirigeren componeren arrangeren improviseren stemmen samenspelen""".split()

VOERTUIGEN = """fiets racefiets mountainbike stadsfiets vouwfiets bakfiets ligfiets tandem eenwieler
scooter brommer snorfiets motor motorfiets zijspan quad
auto personenauto bestelbus sportwagen oldtimer cabrio limousine taxi lesauto
vrachtwagen trekker oplegger kiepwagen betonmixer vuilniswagen takelwagen brandweerauto
bus stadsbus streekbus touringcar schoolbus dubbeldekker
tram metro trein intercity stoptrein hogesnelheidstrein goederentrein rangeerlocomotief
boot roeiboot sloep zeilboot motorboot speedboot veerpont veerboot
schip vrachtschip containerschip tanker cruiseschip zeiljacht sleepboot
onderzeeboot duikboot hovercraft watervliegtuig
vliegtuig passagiersvliegtuig jumbo straaljager propeller vliegtuig zweefvliegtuig
helikopter drone luchtballon heteluchtballon zeppelin
raket spaceshuttle ruimteschip maanlander satelliet
skelter kart trekker tractor maaidorser combine
sneeuwschuiver pistenbully sneeuwscooter slee arrenslee
rolstoel rollator step skateboard skeelers rolschaatsen
kabelbaan lift skilift roltrap""".split()

PLANTEN = """eik beuk berk els wilg populier esdoorn ahorn linde iep kastanje
dennenboom spar lariks ceder sequoia mammoetboom
appelboom perenboom kersenboom pruimenboom notenboom olijfboom
roos tulp narcis hyacint krokus sneeuwklokje anemoon
madeliefje paardenbloem boterbloem klaver distel korenbloem
zonnebloem margriet aster dahlia begonia geranium fuchsia
viooltje viool bloem anjer chrysant orchidee lelie iris
hulst rododendron azalea heide brem varen varens
klimop druif hop kamperfoelie clematis
kruiden basilicum tijm rozemarijn munt oregano salie dragon
bomen die loof verliezen bladhoudende bomen
gras mossen korstmos varens paardenstaart
paddenstoel vliegenzwam eekhoorntjesbrood champignon
zeewier algen waterplanten lelie waterlelie
bamboe palm cactus vetplant succulent
tropische planten monstera ficus yucca
bloembollen zaden zaailing stek snijbloem
boerentuin kruidentuin moestuin rotstuin vijvertuin
klimplanten bodembedekkers hagen heesters""".split()

LICHAAM = """hoofd haar voorhoofd wenkbrauw oog wimper ooglid pupil iris
oor oorlel neus neusgat wang kin kaak mond lip tand tandvlees tong keel
nek schouder bovenarm elleboog onderarm pols hand palm vinger duim wijsvinger
nagel knokkel rug wervel kolom rib borstkas longen hart maag lever nier
darm blindedarm milt alvleesklier
buik navel heup dij knie kuit scheenbeen hiel voet teen enkel
spier bot skelet schedel gewricht pees kraakbeen
bloed ader slagader zenuw hersenen ruggengraat
huid porie zweetklier haarzakje
smaak reuk gehoor gezicht tast evenwicht
ademhaling hartslag bloedsomloop spijsvertering hormonen
tandarts gebit beugel vulling kroon brug
bril contactlens gehoorapparaat pleister verband gips
gezondheid bewegen slapen voeding vitamines water drinken""".split()

KLEDING = """broek spijkerbroek korte broek lange broek rok jurk japon
overhemd blouse t-shirt trui vest hoodie sweater polo henley
jas winterjas regenjas mantel trenchcoat parka windjack bodywarmer
sokken kousen panty maillot kousenband
schoenen laarzen sneakers gympen laars sandaal slipper klomp
muts pet hoed baret capuchon hoofddoek sjaal das stropdas strik
handschoenen wanten sjaal oorwarmers
riem gesp bretels knoop rits veters
onderbroek boxer slip bh hemd onderhemd pyjama nachtjapon badjas
zwembroek bikini badpak strandlaken
sieraden ketting armband ring oorbel broche horloge
tas handtas rugzak aktetas koffer portemonnee riem
paraplu zonnebril
kledingmaat pasvorm mode stijl vintage tweedehands
naaien breien haken stof katoen wol zijde linnen leer spijkerstof
kleding wassen strijken opvouwen ophangen drogen""".split()

HUIS_TUIN = """woonkamer keuken slaapkamer badkamer zolder kelder hal gang toilet garage schuur
bank stoel tafel kast bed matras kussen deken laken
gordijn vloerkleed lamp schemerlamp hanglamp kroonluchter
koelkast vriezer oven fornuis magnetron vaatwasser wasmachine droger
strijkijzer stofzuiger bezem dweil emmer sop
boormachine hamer schroevendraaier tang zaag beitel vijl meetlat waterpas
bureau stoelboekenkast legplank vitrine spiegel klok schilderij
deurbel brievenbus sleutel slot deur raam kozijn dakgoot regenpijp
tuin gras gazon heg schutting poort terras
bloembed border vijver vijverpomp kas serre
schuurmachine grasmachine heggenschaar tuinslang gieter kruiwagen hark riek schop
barbecue tuinmeubel loungeset parasol windscherm
compost regenton zonnepaneel dakkapel isolatie verwarming radiator
vloer plafond muur behang tegels laminaat parket plint""".split()

WEER = """regen bui motregen stortbui hagel sneeuw sneeuwvlok ijs vorst dooi
zon zonneschijn wolken wolkeloos bewolkt half bewolkt
wind windstil bries storm orkaan tornado wervelwind
mist nevel dauw rijp ijzel
onweer bliksem donder donderbui
temperatuur warmte hitte kou koelte graden thermometer
seizoen lente zomer herfst winter
luchtdruk hoge druk lage druk weersverwachting
weerstation regenmeter windmeter barometer
klimaat opwarming broeikaseffect zeespiegel
wolken soorten: stapelwolken sluierwolken buienwolken mistbanken
regenboog noorderlicht zonsopkomst zonsondergang
natuurverschijnselen: aardbeving vulkaan overstroming droogte""".split()

KLEUR_VORM = """rood blauw geel groen oranje paars roze bruin zwart wit grijs beige
lichtblauw donkerblauw hemelsblauw koningsblauw turkoois zeegroen olijfgroen
koraalrood karmijn wijnrood zalmroze magenta lila indigo
pastelkleur felle kleuren warme kleuren koude kleuren aardetinten
cirkel vierkant driehoek rechthoek ruit parallellogram trapezium vijfhoek zeshoek achthoek
ovaal ellips ster hart pijl kruis driehoek-met-twee-lijnen
patroon streeppatroon ruitpatroon blokpatroon stippatroon zigzag
symmetrie spiegelbeeld draaisymmetrie
ruimtelijk kubus balk piramide kegel cilinder bol
tweedimensionaal driedimensionaal perspectief schaduw lichtval
kleurmengen primaire kleuren secundaire kleuren complementair
mozaiek tegelpatroon glas-in-lood lappendeken""".split()

FEESTDAGEN = """sinterklaas kerst oud-en-nieuw nieuwjaar driekoningen carnaval
pasen koningsdag bevrijdingsdag dodenherdenking hemelvaart pinksteren
moederdag vaderdag dierendag halloween suikerfeest offerfeest
joodse feesten chanoeka poerim pascha
kerstboom kerststal kerstlichtjes adventskalender kadootjes
sint-maarten lampion pieterbaas schoentje zetten pepernoten
verjaardag taart slingers ballonnen feestmuts
bruiloft jubileum diploma-uitreiking afscheid
barbecuefeest straatfeest buurtfeest dorpsfeest
muziekfeest koningsspelen schoolfeest sportdag
vuurwerk oliebollen appelflappen champagne toast
feestdagen in andere landen: thanks giving chinese nieuwjaar
dodenherdenking vlag halfstok
verjaardagskalender feestdagenkalender""".split()

TECHNIEK = """computer laptop desktop toetsenbord muis beeldscherm
printer scanner kopieerapparaat
tablet telefoon smartphone oplader accu batterij
internet wifi router modem glasvezel kabel
server datacenter cloud netwerk firewall virus antivirus
e-mail website webpagina browser zoekmachine
app applicatie update versie back-up bestand map
programmeren code software hardware algoritme functie variabele lus
robot robotica sensor motor chip processor geheugen harde schijf
kamera beveiligingscamera webcam microfoon luidspreker koptelefoon
televisie afstandsbediening streamen kanaal zender
radio antenne signaal frequentie
kunstmatige intelligentie zelfrijdende auto drone 3d-printer
laser licht glasvezel zonnecel waterkracht windmolen
elektriciteit stroom spanning stekker stopcontact zekering
gereedschap machine fabriek lopende band""".split()

GELD = """euro munt biljet briefje stuiver dubbeltje kwartje gulden
wisselgeld betalen pinnen contactloos creditcard betaalpas
prijs korting aanbieding actie uitverkoop solden
rekenen met geld: boodschappen doen en terugrekenen
budget sparen spaarpot bankrekening rente lening
salaris loon loonstrook belasting btw toeslag
factuur bonnetje kassabon garantie retour
winkel supermarkt markt kassa pinautomaat
abonnement contributie verzekering premie
aandeel beleggen winst verlies omzet
kasboek huishoudboekje inkomsten uitgaven overzicht
zakgeld sparen voor iets groots
kopen verkopen ruilen onderhandelen afdingen""".split()

REIZEN = """vakantie uitje dagje weg weekendje weg
strand zee duin boulevard
berg beklimmen wandelen route
bos wandelpad natuurgebied
camping tent caravan camper vouwwagen
hotel pension bed-en-breakfast hostel
vliegveld inchecken paspoort koffer handbagage
reisbureau kaart routebeschrijving navigatie
treinreis boottocht cruise stedentrip
museum dierentuin pretpark attractie achtbaan
souvenir ansichtkaart postzegel
taal leren woordenboek tolk
buitenland grens douane
koffie stop onderweg picknick
kameraadschap reisgenoot gezelschap
fotograferen herinneringen reisdagboek""".split()

SPROOKJES = """roodkapje assepoester sneeuwwitje doornroosje rapunzel
kleinduimpje hans-en-grietje gelaarsde-kat kleine-zeemeermin
de-drie-biggetjes wolf-en-de-zeven-geitjes repelsteeltje
de-nieuwe-kleren-van-de-keizer het-lelijke-jonge-eendje
pinokkio alice-in-wonderland peter-pan tovenaar-van-oz
draak heks tovenaar prinses prins ridder koning koningin
kasteel toren slot draak-verslaan
fee kabouter reus dwerg trol
wensende-put magische-spiegel glazen-schoen gouden-ei
sprookjesbos betoverd-woud
vertellen voorlezen sprookjesboek
einde: en-ze-leefden-nog-lang-en-gelukkig""".split()

FILM_TV = """speelfilm tekenfilm animatiefilm documentaire serie aflevering seizoen
filmgenre: komedie drama thriller horror sciencefiction fantasy western musical
acteur actrice regisseur scenarioschrijver producent cameraman
bioscoop filmdoek popcorn kaartje voorstelling
televisie kanaal zender programma presentator quiz nieuws journaal
series: detective ziekenhuis school familie
tekenfilmserie kinderprogramma jeugdserie
streamingdienst kijken bingewatchen
reclame filmpje trailer
oscar filmprijs filmfestival
verhaal plot personage hoofdrol bijrol figurant
filmmuziek soundtrack ondertiteling nasynchronisatie""".split()

GESCHIEDENIS = """prehistorie steentijd bronstijd ijzertijd hunebed
romeinen romeinse-rijk keizer soldaat amfitheater
middeleeuwen kasteel ridder harnas zwaard houten
klooster monnik non kathedraal
hanze handel gilde ambacht marktplein
ontdekkingsreizigers zeevaarders voc scheepvaart
gouden-eeuw schilders regenten grachten
industriele-revolutie stoommachine fabriek spoorweg
eerste-wereldoorlog loopgraaf tweede-wereldoorlog verzet bevrijding
wederopbouw watersnoodramp deltawerken
jaren-zeventig jaren-tachtig jaren-negentig
geschiedenis van vervoer en communicatie
musea monumenten archeologie opgraving
tijdlijn jaartallen bronnen geschiedschrijving""".split()

BOERDERIJ = """koe melken melkstal weide weiland
schaap herder herdershond
varken biggenstal varkenshok
kip legkip eieren rapen hok
paard stal ruif hooi stro
tractor ploeg eggen zaaien oogsten
gewas tarwe gerst rogge mais aardappel suikerbiet
boomgaard appelgaard druivenkas
groentetuin kas kwekerij
boerderijwinkel streekproducten kaas maken boter karnen
dieren verzorgen voeren mesten
trekker rijden landbouw machine
erf schuur hooiberg silo
seizoenen op de boerderij: lente zaaien zomer groeien herfst oogsten winter rust
kinderboerderij boerderijbezoek schoolreisje""".split()

KUNST = """schilderen schilderij doek penseel palet verf
tekenen potlood houtskool krijt schets
beeldhouwen beeld klei boetseren marmer brons
drukwerk zeefdruk ets houtsnede lithografie
fotografie camera compositie belichting
grafisch ontwerp poster affiche logo typografie
animatie stopmotion tekenfilm
muziek componeren orkest dirigent
theater toneel decor kostuum rol repetitie
dans ballet volksdans moderne-dans
architectuur gebouw ontwerp bouwtekening
museum tentoonstelling galerie expositie
kunststromingen: impressionisme kubisme surrealisme abstract expressionisme
kunstenaarsgereedschap atelier ezel kwast""".split()

GEVOELENS = """blij vrolijk gelukkig opgewekt tevreden trots
verdrietig sip teleurgesteld eenzaam
boos kwaad driftig geirriteerd gefrustreerd
bang angstig zenuwachtig gespannen bezorgd ongerust
verrast verbaasd verwonderd nieuwsgierig
liefde vriendschap genegenheid vertrouwen
jaloers afgunstig wantrouwend
moed dapper flink doorzetten volhouden
rustig kalm ontspannen opgelucht
slaperig moe uitgeput energiek
verlegen beschaamd schaamte trots-zijn
lachen giechelen huilen snikken
boos worden sorry zeggen excuses
compliment geven bedanken feliciteren
emoties herkennen aan gezichtsuitdrukking""".split()

THEMAS = {
    "dieren": DIEREN, "eten en drinken": ETEN, "landen": LANDEN, "beroepen": BEROEPEN,
    "sport": SPORTEN, "muziek": MUZIEK, "vervoer": VOERTUIGEN, "planten": PLANTEN,
    "het lichaam": LICHAAM, "kleding": KLEDING, "huis en tuin": HUIS_TUIN, "weer en seizoenen": WEER,
    "kleuren en vormen": KLEUR_VORM, "feestdagen": FEESTDAGEN, "techniek": TECHNIEK,
    "geld": GELD, "reizen": REIZEN, "sprookjes": SPROOKJES, "film en televisie": FILM_TV,
    "geschiedenis": GESCHIEDENIS, "de boerderij": BOERDERIJ, "kunst": KUNST,
    "gevoelens": GEVOELENS,
}
MIJN_LAND = """Amsterdam Rotterdam Den Haag Utrecht Eindhoven Groningen Tilburg Almere Breda Nijmegen
Apeldoorn Haarlem Arnhem Enschede Amersfoort Zaanstad Den-Bosch Zwolle Leiden Maastricht
Dordrecht Ede Leeuwarden Alkmaar Delft Deventer Venlo Hilversum Assen Middelburg
Gouda Hoorn Roosendaal Emmen Hengelo Purmerend Oss Sittard Sneek Dokkum Volendam Marken
Zeeland Friesland Groningen Drenthe Overijssel Flevoland Gelderland Utrecht Noord-Holland
Zuid-Holland Noord-Brabant Limburg""".split()

NEDERLANDSE_DINGEN = """molens dijken polders klompen tulpen kaas fietsen grachten
horeca koek-en-zopie schaatsen ijsbaan elfstedentocht
vlag oranje leeuw wapenschild
koning koningin prinses prins paleis
binnenhof regering minister parlement
boerenkaas goudse kaas edammer leerdammer
stroopwafel poffertjes oliebollen bitterballen
verjaardagskalender sinterklaasliedjes
watermanagement gemalen sloten vaarten""".split()

DIEREN_GROEPEN = {
    "huisdieren": "hond kat konijn hamster cavia kanarie goudvis parkiet poes hondje kitten pup".split(),
    "boerderijdieren": "koe schaap varken kip paard geit eend gans kalkoen ezel lam big veulen".split(),
    "wilde dieren": "wolf beer vos hert everzwijn das bunzing wezel eekhoorn haas muis egel".split(),
    "vogels": "mus merel lijster roodborst vink uil specht kraai ekster meeuw zwaan reiger".split(),
    "vissen": "baars snoek karper brasem voorn paling forel zalm haring makreel kabeljauw schol".split(),
    "insecten": "vlinder bij wesp mier lieveheersbeestje libelle sprinkhaan krekel mot mug vlieg tor".split(),
    "reptielen": "hagedis slang kameleon leguaan gekko schildpad krokodil adder ringslang python".split(),
    "zeedieren": "dolfijn walvis zeehond krab kreeft inktvis kwal zeester zeepaard haai orka".split(),
    "pooldieren": "ijsbeer pinguin zeehond walrus narwal poolvos poolhaas sneeuwuil rendier".split(),
    "jungledieren": "aap tijger luipaard papegaai slang toekan luiaard krokodil miereneter".split(),
    "dinosaurus": "tyrannosaurus triceratops stegosaurus velociraptor brachiosaurus diplodocus".split(),
    "nacht dieren": "uil vleermuis egel das vos kat mot muis bunzing".split(),
}

VAKKEN = """rekenen taal spelling lezen schrijven geschiedenis aardrijkskunde biologie natuurkunde
scheikunde wiskunde Engels Duits Frans techniek handvaardigheid tekenen muziek gymnastiek
verkeer burgerschap economie maatschappijleer godsdienst filosofie informatica""".split()

SCHOOLSPULLEN = """potlood pen gum puntenslijper liniaal passer geodriehoek rekenmachine
schrift map multomap etui rugzak broodtrommel drinkbeker krijtje schoolbord whiteboard
leesboek werkboek atlas woordenboek agenda rooster lokaal schoolplein gymzaal""".split()

KEUKEN = """pan steelpan koekenpan braadpan hapjespan wok pan mes vork lepel theelepel eetlepel
pollepel garde zeef vergiet snijplank deegroller bakvorm muffinblik springvorm weegschaal
maatbeker mengkom spatel liniaal rasp kaasschaaf blikopener kurkentrekker trechter
ovenhandschoen theedoek vaatdoek afwasborstel theepot koffiezetapparaat waterkoker""".split()

RUIMTE = """raket spaceshuttle satelliet ruimtestation maan mars jupiter saturnus venus mercurius
neptunus uranus planeten zonnestelsel melkweg sterrenbeeld astronaut ruimtepak helm
maanlanding zwaartekracht telescoop sterrenwacht komeet meteoor zonsverduistering""".split()

SPELLEN_KLASSIEK = """verstoppertje tikkertje touwtjespringen knikkeren hoelahoep elastieken
bokspringen zaklopen eierloop spijkerpoepen koekhappen sjoelen jeu-de-boules kubb
bocce croquet klootschieten fierljeppen paalzitten katapulten knikkerbaan""".split()

GRILLIG = list(THEMAS.items())


def voeg_extra_lijsten():
    THEMAS.update({
        "bij ons in Nederland": NEDERLANDSE_DINGEN,
        "provincies en steden": MIJN_LAND,
        "schoolvakken": VAKKEN,
        "schoolspullen": SCHOOLSPULLEN,
        "de keuken": KEUKEN,
        "de ruimte": RUIMTE,
        "buitenspelen": SPELLEN_KLASSIEK,
        "muziekinstrumenten": MUZIEK,
        "wintersport": ["skiën", "snowboarden", "schaatsen", "ijshockey", "curling", "sleeën",
                        "langlaufen", "skispringen", "rodelen", "ijsklimmen", "snowkiten",
                        "schaatsen op natuurijs"],
        "watersport": ["zwemmen", "roeien", "zeilen", "kanoën", "surfen", "windsurfen", "duiken",
                       "waterpolo", "suppen", "vissen", "reddingszwemmen", "springen van de duikplank"],
        "autosport": ["formule 1", "rally", "karten", "stockcar", "dragrace", "endurance",
                      "autocross", "trial", "baja", "monstertruck", "tractorpulling", "zeepkistenrace"],
        "balsporten": ["voetbal", "handbal", "basketbal", "volleybal", "tennis", "tafeltennis",
                       "badminton", "squash", "hockey", "korfbal", "waterpolo", "padel"],
        "feest en taart": ["verjaardagstaart", "slagroom", "kaarsjes", "slingers", "ballonnen",
                           "cadeautje", "feestmuts", "confetti", "toeter", "beschuit met muisjes"],
        "de zomer": ["strand", "zonnebrand", "ijsje", "zwembad", "picknick", "vakantie", "zandkasteel",
                     "watersproeier", "ligstoel", "parasol", "frisbee", "buiten spelen"],
        "de winter": ["sneeuwpop", "slee", "schaatsen", "want", "muts", "sjaal", "warme chocomelk",
                      "kerstboom", "pepernoten", "open haard", "vorst", "ijsbaan"],
        "de herfst": ["bladeren", "eikels", "kastanjes", "regenlaars", "paraplu", "paddenstoel",
                      "egel", "trekvogel", "storm", "mist", "pompoen", "takken"],
        "de lente": ["lammetje", "kuiken", "bloesem", "tulp", "narcis", "nestje", "eitjes",
                     "vogelzang", "bijtje", "vlinder", "zaadjes", "moestuin"],
    })


GRILLIG_EXTRA = None


def titel(naam):
    return naam.replace("-", " ").replace("  ", " ").strip().capitalize() if " " not in naam else naam.lower()


def maak():
    items = []
    voeg_extra_lijsten()
    THEMAS.update(DIEREN_GROEPEN)
    thema_lijst = list(THEMAS.items())

    def voeg(naam, groep, soort, meetlint, uitleg):
        items.append({"groep": groep, "naam": naam, "soort": soort, "scoreSoort": meetlint, "uitleg": uitleg})

    # Elke spelvorm die per thema werkt. Zo krijgt ieder thema een eigen reeks
    # spellen in plaats van alleen maar een woordzoeker.
    vormen = [
        ("Woordzoeker: {t}", "woord", "tijd", "Zoek de woorden uit het thema {t} in een letterrooster."),
        ("Woordzoeker groot: {t}", "woord", "tijd", "Een groot letterrooster met woorden over {t}."),
        ("Woordzoeker met geheimen: {t}", "woord", "tijd",
         "Woordzoeker over {t} waarbij je na elk gevonden woord een letter verdient."),
        ("Galgje: {t}", "woord", "gewonnen", "Raad het woord uit het thema {t} letter voor letter."),
        ("Galgje met hints: {t}", "woord", "gewonnen", "Galgje over {t}, met een hint bij elke fout."),
        ("Anagrammen: {t}", "woord", "tijd", "Hussel de letters van woorden uit het thema {t} weer goed."),
        ("Kruiswoordpuzzel: {t}", "woord", "tijd", "Vul de woorden uit het thema {t} in het rooster."),
        ("Woordladder: {t}", "woord", "zetten",
         "Verander steeds een letter en kom van het ene woord uit {t} bij het andere."),
        ("Lettergrepen: {t}", "woord", "tijd", "Tik woorden uit {t} in de juiste lettergrepen."),
        ("Rijmwoorden: {t}", "woord", "punten", "Koppel woorden uit het thema {t} die op elkaar rijmen."),
        ("Spelling: {t}", "woord", "punten", "Kies de juiste spelling van woorden uit het thema {t}."),
        ("Dictee: {t}", "woord", "punten", "Schrijf het woord over {t} goed over dat je hoort."),
        ("Woorden sorteren: {t}", "woord", "tijd", "Sleep de woorden uit {t} naar de juiste groep."),
        ("Zinnen maken: {t}", "woord", "punten", "Maak zinnen met de woorden uit het thema {t}."),
        ("Quiz: {t}", "woord", "punten", "Tien meerkeuzevragen over {t}."),
        ("Bingo: {t}", "woord", "gewonnen", "Speel bingo met woorden uit het thema {t}."),
        ("Kwartet: {t}", "kaart", "gewonnen", "Verzamel de vier kaarten van elk onderwerp uit {t}."),
        ("Letters rapen: {t}", "woord", "punten", "Verzamel letters en maak zoveel mogelijk woorden uit {t}."),
        ("Memory met woorden: {t}", "denken", "zetten", "Zoek de woorden uit het thema {t} bij elkaar."),
        ("Memory in het donker: {t}", "denken", "zetten",
         "Memory over {t} waarbij de kaartjes eerst heel even te zien zijn."),
        ("Woorden van vijf letters: {t}", "woord", "punten",
         "Maak zoveel mogelijk woorden van vijf letters uit het thema {t}."),
        ("Woorden aanvullen: {t}", "woord", "tijd",
         "Vul de ontbrekende letters aan in woorden uit {t}."),
        ("Wat hoort er niet bij? {t}", "woord", "punten",
         "Wijs het woord aan dat niet in het rijtje van {t} past."),
        ("Woordentrap: {t}", "woord", "punten",
         "Maak woorden uit {t} die steeds een letter langer worden."),
        ("Raad het woord met plaatjes: {t}", "woord", "gewonnen",
         "Raad het woord uit {t} aan de hand van tekeningen."),
        ("Verbind de woorden: {t}", "woord", "tijd",
         "Verbind elk woord uit {t} met de juiste omschrijving."),
        ("Memory groot: {t}", "denken", "zetten",
         "Memory over {t} met meer kaartjes en een klok erbij."),
    ]
    for thema, woorden in thema_lijst:
        if len(woorden) < 10:
            continue
        for patroon, soort, meetlint, uitleg in vormen:
            voeg(patroon.format(t=thema), GROEP_VAN_SOORT[soort] if False else (
                "Geheugen en denken" if soort == "denken" else "Kaart en bord" if soort == "kaart" else "Woord en taal"),
                soort, meetlint, uitleg.format(t=thema))


    # ---------------------------------------------------- Puzzel en logica.... sudoku-varianten (echte)
    sudoku_varianten = [
        ("Sudoku van 4x4 voor beginners", "hulpvakjes maken het instappen makkelijk"),
        ("Sudoku met alleen letters", "de cijfers zijn letters geworden"),
        ("Sudoku met symbolen", "in plaats van cijfers staan er vormen in het rooster"),
        ("Sudoku 12x12", "twaalf vakjes breed met blokken van 3 bij 4"),
        ("Sudoku 16x16 met letters", "een groot rooster met hexadecimale letters"),
        ("Sudoku X voor gevorderden", "beide diagonalen tellen mee"),
        ("Sudoku met extra diagonaal", "naast rijen en kolommen telt ook een diagonaal mee"),
        ("Sudoku met dubbele blokken", "blokken van een ongebruikelijke vorm"),
        ("Sudoku met ongelijke blokken", "de blokken zijn geen vierkanten"),
        ("Sudoku met vermenigvuldigen", "de blokken moeten ook een product kloppen"),
        ("Sudoku met optellen", "de blokken moeten ook een som kloppen"),
        ("Sudoku met verschil", "vakjes met een streepje verschillen precies een"),
        ("Sudoku met somstreepjes", "zoals sudoku met verschil, maar dan met grotere stappen"),
        ("Sudoku met pijlen", "een pijl geeft aan waar de som heen wijst"),
        ("Sudoku met thermometers", "langs een thermometer loopt het cijfer op"),
        ("Sudoku met muren", "een muur betekent: geen gelijke cijfers aan weerszijden"),
        ("Sudoku met tussenpozen", "tussen twee aangrenzende cijfers zit een vast verschil"),
        ("Sudoku met oneven vakjes", "grijs gekleurde vakjes bevatten een oneven cijfer"),
        ("Sudoku met even vakjes", "grijs gekleurde vakjes bevatten een even cijfer"),
        ("Sudoku met paren", "aangrenzende paren hebben een vaste verhouding"),
        ("Sudoku met 'groter dan'-tekens", "de tekens zeggen welk vakje groter is"),
        ("Sudoku samen oplossen", "het rooster los je met zijn tweeën op, om de beurt een cijfer"),
        ("Sudoku estafette", "na elk goed cijfer gaat de beurt naar de ander"),
        ("Sudoku tegen de klok", "zoveel mogelijk roosters vullen in vijf minuten"),
        ("Sudoku-expert zonder hulpvakjes", "een rooster met zo weinig aanwijzingen als mogelijk"),
        ("Sudoku van de dag", "elke dag een nieuw rooster in drie moeilijkheidsgraden"),
        ("Sudoku voor kinderen", "een klein rooster met plaatjes in plaats van cijfers"),
        ("Killer sudoku 6x6", "kleine somvakjes, klein rooster"),
        ("Killer sudoku 9x9", "de klassieke somvariant op een gewoon rooster"),
        ("Killer sudoku 12x12", "somvakjes op een groot rooster"),
        ("Renvoku 9x9", "binnen een gekleurd vak mogen geen twee gelijke cijfers staan"),
        ("Arrow sudoku 9x9", "de pijlsom wijst naar het vakje met de uitkomst"),
        ("Little killer 9x9", "buiten het rooster staan diagonalen met een som"),
        ("Thermo sudoku 9x9", "thermometers lopen op van bol naar punt"),
        ("Sudoku met groot en klein", "in elk blok staan de cijfers in oplopende volgorde"),
        ("Sudoku met een eigen regeltje", "de variant waarin je zelf een extra regel kiest"),
    ]
    for naam, uitleg in sudoku_varianten:
        voeg(naam, "Puzzel en logica", "puzzel", "tijd", "Sudoku-variant: {}.".format(uitleg))

    # nonogrammen met echte maten en thema's
    nonogram_them = ["een huis", "een kat", "een hart", "een raket", "een bloem", "een boot",
                     "een vogel", "een appel", "een sleutel", "een letter", "een cijfer",
                     "een hoed", "een fiets", "een uil", "een vis", "een boom", "een kroon",
                     "een lamp", "een auto", "een ster"]
    for maat in (5, 10):
        for thema in nonogram_them:
            voeg("Nonogram {}x{}: {}".format(maat, maat, thema), "Puzzel en logica", "puzzel", "tijd",
                 "Kleur de vakjes volgens de getallen en zie {} verschijnen.".format(thema))
    for maat in (15, 20):
        for thema in nonogram_them[:8]:
            voeg("Nonogram {}x{}: {}".format(maat, maat, thema), "Puzzel en logica", "puzzel", "tijd",
                 "Een groot nonogram waarin {} tevoorschijn komt.".format(thema))
    for thema in nonogram_them[:10]:
        voeg("Nonogram in kleur: " + thema, "Puzzel en logica", "puzzel", "tijd",
             "Nonogram met gekleurde getallen, waarin {} verschijnt.".format(thema))

    # logische puzzels en varianten
    logisch = [
        ("Tentje-boompje", "Zet tentjes naast de bomen, zonder dat ze elkaar raken."),
        ("Akari (lichten aan)", "Zet lampen zodat elk vakje verlicht is."),
        ("Slitherlink", "Trek een gesloten lijn rond de getallen."),
        ("Hashi (bruggen bouwen)", "Verbind de eilandjes met bruggen."),
        ("Kuromasu", "Bepaal welke vakjes zwart zijn."),
        ("Shikaku", "Verdeel het rooster in rechthoeken."),
        ("Fillomino", "Verdeel het rooster in gebieden van gelijke grootte."),
        ("Heyawake", "Verdeel het rooster met zwarte vakjes volgens de regels."),
        ("Nurikabe", "Bouw een muur van zwarte vakjes."),
        ("Masyu", "Trek een lus door de cirkels."),
        ("Yajilin", "Trek een lus en zet pijlen neer."),
        ("Kakuro met drie cijfers", "Kruiswoord met sommen, maar dan korter."),
        ("Kenken 4x4", "Rekenen en sudoku in één klein rooster."),
        ("Kenken 6x6", "De sommenvariant op een groter rooster."),
        ("Calcudoku makkelijk", "Blokjes met een som en een teken."),
        ("Mathdoku", "Rekenen met blokjes, zonder dat een cijfer twee keer mag."),
        ("Suguru", "Vul het rooster met buren die verschillen."),
        ("Tapa", "Zwarte vakjes met aanwijzingen over de buren."),
        ("Skyscrapers", "Zet gebouwen neer die van buitenaf te tellen zijn."),
        ("Battleships (puzzel)", "Vind de vloot met alleen de randgetallen."),
    ]
    for naam, uitleg in logisch:
        voeg(naam, "Puzzel en logica", "puzzel", "tijd", uitleg)

    # doolhoven, schuifpuzzels, verbindspellen
    doolhof_them = ["bos", "grot", "kasteel", "stad", "onder water", "de ruimte", "sneeuw", "woestijn",
                    "tuin", "school", "spookhuis", "dierenpark", "mijn", "wolken", "nacht", "doolhof met deuren"]
    for thema in doolhof_them:
        voeg("Doolhof: " + thema, "Puzzel en logica", "puzzel", "tijd",
             "Vind de uitweg uit een doolhof in het thema {}.".format(thema))
        voeg("Doolhof met sleutels: " + thema, "Puzzel en logica", "puzzel", "tijd",
             "Een doolhof in het thema {} waarin je eerst de sleutel moet vinden.".format(thema))
    for maat in (3, 4, 5, 6):
        voeg("Schuifpuzzel {}x{}".format(maat, maat), "Puzzel en logica", "puzzel", "zetten",
             "Schuif de vakjes in de goede volgorde in een rooster van {} bij {}.".format(maat, maat))
    for naam, uitleg in [("Pijlpuzzel", "Schuif pijlen weg tot er een pad vrij is."),
                         ("Tangram", "Leg de vormen tot een figuur."),
                         ("Pentomino's", "Leg de puzzelstukken in het rooster."),
                         ("Torens van Hanoi", "Verplaats de schijven volgens de regels."),
                         ("Peg solitaire", "Sla de pinnetjes tot er één overblijft."),
                         ("Vijftienpuzzel met plaatje", "Schuif een plaatje in elkaar."),
                         ("Zeeslag-logica", "Vind de schepen met alleen de randcijfers."),
                         ("Mozaïekpuzzel", "Leg de tegels volgens de aanwijzingen."),
                         ("Getallenkruiswoord", "Kruiswoord met sommen in plaats van woorden."),
                         ("Puzzel met een geheim", "Onderweg kom je letters tegen die samen een woord vormen.")]:
        voeg(naam, "Puzzel en logica", "puzzel", "tijd", uitleg)

    # ---------------------------------------------------- Kaart en bord.......
    kaartspellen = ["Klaverjassen", "Hartenjagen", "Pesten", "Toepen", "Klaverjassen met drie",
                    "Bridgedrive", "Whist", "Boerenbridge", "Jokeren", "Duizendpoot",
                    "Zevenen", "Honderdzevenen", "Poker (Texas hold'em)", "Poker (five card draw)",
                    "Blackjack", "Baccarat", "Roulette met kaarten", "Memory met speelkaarten",
                    "Kaartenpaar zoeken", "Hogere kaart trekken", "Oorlogje", "Kwartet",
                    "Zwarte pieten", "Sjoelen met kaarten", "Kaartdomino", "Kaartpuzzel",
                    "Patience (solitaire)", "Freecell", "Spider patience", "Piramide-patience",
                    "Klondike", "Yukon", "Golf-patience", "Torens-patience",
                    "Kaarttorens bouwen", "Kaartenhuis", "Begin van een kaartspel"]
    kaart_uitleg = {
        "Klaverjassen": "Het Nederlandse kaartspel met troef en roem.",
        "Hartenjagen": "Vermijd de harten en de vrouw van schoppen.",
        "Pesten": "Speel je kaarten weg en pest de ander met een twee.",
        "Toepen": "Bieden en liegen met vier kaarten.",
        "Jokeren": "De joker is wild en maakt rijen compleet.",
    }
    for naam in kaartspellen:
        voeg(naam, "Kaart en bord", "kaart", "gewonnen",
             kaart_uitleg.get(naam, "Kaartspel: {} -- speel het uit tegen de computer.".format(naam.lower())))

    bordspellen = ["Dammen", "Internationaal dammen", "Pools dammen", "Schaken (beginner)", "Schaken (gevorderd)",
                   "Schaken met klok", "Schaakpuzzels", "Schaakmat in één", "Schaakmat in twee",
                   "Go op 9x9", "Go op 13x13", "Reversi (othello)", "Backgammon", "Trictrac",
                   "Mens erger je niet", "Ganzenbord", "Slangen en ladders", "Kwartet", "Stratego",
                   "Halma", "Chinese dammen", "Schaakvariant: doorgeefschaak", "Schaken met handicap",
                   "Ludo", "Molen (nine men's morris)", "Twaalf-molens", "Vos en ganzen",
                   "Koning en koningin", "Boter-kaas-en-eieren", "Boter-kaas-en-eieren 4 op een rij",
                   "Vijf op een rij", "Othello-variant 6x6", "Hex 7x7", "Hex 11x11", "Hive (bijenspel)",
                   "Abalone", "Quarto", "Tantrix", "Blokus", "Settlers-variant met dobbelstenen",
                   "Catan met een computer-tegenstander", "Risico met landenkaart", "Cluedo-logica",
                   "Kolonialisme: wereldkaart veroveren", "Schaak met twee tegenstanders"]
    bord_uitleg = {
        "Dammen": "Schuif en sla, met dam op de laatste rij.",
        "Schaken (beginner)": "Begin met de basisregels en een eenvoudige tegenstander.",
        "Reversi (othello)": "Zet schijven om door ze in te sluiten.",
        "Backgammon": "Dobbelstenen en schijven naar huis brengen.",
    }
    for naam in bordspellen:
        voeg(naam, "Kaart en bord", "bord", "gewonnen",
             bord_uitleg.get(naam, "Bordspel: {} -- speel het uit tegen de computer.".format(naam.lower())))

    dobbel = ["Yahtzee", "Yahtzee met bonus", "Generala", "Yacht", "Dobbelpoker", "Dobbelpoker met drie worpen",
              "Duizend worden", "Farkle", "Farkle met risico", "Mexico", "Chicane", "Honderdduizend",
              "Dobbelstenen-torens", "Dobbelbingo", "Dobbelsom", "Dobbel-meer-of-minder",
              "Luizenleven met dobbelstenen", "Knobbelen", "Dobbelen om de beurt", "Zeeslag met dobbelstenen"]
    for naam in dobbel:
        voeg(naam, "Kaart en bord", "kaart", "punten", "Dobbelspel: {} -- gooi en scoor.".format(naam.lower()))

    # ---------------------------------------------------- Arcade en reflex.....
    arcade = [
        ("Pingpong", "Verdedig je helft met een batje."),
        ("Pingpong met twee ballen", "Twee ballen tegelijk, dubbel zo druk."),
        ("Pingpong met power-ups", "Sla blokjes kapot voor een extra batje."),
        ("Botsbal", "Kaats de bal tegen de blokjes."),
        ("Botsbal met drie niveaus", "Drie verdiepingen blokjes boven elkaar."),
        ("Ruimteschietspel", "Schiet de aanvallers uit de lucht."),
        ("Asteroiden ontwijken", "Vlieg tussen de rotsen door."),
        ("Asteroïden kapotschieten", "Splits rotsen tot ze klein zijn."),
        ("Slangen", "Groei door te eten, maar raak jezelf niet."),
        ("Slangen met muren", "Dezelfde slang, maar met een doolhof eromheen."),
        ("Slangen in het donker", "Je ziet alleen de omgeving om je heen."),
        ("Blokjes stapelen", "Laat de blokken precies op elkaar vallen."),
        ("Blokjes stapelen met gaten", "Snel omhoog: het tempo loopt op."),
        ("Rupsdieet", "Eet alles op, maar ontwijk de jager."),
        ("Lopen en springen", "Een eindeloze renner over daken."),
        ("Springen over hindernissen", "Tim je sprongen precies."),
        ("Vliegen door ringen", "Vlieg door ringen zonder de rand te raken."),
        ("Helikopter in de grot", "Stuur door een smalle grot."),
        ("Onderzeeboot duiken", "Ontwijk de mijnen en verzamel zuurstof."),
        ("Vissen vangen", "Haal de vissen binnen met een hengel."),
        ("Duikboot-torpedo's", "Schiet en ontwijk in het water."),
        ("Race op de snelweg", "Ontwijk het verkeer zo lang mogelijk."),
        ("Kart-race", "Rij rondjes en verpletter je rondetijd."),
        ("Motorcross", "Spring over heuvels en blijf op de motor."),
        ("Slee van de berg", "Glij naar beneden en ontwijk de bomen."),
        ("Skiën tussen de bomen", "Snel naar beneden, bomen ontwijken."),
        ("Vliegen met een straaljager", "Schiet en ontwijk tegelijk."),
        ("Tankslag", "Verdedig je basis tegen golf na golf."),
        ("Torens verdedigen", "Zet torens neer en houd de vijand tegen."),
        ("Ruimte-verdediging", "Houd de laatste basis tegen de aanval."),
        ("Blokjes breken met een bal", "Klassiek batje-en-bal."),
        ("Mollen slaan", "Sla de mollen, mis de konijnen."),
        ("Kikkers laten springen", "Spring van blad naar blad."),
        ("Bijtjes vangen", "Vul het potje met honing."),
        ("Kippen vangen", "Vang de kippen voordat ze ontsnappen."),
        ("Vlinders vangen", "Netje, vlinders en een zomerweide."),
        ("Vissenkom ontwijken", "Blijf in beweging in een kleine ruimte."),
        ("Stuiterballen", "Bots tegen alles en scoor."),
        ("Pinball", "Flipperen met twee batjes."),
        ("Basketbal schieten", "Mik en schiet binnen de tijd."),
        ("Penalty's nemen", "Schiet de bal langs de keeper."),
        ("Keeper zijn", "Stop zoveel mogelijk strafschoppen."),
        ("Tafelvoetbal", "Draai en schiet de bal in het doel."),
        ("Darten op het bord", "Mik precies op de vakken."),
        ("Bowlen voor een strike", "Rol de bal en haal de kegels om."),
        ("Golf met hindernissen", "Sla de bal naar de hole."),
        ("Mini-golf met lussen", "Een baan vol bochten."),
        ("Klimmen naar de top", "Spring van richel naar richel."),
        ("Ravijn oversteken", "Spring over gaten in een brug."),
        ("Lava ontwijken", "Blijf van de vloer af."),
        ("Vallende blokken ontwijken", "Van links naar rechts, zonder geraakt te worden."),
        ("Water spuiten", "Blus de brandjes voordat ze uitbreiden."),
        ("Brandjes blussen", "Stuur de brandweerauto en blus alles."),
        ("Ballen vangen", "Vang de ballen in de mand."),
        ("Ringenwerpen", "Gooi de ring om de fles."),
        ("Blikgooien", "Gooi de blikjes om."),
        ("Eendjes schieten (kermis)", "Schiet de eendjes op de kermisbaan."),
        ("Snoepjes vangen", "Vang de snoepjes, mis de bommen."),
        ("Luchtballonnen prikken", "Knal de ballonnen met pijltjes."),
        ("Doolhof in beweging", "Een muren-doolhof waarvan de muren schuiven."),
        ("Zwaartekracht wisselen", "Draai de zwaartekracht om en loop op het plafond."),
        ("Muurklimmen", "Klim omhoog zonder te vallen."),
        ("Slingeren aan touwen", "Zwaai van touw naar touw."),
        ("Raket landen", "Land zachtjes op een klein platform."),
        ("Maanlandschap rijden", "Een maanwagen over heuvels."),
        ("Zandstorm ontwijken", "Blijf in beweging in een storm."),
        ("Sneeuwballen gooien", "Raak de tegenstander."),
        ("IJsberen ontwijken", "Glijd over het ijs."),
        ("Vos en konijn", "Vang het konijn in een veld."),
        ("Valk vliegt", "Duik en vang de muis."),
        ("Draak ontwijken", "Vlieg om de draak heen."),
        ("Draak verslaan", "Schiet de draak met toverschoten."),
        ("Ruimteschip bouwen", "Verzamel onderdelen en vlieg weg."),
        ("Onderwater-bubbels", "Duik en haal lucht."),
        ("Schatten zoeken op zee", "Vind het eiland met de kaart."),
        ("Piratenkanon", "Schiet op de andere schepen."),
        ("Zeeslag met kanonnen", "Raak en ontwijk."),
        ("Vliegtuigjes neerschieten (klassiek)", "Golf na golf aanvallers."),
    ]
    for naam, uitleg in arcade:
        voeg(naam, "Arcade en reflex", "arcade", "punten", uitleg)

    # ---------------------------------------------------- Getal en rekenen.....
    reken_themas = ["optellen tot 10", "optellen tot 20", "optellen tot 100", "optellen tot 1000",
                    "aftrekken tot 10", "aftrekken tot 20", "aftrekken tot 100", "aftrekken tot 1000",
                    "tafels van 1 tot 5", "tafels van 6 tot 10", "alle tafels door elkaar",
                    "delen zonder rest", "delen met rest", "deeltafels door elkaar",
                    "keersommen en deelsommen mix", "grote vermenigvuldigingen",
                    "getallen tot 10.000", "getallen tot 100.000", "negatieve getallen",
                    "kommagetallen optellen", "kommagetallen aftrekken", "afronden op tientallen",
                    "breuken van pizza's", "breuken vergelijken", "breuken optellen met dezelfde noemer",
                    "breuken vereenvoudigen", "procenten van een getal", "procenten erbij en eraf",
                    "geld rekenen tot 10 euro", "geld rekenen tot 100 euro", "teruggeven van wisselgeld",
                    "klok lezen hele uren", "klok lezen halve uren", "klok lezen op vijf minuten",
                    "tijd rekenen met uren en minuten", "maten: meters en centimeters",
                    "maten: kilometers", "gewichten: gram en kilogram", "inhoud: liters en milliliters",
                    "schatten hoe groot iets is", "getallenlijn", "gemiddelde uitrekenen",
                    "kwadraatgetallen", "machtsverheffen", "wortels trekken",
                    "verhoudingen", "schaal rekenen", "omtrek en oppervlakte",
                    "inhoud van een balk", "cijferen met drie getallen"]
    for thema in reken_themas:
        voeg("Rekenen: " + thema, "Getal en rekenen", "getal", "punten",
             "Rekenspel met {}: zoveel mogelijk sommen goed in de tijd.".format(thema))
        voeg("Sommenrace: " + thema, "Getal en rekenen", "getal", "tijd",
             "Race tegen de klok met sommen over {}.".format(thema))
    for naam, uitleg in [
        ("Getallenvriendjes zoeken", "Klik twee getallen aan die samen tien zijn."),
        ("Sommemory", "Zoek de som en de uitkomst bij elkaar."),
        ("Geluksrad met sommen", "Draai het rad en reken uit."),
        ("Bingo met sommen", "Reken goed en maak een rij vol."),
        ("Ganzenbord met rekensommen", "Gooi en reken voordat je verder mag."),
        ("Rekenpiramide", "Elk getal is de som van de twee eronder."),
        ("Getallenmolen", "Welke getallen ontbreken?"),
        ("Cijferreeksen afmaken", "Zet de reeks logisch voort."),
        ("Sudoku met sommen (Sanmo)", "Vul sommen in het rooster in."),
        ("Geld sorteren", "Sleep munten en briefjes naar de juiste waarde."),
        ("Boodschappen lijstje rekenen", "Wat kost dit mandje bij elkaar?"),
        ("Klokkijken met wijzers", "Zet de wijzers op de juiste tijd."),
        ("Kalender-rekenen", "Hoeveel dagen tot die datum?"),
        ("Temperatuur rekenen", "Verschillen tussen temperaturen uitrekenen."),
        ("Gemiddelde van je cijfers", "Reken je gemiddelde rapportcijfer uit."),
    ]:
        voeg(naam, "Getal en rekenen", "getal", "punten", uitleg)

    # ---------------------------------------------------- Geheugen en denken..
    mem_them = {
        "fruit": "appel-peer-banaan-druif",
        "dieren": "hond-kat-muis-konijn",
        "zeedieren": "vis-krab-zeester-zeehond",
        "voertuigen": "auto-bus-trein-fiets",
        "kleding": "sok-schoen-muts-jas",
        "gereedschap": "hamer-zaag-tang-beitel",
        "bloemen": "roos-tulp-narcis-dahlia",
        "snoep": "lolly-drop-toffee-bonbon",
        "kinderen": "jongen-meisje-baby-kleuter",
        "boerderij": "koe-schaap-varken-kip",
        "muziekinstrumenten": "piano-viool-trompet-drum",
        "vruchten van de zomer": "kers-aardbei-framboos-braam",
        "winter": "sneeuw-schaats-want-want-muts",
        "weer": "zon-wolk-regen-storm",
        "vlaggen": "rood-wit-blauw-groen-geel",
        "letters": "a-b-c-d",
        "cijfers": "1-2-3-4",
        "vormen": "cirkel-vierkant-driehoek-ruit",
        "emoticons": "blij-verdrietig-boos-verrast",
        "beroeper": "bakker-timmerman-arts-piloot",
    }
    for thema, voorbeeld in mem_them.items():
        voeg("Memory met " + thema, "Geheugen en denken", "denken", "zetten",
             "Zoek de kaartjes bij elkaar in een memoryspel over {} (bijvoorbeeld {}).".format(thema, voorbeeld))
        voeg("Memory groot: " + thema, "Geheugen en denken", "denken", "zetten",
             "Memory over {} met meer kaartjes en een klok.".format(thema))
        voeg("Memory in het donker: " + thema, "Geheugen en denken", "denken", "zetten",
             "Memory over {} waarbij de kaartjes eerst heel even te zien zijn.".format(thema))
        voeg("Simon zegt: " + thema, "Geheugen en denken", "denken", "punten",
             "Onthoud de reeks van {} en herhaal hem steeds langer.".format(thema))

    for naam, uitleg in [
        ("Patronen herkennen", "Welk plaatje komt er logisch na?"),
        ("Volgordelijke reeksen", "Zet de kaartjes in de juiste volgorde."),
        ("Sorteren op grootte", "Klein naar groot, dat is de opdracht."),
        ("Zoek de verschillen", "Twee plaatjes, tien verschillen."),
        ("Zoek de paren in een wirwar", "Vind de twee gelijke voorwerpen."),
        ("Vind de indringer", "Eén plaatje hoort er niet bij."),
        ("Logica: wie woont waar?", "Los op wie welk huis en welk huisdier heeft."),
        ("Logica: wegen en bruggen", "Wie kan er waar naartoe?"),
        ("Rekenslang", "Volg de reeks en vind het ontbrekende getal."),
        ("Reactiespel: kleuren", "Klik alleen op de genoemde kleur."),
        ("Reactiespel: links en rechts", "Doe het tegenovergestelde van wat je ziet."),
        ("Reactiesnelheid testen", "Hoe snel ben jij op de knop?"),
        ("Onthoud de volgorde van de boodschappen", "Een boodschappenlijstje onthouden."),
        ("Onthoud de getallenrij", "Kijk goed en tik de getallen na."),
        ("Woordgeheugen: dieren", "Onthoud de dieren uit een rij."),
        ("Kaarten tellen", "Onthoud hoeveel kaarten er liggen."),
        ("Wie was er ook alweer?", "Onthoud gezichten en namen."),
        ("Doolhof in je hoofd", "Teken de route uit je geheugen na."),
        ("Sudoku van cijfers onthouden", "Onthoud een rooster en vul het na."),
        ("Patroontegels leggen", "Leg het patroon precies na."),
    ]:
        voeg(naam, "Geheugen en denken", "denken", "zetten", uitleg)

    # ---------------------------------------------------- Getal en rekenen (breed)
    bewerkingen = [
        ("erbij optellen", "plus"), ("eraf aftrekken", "min"), ("keersommen", "keer"),
        ("deelsommen", "deel"), ("erbij en eraf door elkaar", "plus en min"),
        ("keer en deel door elkaar", "keer en deel"), ("alles door elkaar", "alle bewerkingen"),
        ("breuken", "breuken"), ("procenten", "procenten"), ("kommagetallen", "kommagetallen"),
        ("geld", "geld"), ("klokkijken", "tijd"), ("maten", "lengte"), ("gewichten", "gewicht"),
        ("inhoud", "liters"), ("omtrek", "omtrek"), ("oppervlakte", "oppervlakte"),
        ("gemiddelde", "gemiddelden"), ("verhoudingen", "verhoudingen"), ("schaal", "schaal"),
        ("grote getallen", "grote getallen"), ("negatieve getallen", "negatieve getallen"),
        ("schatten", "schatten"), ("cijferend rekenen", "cijferen"),
    ]
    niveau = [("groep 3", 1), ("groep 4", 2), ("groep 5", 3), ("groep 6", 4), ("groep 7", 5), ("groep 8", 6)]
    for naam, kern in bewerkingen:
        for groepsnaam, _ in niveau:
            voeg("Rekenen met {} ({})".format(kern, groepsnaam), "Getal en rekenen", "getal", "punten",
                 "Oefen {} op het niveau van {}: zoveel mogelijk sommen goed.".format(kern, groepsnaam))
        voeg("Sommenrace met {}".format(kern), "Getal en rekenen", "getal", "tijd",
             "Race tegen de klok met sommen over {}.".format(kern))
        voeg("Sommentoets {}".format(kern), "Getal en rekenen", "getal", "punten",
             "Tien sommen over {} -- hoe hoog scoor jij?".format(kern))

    # ---------------------------------------------------- Puzzel en logica (breed)
    roostervormen = [("driehoek", "een rooster van driehoeken"), ("zeshoek", "een honingraatrooster"),
                     ("ruit", "een ruitvormig rooster"), ("cirkel", "een rooster van cirkels"),
                     ("onregelmatig", "een rooster met ongelijke vakjes")]
    for naam, omschrijving in roostervormen:
        voeg("Puzzel op een {}rooster".format(naam), "Puzzel en logica", "puzzel", "tijd",
             "Een puzzel op {}.".format(omschrijving))
    logigram_them = ["de klas", "de sportclub", "de buurt", "de vakantie", "de dieren", "de trein",
                     "de camping", "de markt", "de familie", "de bioscoop", "het zwembad", "de boerderij"]
    for thema in logigram_them:
        voeg("Logigram: " + thema, "Puzzel en logica", "puzzel", "tijd",
             "Los met aanwijzingen op wie wat doet in {}.".format(thema))
    for naam, uitleg in [
        ("Verbind de stippen tot een tekening", "Trek lijnen tussen de genummerde stippen."),
        ("Lijnen trekken zonder te kruisen", "Verbind alle punten zonder lijnen te kruisen."),
        ("Vakjes tellen", "Hoeveel vierkanten van elke maat zie je?"),
        ("Driehoekjes tellen", "Tel de driehoeken in de figuur."),
        ("Zoek het verschil in patronen", "Twee tegels, één verschil."),
        ("Patroon voortzetten", "Welke tegel komt er na?"),
        ("Kubus ontvouwen", "Welke bouwplaat hoort bij de kubus?"),
        ("Blokkenbouwsels natekenen", "Teken het bouwsel na van voren, opzij en boven."),
        ("Spiegelen", "Maak het spiegelbeeld af."),
        ("Draaien en schuiven", "Welke figuur is alleen gedraaid?"),
        ("Tangram met een voorbeeld", "Leg de figuur precies na."),
        ("Dobbelsteen-netten", "Welk netje vouwt tot een kubus?"),
        ("Torens van Hanoi met vier schijven", "Een klassieker met vier schijven."),
        ("Puzzel: 24-punt", "Verbind negen stippen met vier lijnen."),
        ("Puzzel: het luie paard", "Los de sprongen op het schaakbord op."),
        ("Kleuren zonder buren", "Kleur de kaart met zo min mogelijk kleuren."),
        ("Puzzel: de wolf, de geit en de kool", "Steek over zonder iets op te eten."),
        ("Puzzel: de kan met water", "Meet precies vier liter af."),
        ("Puzzel: de brug over", "Steek over binnen de tijd."),
        ("Puzzel: de kapotte lift", "Vind de juiste verdiepingen."),
    ]:
        voeg(naam, "Puzzel en logica", "puzzel", "tijd", uitleg)

    # ---------------------------------------------------- Kaart en bord (breed)
    for naam in ["Klaverjassen voor beginners", "Klaverjassen in tweetallen", "Hartenjagen met drie",
                 "Pesten met regels", "Pesten zonder regels", "Jokeren met kaarten", "Jokeren met stenen",
                 "Rummikub", "Rummikub met tijd", "Sjoelbak", "Sjoelbak met tellen", "Biljart",
                 "Snooker", "Pool", "Kegelen", "Darten: 301", "Darten: 501", "Darten: cricket",
                 "Domino", "Dominoblokken leggen", "Mexican train", "Mahjong", "Mahjong-solitaire",
                 "Mahjong in drie lagen", "Solitair met klok", "Puzzelkaarten leggen",
                 "Bordspel: molens", "Bordspel: vos en ganzen", "Bordspel: dammen met drie",
                 "Schaken: eindspel oefenen", "Schaken: openingen leren", "Schaken: pasklaar",
                 "Schaakpuzzel van de dag", "Dammen: dam halen", "Dammen met dubbele slag",
                 "Backgammon met blokken", "Tric-trac met dobbelstenen", "Stratego in het klein",
                 "Bordspel: vier op een rij", "Bordspel: vijf op een rij", "Bordspel: negen op een rij",
                 "Bordspel: drie op een rij groot", "Bordspel: kebo", "Bordspel: alquerque",
                 "Bordspel: koningsspel", "Bordspel: ganzenbord met opdrachten",
                 "Bordspel: levensweg", "Bordspel: handel en winst", "Bordspel: wereldreis",
                 "Bordspel: spoorwegen bouwen", "Bordspel: steden bouwen", "Bordspel: eilanden ontdekken",
                 "Bordspel: piratenjacht", "Bordspel: schat zoeken", "Bordspel: kastelen veroveren",
                 "Bordspel: ridders en draken", "Bordspel: tovenaarsstrijd"]:
        voeg(naam, "Kaart en bord", "bord" if "Bordspel" in naam or "Dammen" in naam or "Schaken" in naam
             or "Schaak" in naam or "Backgammon" in naam or "Stratego" in naam else "kaart",
             "gewonnen", "Speel {} uit tegen de computer.".format(naam.lower()))

    # ---------------------------------------------------- Arcade en reflex (breed)
    for naam, uitleg in [
        ("Lopende band ontwijken", "Ontwijk de dozen op de lopende band."),
        ("Fabrieksband", "Sorteer de pakketten zo snel je kunt."),
        ("Pakketjes sorteren", "Gooi elk pakket in de juiste bak."),
        ("Vrachtwagens laden", "Laad de vrachtwagen voordat de tijd om is."),
        ("Pizzabezorger", "Breng de pizza's op tijd rond."),
        ("Kranten bezorgen", "Gooi de krant in de juiste bus."),
        ("Melkflessen vangen", "Vang de flessen uit de melkwagen."),
        ("Koeien naar de stal", "Drijf de koeien naar binnen."),
        ("Schaapjes hoeden", "Houd de kudde bij elkaar."),
        ("Bijtjes naar de korf", "Breng de bijtjes thuis."),
        ("Mieren opruimen", "Verzamel de kruimels."),
        ("Boodschappen dragen", "Balanceer de boodschappen naar huis."),
        ("Stapelen zonder vallen", "Stapel de blokken zo hoog je kunt."),
        ("Torens bouwen onder tijdsdruk", "Bouw hoger dan de tegenstander."),
        ("Glazen vullen", "Vul elk glas precies tot de streep."),
        ("Water overgieten", "Giet het water zonder te morsen."),
        ("Ballonnen doorprikken", "Knal ze allemaal voor de tijd om is."),
        ("Vlinders in het net", "Vang de vlinders in het net."),
        ("Vissen uit de kom", "Schep de visjes eruit."),
        ("Kikkersprong", "Spring precies op de leliebladeren."),
        ("Springtouw", "Tik op het juiste moment."),
        ("Hoelahoep volhouden", "Houd de hoepel draaiend."),
        ("Knikkeren", "Schiet de knikkers uit de kring."),
        ("Ringen naar de paal", "Gooi de ringen om de paal."),
        ("Blikgooien met punten", "Sla zoveel mogelijk blikken om."),
        ("Kegels omrollen", "Rol de bal en raak alle kegels."),
        ("Darten op de roos", "Mik op de roos."),
        ("Basketbal in één minuut", "Zoveel mogelijk manden in een minuut."),
        ("Keepersreflexen", "Stop de bal uit alle hoeken."),
        ("Penalty's met effect", "Schiet langs de keeper met effect."),
        ("Tennisrally", "Houd de rally zo lang mogelijk vol."),
        ("Tafeltennisrally", "Sla de bal terug, steeds sneller."),
        ("Badminton in de wind", "Houd het pluimpje in de lucht."),
        ("Volleybal over het net", "Speel de bal over en houd hem omhoog."),
        ("Rugby ontwijken", "Doorbreek de verdediging."),
        ("Hordelopen", "Spring op het juiste moment."),
        ("Verspringen", "Neem een aanloop en spring."),
        ("Hoogspringen", "Kies je aanloop en spring erover."),
        ("Speerwerpen", "Gooi zo ver je kunt."),
        ("Kogelstoten", "Duw de kogel zo ver mogelijk."),
        ("Estafette lopen", "Geef het stokje op tijd door."),
        ("Zwemrace", "Tik op het ritme en win."),
        ("Zeilen in de wind", "Stuur de boot door de boeien."),
        ("Surfen op de golf", "Blijf op het board."),
        ("Duiken naar de bodem", "Haal de schat van de zeebodem."),
        ("Vliegeren", "Houd de vlieger in de lucht."),
        ("Raket bouwen", "Verzamel onderdelen voor de lancering."),
        ("Astronaut op de maan", "Spring over kraters."),
        ("Zwaartekracht-torens", "Stapel zo hoog als de zwaartekracht toelaat."),
        ("Ruimtepuin ontwijken", "Blijf in baan om de aarde."),
        ("Robot programmeren", "Zet stappen klaar en los het doolhof op."),
        ("Poppentheater optreden", "Tik op de juiste pop op het juiste moment."),
        ("Orkest dirigeren", "Tik op het ritme en houd het orkest bijeen."),
        ("Drummen op het ritme", "Sla precies op de tel."),
        ("Piano spelen met acht toetsen", "Volg het liedje dat knippert."),
        ("Dansen op de maat", "Volg de pijlen."),
        ("Karaoke met timing", "Tik op de maat van het liedje."),
        ("Schilderen binnen de lijnen", "Kleur precies binnen de rand."),
        ("Tegels leggen in tempo", "Leg het patroon voor de tijd om is."),
        ("Glas-in-lood in elkaar zetten", "Schuif de stukjes op hun plek."),
    ]:
        voeg(naam, "Arcade en reflex", "arcade", "punten", uitleg)

    # ---------------------------------------------------- Geheugen en denken (breed)
    for naam, uitleg in [
        ("Lange woordreeksen onthouden", "Onthoud een reeks woorden en tik ze in de goede volgorde."),
        ("Cijferreeksen onthouden", "Hoeveel cijfers kun jij onthouden?"),
        ("Plaatsen onthouden op een kaart", "Onthoud waar de steden liggen."),
        ("Kleurenreeksen nadoen", "Doe de kleurreeks precies na."),
        ("Geluiden herkennen", "Welk geluid hoorde je?"),
        ("Instrumenten herkennen aan hun klank", "Herkennen welk instrument klinkt."),
        ("Dieren herkennen aan hun geluid", "Welk dier maakte dit geluid?"),
        ("Vlaggen herkennen", "Welke vlag hoort bij welk land?"),
        ("Kaartlezen uit je hoofd", "Waar ligt welke provincie?"),
        ("Volgorde van gebeurtenissen", "Wat gebeurde er eerst?"),
        ("Zoek de tweeling", "Vind de twee precies gelijke plaatjes."),
        ("Zoek het verschil in gezichten", "Twee gezichten, kleine verschillen."),
        ("Onthoud de boodschappenlijst", "Onthoud de lijst en tik hem na."),
        ("Onthoud de route", "Volg de weg uit je geheugen."),
        ("Klok onthouden", "Onthoud hoe laat de klok stond."),
        ("Onthoud de tekening", "Maak de tekening precies na."),
        ("Stippen tellen", "Hoeveel stippen waren het?"),
        ("Rekenen onder tijdsdruk", "Reken de sommen uit voordat de tijd om is."),
        ("Logica: wie is de dader?", "Lees de aanwijzingen en wijs de dader aan."),
        ("Logica: de verdwenen sleutel", "Zoek uit wie de sleutel heeft."),
        ("Logica: de stoelen in de klas", "Wie zit waar?"),
        ("Logica: de dief in het museum", "Los de zaak op met aanwijzingen."),
        ("Logica: de taart voor de verjaardag", "Wie heeft de taart gemaakt?"),
        ("Logica: de trein gemist", "Wie kwam te laat en waarom?"),
        ("Rekenslang met breuken", "Volg de reeks breuken."),
        ("Patronen in een rooster", "Welk vakje hoort er te staan?"),
        ("Codes kraken", "Kraak de code met hints."),
        ("Geheimschrift ontcijferen", "Los de boodschap op."),
        ("Werken met een sleutel", "Lees de boodschap met het juiste alfabet."),
        ("Rekenen met pijlen", "Volg de pijlen en kom bij het goede getal."),
    ]:
        voeg(naam, "Geheugen en denken", "denken", "zetten", uitleg)

    return items


def slug(naam):
    s = naam.replace("×", "x")
    s = unicodedata.normalize("NFKD", s).encode("ascii", "ignore").decode()
    return re.sub(r"[^a-zA-Z0-9]+", "-", s).strip("-").lower() or "spel"


def bestaande_namen():
    namen = set()
    for pad in glob.glob(os.path.join(DOCS, "spellen-*.json")):
        if os.path.basename(pad) in ("spellen-2132.json", "spellen-500.json") and "500" in pad:
            pass
        try:
            with open(pad, encoding="utf-8") as f:
                for spel in json.load(f):
                    if isinstance(spel, dict) and spel.get("naam"):
                        namen.add(spel["naam"].lower())
        except Exception:
            pass
    md = os.path.join(DOCS, "spellen-lijst.md")
    if os.path.isfile(md):
        with open(md, encoding="utf-8") as f:
            for regel in f:
                delen = [d.strip() for d in regel.strip().strip("|").split("|")]
                if len(delen) >= 3 and delen[0].isdigit():
                    namen.add(delen[1].lower())
    # ook tegen wat er al gebouwd is
    for pad in glob.glob(os.path.join(WORTEL, "games", "*", "spel.json")):
        try:
            with open(pad, encoding="utf-8") as f:
                namen.add(json.load(f)["naam"].lower())
        except Exception:
            pass
    return namen


def main():
    alles = maak()
    print("kandidaten:", len(alles))

    gezien, uniek = set(), []
    for spel in alles:
        sleutel = spel["naam"].lower()
        if sleutel in gezien:
            continue
        gezien.add(sleutel)
        uniek.append(spel)
    print("na ontdubbelen in de lijst zelf:", len(uniek))

    bestaand = bestaande_namen()
    over = [s for s in uniek if s["naam"].lower() not in bestaand]
    print("al bekend uit eerdere lijsten/gebouwde spellen:", len(uniek) - len(over), "| over:", len(over))

    if len(over) < DOEL_AANTAL:
        print("LET OP: te weinig kandidaten ({} tekort)".format(DOEL_AANTAL - len(over)))
        gekozen = over
    else:
        # eerlijk verdelen over de groepen, zodat elke groep even zwaar is
        per_groep = {}
        for spel in over:
            per_groep.setdefault(spel["groep"], []).append(spel)
        orde = ["Puzzel en logica", "Kaart en bord", "Woord en taal", "Arcade en reflex",
                "Getal en rekenen", "Geheugen en denken"]
        gekozen = []
        ronde = 0
        while len(gekozen) < DOEL_AANTAL:
            iets_toegevoegd = False
            for groep in orde:
                lijst = per_groep.get(groep, [])
                if ronde < len(lijst) and len(gekozen) < DOEL_AANTAL:
                    gekozen.append(lijst[ronde])
                    iets_toegevoegd = True
            if not iets_toegevoegd:
                break
            ronde += 1
        gekozen = gekozen[:DOEL_AANTAL]

    bezet = {slug(n) for n in bestaande_namen()} | {os.path.basename(p.rstrip("/")) for p in glob.glob(os.path.join(WORTEL, "games", "*"))}
    for i, spel in enumerate(gekozen):
        spel["nummer"] = EERSTE_NUMMER + i
        sid, n = slug(spel["naam"]), 2
        while sid in bezet:
            sid = "{}-{}".format(slug(spel["naam"]), n)
            n += 1
        bezet.add(sid)
        spel["id"] = sid
        spel = {"nummer": spel["nummer"], "id": spel["id"], "groep": spel["groep"], "naam": spel["naam"],
                "soort": spel["soort"], "scoreSoort": spel["scoreSoort"], "uitleg": spel["uitleg"]}
        gekozen[i] = spel

    with open(os.path.join(DOCS, "spellen-2132.json"), "w", encoding="utf-8") as f:
        json.dump(gekozen, f, ensure_ascii=False, indent=1)
    print("geschreven:", len(gekozen), "spellen, nummers {} tot {}".format(
        gekozen[0]["nummer"], gekozen[-1]["nummer"]))
    telling = {}
    for spel in gekozen:
        telling[spel["groep"]] = telling.get(spel["groep"], 0) + 1
    for groep, aantal in telling.items():
        print("  ", groep, aantal)

    md = ["# Nog eens 2.132 spellen (951-3082)", "",
          "De vierde werkvoorraad. Met deze lijst erbij komt het totaal op **3.000 spellen**",
          "(18 gebouwd + 350 + 500 in de bouw + 2.132 hier). Alles is met eigen code in de browser",
          "te maken: geen overgenomen spelmotoren, geen bestanden van buiten, geen internet nodig.", "",
          "In de PDF (`docs/speelhal-3000-spellen.pdf`) staat bij elk spel een getekende impressie.", ""]
    csv_uit = ["nummer,groep,naam,soort,meetlint,uitleg"]
    for groep in ["Puzzel en logica", "Kaart en bord", "Woord en taal", "Arcade en reflex", "Getal en rekenen", "Geheugen en denken"]:
        lijst = [s for s in gekozen if s["groep"] == groep]
        md += ["## {} ({})".format(groep, len(lijst)), "", "| # | Spel | Soort | Meetlint | Wat het is |", "| --- | --- | --- | --- | --- |"]
        for spel in lijst:
            md.append("| {} | {} | {} | {} | {} |".format(spel["nummer"], spel["naam"], spel["soort"],
                                                          spel["scoreSoort"], spel["uitleg"]))
            csv_uit.append("{},{},{},{},{},{}".format(spel["nummer"], groep, spel["naam"], spel["soort"],
                                                      spel["scoreSoort"], spel["uitleg"]))
        md.append("")
    with open(os.path.join(DOCS, "spellen-lijst-3000.md"), "w", encoding="utf-8") as f:
        f.write("\n".join(md) + "\n")
    with open(os.path.join(DOCS, "spellen-3082.csv"), "w", encoding="utf-8") as f:
        f.write("\n".join(csv_uit) + "\n")
    print("md en csv geschreven")

    for i in range(10):
        deel = gekozen[i * 213:(i + 1) * 213]
        if not deel:
            continue
        with open(os.path.join(DOCS, "bouw", "deel-{}.json".format(21 + i)), "w", encoding="utf-8") as f:
            json.dump(deel, f, ensure_ascii=False, indent=1)
        print("  deel-{}: {} spellen ({} ... {})".format(21 + i, len(deel), deel[0]["naam"], deel[-1]["naam"]))


if __name__ == "__main__":
    main()
