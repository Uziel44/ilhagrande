/* ==========================================================================
   GUIA ILHA GRANDE AVENTURA
   Traducciones (EN / PT / ES). Se carga antes de main.js.

   CÓMO FUNCIONA
   El inglés (idioma principal) vive en el propio HTML: sirve de respaldo sin JS
   y para los buscadores. Al cargar se guarda una copia de cada texto marcado y
   es lo que se restaura al volver a "en". Aquí abajo están el portugués y el español.
     data-i18n="clave"                    → reemplaza el contenido del elemento
     data-i18n-attr="atributo:clave;..."  → reemplaza atributos (alt, aria-label, content)
     data-wa-key="clave"                  → reescribe el mensaje (?text=) de un enlace wa.me

   Para agregar otro idioma: súmalo a LANGS, crea su diccionario en DICT
   y agrega un botón [data-lang] en el header.
   ========================================================================== */

(function () {
  "use strict";

  const LANGS = ["en", "pt", "es"];
  const DEFAULT = "en";
  const STORAGE_KEY = "lang";

  const DICT = {
    // Textos que genera el JS (en el HTML ya están en inglés)
    en: {
      "menu.open": "Open menu",
      "menu.close": "Close menu"
    },
    pt: {
      "menu.open": "Abrir menu",
      "menu.close": "Fechar menu",
      "meta.title": "Guia Ilha Grande Aventura | Passeios de canoa havaiana e trekking",
      "meta.description": "Passeios de canoa havaiana e trekking em pequenos grupos em Ilha Grande, Brasil. Remadas noturnas com bioluminescência, passeios ao amanhecer e subidas guiadas ao Pico do Papagaio.",
      "meta.ogtitle": "Guia Ilha Grande Aventura",
      "meta.ogdesc": "Remadas noturnas com bioluminescência, passeios de canoa ao amanhecer e trilhas guiadas em Ilha Grande, Brasil.",
      "skip": "Ir para o conteúdo",
      "nav.about": "Sobre nós",
      "nav.book": "Reservar passeio",
      "aria.menu": "Abrir menu",
      "aria.hero": "Água bioluminescente ao redor de uma canoa havaiana à noite em Ilha Grande",
      "hero.l1": "Canoa havaiana,",
      "hero.l2": "bioluminescência e",
      "hero.l3": "trekking em Ilha Grande.",
      "hero.text": "Passeios ao amanhecer, tour noturno de bioluminescência e trekking guiado ao Pico do Papagaio.",
      "hero.cta1": "Reserve pelo WhatsApp",
      "hero.cta2": "Ver os passeios",
      "aria.scroll": "Rolar para o conteúdo",
      "alt.franco": "Franco Raffaeli, guia local em Ilha Grande",
      "about.h": "Olá, eu sou o Franco Raffaeli",
      "about.lead": "Nasci em Buenos Aires, Argentina, e cresci em Mar del Plata.",
      "about.p": "Aos 21 anos deixei uma vida estável — salário fixo, tudo em ordem — para me reencontrar comigo mesmo. Isso me custou amigos, família e a zona de conforto.<br><br>Morei em Florianópolis, a “Ilha da Magia”, onde consegui a residência permanente, conheci gente incrível, fiz trilhas, surfei e fui voluntário em um hostel. Depois de um ano senti que precisava continuar viajando, e foi assim que cheguei em Ilha Grande em 14 de dezembro de 2014, achando que seria só uma parada. A ilha me conquistou.<br><br>Comecei vendendo passeios de barco, mas descobri minha verdadeira paixão nas trilhas: eu compartilhava de graça o que sabia sobre a Mata Atlântica, até me formar profissionalmente com os guarda-parques locais. Meses depois eu já guiava a subida noturna ao Pico do Papagaio.<br><br>Em 2022 viajei para a Europa para seguir vivendo experiências e colhendo ideias para oferecer um serviço melhor, e em março de 2025 voltei para a ilha.<br><br>Até hoje continuo guiando a Trilha T13 do Pico do Papagaio e já são mais de 600 amanheceres.",
      "about.t1": "Nenhuma experiência necessária",
      "about.t2": "Seis pessoas por grupo, um guia",
      "about.t3": "Equipamento de segurança incluído",
      "about.t4": "Fotos e vídeos do seu passeio",
      "split.h": "Nossos dois tipos de passeio",
      "alt.split1": "Canoa havaiana no mar ao amanhecer",
      "split.k1": "No mar",
      "split.title1": "Canoa havaiana",
      "split.t1": "Passeios de canoa havaiana: bioluminescência, remadas ao amanhecer e ao entardecer.",
      "split.c1": "Três passeios",
      "alt.split2": "Trilheiros em uma trilha na floresta de Ilha Grande",
      "split.k2": "Na montanha",
      "split.title2": "Trilha Pico do Papagaio",
      "split.t2": "Caminhada noturna, subidas ao amanhecer.",
      "split.c2": "Uma trilha",
      "glow.k": "Não é necessário ter experiência para participar",
      "glow.h": "Tour de bioluminescência em canoa havaiana",
      "glow.lead": "Capacidade: até 6 pessoas + 1 instrutor experiente em navegação e segurança.",
      "glow.note": "Os horários podem variar de acordo com as fases da lua e as condições sazonais.",
      "glow.more": "Quero saber mais sobre bioluminescência...",
      "glow.dlg.h": "O que é a bioluminescência?",
      "glow.dlg.p1": "É a luz produzida por seres vivos. No mar, ela é gerada principalmente por microrganismos do plâncton (os dinoflagelados) por meio de uma reação química dentro do corpo deles: uma molécula chamada luciferina reage com o oxigênio e uma enzima, a luciferase, e libera energia em forma de luz azul.",
      "glow.dlg.p2": "Como funciona? Esses organismos brilham quando a água se mexe: uma remada, uma mão, uma onda. O movimento os estimula e eles acendem um clarão breve. É um mecanismo de defesa: a luz surpreende pequenos predadores ou denuncia quem os ataca. Por isso, quando remamos, cada braçada deixa um rastro luminoso.",
      "glow.dlg.p3": "O quanto se vê depende da natureza: noites mais escuras (com pouca lua), mar calmo e a quantidade de plâncton na água mudam conforme a época do ano e as condições do mar. Por isso ajustamos os horários à lua e à estação.",
      "glow.dlg.close": "Fechar",
      "f.dur": "Duração",
      "f.dur.v": "Aproximadamente 2 horas",
      "f.dep": "Saída",
      "f.dep.v": "A partir das 19h, horário a combinar",
      "f.grp": "Tamanho do grupo",
      "f.grp.v": "Até 6 pessoas + 1 instrutor",
      "f.price": "Preço",
      "f.price.v": "R$180 por pessoa",
      "glow.cta": "Ver noites disponíveis",
      "g.meet.h": "Ponto de encontro",
      "g.meet.map": "Ver no mapa",
      "g.bring.h": "O que levar",
      "g.b1": "Garrafinha de água",
      "g.b2": "Corta-vento",
      "g.b3": "Roupa de banho",
      "g.b4": "Toalha",
      "g.inc.h": "O que está incluído",
      "g.i1": "Máscara de snorkel",
      "g.i2": "Colete salva-vidas",
      "g.i3": "Aula de remada",
      "g.i4": "Fotos e vídeos",
      "g.i5": "Bolsa impermeável (water bag)",
      "g.pay.h": "Formas de pagamento",
      "g.p1": "Dinheiro em espécie",
      "g.p2": "PIX",
      "g.p3": "Cartão (com taxa adicional)",
      "tours.h": "Amanhecer em canoa havaiana",
      "tours.t": "Mesma canoa, mesmo grupo pequeno, outra luz.",
      "alt.sunrise": "Nascer do sol visto de uma canoa havaiana em Ilha Grande",
      "sr.h": "Remada ao amanhecer em Ilha Grande",
      "sr.t": "Saímos de madrugada e remamos até a Ilha dos Pássaros; durante o trajeto apreciamos as primeiras cores do dia, até o nascer do sol. Vocês terão a oportunidade de fazer snorkel nos corais, tomar um café e fazer fotografia e vídeo.",
      "sr.m1": "<span>Saída</span> 4h até 6h30 (conforme a estação do ano)",
      "sr.m2": "<span>Grupo</span> Até 6 pessoas + 1 instrutor",
      "sr.m3": "<span>Preço</span> R$180 por pessoa",
      "sr.m4": "Ponto de encontro",
      "sr.m5": "<span>O que levar</span> Garrafinha de água, corta-vento, roupa de banho, toalha, protetor solar, óculos de sol",
      "sr.m6": "<span>Incluído</span> Máscara de snorkel, colete salva-vidas, aula de remada, fotos e vídeos, mochila impermeável (water bag)",
      "sr.m7": "<span>Pagamento</span> Dinheiro, PIX, cartão (com taxa)",
      "sr.cta": "Reservar pelo WhatsApp",
      "trek.lead": "Nível: difícil / muito difícil. Não tente se testar nesta trilha.",
      "trek.p": "Fotos e vídeos de alta qualidade são entregues a cada participante.",
      "trek.h": "Pico do Papagaio · Trekking noturno",
      "tk.dep": "Saída",
      "tk.dep.v": "00h30, nascer do sol às 4h55",
      "tk.arr": "Chegada",
      "tk.arr.v": "8h25, Vila do Abraão",
      "tk.meet": "Ponto de encontro",
      "tk.meet.v": "Em frente à Yes Pousada / Bugio Hostel",
      "tk.dist": "Distância",
      "tk.dist.v": "14 km no total",
      "tk.dur": "Duração",
      "tk.dur.v": "3 horas de subida, 2 horas no topo e 3 horas de descida",
      "tk.price": "Preço",
      "tk.price.v": "R$300",
      "tk.pay": "Pagamento",
      "tk.pay.v": "PIX, transferência bancária ou cartão",
      "tk.off.h": "O que oferecemos",
      "tk.o1": "Guia credenciado pelo INEA-PEIG",
      "tk.o2": "Suporte técnico e acompanhamento durante a atividade",
      "tk.o3": "Primeiros socorros (kit compartilhado)",
      "tk.o4": "Lanternas de cabeça profissionais",
      "tk.o5": "Bastão de trekking",
      "tk.bring.h": "O que cada participante deve levar",
      "tk.b1": "Mochila de trekking",
      "tk.key": "Importante: calçado de trekking e roupa confortável",
      "tk.b2": "Lanche leve (barras de cereal, chocolate, biscoitos salgados e frutas, como banana ou maçã)",
      "tk.b3": "1,5 litro de água e Gatorade (opcional)",
      "tk.b4": "Calçado adequado para trekking (botas ou tênis de trilha)",
      "tk.b5": "Calça de trekking/legging ou bermuda",
      "tk.b6": "Camiseta extra para trocar por causa do suor",
      "tk.b7": "Jaqueta corta-vento/impermeável",
      "tk.b8": "Saco plástico para recolher seu lixo",
      "tk.imp.h": "Importante",
      "tk.imp": "Não use fragrâncias doces, apenas desodorantes secos, por causa de abelhas e vespas.",
      "tk.book": "Para fazer sua reserva você precisa preencher o formulário de saúde e fazer um pagamento antecipado de 50%.",
      "trek.cta": "Pergunte sobre a trilha",
      "alt.trek": "Vista panorâmica do Pico do Papagaio sobre Ilha Grande",
      "info.h": "Perguntas frequentes",
      "vac.h": "Vacina contra a febre amarela",
      "vac.text": "Importante: se você vem ao Brasil, tome a vacina contra a febre amarela.",
      "info.p": "Tudo o que as pessoas costumam perguntar antes de reservar.",
      "a1.h": "O que está incluído",
      "a1.1": "Máscara de snorkel",
      "a1.2": "Colete salva-vidas",
      "a1.3": "Aula de remo antes de sair",
      "a1.4": "Fotos e vídeos do passeio",
      "a1.5": "Bolsa estanque para seus pertences",
      "a2.h": "O que levar",
      "a2.1": "Uma garrafinha de água, um corta-vento, roupa de banho e toalha.",
      "a2.2": "Para a remada ao amanhecer, leve também protetor solar.",
      "a3.h": "Onde nos encontramos",
      "a3.1": "Base Karamuru (Mámbembe Hostel), Vila do Abraão, Ilha Grande.",
      "a3.2": "Abrir o ponto de encontro no Google Maps",
      "a4.h": "Como pagar",
      "a4.1": "Dinheiro, Pix ou cartão com uma pequena taxa.",
      "a4.2": "Para reservar paga-se 50%, seja um mês, uma semana ou 3 dias antes. É importante reservar com antecedência.",
      "a4.3": "Consulte datas e valores: eles podem mudar em períodos de alta demanda.",
      "a5.h": "Preciso de experiência?",
      "a5.1": "Não. Nenhum dos passeios exige experiência prévia.",
      "a5.2": "Todo passeio de canoa começa com uma aula de remo, e o guia fica com o grupo o tempo todo.",
      "gal.h": "Na ilha",
      "alt.g1": "Grupo de canoa na água",
      "alt.g2": "Trilha na floresta de Ilha Grande",
      "alt.g3": "Snorkel sobre o coral",
      "alt.g4": "Vista do topo",
      "alt.g5": "Pôr do sol visto da canoa",
      "alt.g6": "Praia em Ilha Grande",
      "trust.h": "Avaliações",
      "trust.p": "Avaliações e fotos do dia a dia dos passeios.",
      "cta.h": "Pronto quando você estiver",
      "cta.t": "Envie uma mensagem e encontraremos o dia, a maré e a lua certos para o seu passeio.",
      "cta.b": "Fale conosco no WhatsApp",
      "foot.blurb": "Passeios de canoa e montanha em Ilha Grande, Angra dos Reis, Brasil.",
      "foot.tours": "Passeios",
      "foot.l1": "Bioluminescência",
      "foot.l2": "Amanhecer e entardecer",
      "foot.l4": "Informações práticas",
      "foot.touch": "Contato",
      "foot.addr": "Vila do Abraão, Ilha Grande<br>Rio de Janeiro, Brasil",
      "foot.site": "Site por Plexiweb Development",
      "aria.wa": "Fale conosco no WhatsApp",
      "wa.book": "Olá Franco, estive vendo o site...",
      "wa.glow": "Olá, vi o passeio de canoa com bioluminescência no site e tenho interesse.",
      "wa.sunrise": "Olá, vi o passeio de canoa ao amanhecer no site e tenho interesse.",
      "wa.trek": "Olá, vi a trilha do Pico do Papagaio no site e tenho interesse.",
      "aria.lang": "Idioma"
    },
    es: {
      "meta.title": "Guia Ilha Grande Aventura | Excursiones en canoa hawaiana y trekking",
      "meta.description": "Excursiones en canoa hawaiana y trekking en grupos pequeños en Ilha Grande, Brasil. Remadas nocturnas con bioluminiscencia, excursiones al amanecer y subidas guiadas al Pico do Papagaio.",
      "meta.ogtitle": "Guia Ilha Grande Aventura",
      "meta.ogdesc": "Remadas nocturnas con bioluminiscencia, excursiones en canoa al amanecer y treks guiados en Ilha Grande, Brasil.",
      "skip": "Saltar al contenido",
      "nav.about": "Sobre nosotros",
      "nav.book": "Reservar excursión",
      "aria.menu": "Abrir menú",
      "aria.hero": "Agua bioluminiscente alrededor de una canoa hawaiana de noche en Ilha Grande",
      "hero.l1": "Canoa hawaiana,",
      "hero.l2": "bioluminiscencia y",
      "hero.l3": "trekking en Ilha Grande.",
      "hero.text": "Excursiones al amanecer, tour nocturno de bioluminiscencia y trekking guiado al Pico do Papagaio.",
      "hero.cta1": "Reserva por WhatsApp",
      "hero.cta2": "Ver las excursiones",
      "aria.scroll": "Ir al contenido",
      "alt.franco": "Franco Raffaeli, guía local en Ilha Grande",
      "about.h": "Hola, soy Franco Raffaeli",
      "about.lead": "Nací en Buenos Aires, Argentina, y crecí en Mar del Plata.",
      "about.p": "A los 21 años dejé una vida estable, con sueldo fijo y todo ordenado, para reencontrarme conmigo mismo. Me costó amigos, familia y la zona de confort.<br><br>Viví en Florianópolis, la Ilha da Magia, donde obtuve la residencia permanente, conocí gente increíble, caminé, surfeé y fui voluntario en un hostel. Después de un año sentí que debía seguir viajando, y así llegué a Ilha Grande el 14 de diciembre de 2014, pensando que sería solo una parada. La isla me conquistó.<br><br>Empecé vendiendo paseos en barco, pero descubrí mi verdadera pasión en los senderos: compartía gratis lo que sabía de la Mata Atlântica, hasta que me formé profesionalmente con los guardaparques locales. Meses después ya guiaba la subida nocturna al Pico do Papagaio.<br><br>En 2022 viajé a Europa para sumar experiencias e ideas y poder brindar un mejor servicio. En marzo de 2025 volví a la isla.<br><br>Hoy sigo guiando la Trilha T13 del Pico do Papagaio y llevo más de 600 amaneceres.",
      "about.t1": "No se necesita experiencia",
      "about.t2": "Seis personas por grupo, un guía",
      "about.t3": "Equipo de seguridad incluido",
      "about.t4": "Fotos y videos de tu excursión",
      "split.h": "Nuestros dos tipos de excursión",
      "alt.split1": "Canoa hawaiana en el mar al amanecer",
      "split.k1": "En el mar",
      "split.title1": "Canoa hawaiana",
      "split.t1": "Bioluminiscencia y remadas al amanecer y al atardecer.",
      "split.c1": "Tres excursiones",
      "alt.split2": "Senderistas en un sendero del bosque de Ilha Grande",
      "split.k2": "En la montaña",
      "split.title2": "Trilha Pico do Papagaio",
      "split.t2": "Caminata nocturna, subidas al amanecer.",
      "split.c2": "Una ruta",
      "glow.k": "No se necesita experiencia para participar",
      "glow.h": "Tour de bioluminiscencia en canoa hawaiana",
      "glow.lead": "Capacidad: hasta 6 personas + 1 instructor con experiencia en navegación y seguridad.",
      "glow.note": "Los horarios pueden variar según las fases de la luna y las condiciones de temporada.",
      "glow.more": "Quiero saber más sobre bioluminiscencia...",
      "glow.dlg.h": "¿Qué es la bioluminiscencia?",
      "glow.dlg.p1": "Es la luz que producen los seres vivos. En el mar, la generan sobre todo microorganismos del plancton (los dinoflagelados) mediante una reacción química dentro de su cuerpo: una molécula llamada luciferina reacciona con oxígeno y una enzima, la luciferasa, y libera energía en forma de luz azul.",
      "glow.dlg.p2": "¿Cómo funciona? Estos organismos brillan cuando el agua se mueve: una remada, una mano, una ola. El movimiento los estimula y encienden un destello breve. Es un mecanismo de defensa: la luz sorprende a depredadores pequeños o delata al que los ataca. Por eso, cuando remamos, cada brazada deja una estela luminosa.",
      "glow.dlg.p3": "Cuánto se ve depende de la naturaleza: las noches más oscuras (con poca luna), el mar calmo y la cantidad de plancton en el agua cambian según la época del año y las condiciones del mar. Por eso ajustamos los horarios a la luna y a la temporada.",
      "glow.dlg.close": "Cerrar",
      "f.dur": "Duración",
      "f.dur.v": "Aproximadamente 2 horas",
      "f.dep": "Salida",
      "f.dep.v": "A partir de las 19:00, horario a combinar",
      "f.grp": "Tamaño del grupo",
      "f.grp.v": "Hasta 6 personas + 1 instructor",
      "f.price": "Precio",
      "f.price.v": "R$180 por persona",
      "glow.cta": "Ver noches disponibles",
      "g.meet.h": "Punto de encuentro",
      "g.meet.map": "Ver en el mapa",
      "g.bring.h": "Qué llevar",
      "g.b1": "Botella de agua",
      "g.b2": "Cortavientos",
      "g.b3": "Ropa de baño",
      "g.b4": "Toalla",
      "g.inc.h": "Qué incluye",
      "g.i1": "Máscara de snorkel",
      "g.i2": "Chaleco salvavidas",
      "g.i3": "Clase de remo",
      "g.i4": "Fotos y videos",
      "g.i5": "Bolsa impermeable (water bag)",
      "g.pay.h": "Formas de pago",
      "g.p1": "Efectivo",
      "g.p2": "PIX",
      "g.p3": "Tarjeta (con recargo)",
      "tours.h": "Amanecer en canoa hawaiana",
      "tours.t": "La misma canoa, el mismo grupo pequeño, otra luz.",
      "alt.sunrise": "Amanecer desde una canoa hawaiana en Ilha Grande",
      "sr.h": "Remada al amanecer en Ilha Grande",
      "sr.t": "Salimos de madrugada y remamos hasta la Ilha dos Pássaros. En el camino vemos los primeros colores del día, hasta que sale el sol. Podrás hacer snorkel entre corales, tomar un café y sacar fotos y videos.",
      "sr.m1": "<span>Salida</span> 4:00 hasta 6:30 (según la estación del año)",
      "sr.m2": "<span>Grupo</span> Hasta 6 personas + 1 instructor",
      "sr.m3": "<span>Precio</span> R$180 por persona",
      "sr.m4": "Punto de encuentro",
      "sr.m5": "<span>Qué llevar</span> Botella de agua, cortavientos, ropa de baño, toalla, protector solar, gafas de sol",
      "sr.m6": "<span>Incluye</span> Máscara de snorkel, chaleco salvavidas, clase de remo, fotos y videos, mochila impermeable (water bag)",
      "sr.m7": "<span>Pago</span> Efectivo, PIX, tarjeta (con recargo)",
      "sr.cta": "Reservar por WhatsApp",
      "trek.lead": "Nivel: difícil / muy difícil. No uses esta caminata para ponerte a prueba.",
      "trek.p": "Cada participante recibe fotos y videos de alta calidad.",
      "trek.h": "Pico do Papagaio · Trekking nocturno",
      "tk.dep": "Salida",
      "tk.dep.v": "00:30, amanecer a las 4:55",
      "tk.arr": "Llegada",
      "tk.arr.v": "08:25, Vila do Abraão",
      "tk.meet": "Punto de encuentro",
      "tk.meet.v": "Frente a Yes Pousada / Bugio Hostel",
      "tk.dist": "Distancia",
      "tk.dist.v": "14 km en total",
      "tk.dur": "Duración",
      "tk.dur.v": "3 horas de subida, 2 horas en la cima y 3 horas de descenso",
      "tk.price": "Precio",
      "tk.price.v": "R$300",
      "tk.pay": "Pago",
      "tk.pay.v": "PIX, transferencia bancaria o tarjeta",
      "tk.off.h": "Qué ofrecemos",
      "tk.o1": "Guía acreditado por el INEA-PEIG",
      "tk.o2": "Soporte técnico y acompañamiento durante la actividad",
      "tk.o3": "Primeros auxilios (kit compartido)",
      "tk.o4": "Linternas de cabeza profesionales",
      "tk.o5": "Bastón de trekking",
      "tk.bring.h": "Qué debe llevar cada participante",
      "tk.b1": "Mochila para trekking",
      "tk.key": "Importante: zapatillas de trekking y ropa cómoda",
      "tk.b2": "Snack ligero (barras de cereal, chocolate, galletas saladas y frutas, como plátano o manzana)",
      "tk.b3": "1,5 litros de agua y Gatorade (opcional)",
      "tk.b4": "Calzado adecuado para trekking (botas o zapatillas de hiking)",
      "tk.b5": "Pantalones de trekking/leggings o shorts",
      "tk.b6": "Camiseta extra para cambiarse por la transpiración",
      "tk.b7": "Chaqueta cortavientos/impermeable",
      "tk.b8": "Bolsa de plástico para recoger tu basura",
      "tk.imp.h": "Importante",
      "tk.imp": "Por las abejas y avispas, no uses fragancias dulces; solo desodorante seco.",
      "tk.book": "Para reservar, completa el formulario de salud y paga el 50% por adelantado.",
      "trek.cta": "Consulta por el trekking",
      "alt.trek": "Vista panorámica del Pico do Papagaio sobre Ilha Grande",
      "info.h": "Preguntas frecuentes",
      "vac.h": "Vacuna contra la fiebre amarilla",
      "vac.text": "Importante: si vienes a Brasil, vacúnate contra la fiebre amarilla.",
      "info.p": "Lo que la gente suele preguntar antes de reservar.",
      "a1.h": "Qué está incluido",
      "a1.1": "Máscara de snorkel",
      "a1.2": "Chaleco salvavidas",
      "a1.3": "Clase de remo antes de salir",
      "a1.4": "Fotos y videos de la excursión",
      "a1.5": "Bolsa estanca para tus cosas",
      "a2.h": "Qué llevar",
      "a2.1": "Una botella de agua, un cortavientos, traje de baño y toalla.",
      "a2.2": "Para la remada al amanecer, lleva también protector solar.",
      "a3.h": "Dónde nos encontramos",
      "a3.1": "Base Karamuru (Mámbembe Hostel), Vila do Abraão, Ilha Grande.",
      "a3.2": "Abrir el punto de encuentro en Google Maps",
      "a4.h": "Cómo pagar",
      "a4.1": "Efectivo, Pix o tarjeta con una pequeña comisión.",
      "a4.2": "Para reservar se paga el 50%, ya sea un mes, una semana o 3 días antes. Es importante reservar con anticipación.",
      "a4.3": "Consulta fechas y valores: pueden cambiar en fechas de alta demanda.",
      "a5.h": "¿Necesito experiencia?",
      "a5.1": "No. Ninguna de las excursiones requiere experiencia previa.",
      "a5.2": "Toda excursión en canoa empieza con una clase de remo, y el guía está con el grupo todo el tiempo.",
      "gal.h": "En la isla",
      "alt.g1": "Grupo en canoa en el agua",
      "alt.g2": "Sendero del bosque en Ilha Grande",
      "alt.g3": "Snorkel sobre el coral",
      "alt.g4": "Vista desde la cima",
      "alt.g5": "Atardecer desde la canoa",
      "alt.g6": "Playa en Ilha Grande",
      "trust.h": "Reviews",
      "trust.p": "Reseñas y fotos del día a día de las excursiones.",
      "cta.h": "Listos cuando tú lo estés",
      "cta.t": "Envía un mensaje y elegimos el día según la marea y la luna.",
      "cta.b": "Escríbenos por WhatsApp",
      "foot.blurb": "Excursiones en canoa y montaña en Ilha Grande, Angra dos Reis, Brasil.",
      "foot.tours": "Excursiones",
      "foot.l1": "Bioluminiscencia",
      "foot.l2": "Amanecer y atardecer",
      "foot.l4": "Información práctica",
      "foot.touch": "Contacto",
      "foot.addr": "Vila do Abraão, Ilha Grande<br>Rio de Janeiro, Brasil",
      "foot.site": "Sitio por Plexiweb Development",
      "aria.wa": "Escríbenos por WhatsApp",
      "aria.lang": "Idioma",
      "wa.book": "Hola Franco, estuve viendo la web...",
      "wa.glow": "Hola, vi el tour de canoa con bioluminiscencia en la web y me interesa.",
      "wa.sunrise": "Hola, vi el tour de canoa al amanecer en la web y me interesa.",
      "wa.trek": "Hola, vi el trekking al Pico do Papagaio en la web y me interesa.",
      "menu.open": "Abrir menú",
      "menu.close": "Cerrar menú"
    }
  };

  const $$ = function (sel, ctx) { return Array.from((ctx || document).querySelectorAll(sel)); };
  const metaDesc = document.querySelector('meta[name="description"]');

  let lang = DEFAULT;

  // ---- Copia del inglés original, antes de tocar el DOM ----
  const source = new Map();
  $$("[data-i18n], [data-i18n-attr], [data-wa-key]").forEach(function (el) {
    const entry = { html: null, attrs: [], wa: null };
    if (el.dataset.i18n) entry.html = el.innerHTML;
    (el.dataset.i18nAttr || "").split(";").filter(Boolean).forEach(function (pair) {
      const i = pair.indexOf(":");
      const attr = pair.slice(0, i).trim();
      entry.attrs.push({ attr: attr, key: pair.slice(i + 1).trim(), value: el.getAttribute(attr) });
    });
    if (el.dataset.waKey) {
      const url = new URL(el.href);
      entry.wa = { base: url.origin + url.pathname, key: el.dataset.waKey, text: url.searchParams.get("text") };
    }
    source.set(el, entry);
  });
  const originalTitle = document.title;
  const originalDescription = metaDesc ? metaDesc.content : "";

  // t("clave"): texto en el idioma actual; si falta, cae al inglés
  const t = function (key) {
    return (DICT[lang] && DICT[lang][key]) || (DICT[DEFAULT] && DICT[DEFAULT][key]) || key;
  };

  const apply = function () {
    const isDefault = lang === DEFAULT;
    const pick = function (key, original) { return isDefault ? original : (DICT[lang][key] || original); };

    source.forEach(function (entry, el) {
      if (entry.html !== null) el.innerHTML = pick(el.dataset.i18n, entry.html);
      entry.attrs.forEach(function (a) { el.setAttribute(a.attr, pick(a.key, a.value)); });
      if (entry.wa) el.href = entry.wa.base + "?text=" + encodeURIComponent(pick(entry.wa.key, entry.wa.text));
    });
    document.title = pick("meta.title", originalTitle);
    if (metaDesc) metaDesc.content = pick("meta.description", originalDescription);
    document.documentElement.lang = lang;

    $$("[data-lang]").forEach(function (btn) {
      btn.setAttribute("aria-pressed", String(btn.dataset.lang === lang));
    });
    // Selector desplegable: el botón muestra bandera + código del idioma activo
    const activeBtn = document.querySelector("[data-lang][aria-pressed='true']");
    const current = document.querySelector("[data-lang-current]");
    if (activeBtn && current) current.innerHTML = activeBtn.innerHTML;
  };

  const setLang = function (next, opts) {
    if (!LANGS.includes(next) || next === lang) return;
    lang = next;
    apply();
    if (!opts || opts.persist !== false) {
      try { localStorage.setItem(STORAGE_KEY, lang); } catch (_) { /* modo privado */ }
    }
    document.dispatchEvent(new CustomEvent("i18n:change", { detail: { lang: lang } }));
  };

  // Idioma inicial: elección guardada → idioma del navegador → inglés
  const initial = function () {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (LANGS.includes(saved)) return saved;
    } catch (_) { /* sin almacenamiento */ }
    const preferred = (navigator.languages && navigator.languages.length ? navigator.languages : [navigator.language]) || [];
    const match = preferred.map(function (l) { return String(l).toLowerCase().slice(0, 2); }).find(function (l) { return LANGS.includes(l); });
    return match || DEFAULT;
  };

  $$("[data-lang]").forEach(function (btn) {
    btn.addEventListener("click", function () { setLang(btn.dataset.lang); });
  });

  // Lista desplegable de idiomas: abrir/cerrar
  (function () {
    const box = document.querySelector(".lang");
    const toggle = document.querySelector(".lang__toggle");
    if (!box || !toggle) return;
    const close = function () { box.classList.remove("is-open"); toggle.setAttribute("aria-expanded", "false"); };
    toggle.addEventListener("click", function (e) {
      e.stopPropagation();
      const open = box.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", String(open));
    });
    document.addEventListener("click", close);
    document.addEventListener("keydown", function (e) { if (e.key === "Escape") close(); });
  })();

  window.I18N = { t: t, setLang: setLang, get lang() { return lang; } };

  setLang(initial(), { persist: false });
})();
