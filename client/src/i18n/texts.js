// Every text of the application, in Spanish, Basque and English.
export const TEXTS = {
  app: {
    title: {
      es: "HeroSearcher · Buscador y juego de cartas de héroes",
      eu: "HeroSearcher · Heroien bilatzailea eta karta-jokoa",
      en: "HeroSearcher · Hero search and card game",
    },
    loading: { es: "Cargando…", eu: "Kargatzen…", en: "Loading…" },
    tryAgain: { es: "Reintentar", eu: "Berriro saiatu", en: "Try again" },
  },
  navigation: {
    skipToContent: { es: "Saltar al contenido", eu: "Edukira joan", en: "Skip to content" },
    main: { es: "Principal", eu: "Nagusia", en: "Main" },
    menu: { es: "Menú", eu: "Menua", en: "Menu" },
    cards: { es: "Mis cartas", eu: "Nire kartak", en: "My cards" },
    play: { es: "Jugar", eu: "Jokatu", en: "Play" },
    history: { es: "Historial", eu: "Historia", en: "History" },
    search: { es: "Buscar", eu: "Bilatu", en: "Search" },
    favourites: { es: "Favoritos", eu: "Gogokoak", en: "Favourites" },
    about: { es: "Acerca de", eu: "Honi buruz", en: "About" },
    signIn: { es: "Entrar", eu: "Sartu", en: "Sign in" },
    signOut: { es: "Salir", eu: "Irten", en: "Sign out" },
    coins: { es: "{coins} monedas", eu: "{coins} txanpon", en: "{coins} coins" },
  },
  home: {
    badge: {
      es: "Cartas · Batallas · Coleccionismo",
      eu: "Kartak · Borrokak · Bildumak",
      en: "Cards · Battles · Collecting",
    },
    introduction: {
      es: "Busca entre 200 héroes y villanos de mitos, leyendas y clásicos, colecciona sus cartas y lucha contra equipos rivales para ganar monedas y mejorar tu mazo.",
      eu: "Bilatu mito, kondaira eta klasikoetako 200 heroi eta gaizkileren artean, bildu haien kartak eta borrokatu aurkari taldeen kontra, txanponak irabazteko eta zure sorta hobetzeko.",
      en: "Search 200 heroes and villains from myths, legends and classics, collect their cards and fight rival teams to win coins and improve your deck.",
    },
    playMatch: { es: "Jugar una partida", eu: "Partida bat jokatu", en: "Play a match" },
    seeCards: { es: "Ver mis cartas", eu: "Nire kartak ikusi", en: "See my cards" },
    start: { es: "Empezar a jugar", eu: "Hasi jokatzen", en: "Start playing" },
    learnMore: { es: "Saber más", eu: "Gehiago jakin", en: "Learn more" },
    featuresTitle: { es: "Qué puedes hacer", eu: "Zer egin dezakezun", en: "What you can do" },
    note: {
      es: "Proyecto de portfolio. Entra con un apodo y una contraseña que no uses en otro sitio, o como invitado: esas cuentas se borran a los 7 días. Los retratos están inventados: no son los de los personajes reales.",
      eu: "Portfolioko proiektua. Sartu ezizen batekin eta beste inon erabiltzen ez duzun pasahitz batekin, edo gonbidatu gisa: kontu horiek 7 egunera ezabatzen dira. Erretratuak asmatuak dira: ez dira benetako pertsonaienak.",
      en: "Portfolio project. Sign in with a nickname and a password you use nowhere else, or as a guest: those accounts are deleted after 7 days. The portraits are invented: they are not those of the real characters.",
    },
  },
  features: [
    {
      icon: "🔍",
      title: { es: "Buscador", eu: "Bilatzailea", en: "Search" },
      description: {
        es: "Encuentra un personaje por su nombre, descubre sus estadísticas y guárdalo en favoritos.",
        eu: "Aurkitu pertsonaia bat izenaren bidez, ezagutu haren estatistikak eta gorde gogokoetan.",
        en: "Find a character by name, discover their statistics and save them to your favourites.",
      },
    },
    {
      icon: "🃏",
      title: { es: "Tu mazo", eu: "Zure sorta", en: "Your deck" },
      description: {
        es: "Empiezas con 5 cartas al azar. Compra sobres y vende las que no quieras.",
        eu: "Ausazko 5 kartarekin hasten zara. Erosi sobreak eta saldu nahi ez dituzunak.",
        en: "You start with 5 random cards. Buy packs and sell the cards you do not want.",
      },
    },
    {
      icon: "⚔️",
      title: { es: "Partidas", eu: "Partidak", en: "Matches" },
      description: {
        es: "Las 5 cartas de tu mazo contra un rival de nivel parecido. Si ganas, +100 🪙; si pierdes, −50 🪙.",
        eu: "Zure sortako 5 kartak antzeko mailako aurkari baten kontra. Irabaziz gero, +100 🪙; galduz gero, −50 🪙.",
        en: "The 5 cards of your deck against a rival of a similar level. Win and get +100 🪙; lose and pay −50 🪙.",
      },
    },
    {
      icon: "📜",
      title: { es: "Historial", eu: "Historia", en: "History" },
      description: {
        es: "Cada combate queda guardado con el resultado de todas sus rondas.",
        eu: "Borroka bakoitza gordeta geratzen da, txanda guztien emaitzarekin.",
        en: "Every fight is saved with the result of all its rounds.",
      },
    },
  ],
  signIn: {
    signIn: { es: "Entrar", eu: "Sartu", en: "Sign in" },
    register: { es: "Crear cuenta", eu: "Sortu kontua", en: "Create account" },
    haveAccount: { es: "Ya tengo cuenta", eu: "Badut kontua", en: "I have an account" },
    newPlayer: { es: "Soy nuevo", eu: "Berria naiz", en: "I am new" },
    mode: { es: "Tipo de acceso", eu: "Sartzeko modua", en: "Type of access" },
    nickname: { es: "Apodo", eu: "Ezizena", en: "Nickname" },
    nicknameHint: {
      es: "De 3 a 20 letras sin acentos, números, guiones o guiones bajos.",
      eu: "3 eta 20 artean: azenturik gabeko letrak, zenbakiak, marratxoak edo azpimarrak.",
      en: "3 to 20 unaccented letters, numbers, hyphens or underscores.",
    },
    password: { es: "Contraseña", eu: "Pasahitza", en: "Password" },
    passwordHint: { es: "Mínimo 8 caracteres.", eu: "Gutxienez 8 karaktere.", en: "At least 8 characters." },
    wait: { es: "Un momento…", eu: "Une bat…", en: "One moment…" },
    or: { es: "o", eu: "edo", en: "or" },
    guest: { es: "Entrar como invitado", eu: "Sartu gonbidatu gisa", en: "Continue as a guest" },
    note: {
      es: "Es una demo: no uses una contraseña real. Solo se guarda su huella (bcrypt), para que puedas volver a tus cartas y monedas. Las cuentas de invitado se borran a los 7 días.",
      eu: "Demo bat da: ez erabili benetako pasahitzik. Haren hatz-marka (bcrypt) baino ez da gordetzen, zure karta eta txanponetara itzuli ahal izateko. Gonbidatuen kontuak 7 egunera ezabatzen dira.",
      en: "This is a demo: do not use a real password. Only its hash (bcrypt) is stored, so that you can come back to your cards and coins. Guest accounts are deleted after 7 days.",
    },
  },
  statistics: {
    intelligence: {
      name: { es: "Inteligencia", eu: "Adimena", en: "Intelligence" },
      short: { es: "INT", eu: "ADI", en: "INT" },
    },
    strength: {
      name: { es: "Fuerza", eu: "Indarra", en: "Strength" },
      short: { es: "FUE", eu: "IND", en: "STR" },
    },
    speed: {
      name: { es: "Velocidad", eu: "Abiadura", en: "Speed" },
      short: { es: "VEL", eu: "ABI", en: "SPD" },
    },
    durability: {
      name: { es: "Resistencia", eu: "Erresistentzia", en: "Durability" },
      short: { es: "RES", eu: "ERR", en: "DUR" },
    },
    power: {
      name: { es: "Poder", eu: "Boterea", en: "Power" },
      short: { es: "POD", eu: "BOT", en: "POW" },
    },
    combat: {
      name: { es: "Combate", eu: "Borroka", en: "Combat" },
      short: { es: "COM", eu: "BOR", en: "COM" },
    },
  },
  card: {
    average: {
      es: "Media de las estadísticas: {average}",
      eu: "Estatistiken batez bestekoa: {average}",
      en: "Average of the statistics: {average}",
    },
    totalPower: {
      es: "Suma de las 6 estadísticas, lo que cuenta en la batalla: {power}",
      eu: "6 estatistiken batura, borrokan balio duena: {power}",
      en: "Sum of the 6 statistics, what counts in battle: {power}",
    },
    inDeck: { es: "En el mazo", eu: "Sortan", en: "In deck" },
    score: { es: "Puntos: {score}", eu: "Puntuak: {score}", en: "Score: {score}" },
  },
  collection: {
    title: { es: "Mis cartas", eu: "Nire kartak", en: "My cards" },
    introduction: {
      es: "Elige las {size} cartas de tu mazo: con ellas jugarás las partidas.",
      eu: "Aukeratu zure sortako {size} kartak: haiekin jokatuko dituzu partidak.",
      en: "Choose the {size} cards of your deck: you will play your matches with them.",
    },
    buyPack: {
      es: "Comprar sobre · {price} 🪙",
      eu: "Erosi sobrea · {price} 🪙",
      en: "Buy a pack · {price} 🪙",
    },
    deckCount: { es: "Mazo: {count}/{size}", eu: "Sorta: {count}/{size}", en: "Deck: {count}/{size}" },
    deckReady: {
      es: "Mazo completo, ¡listo para jugar!",
      eu: "Sorta osatuta, jokatzeko prest!",
      en: "Deck complete, ready to play!",
    },
    deckIncomplete: {
      es: "Cartas que faltan: {missing}",
      eu: "Falta diren kartak: {missing}",
      en: "Cards missing: {missing}",
    },
    addToDeck: { es: "Añadir al mazo", eu: "Sortara gehitu", en: "Add to deck" },
    removeFromDeck: { es: "Quitar del mazo", eu: "Sortatik kendu", en: "Remove from deck" },
    deckFull: { es: "Mazo lleno", eu: "Sorta beteta", en: "Deck full" },
    sell: { es: "Vender · {price} 🪙", eu: "Saldu · {price} 🪙", en: "Sell · {price} 🪙" },
    sellAfterRemoving: {
      es: "Quítala del mazo para poder venderla",
      eu: "Kendu sortatik saldu ahal izateko",
      en: "Remove it from the deck to sell it",
    },
    tooFewToSell: {
      es: "Necesitas más de {size} cartas para vender",
      eu: "{size} karta baino gehiago behar dituzu saltzeko",
      en: "You need more than {size} cards to sell",
    },
    bought: {
      es: "¡Nueva carta: {name} (media {average})! Añádela al mazo si quieres jugar con ella.",
      eu: "Karta berria: {name} (batez bestekoa {average})! Gehitu sortara harekin jokatu nahi baduzu.",
      en: "New card: {name} (average {average})! Add it to your deck if you want to play with it.",
    },
    sold: {
      es: "Has vendido {name} por {price} 🪙.",
      eu: "{name} saldu duzu: {price} 🪙.",
      en: "You sold {name} for {price} 🪙.",
    },
  },
  play: {
    title: { es: "Partida", eu: "Partida", en: "Match" },
    introduction: {
      es: "Tu mazo contra un rival de nivel parecido. Si ganas, +100 🪙; si pierdes, −50 🪙 (nunca bajas de 0).",
      eu: "Zure sorta antzeko mailako aurkari baten kontra. Irabaziz gero, +100 🪙; galduz gero, −50 🪙 (inoiz ez zara 0tik jaisten).",
      en: "Your deck against a rival of a similar level. Win and get +100 🪙; lose and pay −50 🪙 (you never go below 0).",
    },
    start: { es: "Jugar partida", eu: "Partida jokatu", en: "Play match" },
    again: { es: "Jugar otra", eu: "Beste bat jokatu", en: "Play again" },
    fighting: { es: "Combatiendo…", eu: "Borrokan…", en: "Fighting…" },
    editDeck: { es: "Editar mazo", eu: "Sorta aldatu", en: "Edit deck" },
    yourDeck: { es: "Tu mazo", eu: "Zure sorta", en: "Your deck" },
    incompleteDeck: {
      es: "Para jugar necesitas {size} cartas en tu mazo y ahora tienes {count}.",
      eu: "Jokatzeko {size} karta behar dituzu sortan, eta orain {count} dituzu.",
      en: "You need {size} cards in your deck to play and you have {count}.",
    },
    victory: { es: "🏆 ¡Victoria!", eu: "🏆 Garaipena!", en: "🏆 Victory!" },
    defeat: { es: "💥 Derrota", eu: "💥 Porrota", en: "💥 Defeat" },
    rounds: { es: "Rondas", eu: "Txandak", en: "Rounds" },
    round: { es: "Ronda {number}", eu: "{number}. txanda", en: "Round {number}" },
  },
  history: {
    title: { es: "Historial de partidas", eu: "Partiden historia", en: "Match history" },
    wins: { es: "Victorias: {count}", eu: "Garaipenak: {count}", en: "Wins: {count}" },
    losses: { es: "Derrotas: {count}", eu: "Porrotak: {count}", en: "Losses: {count}" },
    win: { es: "Victoria", eu: "Garaipena", en: "Win" },
    loss: { es: "Derrota", eu: "Porrota", en: "Loss" },
    empty: {
      es: "Aún no has jugado ninguna partida.",
      eu: "Oraindik ez duzu partidarik jokatu.",
      en: "You have not played any matches yet.",
    },
    you: { es: "Tú", eu: "Zu", en: "You" },
    rival: { es: "Rival", eu: "Aurkaria", en: "Rival" },
    round: { es: "Ronda", eu: "Txanda", en: "Round" },
  },
  search: {
    title: {
      es: "Busca a tu personaje favorito",
      eu: "Bilatu zure pertsonaia gogokoena",
      en: "Search for your favourite character",
    },
    introduction: {
      es: "De Hércules a Sherlock Holmes: 200 héroes y villanos de mitos, leyendas y clásicos, con sus poderes.",
      eu: "Herkulesengandik Sherlock Holmesengana: mito, kondaira eta klasikoetako 200 heroi eta gaizkile, beren botereekin.",
      en: "From Hercules to Sherlock Holmes: 200 heroes and villains from myths, legends and classics, with their powers.",
    },
    name: { es: "Nombre del personaje", eu: "Pertsonaiaren izena", en: "Name of the character" },
    example: { es: "Por ejemplo, Basajaun", eu: "Adibidez, Basajaun", en: "For example, Basajaun" },
    submit: { es: "Buscar", eu: "Bilatu", en: "Search" },
    searching: { es: "Buscando…", eu: "Bilatzen…", en: "Searching…" },
    results: {
      es: "Resultados para «{name}»: {count}",
      eu: "«{name}» bilaketaren emaitzak: {count}",
      en: "Results for “{name}”: {count}",
    },
    featured: { es: "Destacados al azar", eu: "Ausaz aukeratuak", en: "Random picks" },
    shuffle: { es: "Mostrar otros", eu: "Beste batzuk erakutsi", en: "Show others" },
    addFavourite: { es: "☆ Añadir a favoritos", eu: "☆ Gogokoetara gehitu", en: "☆ Add to favourites" },
    isFavourite: { es: "★ En favoritos", eu: "★ Gogokoetan", en: "★ In favourites" },
  },
  favourites: {
    title: { es: "Favoritos", eu: "Gogokoak", en: "Favourites" },
    remove: { es: "Quitar", eu: "Kendu", en: "Remove" },
    empty: {
      es: "Todavía no tienes favoritos. Busca personajes y guarda los que más te gusten.",
      eu: "Oraindik ez duzu gogokorik. Bilatu pertsonaiak eta gorde gustukoenak.",
      en: "You have no favourites yet. Search for characters and save the ones you like best.",
    },
  },
  about: {
    title: { es: "Acerca de HeroSearcher", eu: "HeroSearcher-i buruz", en: "About HeroSearcher" },
    description: {
      es: "HeroSearcher es un buscador de héroes y, además, un pequeño juego de cartas. Busca personajes de la mitología, las leyendas y los libros clásicos, guárdalos como favoritos, colecciona sus cartas y juega partidas para ganar monedas y mejorar tu mazo.",
      eu: "HeroSearcher heroien bilatzailea da eta, gainera, karta-joko txiki bat. Bilatu mitologiako, kondairetako eta liburu klasikoetako pertsonaiak, gorde gogokoetan, bildu haien kartak eta jokatu partidak, txanponak irabazteko eta zure sorta hobetzeko.",
      en: "HeroSearcher is a hero search and also a small card game. Search for characters from myths, legends and classic books, save them as favourites, collect their cards and play matches to win coins and improve your deck.",
    },
    technology: {
      es: "Está hecho con React, Express y SQLite. Todos los personajes son de dominio público; sus poderes y retratos están inventados para el juego.",
      eu: "React, Express eta SQLite erabiliz eginda dago. Pertsonaia guztiak jabari publikokoak dira; haien botereak eta erretratuak jokorako asmatu dira.",
      en: "It is made with React, Express and SQLite. All the characters belong to the public domain; their powers and portraits are invented for the game.",
    },
    battleTitle: {
      es: "Cómo se decide una batalla",
      eu: "Nola erabakitzen den borroka",
      en: "How a battle is decided",
    },
    battle: {
      es: "Las cartas se enfrentan una a una, de la mejor a la peor. En cada ronda gana la que suma más puntos en sus 6 estadísticas, con hasta un 15 % de suerte a favor o en contra. Vence quien gana más rondas.",
      eu: "Kartak banan-banan borrokatzen dira, onenetik txarrenera. Txanda bakoitzean 6 estatistiketan puntu gehien batzen dituenak irabazten du, % 15erainoko zortearekin alde edo kontra. Txanda gehien irabazten dituena da garailea.",
      en: "The cards fight one by one, from best to worst. Each round is won by the card with more points in its 6 statistics, with up to 15% of luck for or against it. Whoever wins more rounds wins the match.",
    },
    contactTitle: { es: "Contacto", eu: "Harremanetarako", en: "Contact" },
    github: { es: "Perfil de GitHub", eu: "GitHub profila", en: "GitHub profile" },
    linkedin: { es: "Perfil de LinkedIn", eu: "LinkedIn profila", en: "LinkedIn profile" },
  },
  notFound: {
    title: { es: "Esta página no existe", eu: "Orri hau ez da existitzen", en: "This page does not exist" },
    goHome: { es: "Volver al inicio", eu: "Itzuli hasierara", en: "Back to the home page" },
  },
  // Codes that the API answers with, and the two of the client: offline and unexpected.
  errors: {
    offline: {
      es: "No se puede conectar con el servidor. Comprueba tu conexión.",
      eu: "Ezin da zerbitzariarekin konektatu. Egiaztatu zure konexioa.",
      en: "Could not reach the server. Check your connection.",
    },
    unexpected: {
      es: "Algo ha fallado. Inténtalo de nuevo.",
      eu: "Zerbaitek huts egin du. Saiatu berriro.",
      en: "Something went wrong. Please try again.",
    },
    tooManyRequests: {
      es: "Demasiados intentos seguidos. Espera un minuto.",
      eu: "Saiakera gehiegi jarraian. Itxaron minutu bat.",
      en: "Too many attempts in a row. Wait a minute.",
    },
    sessionExpired: {
      es: "Tu sesión ha terminado. Vuelve a entrar.",
      eu: "Zure saioa amaitu da. Sartu berriro.",
      en: "Your session has ended. Please sign in again.",
    },
    wrongPassword: {
      es: "El apodo o la contraseña no son correctos.",
      eu: "Ezizena edo pasahitza ez da zuzena.",
      en: "The nickname or the password is not correct.",
    },
    invalidNickname: {
      es: "El apodo debe tener de 3 a 20 letras sin acentos, números, guiones o guiones bajos.",
      eu: "Ezizenak 3 eta 20 karaktere artean izan behar ditu: azenturik gabeko letrak, zenbakiak, marratxoak edo azpimarrak.",
      en: "The nickname must have 3 to 20 unaccented letters, numbers, hyphens or underscores.",
    },
    shortPassword: {
      es: "La contraseña debe tener al menos {min} caracteres.",
      eu: "Pasahitzak gutxienez {min} karaktere izan behar ditu.",
      en: "The password must have at least {min} characters.",
    },
    longPassword: {
      es: "La contraseña es demasiado larga.",
      eu: "Pasahitza luzeegia da.",
      en: "The password is too long.",
    },
    nicknameTaken: {
      es: "Ese apodo ya está en uso. Elige otro.",
      eu: "Ezizen hori hartuta dago. Aukeratu beste bat.",
      en: "That nickname is taken. Choose another one.",
    },
    notEnoughCoins: {
      es: "No tienes suficientes monedas: un sobre cuesta {price} 🪙.",
      eu: "Ez duzu txanpon nahikorik: sobre batek {price} 🪙 balio du.",
      en: "You do not have enough coins: a pack costs {price} 🪙.",
    },
    notYourCard: {
      es: "Esa carta ya no es tuya.",
      eu: "Karta hori jada ez da zurea.",
      en: "That card is no longer yours.",
    },
    cardInDeck: {
      es: "Esa carta está en tu mazo: quítala antes de venderla.",
      eu: "Karta hori zure sortan dago: kendu saldu aurretik.",
      en: "That card is in your deck: remove it before selling it.",
    },
    tooFewCards: {
      es: "No puedes quedarte con menos de {size} cartas.",
      eu: "Ezin zara {size} karta baino gutxiagorekin geratu.",
      en: "You cannot keep fewer than {size} cards.",
    },
    deckFull: {
      es: "El mazo tiene como máximo {size} cartas.",
      eu: "Sortak gehienez {size} karta ditu.",
      en: "A deck has at most {size} cards.",
    },
    incompleteDeck: {
      es: "Elige {size} cartas para tu mazo antes de jugar.",
      eu: "Aukeratu {size} karta zure sortarako jokatu aurretik.",
      en: "Choose {size} cards for your deck before playing.",
    },
    unknownHero: {
      es: "Ese personaje no está en el catálogo.",
      eu: "Pertsonaia hori ez dago katalogoan.",
      en: "That character is not in the catalogue.",
    },
  },
};

export function describeError(error, translate) {
  return translate(TEXTS.errors[error.code] ?? TEXTS.errors.unexpected, error.details);
}
