import type { Locale } from '~/i18n/config'

import type { TeacherId } from './teachers'

/**
 * Biographies publiées sur akwabafestival.it, un texte par paragraphe.
 * L'italien est le texte d'origine, le français et l'anglais sont traduits.
 */
export const teacherBios: Record<
  TeacherId,
  Record<Locale, readonly string[]>
> = {
  alaingo: {
    it: [
      'Con il suo vero nome Irie Bi Zia Alain, Alaingo è un ballerino urbano ivoriano il cui percorso incarna la vera passione, la disciplina e l’eccellenza artistica. La sua storia inizia molto presto, all’età di 10 anni, nelle strade di Youpougon, ad Abidjan. Si appassiona in particolare al coupé-décalé e rivela rapidamente un talento naturale per la danza, che sviluppa attraverso la pratica di strada e le esibizioni sulle scene locali.',
      'Il suo talento si rivela al grande pubblico quando diventa vincitore per due anni consecutivi, nel 2007 e nel 2008, del titolo di miglior ballerino di Abidjan (jockey) nel programma televisivo #Varietoscope. Ottiene così una grande notorietà all’interno della comunità ivoriana.',
      'Grazie a questo riconoscimento, Alaingo accompagna alcuni dei più grandi artisti ivoriani, tra cui DJ Arafat, Serge Beynaud e molti altri. Tuttavia è al fianco di Debordo Leekunfa che la sua carriera conosce una vera svolta, caratterizzata da grandi palchi e da una crescente visibilità internazionale.',
      'Nel 2015, dopo una lunga tournée europea con Debordo Leekunfa, Alaingo decide di stabilirsi in Europa per esplorare il proprio linguaggio artistico attraverso altri stili di danza. Tra il 2016 e il 2018 scopre il mondo dell’arte drammatica e del teatro all’interno del collettivo La Fleur Bb. Questo periodo segna un’evoluzione importante nel suo approccio alla scena.',
      'Nel 2018 vince il premio come miglior ballerino della diaspora, continuando allo stesso tempo a distinguersi nel suo ambito. Artista poliedrico, si distingue per le sue performance sceniche, i suoi workshop di danza afro e per i video dimostrativi pubblicati sul suo canale YouTube e sulla sua pagina Facebook, ampiamente condivisi dai media e da numerose celebrità.',
      'Oggi collabora con artisti di fama internazionale come Fally Ipupa, Diamond Platnumz e molti altri, consolidando così il suo posto tra le figure di riferimento della danza afro-urbana contemporanea.',
    ],
    fr: [
      'De son vrai nom Irie Bi Zia Alain, Alaingo est un danseur urbain ivoirien dont le parcours incarne la passion, la discipline et l’excellence artistique. Son histoire commence très tôt, à l’âge de 10 ans, dans les rues de Youpougon, à Abidjan. Il se passionne en particulier pour le coupé-décalé et révèle vite un talent naturel pour la danse, qu’il développe dans la rue et sur les scènes locales.',
      'Le grand public découvre son talent quand il remporte deux années de suite, en 2007 et en 2008, le titre de meilleur danseur d’Abidjan (jockey) dans l’émission de télévision #Varietoscope. Il gagne ainsi une grande notoriété au sein de la communauté ivoirienne.',
      'Grâce à cette reconnaissance, Alaingo accompagne certains des plus grands artistes ivoiriens, dont DJ Arafat, Serge Beynaud et bien d’autres. C’est toutefois aux côtés de Debordo Leekunfa que sa carrière prend un vrai tournant, avec de grandes scènes et une visibilité internationale croissante.',
      'En 2015, après une longue tournée européenne avec Debordo Leekunfa, Alaingo décide de s’installer en Europe pour explorer son propre langage artistique à travers d’autres styles de danse. Entre 2016 et 2018, il découvre l’art dramatique et le théâtre au sein du collectif La Fleur Bb. Cette période marque une évolution importante dans son approche de la scène.',
      'En 2018, il remporte le prix du meilleur danseur de la diaspora, tout en continuant à se distinguer dans son domaine. Artiste polyvalent, il se fait remarquer par ses performances scéniques, ses ateliers de danse afro et les vidéos de démonstration publiées sur sa chaîne YouTube et sa page Facebook, largement partagées par les médias et de nombreuses célébrités.',
      'Aujourd’hui, il collabore avec des artistes de renommée internationale comme Fally Ipupa, Diamond Platnumz et bien d’autres, et confirme sa place parmi les figures de référence de la danse afro-urbaine contemporaine.',
    ],
    en: [
      'Born Irie Bi Zia Alain, Alaingo is an Ivorian urban dancer whose journey embodies true passion, discipline and artistic excellence. His story begins very early, at the age of 10, in the streets of Youpougon, Abidjan. He is especially drawn to coupé-décalé and quickly reveals a natural talent for dance, which he develops through street practice and performances on local stages.',
      'The wider public discovers his talent when he wins the title of best dancer in Abidjan (jockey) two years in a row, in 2007 and 2008, on the TV show #Varietoscope. This earns him great recognition within the Ivorian community.',
      'Thanks to this recognition, Alaingo accompanies some of the greatest Ivorian artists, including DJ Arafat, Serge Beynaud and many others. It is alongside Debordo Leekunfa, however, that his career takes a real turn, with major stages and growing international visibility.',
      'In 2015, after a long European tour with Debordo Leekunfa, Alaingo decides to settle in Europe to explore his own artistic language through other dance styles. Between 2016 and 2018 he discovers drama and theatre within the collective La Fleur Bb. This period marks an important evolution in his approach to the stage.',
      'In 2018 he wins the award for best dancer of the diaspora, while continuing to stand out in his field. A versatile artist, he is known for his stage performances, his afro dance workshops and the demonstration videos published on his YouTube channel and Facebook page, widely shared by the media and many celebrities.',
      'Today he works with internationally renowned artists such as Fally Ipupa, Diamond Platnumz and many others, confirming his place among the leading figures of contemporary afro-urban dance.',
    ],
  },
  banana: {
    it: [
      'Banana (Valentina Vernia) è una performer e coreografa italiana. Di origini sierraleonesi, ha sviluppato un’identità stilistica forte e riconosciuta: l’Afro Fusion, che unisce la cultura hip-hop con quella dell’Afro.',
      'Ha lavorato e lavora per numerosi artisti e in diversi corpi di ballo, e insegna in tutta Italia portando l’Afro Fusion ovunque.',
    ],
    fr: [
      'Banana (Valentina Vernia) est une performeuse et chorégraphe italienne. D’origine sierra-léonaise, elle a développé une identité stylistique forte et reconnue : l’Afro Fusion, qui unit la culture hip-hop et la culture afro.',
      'Elle a travaillé et travaille encore pour de nombreux artistes et dans plusieurs corps de ballet. Elle enseigne dans toute l’Italie et emmène l’Afro Fusion partout.',
    ],
    en: [
      'Banana (Valentina Vernia) is an Italian performer and choreographer. Of Sierra Leonean origin, she has developed a strong and recognised style of her own: Afro Fusion, which brings together hip-hop and Afro culture.',
      'She has worked, and still works, for many artists and in several dance companies, and teaches all over Italy, taking Afro Fusion everywhere.',
    ],
  },
  bruno: {
    it: [
      'Kpapovi Ayegniho, in arte Bruno Bruxtar, è un giovane artista nato nel 1989 a Lomé (Togo). Tutto cominciò quando la musica andò a cercarlo. Aveva 7 anni e frequentava il gruppo di ragazzi del cv-av Togo. Gli piaceva conoscere gli strumenti africani ed esercitarsi, inizialmente con quelli per accompagnamento e in seguito con i principali.',
      'Si spostava nei vari villaggi dal Togo al Benin per partecipare alle formazioni di danza, percussioni e teatro, e nel 2002 iniziò a insegnare ai ragazzini di cv-av del suo quartiere, Anfamé. Dal 2007 fece parte del gruppo artistico Afrique Racine Togo, formato da molti maestri della zona, di cui è stato presidente fino al 2011, anno della sua partenza.',
      'Giunto in Italia per studiare Economia e Commercio all’Università di Ferrara, ha voluto continuare a far vivere le tradizioni della sua terra, forse per sentirsi un po’ a casa, ma sicuramente per fare dono agli altri delle arti apprese, ricche di colore e di gioia. Così è nata l’associazione Afric – Racine Italia, che ha coinvolto dapprima studenti del Togo e del Camerun per poi allargarsi a diversi giovani italiani, animati dal desiderio comune di conoscere e promuovere la cultura africana. Parallelamente, Bruno ha avviato corsi di danza tradizionale africana e di percussione.',
      'Nel 2012, con la nascita di Afric – Racine Italia, ha iniziato a cucire da autodidatta per realizzare i costumi dei suoi spettacoli. Anche questa attività lo ha appassionato al punto che, nel 2014, ha seguito una formazione professionale in modellistica e sartoria.',
      'Bruno è grato alla musica, perché è il motore della sua vita e gli ha dato l’energia per realizzare molti dei suoi sogni: la laurea triennale in Economia e Commercio nel 2015, quella magistrale nel 2018 e il lavoro di contabile dal 2019.',
      'Inoltre svolge altri percorsi artistici, tra cui la costruzione di tamburi, le animazioni di strada con l’uso di trampoli e del fuoco e la creazione della linea BB (Bruno Bruxtar) Style, una collezione di abiti di design e accessori.',
    ],
    fr: [
      'Kpapovi Ayegniho, alias Bruno Bruxtar, est un jeune artiste né en 1989 à Lomé (Togo). Tout a commencé quand la musique est venue le chercher. Il avait 7 ans et fréquentait le groupe de jeunes du cv-av Togo. Il aimait découvrir les instruments africains et s’exercer, d’abord sur ceux d’accompagnement, puis sur les principaux.',
      'Il allait de village en village, du Togo au Bénin, pour suivre des formations de danse, de percussions et de théâtre. En 2002, il a commencé à enseigner aux enfants du cv-av de son quartier, Anfamé. À partir de 2007, il a fait partie du groupe artistique Afrique Racine Togo, formé de nombreux maîtres de la région, qu’il a présidé jusqu’à son départ en 2011.',
      'Arrivé en Italie pour étudier l’économie et le commerce à l’Université de Ferrare, il a voulu continuer à faire vivre les traditions de son pays, peut-être pour se sentir un peu chez lui, mais surtout pour offrir aux autres les arts qu’il avait appris, pleins de couleur et de joie. C’est ainsi qu’est née l’association Afric – Racine Italia. Elle a d’abord réuni des étudiants du Togo et du Cameroun, puis plusieurs jeunes Italiens, animés par le même désir de connaître et de promouvoir la culture africaine. En parallèle, Bruno a lancé des cours de danse traditionnelle africaine et de percussions.',
      'En 2012, avec la naissance d’Afric – Racine Italia, il a commencé à coudre en autodidacte pour réaliser les costumes de ses spectacles. Cette activité l’a tellement passionné qu’en 2014 il a suivi une formation professionnelle en modélisme et couture.',
      'Bruno est reconnaissant envers la musique, car elle est le moteur de sa vie et lui a donné l’énergie de réaliser beaucoup de ses rêves : la licence en économie et commerce en 2015, le master en 2018 et son métier de comptable depuis 2019.',
      'Il mène aussi d’autres projets artistiques : la fabrication de tambours, des animations de rue avec échasses et feu, et la ligne BB (Bruno Bruxtar) Style, une collection de vêtements de créateur et d’accessoires.',
    ],
    en: [
      'Kpapovi Ayegniho, known as Bruno Bruxtar, is a young artist born in 1989 in Lomé (Togo). It all began when music came looking for him. He was 7 and part of the cv-av Togo youth group. He loved discovering African instruments and practising, first on the accompanying ones and later on the main ones.',
      'He travelled from village to village, from Togo to Benin, to train in dance, percussion and theatre, and in 2002 he began teaching the cv-av children of his neighbourhood, Anfamé. From 2007 he was part of the artistic group Afrique Racine Togo, made up of many masters from the area, and was its president until he left in 2011.',
      'After coming to Italy to study Economics and Business at the University of Ferrara, he wanted to keep the traditions of his homeland alive, perhaps to feel a little at home, but certainly to share with others the arts he had learned, full of colour and joy. This is how the association Afric – Racine Italia was born. It first involved students from Togo and Cameroon, then grew to include several young Italians, all driven by the desire to know and promote African culture. Alongside the association, Bruno started classes in traditional African dance and percussion.',
      'In 2012, when Afric – Racine Italia was founded, he taught himself to sew in order to make the costumes for his shows. He enjoyed it so much that in 2014 he took a professional course in pattern making and tailoring.',
      'Bruno is grateful to music, because it is the driving force of his life and gave him the energy to achieve many of his dreams: a bachelor’s degree in Economics and Business in 2015, a master’s degree in 2018 and his work as an accountant since 2019.',
      'He also pursues other artistic paths, including drum making, street performance with stilts and fire, and his own line, BB (Bruno Bruxtar) Style, a collection of designer clothes and accessories.',
    ],
  },
  carlos: {
    it: [
      'Carlos Kamizele è un ballerino e un coreografo di fama internazionale, uno dei massimi esponenti dell’hip hop e della urban art in Italia. Di origine congolese, è nato a Kinshasa. Arrivato in Italia a 7 anni, ha iniziato a ballare a 14 e si è imposto subito nell’ambiente underground per aver vinto il 99% dei contest internazionali di danze urbane. Nel 2013 si è aggiudicato la vittoria alla Dance@live World Championship di Singapore, diventando campione del mondo per l’Italia.',
      'Nel corso della sua carriera ha calcato i palcoscenici di grandi teatri italiani come interprete ballerino, e si è esibito in concerti live e videoclip con noti artisti. È stato coreografo per Marracash in occasione del “Marrageddon” con Big Pictures nel 2023, ma anche per Ghali a Sanremo 2024, e ha collaborato con l’artista per il videoclip di “Paprika”.',
      'È fondatore della KC Academy a Bologna, una delle accademie urban più prestigiose d’Italia.',
    ],
    fr: [
      'Carlos Kamizele est un danseur et chorégraphe de renommée internationale, l’un des plus grands représentants du hip-hop et de l’art urbain en Italie. D’origine congolaise, il est né à Kinshasa. Arrivé en Italie à 7 ans, il a commencé à danser à 14 ans et s’est vite imposé dans le milieu underground en remportant 99 % des concours internationaux de danses urbaines. En 2013, il a gagné le Dance@live World Championship de Singapour et est devenu champion du monde pour l’Italie.',
      'Au cours de sa carrière, il a dansé sur les scènes de grands théâtres italiens et s’est produit dans des concerts et des clips avec des artistes connus. Il a été chorégraphe pour Marracash lors du « Marrageddon » avec Big Pictures en 2023, mais aussi pour Ghali à Sanremo 2024, avec qui il a collaboré pour le clip de « Paprika ».',
      'Il est le fondateur de la KC Academy à Bologne, l’une des académies de danses urbaines les plus prestigieuses d’Italie.',
    ],
    en: [
      'Carlos Kamizele is an internationally renowned dancer and choreographer, one of the leading figures of hip hop and urban art in Italy. Of Congolese origin, he was born in Kinshasa. He came to Italy at 7, started dancing at 14 and quickly made his mark on the underground scene by winning 99% of the international urban dance contests. In 2013 he won the Dance@live World Championship in Singapore, becoming world champion for Italy.',
      'During his career he has danced on the stages of major Italian theatres and performed in live concerts and music videos with well-known artists. He was a choreographer for Marracash at “Marrageddon” with Big Pictures in 2023, and for Ghali at Sanremo 2024, with whom he also worked on the video for “Paprika”.',
      'He is the founder of KC Academy in Bologna, one of the most prestigious urban dance academies in Italy.',
    ],
  },
  crissa: {
    it: [
      'Crissa è una ballerina e performer di afro e urban dance. Il suo stile unisce in modo personale contaminazioni di diversi generi urban. Porta la sua visione del movimento in tutta Italia attraverso workshop intensi e coinvolgenti.',
      'Ha danzato al fianco di artisti come Sfera Ebbasta, Guè, Gaia, Mannarino e Tony Effe, e collaborato più volte con Roberto Bolle insieme alla sua crew “Smoothie Mamas”. Ha preso parte a campagne per brand di rilievo come Moncler e Lavazza.',
      'Tra le esperienze più prestigiose, la performance con Solange alla Biennale di Venezia e la cerimonia d’apertura dei Mondiali FIFA in Qatar a fianco del celeberrimo attore Morgan Freeman e della star K-pop Jung Kook.',
    ],
    fr: [
      'Crissa est une danseuse et performeuse d’afro et de danses urbaines. Son style mêle de façon personnelle les influences de plusieurs genres urbains. Elle partage sa vision du mouvement dans toute l’Italie avec des ateliers intenses et entraînants.',
      'Elle a dansé aux côtés d’artistes comme Sfera Ebbasta, Guè, Gaia, Mannarino et Tony Effe, et a collaboré plusieurs fois avec Roberto Bolle avec son crew « Smoothie Mamas ». Elle a participé à des campagnes pour de grandes marques comme Moncler et Lavazza.',
      'Parmi ses expériences les plus prestigieuses : la performance avec Solange à la Biennale de Venise et la cérémonie d’ouverture de la Coupe du monde de la FIFA au Qatar, aux côtés du célèbre acteur Morgan Freeman et de la star de la K-pop Jung Kook.',
    ],
    en: [
      'Crissa is an afro and urban dancer and performer. Her style blends influences from different urban genres in a personal way. She brings her vision of movement to all of Italy through intense and engaging workshops.',
      'She has danced alongside artists such as Sfera Ebbasta, Guè, Gaia, Mannarino and Tony Effe, and has worked several times with Roberto Bolle together with her crew “Smoothie Mamas”. She has taken part in campaigns for major brands such as Moncler and Lavazza.',
      'Her most prestigious experiences include the performance with Solange at the Venice Biennale and the opening ceremony of the FIFA World Cup in Qatar, alongside the celebrated actor Morgan Freeman and K-pop star Jung Kook.',
    ],
  },
  divine: {
    it: [
      'Si chiama Divine, ha 25 anni ed è nata e cresciuta a Perugia da genitori di origine nigeriana. Ha iniziato a ballare all’età di 15 anni da autodidatta e, a partire dai 20 anni, ha cominciato a partecipare a camp e festival intensivi di danze urbane afro in diverse città europee.',
      'Nel corso degli anni si è fatta conoscere nella scena afro-italiana, arrivando a essere chiamata a performare anche per artisti di origine nigeriana come BNXN e Joeboy. Ha inoltre avuto l’importante opportunità di partecipare al programma televisivo Viva Rai2, condotto da Fiorello, come parte del corpo di ballo Descendents, in occasione dell’uscita di un brano musicale di Ariane Diakité, e a Italy Bares edizione 2024, oltre ad altri progetti.',
      'Attualmente insegna diversi stili afro sia in scuole di danza pubbliche sia attraverso stage su chiamata in varie città italiane, oltre a lezioni private rivolte a chi desidera approfondire lo studio di queste discipline. Gli stili afro che la rappresentano maggiormente sono Naija Fusion Style, Azonto, Amapiano e Ndombolo.',
    ],
    fr: [
      'Elle s’appelle Divine, elle a 25 ans, elle est née et a grandi à Pérouse de parents d’origine nigériane. Elle a commencé à danser à 15 ans en autodidacte et, à partir de 20 ans, à participer à des camps et festivals intensifs de danses urbaines afro dans plusieurs villes européennes.',
      'Au fil des années, elle s’est fait connaître sur la scène afro-italienne, jusqu’à être appelée à danser pour des artistes d’origine nigériane comme BNXN et Joeboy. Elle a aussi eu la chance de participer à l’émission de télévision Viva Rai2, présentée par Fiorello, avec le corps de ballet Descendents, à l’occasion de la sortie d’un morceau d’Ariane Diakité, et à Italy Bares en 2024, parmi d’autres projets.',
      'Elle enseigne aujourd’hui plusieurs styles afro dans des écoles de danse publiques et lors de stages dans différentes villes italiennes, et donne des cours particuliers à qui souhaite approfondir ces disciplines. Les styles qui la représentent le plus sont le Naija Fusion Style, l’Azonto, l’Amapiano et le Ndombolo.',
    ],
    en: [
      'Her name is Divine, she is 25 and she was born and raised in Perugia to parents of Nigerian origin. She started dancing at 15, teaching herself, and from the age of 20 began attending intensive afro urban dance camps and festivals in several European cities.',
      'Over the years she has made a name for herself on the Afro-Italian scene, and has been called on to perform for artists of Nigerian origin such as BNXN and Joeboy. She also had the important opportunity to appear on the TV show Viva Rai2, hosted by Fiorello, with the dance company Descendents, for the release of a song by Ariane Diakité, and in Italy Bares 2024, among other projects.',
      'She currently teaches several afro styles in public dance schools and at workshops in various Italian cities, and gives private lessons to those who want to go deeper into these disciplines. The afro styles that represent her most are Naija Fusion Style, Azonto, Amapiano and Ndombolo.',
    ],
  },
  eflex: {
    it: [
      'Michael Sarpong, conosciuto ampiamente come E-Flex, è il fondatore di Dance 4 Change GH e un pioniere della danza Azonto. In qualità di educatore professionista di danza, coreografo e artista, E-Flex è riconosciuto per la sua profonda padronanza del patrimonio culturale da cui proviene e per il suo contributo alla conservazione e all’evoluzione di uno degli stili di danza più iconici del Ghana.',
      'Oltre ai suoi successi artistici, E-Flex è fortemente impegnato nell’empowerment della comunità. Attraverso la sua iniziativa @iamazontod4cgh, ispira speranza e promuove un cambiamento positivo, in particolare tra bambini e giovani. Recentemente ha aperto il “Ghetto Studio”, uno spazio comunitario dove le persone possono allenarsi gratuitamente e ricevere supporto per continuare il proprio percorso educativo.',
      'Grazie alle sue competenze nella danza, ha viaggiato in 50 Paesi e ha insegnato corsi di danza presso la University of Education di Winneba (Ghana) e la National University of Singapore. È brand ambassador per African Dance Dictionary e Unichem Ghana.',
      'È stato capo coreografo della cerimonia di apertura e chiusura degli All African Games. Ha inoltre coreografato e partecipato a 18 spot televisivi in Ghana e collaborato con oltre 70 musicisti in tutto il mondo.',
    ],
    fr: [
      'Michael Sarpong, largement connu sous le nom d’E-Flex, est le fondateur de Dance 4 Change GH et un pionnier de l’Azonto. Éducateur de danse professionnel, chorégraphe et artiste, il est reconnu pour sa profonde maîtrise du patrimoine culturel dont il est issu et pour sa contribution à la préservation et à l’évolution de l’un des styles de danse les plus emblématiques du Ghana.',
      'Au-delà de ses succès artistiques, E-Flex est très engagé auprès de sa communauté. Avec son initiative @iamazontod4cgh, il inspire l’espoir et encourage un changement positif, en particulier chez les enfants et les jeunes. Il a récemment ouvert le « Ghetto Studio », un espace communautaire où l’on peut s’entraîner gratuitement et être soutenu pour poursuivre ses études.',
      'Grâce à la danse, il a voyagé dans 50 pays et a enseigné à la University of Education de Winneba (Ghana) et à la National University of Singapore. Il est ambassadeur d’African Dance Dictionary et d’Unichem Ghana.',
      'Il a été chorégraphe en chef des cérémonies d’ouverture et de clôture des All African Games. Il a aussi chorégraphié 18 publicités télévisées au Ghana, dans lesquelles il apparaît, et collaboré avec plus de 70 musiciens dans le monde.',
    ],
    en: [
      'Michael Sarpong, widely known as E-Flex, is the founder of Dance 4 Change GH and a pioneer of Azonto dance. A professional dance educator, choreographer and artist, E-Flex is recognised for his deep command of the cultural heritage he comes from and for his contribution to preserving and developing one of Ghana’s most iconic dance styles.',
      'Beyond his artistic success, E-Flex is strongly committed to empowering his community. Through his initiative @iamazontod4cgh, he inspires hope and promotes positive change, especially among children and young people. He recently opened the “Ghetto Studio”, a community space where people can train for free and get support to continue their education.',
      'Dance has taken him to 50 countries, and he has taught at the University of Education in Winneba (Ghana) and the National University of Singapore. He is a brand ambassador for African Dance Dictionary and Unichem Ghana.',
      'He was lead choreographer of the opening and closing ceremonies of the All African Games. He has also choreographed and appeared in 18 TV commercials in Ghana and worked with over 70 musicians around the world.',
    ],
  },
  elia: {
    it: [
      'Cosa è la danza tradizionale per me? Difficile spiegarlo, poiché la danza tradizionale africana per me non è mai stata soltanto un’arte, ma un’eredità che ho ricevuto sin dall’infanzia. I miei primi maestri sono stati i miei genitori: attraverso i loro insegnamenti ho imparato che il corpo può raccontare storie più profonde delle parole. Ho iniziato con la danza tradizionale ivoriana, radice della mia formazione, ma crescendo il mio cammino si è allargato verso le danze del Mali, del Senegal, della Guinea e del Burkina Faso, trovando in ciascuna nuove possibilità di ascolto e di libertà.',
      'Quando ballo non cerco di riconoscermi in una forma o in un genere: non mi interessa essere definito. Preferisco pensarmi come una “cosa”, come un “concetto” che prende vita nello spazio e nel tempo. La mia espressività, nel gesto e nel ritmo, trascende ogni schema sociale e ogni etichetta, perché la danza, per me, è un’esperienza di liberazione e di verità.',
      'È così che sento la danza: un luogo in cui la mia identità si dissolve per trasformarsi in pura energia, in un dialogo senza confini tra il corpo, la musica e lo spirito.',
    ],
    fr: [
      'Qu’est-ce que la danse traditionnelle pour moi ? C’est difficile à expliquer, car la danse traditionnelle africaine n’a jamais été seulement un art pour moi, mais un héritage que j’ai reçu dès l’enfance. Mes premiers maîtres ont été mes parents : grâce à eux, j’ai appris que le corps peut raconter des histoires plus profondes que les mots. J’ai commencé par la danse traditionnelle ivoirienne, racine de ma formation, puis mon chemin s’est ouvert aux danses du Mali, du Sénégal, de la Guinée et du Burkina Faso, et j’ai trouvé dans chacune de nouvelles possibilités d’écoute et de liberté.',
      'Quand je danse, je ne cherche pas à me reconnaître dans une forme ou un genre : être défini ne m’intéresse pas. Je préfère me penser comme une « chose », comme un « concept » qui prend vie dans l’espace et le temps. Mon expressivité, dans le geste et le rythme, dépasse tout schéma social et toute étiquette, car la danse est pour moi une expérience de libération et de vérité.',
      'C’est ainsi que je ressens la danse : un lieu où mon identité se dissout pour devenir pure énergie, dans un dialogue sans frontières entre le corps, la musique et l’esprit.',
    ],
    en: [
      'What is traditional dance to me? It is hard to explain, because for me traditional African dance has never been just an art, but a legacy I have received since childhood. My first teachers were my parents: through them I learned that the body can tell deeper stories than words. I started with traditional Ivorian dance, the root of my training, and as I grew my path widened to the dances of Mali, Senegal, Guinea and Burkina Faso, finding in each of them new ways to listen and be free.',
      'When I dance I do not try to recognise myself in a form or a genre: I am not interested in being defined. I prefer to think of myself as a “thing”, a “concept” that comes to life in space and time. My expression, in gesture and rhythm, goes beyond every social pattern and every label, because dance, for me, is an experience of liberation and truth.',
      'This is how I feel dance: a place where my identity dissolves and becomes pure energy, in a dialogue without borders between body, music and spirit.',
    ],
  },
  iyobi: {
    it: [
      'Iyobi, nata nel 2000, è una ballerina e insegnante di Afro a Parma. Diplomata in danze urbane alla Modulo Academy, è membro della compagnia di Dara Corps.',
      'Il suo primo amore è lo stile Afro, a cui è sempre stata vicina fin da piccola, essendo parte della cultura e della comunità nigeriana, e che continua ad approfondire tramite ricerca e studio all’estero.',
      'Ha danzato per X Factor 2023, per la Falconeri Fashion Week e per il noto festival Afro Nation, performando per i Composers, Ruger, Diamond Platnumz e Major League.',
    ],
    fr: [
      'Iyobi, née en 2000, est danseuse et enseignante d’afro à Parme. Diplômée en danses urbaines de la Modulo Academy, elle est membre de la compagnie de Dara Corps.',
      'Son premier amour est le style afro, dont elle est proche depuis l’enfance, car elle fait partie de la culture et de la communauté nigérianes. Elle continue à l’approfondir par la recherche et des études à l’étranger.',
      'Elle a dansé pour X Factor 2023, pour la Falconeri Fashion Week et pour le célèbre festival Afro Nation, avec les Composers, Ruger, Diamond Platnumz et Major League.',
    ],
    en: [
      'Iyobi, born in 2000, is a dancer and Afro teacher in Parma. A graduate in urban dance from Modulo Academy, she is a member of Dara Corps’ company.',
      'Her first love is Afro, a style she has been close to since childhood as part of the Nigerian culture and community, and which she keeps exploring through research and study abroad.',
      'She has danced for X Factor 2023, for Falconeri Fashion Week and for the well-known festival Afro Nation, performing for the Composers, Ruger, Diamond Platnumz and Major League.',
    ],
  },
  jey: {
    it: [
      'J.A. Abaga, conosciuto con il nome d’arte Jey Jizer, è un ballerino, insegnante internazionale e freestyler di danze urbane africane di origine equatoguineana, attualmente residente a Madrid, in Spagna.',
      'Fin dall’infanzia ha sempre amato la danza, ma fa parte del mondo professionale della danza da circa 5 anni. Negli ultimi 4 anni ha trasmesso le sue conoscenze come insegnante internazionale, insegnando stili come Afrojiz, Ndombolo e AfroMbokalisation, partecipando come docente anche a eventi di grande rilievo come Oyofe.',
      'Ciò che lo motiva è la passione e l’amore per la danza, ma soprattutto la gioia di vedere come altre persone si avvicinano a questo mondo spettacolare. Proprio da questo nasce la sua forte passione per trasmettere e condividere questa cultura.',
    ],
    fr: [
      'J.A. Abaga, connu sous le nom d’artiste Jey Jizer, est un danseur, enseignant international et freestyler de danses urbaines africaines. Originaire de Guinée équatoriale, il vit actuellement à Madrid, en Espagne.',
      'Il aime la danse depuis l’enfance et en fait son métier depuis environ 5 ans. Ces 4 dernières années, il a transmis son savoir comme enseignant international, avec des styles comme l’Afrojiz, le Ndombolo et l’AfroMbokalisation, y compris lors de grands événements comme Oyofe.',
      'Ce qui le motive, c’est la passion et l’amour de la danse, mais surtout la joie de voir d’autres personnes s’approcher de ce monde spectaculaire. De là vient son envie de transmettre et de partager cette culture.',
    ],
    en: [
      'J.A. Abaga, known by his stage name Jey Jizer, is a dancer, international teacher and freestyler of African urban dances. Of Equatorial Guinean origin, he currently lives in Madrid, Spain.',
      'He has loved dance since childhood and has been part of the professional dance world for about 5 years. For the last 4 years he has shared his knowledge as an international teacher, teaching styles such as Afrojiz, Ndombolo and AfroMbokalisation, including at major events such as Oyofe.',
      'What drives him is his passion and love for dance, and above all the joy of seeing other people discover this spectacular world. This is where his strong desire to pass on and share this culture comes from.',
    ],
  },
  manu: {
    it: [
      'All’anagrafe Emmanuel Ange Ettien N’Guessan, nato in Costa d’Avorio nel 1993, in arte Manu Ange. Considerato uno dei pionieri in Italia delle danze afro e ballerino per vocazione fin dall’infanzia, ha trasformato il suo talento in professione iniziando a insegnare nel 2014.',
      'La sua carriera si divide tra l’insegnamento accademico, la direzione artistica e coreografica per eventi di caratura internazionale e la partecipazione a produzioni televisive e cinematografiche di rilievo.',
    ],
    fr: [
      'De son vrai nom Emmanuel Ange Ettien N’Guessan, Manu Ange est né en Côte d’Ivoire en 1993. Considéré comme l’un des pionniers des danses afro en Italie et danseur par vocation depuis l’enfance, il a fait de son talent un métier en commençant à enseigner en 2014.',
      'Sa carrière se partage entre l’enseignement académique, la direction artistique et chorégraphique d’événements d’envergure internationale, et la participation à d’importantes productions de télévision et de cinéma.',
    ],
    en: [
      'Born Emmanuel Ange Ettien N’Guessan in Ivory Coast in 1993, Manu Ange is considered one of the pioneers of afro dance in Italy. A dancer by vocation since childhood, he turned his talent into a profession when he began teaching in 2014.',
      'His career is divided between academic teaching, artistic and choreographic direction for international events, and work on major television and film productions.',
    ],
  },
  miguel: {
    it: [
      'Miguel Albino è un artista internazionale di Kuduro e Afrohouse con sede in Portogallo, con una carriera ininterrotta di 18 anni, senza aver mai intrapreso alcuna professione diversa da quella di artista. Performer e insegnante di danza, ha viaggiato in tutto il mondo insegnando non solo il movimento, ma anche la teoria e le basi culturali del Kuduro e dell’Afrohouse.',
      'Si è esibito sui palchi più prestigiosi di Lisbona, è apparso su tutte le reti televisive nazionali portoghesi e ha insegnato in oltre 10 Paesi in numerose città. Attraverso i suoi spettacoli e workshop è diventato, e continua ad essere, fonte di ispirazione per alcuni dei più importanti artisti di danza Afrohouse e Kuduro in Europa.',
      'Il Kuduro è uno stile di musica e danza nato a Luanda, in Angola, creato da Tony Amado e ulteriormente sviluppato da Tony Amado e dai suoi Mutxatxos alla fine degli anni ’80. Si tratta di una danza urbana che, nelle sue fasi iniziali, è stata fortemente influenzata dalla musica techno. Il Kuduro non chiede il permesso, ma afferma la sua presenza attraverso movimenti energici, intensi e gioiosi e una musica profondamente legata alla gente. È lo stile di danza numero uno in Angola.',
    ],
    fr: [
      'Miguel Albino est un artiste international de Kuduro et d’Afrohouse basé au Portugal. En 18 ans de carrière ininterrompue, il n’a jamais exercé d’autre métier que celui d’artiste. Performeur et enseignant de danse, il a voyagé dans le monde entier pour transmettre le mouvement, mais aussi la théorie et les bases culturelles du Kuduro et de l’Afrohouse.',
      'Il s’est produit sur les scènes les plus prestigieuses de Lisbonne, est apparu sur toutes les chaînes de télévision nationales portugaises et a enseigné dans plus de 10 pays et de nombreuses villes. Par ses spectacles et ses ateliers, il est devenu, et reste, une source d’inspiration pour certains des plus importants artistes d’Afrohouse et de Kuduro en Europe.',
      'Le Kuduro est un style de musique et de danse né à Luanda, en Angola. Il a été créé par Tony Amado, puis développé par lui et ses Mutxatxos à la fin des années 1980. C’est une danse urbaine qui, à ses débuts, a été fortement influencée par la techno. Le Kuduro ne demande pas la permission : il affirme sa présence par des mouvements énergiques, intenses et joyeux, et par une musique profondément liée aux gens. C’est le style de danse numéro un en Angola.',
    ],
    en: [
      'Miguel Albino is an international Kuduro and Afrohouse artist based in Portugal. In an unbroken 18-year career he has never had any profession other than artist. A performer and dance teacher, he has travelled the world teaching not only the movement but also the theory and cultural foundations of Kuduro and Afrohouse.',
      'He has performed on Lisbon’s most prestigious stages, appeared on all the Portuguese national TV channels and taught in over 10 countries and many cities. Through his shows and workshops he has become, and continues to be, a source of inspiration for some of the most important Afrohouse and Kuduro dance artists in Europe.',
      'Kuduro is a style of music and dance born in Luanda, Angola, created by Tony Amado and further developed by him and his Mutxatxos in the late 1980s. It is an urban dance that was strongly influenced by techno in its early days. Kuduro does not ask for permission: it asserts its presence through energetic, intense and joyful movements and a music deeply connected to the people. It is the number one dance style in Angola.',
    ],
  },
  momo: {
    it: [
      'Momo John Cedar, in arte Momo, è un ballerino di danza hip-hop e uno dei pionieri in Italia delle danze afro urbane. Assieme a lui conosceremo i ritmi musicali e le danze più coinvolgenti e popolari del continente africano come Makossa, Ndombolo, Coupé-décalé e molto altro.',
      'Ama condividere la filosofia e la cultura del popolo afrodiscendente così da costruire ponti interculturali; per questo definisce le sue classi “AFRO JENGA”.',
      'Venite a ballare con lui e conoscerlo insieme al suo format “SE NON SAI, CHIEDI”.',
    ],
    fr: [
      'Momo John Cedar, alias Momo, est un danseur de hip-hop et l’un des pionniers des danses afro urbaines en Italie. Avec lui, on découvre les rythmes et les danses les plus entraînants et populaires du continent africain, comme le Makossa, le Ndombolo, le Coupé-décalé et bien d’autres.',
      'Il aime partager la philosophie et la culture des peuples afrodescendants pour construire des ponts entre les cultures ; c’est pourquoi il appelle ses cours « AFRO JENGA ».',
      'Venez danser avec lui et le découvrir avec son format « SE NON SAI, CHIEDI » (« Si tu ne sais pas, demande »).',
    ],
    en: [
      'Momo John Cedar, known as Momo, is a hip-hop dancer and one of the pioneers of afro urban dance in Italy. With him we discover the most engaging and popular rhythms and dances of the African continent, such as Makossa, Ndombolo, Coupé-décalé and many more.',
      'He loves sharing the philosophy and culture of people of African descent in order to build bridges between cultures, which is why he calls his classes “AFRO JENGA”.',
      'Come and dance with him, and get to know him and his format “SE NON SAI, CHIEDI” (“If you don’t know, ask”).',
    ],
  },
  vanessa: {
    it: [
      'Nata a Cremona, in Italia, Vanessa Kouassi è una ballerina e coreografa. Fin da piccola, all’età di 6 anni, si divertiva a ballare e a imparare tutte le coreografie dei videoclip musicali. A 16 anni si iscrive finalmente a una scuola di danza, dove studia hip-hop, modern e jazz. Due anni dopo continua da autodidatta, poiché nella sua città non erano disponibili i corsi che desiderava seguire (Street Jazz, Ladystyle e danza Electro).',
      'Nel 2012 si trasferisce in Francia, dove ha la possibilità di formarsi presso Studio MRG e LAX Studio, studiando diversi stili: Afro, Dancehall, Hip-hop, danza Electro e Street Jazz.',
      'Dopo alcuni anni inizia a lavorare come ballerina per diversi artisti e progetti, tra cui: Hit Lokal Awards 2018, Pompis (clip “3615 DJ”), DayVinci (clip “Trafaican”), Mr Vegas (clip “So High Remix”), Cilla Tight (clip “Attrape-moi”), Bambi x Jahyanai (clip “Bag a Gayal”), tre date del tour europeo 2019 di Flavour, il cortometraggio dell’artista belga Baloji (“Define Beauty: Never Look at The Sun”) e la campagna pubblicitaria Nike x Footlocker Europe (estate 2020).',
      'Nel luglio 2021 torna a vivere in Italia. Tra i lavori più recenti: concerto live di Omah Lay a Roma (maggio 2022), on stage con Kamo Mphela per il Sonar Festival di Barcellona (giugno 2022), coreografa e performer per l’anteprima del film Wakanda Forever a Milano e on stage per Rema a Brescia (novembre 2022), on stage per Ruger a Roma (maggio 2023) e per 1Da Banton (maggio 2024).',
      'Durante i weekend tiene workshop di Amapiano in diverse città d’Italia. Lavora inoltre spesso anche come modella fotografica.',
    ],
    fr: [
      'Née à Crémone, en Italie, Vanessa Kouassi est danseuse et chorégraphe. Dès l’âge de 6 ans, elle s’amusait à danser et à apprendre toutes les chorégraphies des clips. À 16 ans, elle s’inscrit enfin dans une école de danse, où elle étudie le hip-hop, le modern et le jazz. Deux ans plus tard, elle continue en autodidacte, car les cours qu’elle voulait suivre (Street Jazz, Ladystyle et danse Electro) n’existaient pas dans sa ville.',
      'En 2012, elle s’installe en France, où elle se forme au Studio MRG et au LAX Studio à plusieurs styles : Afro, Dancehall, Hip-hop, danse Electro et Street Jazz.',
      'Quelques années plus tard, elle commence à travailler comme danseuse pour plusieurs artistes et projets, dont : les Hit Lokal Awards 2018, Pompis (clip « 3615 DJ »), DayVinci (clip « Trafaican »), Mr Vegas (clip « So High Remix »), Cilla Tight (clip « Attrape-moi »), Bambi x Jahyanai (clip « Bag a Gayal »), trois dates de la tournée européenne 2019 de Flavour, le court métrage de l’artiste belge Baloji (« Define Beauty: Never Look at The Sun ») et la campagne publicitaire Nike x Footlocker Europe (été 2020).',
      'En juillet 2021, elle revient vivre en Italie. Parmi ses projets les plus récents : le concert d’Omah Lay à Rome (mai 2022), la scène avec Kamo Mphela au Sonar Festival de Barcelone (juin 2022), la chorégraphie et la performance pour l’avant-première du film Wakanda Forever à Milan et la scène pour Rema à Brescia (novembre 2022), puis pour Ruger à Rome (mai 2023) et pour 1Da Banton (mai 2024).',
      'Le week-end, elle donne des ateliers d’Amapiano dans différentes villes d’Italie. Elle travaille aussi souvent comme modèle photo.',
    ],
    en: [
      'Born in Cremona, Italy, Vanessa Kouassi is a dancer and choreographer. From the age of 6 she had fun dancing and learning all the routines from music videos. At 16 she finally joined a dance school, where she studied hip-hop, modern and jazz. Two years later she carried on teaching herself, as the classes she wanted (Street Jazz, Ladystyle and Electro dance) were not available in her city.',
      'In 2012 she moved to France, where she trained at Studio MRG and LAX Studio in several styles: Afro, Dancehall, Hip-hop, Electro dance and Street Jazz.',
      'A few years later she began working as a dancer for various artists and projects, including: Hit Lokal Awards 2018, Pompis (“3615 DJ” video), DayVinci (“Trafaican” video), Mr Vegas (“So High Remix” video), Cilla Tight (“Attrape-moi” video), Bambi x Jahyanai (“Bag a Gayal” video), three dates of Flavour’s 2019 European tour, the short film by Belgian artist Baloji (“Define Beauty: Never Look at The Sun”) and the Nike x Footlocker Europe advertising campaign (summer 2020).',
      'In July 2021 she moved back to Italy. Recent work includes: Omah Lay’s live concert in Rome (May 2022), on stage with Kamo Mphela at Sonar Festival in Barcelona (June 2022), choreographer and performer for the premiere of the film Wakanda Forever in Milan and on stage for Rema in Brescia (November 2022), on stage for Ruger in Rome (May 2023) and for 1Da Banton (May 2024).',
      'At weekends she gives Amapiano workshops in different Italian cities. She also often works as a photo model.',
    ],
  },
}
