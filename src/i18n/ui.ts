export const languages = {
  en: 'English',
  pt: 'Português',
} as const;

export type Lang = keyof typeof languages;

const en = {
  meta: {
    title: 'Handcrafted jewelry & textiles',
    description:
      'Handmade jewelry and textiles, made slowly in small batches. Explore recent work, browse the collection with price ranges, and order by message.',
  },
  nav: {
    home: 'Home',
    main: 'Main navigation',
    latest: 'Latest work',
    collection: 'Collection',
    about: 'About',
    order: 'How to order',
    contact: 'Contact',
    skip: 'Skip to content',
    menu: 'Open menu',
    closeMenu: 'Close menu',
  },
  lang: {
    switchLabel: 'Ver em português',
    short: 'PT',
    current: 'English',
  },
  hero: {
    eyebrow: 'Handmade in small batches',
    titleLead: 'Made slowly,',
    titleAccent: 'worn often.',
    intro:
      'Jewelry and textiles shaped by hand, one piece at a time. Small-batch pieces with texture, colour and a story to carry with you.',
    ctaPrimary: 'Explore the collection',
    ctaSecondary: 'Message me on Instagram',
    note: 'One-of-a-kind pieces · Made in small batches',
    stampTop: 'Handmade',
    stampBottom: 'with care',
  },
  latest: {
    eyebrow: 'Latest work',
    title: 'Straight from the workbench',
    intro:
      'The most recent pieces to leave my hands — some still looking for a home, others already on their way.',
    empty:
      'New photos are on their way. In the meantime, have a look at the collection below.',
    showMore: 'Show more',
    showLess: 'Show less',
    view: 'View image',
    untitled: 'Recent piece',
    sold: 'Sold',
    close: 'Close',
  },
  collection: {
    eyebrow: 'The collection',
    title: 'Small batches, singular pieces',
    intro:
      'Everything is made by hand in small quantities. Prices are ranges because size, materials and finishing details can vary.',
    filterLabel: 'Filter by category',
    all: 'All pieces',
    viewDetails: 'View details',
    empty: 'Nothing in this category just yet — check back soon.',
    priceLabel: 'Price range',
    materials: 'Materials',
    availability: 'Availability',
    category: 'Category',
    close: 'Close',
    orderCta: 'Ask about this piece',
    soldCta: 'Ask about something similar',
    soldNote:
      'This piece has already found a home. I can make something similar or suggest another piece that fits what you have in mind.',
    orderNote:
      'Send me a message and mention the piece name. I will confirm availability, shipping and the final price.',
    handmadeNote:
      'Because every piece is handmade, small variations are part of its character.',
    availabilityLabels: {
      available: 'Available',
      'made-to-order': 'Made to order',
      sold: 'Sold',
    },
  },
  about: {
    eyebrow: 'About',
    title: 'Hello, I make things with my hands.',
    body1:
      'I am a curious maker who fell for the quiet rhythm of working with my hands. What started as a hobby has grown into a small studio filled with clay, thread, silver and half-finished ideas.',
    body2:
      'I work in small batches, letting materials guide the design. No two pieces are exactly alike — and that is the point. Every order is packed by me, with a little note inside.',
    signature: 'Made with time and care.',
    imageAlt: 'A maker’s workbench with thread, tools and clay in the studio',
    chips: ['Small batches', 'Natural materials', 'One of a kind'],
  },
  order: {
    eyebrow: 'How to order',
    title: 'Ordering is simple',
    intro:
      'This is a showcase, not a checkout. Every order starts with a friendly message, so I can make sure the piece is right for you.',
    steps: [
      {
        title: 'Find a piece you love',
        text: 'Browse the latest work or the collection. Each listing shows a price range and whether the piece is available.',
      },
      {
        title: 'Send me a message',
        text: 'Message me on Instagram with the piece name. I usually reply within one or two days.',
      },
      {
        title: 'We sort out the details',
        text: 'I confirm the final price, shipping and timing. Once everything is agreed, I start packing (or making).',
      },
    ],
    faqs: [
      {
        q: 'Do you take custom orders?',
        a: 'Usually, yes. Send me a message with your idea, size or colours and I will let you know what is possible and how long it would take.',
      },
      {
        q: 'How much is shipping?',
        a: 'Shipping depends on where you are and the size of the piece. I confirm the exact cost before you commit.',
      },
      {
        q: 'Are the pieces one of a kind?',
        a: 'Many are. Small-batch pieces may repeat in colour or shape, but handmade details mean no two are identical.',
      },
      {
        q: 'How do I care for my piece?',
        a: 'Keep jewelry away from water and perfume, and store it dry. Textiles prefer hand washing in cool water and drying flat. I include a care note with every order.',
      },
    ],
    cta: 'Start a conversation',
  },
  contact: {
    eyebrow: 'Contact',
    title: 'Did a piece catch your eye?',
    intro:
      'The quickest way to order is a direct message on Instagram. Tell me which piece you like and I will confirm availability, shipping and the final price.',
    instagramCta: 'Message me on Instagram',
    instagramNote: 'Fastest reply — usually within one or two days.',
    emailCta: 'Send an email',
    whatsappCta: 'Chat on WhatsApp',
    responseNote: 'Custom ideas and questions are always welcome.',
  },
  footer: {
    tagline: 'Handmade jewelry and textiles, in small batches.',
    explore: 'Explore',
    contact: 'Say hello',
    rights: 'All rights reserved.',
    backToTop: 'Back to top',
    madeBy: 'Made by hand, with care.',
  },
  notFound: {
    title: 'Page not found',
    text: 'This page does not exist — perhaps the piece has already found a new home.',
    cta: 'Back to the homepage',
  },
  a11y: {
    external: 'opens in a new tab',
    opensDialog: 'opens a larger view',
  },
};

const pt: typeof en = {
  meta: {
    title: 'Joalharia e têxteis feitos à mão',
    description:
      'Joalharia e têxteis feitos à mão, em pequenas séries. Vê o trabalho mais recente, explora a coleção com intervalos de preço e encomenda por mensagem.',
  },
  nav: {
    home: 'Início',
    main: 'Navegação principal',
    latest: 'Trabalho recente',
    collection: 'Coleção',
    about: 'Sobre',
    order: 'Como encomendar',
    contact: 'Contacto',
    skip: 'Saltar para o conteúdo',
    menu: 'Abrir menu',
    closeMenu: 'Fechar menu',
  },
  lang: {
    switchLabel: 'View in English',
    short: 'EN',
    current: 'Português',
  },
  hero: {
    eyebrow: 'Feito à mão, em pequenas séries',
    titleLead: 'Feito devagar,',
    titleAccent: 'usado sempre.',
    intro:
      'Joalharia e têxteis criados à mão, uma peça de cada vez. Pequenas séries com textura, cor e uma história para levar contigo.',
    ctaPrimary: 'Explorar a coleção',
    ctaSecondary: 'Falar comigo no Instagram',
    note: 'Peças únicas · Feitas em pequenas séries',
    stampTop: 'Feito à mão',
    stampBottom: 'com cuidado',
  },
  latest: {
    eyebrow: 'Trabalho recente',
    title: 'Direto da bancada',
    intro:
      'As peças mais recentes que saíram das minhas mãos — algumas ainda à procura de casa, outras já a caminho.',
    empty:
      'Estão a caminho novas fotografias. Entretanto, espreita a coleção abaixo.',
    showMore: 'Ver mais',
    showLess: 'Ver menos',
    view: 'Ver imagem',
    untitled: 'Peça recente',
    sold: 'Vendido',
    close: 'Fechar',
  },
  collection: {
    eyebrow: 'A coleção',
    title: 'Pequenas séries, peças únicas',
    intro:
      'Tudo é feito à mão em pequenas quantidades. Os preços são intervalos porque o tamanho, os materiais e os acabamentos podem variar.',
    filterLabel: 'Filtrar por categoria',
    all: 'Todas as peças',
    viewDetails: 'Ver detalhes',
    empty: 'Ainda não há nada nesta categoria — volta em breve.',
    priceLabel: 'Intervalo de preço',
    materials: 'Materiais',
    availability: 'Disponibilidade',
    category: 'Categoria',
    close: 'Fechar',
    orderCta: 'Perguntar sobre esta peça',
    soldCta: 'Perguntar por algo semelhante',
    soldNote:
      'Esta peça já encontrou uma casa. Posso fazer algo semelhante ou sugerir outra peça que combine com o que tens em mente.',
    orderNote:
      'Envia-me uma mensagem e menciona o nome da peça. Confirmo a disponibilidade, o envio e o preço final.',
    handmadeNote:
      'Como cada peça é feita à mão, pequenas variações fazem parte do seu carácter.',
    availabilityLabels: {
      available: 'Disponível',
      'made-to-order': 'Feito por encomenda',
      sold: 'Vendido',
    },
  },
  about: {
    eyebrow: 'Sobre',
    title: 'Olá, eu faço coisas com as mãos.',
    body1:
      'Sou uma criadora curiosa que se apaixonou pelo ritmo calmo do trabalho manual. O que começou como passatempo cresceu para um pequeno estúdio cheio de argila, fios, prata e ideias a meio.',
    body2:
      'Trabalho em pequenas séries, deixando os materiais guiar o desenho. Não há duas peças exatamente iguais — e é isso que importa. Cada encomenda é embalada por mim, com um pequeno bilhete lá dentro.',
    signature: 'Feito com tempo e cuidado.',
    imageAlt: 'Bancada de trabalho com fios, ferramentas e argila no estúdio',
    chips: ['Pequenas séries', 'Materiais naturais', 'Peças únicas'],
  },
  order: {
    eyebrow: 'Como encomendar',
    title: 'Encomendar é simples',
    intro:
      'Isto é uma montra, não uma loja automática. Cada encomenda começa com uma mensagem, para eu garantir que a peça é certa para ti.',
    steps: [
      {
        title: 'Encontra uma peça',
        text: 'Explora o trabalho recente ou a coleção. Cada peça mostra um intervalo de preço e se está disponível.',
      },
      {
        title: 'Envia-me uma mensagem',
        text: 'Fala comigo no Instagram e diz o nome da peça. Normalmente respondo em um ou dois dias.',
      },
      {
        title: 'Acertamos os detalhes',
        text: 'Confirmo o preço final, o envio e o prazo. Depois de tudo combinado, começo a embalar (ou a fazer).',
      },
    ],
    faqs: [
      {
        q: 'Aceitas encomendas personalizadas?',
        a: 'Normalmente sim. Envia-me a tua ideia, tamanho ou cores e digo-te o que é possível e quanto tempo demoraria.',
      },
      {
        q: 'Quanto custa o envio?',
        a: 'O envio depende do destino e do tamanho da peça. Confirmo o valor exato antes de avançares.',
      },
      {
        q: 'As peças são únicas?',
        a: 'Muitas são. As peças em pequenas séries podem repetir cor ou forma, mas os detalhes feitos à mão fazem com que não haja duas iguais.',
      },
      {
        q: 'Como cuido da minha peça?',
        a: 'Mantém a joalharia longe da água e do perfume, e guarda-a seca. Os têxteis preferem lavagem à mão em água fria e secagem plana. Incluo uma nota de cuidados em cada encomenda.',
      },
    ],
    cta: 'Começar uma conversa',
  },
  contact: {
    eyebrow: 'Contacto',
    title: 'Alguma peça chamou a tua atenção?',
    intro:
      'A forma mais rápida de encomendar é uma mensagem direta no Instagram. Diz-me qual a peça e confirmo a disponibilidade, o envio e o preço final.',
    instagramCta: 'Enviar mensagem no Instagram',
    instagramNote: 'Resposta mais rápida — normalmente em um ou dois dias.',
    emailCta: 'Enviar email',
    whatsappCta: 'Falar no WhatsApp',
    responseNote: 'Ideias personalizadas e perguntas são sempre bem-vindas.',
  },
  footer: {
    tagline: 'Joalharia e têxteis feitos à mão, em pequenas séries.',
    explore: 'Explorar',
    contact: 'Dizer olá',
    rights: 'Todos os direitos reservados.',
    backToTop: 'Voltar ao topo',
    madeBy: 'Feito à mão, com cuidado.',
  },
  notFound: {
    title: 'Página não encontrada',
    text: 'Esta página não existe — talvez a peça já tenha encontrado uma nova casa.',
    cta: 'Voltar ao início',
  },
  a11y: {
    external: 'abre numa nova janela',
    opensDialog: 'abre uma vista maior',
  },
};

export const ui: Record<Lang, typeof en> = { en, pt };

export function getUI(lang: Lang): typeof en {
  return ui[lang];
}

export function otherLang(lang: Lang): Lang {
  return lang === 'en' ? 'pt' : 'en';
}
