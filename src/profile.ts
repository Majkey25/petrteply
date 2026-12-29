export const contact = {
  name: 'Petr Teplý',
  email: 'petr.teply25@gmail.com',
  phone: '+420 602 696 279',
  linkedin: 'https://www.linkedin.com/in/petr-teply-63b69326/',
  street: 'Legionářů 21',
  zip: '695 01',
  city: 'Hodonín',
  id: '63446715',
};
export const tel = contact.phone.replaceAll(' ', '');
export const languages = ['en', 'cs'] as const;
export type Language = (typeof languages)[number];
export const base = import.meta.env.BASE_URL;
export const route = (lang: Language) => base + (lang === 'cs' ? 'cs/' : '');
export const sections = ['about', 'services', 'sectors', 'region', 'contact'] as const;

export const content = {
  en: {
    pause: 'Pause animations',
    play: 'Play animations',
    orbit: 'Petr Teplý. Send the letters into orbit',
    balance: 'Find common ground',
    challenge: 'Bring the two sides together to agree on a price.',
    parties: ['Supplier', 'Customer'],
    deal: 'Agreed',
    replay: 'Play again',
    globe: 'Drag to rotate the globe',
    rotate: 'Rotate the globe',
    compare: 'Compare local times',
    cities: ['Hodonín', 'London', 'New York', 'Tokyo'],
    jump: 'Jump to',
    title: 'Petr Teplý | Key account management and price negotiations',
    description:
      'Petr Teplý helps industrial suppliers manage key accounts, negotiate prices and coordinate projects across Europe. Based in Hodonín, Czechia.',
    nav: ['About', 'Expertise', 'Experience', 'Markets', 'Contact'],
    menu: 'Menu',
    skip: 'Skip to content',
    role: 'Independent commercial consultant',
    intro:
      'I help industrial suppliers manage key accounts, negotiate prices and coordinate projects across Europe.',
    explore: 'Explore my expertise',
    country: 'Czechia',
    programmes: 'Automotive programmes',
    profile:
      'I started in technical support at L&L Products in 2007. By 2015, I was responsible for VW Group accounts.',
    detail:
      'In 2026 I began working independently. I now support sales and project teams in the automotive industry and other industrial sectors.',
    years: 'years in the industry',
    services: [
      [
        'Key account management',
        'I follow up on customer requests, keep sales teams up to date and look for new business with existing customers.',
      ],
      [
        'Price negotiations',
        'I prepare budgets with your team and negotiate prices and commercial terms directly with your customers.',
      ],
      [
        'Project coordination',
        'I coordinate work between local teams and their colleagues abroad, so everyone knows what the customer needs and who will follow up.',
      ],
    ],
    jobs: [
      [
        'Independent consultant',
        'I support industrial suppliers with account management, business development and project coordination.',
      ],
      [
        'Customer Manager for VW Group',
        'I managed VW Group accounts and handled sales enquiries. My automotive work included programmes for Škoda, Volkswagen, Audi and SEAT.',
      ],
      [
        'Sales & Project Manager for Škoda',
        'I coordinated projects for Škoda and managed sales and commercial terms in Czechia.',
      ],
      [
        'Customer Support Engineer',
        'I provided technical support to customers in Czechia and Slovakia.',
      ],
    ],
    now: 'Present',
    independent: 'Independent',
    region:
      'Based in Hodonín, I work directly with clients across Europe. I also take on selected projects outside Europe.',
    languages:
      'I speak Czech natively and use English fluently in business. I can also negotiate in German and French.',
    heading: 'Get in touch',
    request: 'Tell me about your project, the countries involved and when you need support.',
    copy: 'Copy email address',
    copied: 'Email address copied',
    failed: 'Select the email address to copy it.',
    save: 'Save contact',
    business: 'Business ID',
    privacy: 'Website privacy',
    notice:
      'This site uses no contact forms, analytics, advertising cookies or browser storage. Fonts and images load from this site. GitHub Pages receives technical request data, including your IP address.',
    policy: 'GitHub privacy statement',
    personal:
      'Calls, email and LinkedIn use the service you choose. Please share only what your enquiry requires. For access, correction or deletion of personal data you send me, email',
    back: 'Back to top',
  },
  cs: {
    pause: 'Pozastavit animace',
    play: 'Spustit animace',
    orbit: 'Petr Teplý. Roztočit písmena kolem portrétu',
    balance: 'Najděte společnou řeč',
    challenge: 'Přibližte obě strany k sobě a dohodněte se na ceně.',
    parties: ['Dodavatel', 'Zákazník'],
    deal: 'Dohodnuto',
    replay: 'Hrát znovu',
    globe: 'Tažením otáčejte glóbem',
    rotate: 'Otočit glóbus',
    compare: 'Porovnat místní čas',
    cities: ['Hodonín', 'Londýn', 'New York', 'Tokio'],
    jump: 'Přejít na rok',
    title: 'Petr Teplý | Péče o klíčové zákazníky a vyjednávání cen',
    description:
      'Petr Teplý z Hodonína pomáhá průmyslovým dodavatelům pečovat o klíčové zákazníky, vyjednávat ceny a koordinovat projekty po celé Evropě.',
    nav: ['O mně', 'Služby', 'Zkušenosti', 'Trhy', 'Kontakt'],
    menu: 'Menu',
    skip: 'Přejít na obsah',
    role: 'Nezávislý obchodní konzultant',
    intro:
      'Pomáhám průmyslovým dodavatelům pečovat o klíčové zákazníky, vyjednávat ceny a koordinovat projekty po celé Evropě.',
    explore: 'Moje služby',
    country: 'Česko',
    programmes: 'Projekty pro automobilky',
    profile:
      'V roce 2007 jsem začínal v technické podpoře v L&L Products. Od roku 2015 jsem měl na starosti zákazníky z koncernu Volkswagen.',
    detail:
      'V roce 2026 jsem začal pracovat samostatně. Pomáhám obchodním a projektovým týmům v automobilovém průmyslu i dalších průmyslových odvětvích.',
    years: 'let praxe v oboru',
    services: [
      [
        'Péče o klíčové zákazníky',
        'Řeším požadavky zákazníků, průběžně informuji obchodní tým a u stávajících zákazníků hledám příležitosti pro další spolupráci.',
      ],
      [
        'Vyjednávání cen',
        'Společně s vaším týmem připravím rozpočet. Se zákazníky pak vyjednám ceny a obchodní podmínky.',
      ],
      [
        'Koordinace projektů',
        'Koordinuji práci místních týmů s kolegy v zahraničí, aby všichni věděli, co zákazník potřebuje a kdo má na starosti další kroky.',
      ],
    ],
    jobs: [
      [
        'Nezávislý obchodní konzultant',
        'Pomáhám průmyslovým dodavatelům s péčí o zákazníky, rozvojem obchodu a koordinací projektů.',
      ],
      [
        'Manažer pro koncern Volkswagen',
        'Měl jsem na starosti zákazníky z koncernu Volkswagen a jejich obchodní poptávky. Pracoval jsem na projektech pro značky Škoda, Volkswagen, Audi a SEAT.',
      ],
      [
        'Obchodní a projektový manažer pro Škodu',
        'Koordinoval jsem projekty pro Škodu a zajišťoval prodej a obchodní agendu v Česku.',
      ],
      [
        'Technická podpora zákazníků',
        'Zajišťoval jsem technickou podporu pro zákazníky v Česku a na Slovensku.',
      ],
    ],
    now: 'dosud',
    independent: 'Na volné noze',
    region:
      'Sídlím v Hodoníně a pracuji přímo s klienty po celé Evropě. Přijímám i vybrané projekty mimo Evropu.',
    languages:
      'Čeština je můj mateřský jazyk. V obchodním styku plynně mluvím anglicky. Vyjednávat mohu také německy a francouzsky.',
    heading: 'Ozvěte se mi',
    request: 'Popište mi svůj projekt, kterých zemí se týká a od kdy potřebujete pomoc.',
    copy: 'Zkopírovat e-mail',
    copied: 'E-mail zkopírován',
    failed: 'Označte e-mailovou adresu a zkopírujte ji.',
    save: 'Uložit kontakt',
    business: 'IČO',
    privacy: 'Ochrana soukromí',
    notice:
      'Web nepoužívá kontaktní formuláře, analytiku, reklamní cookies ani úložiště prohlížeče. Písma i obrázky se načítají z tohoto webu. GitHub Pages při návštěvě přijímá technická data včetně vaší IP adresy.',
    policy: 'Zásady ochrany soukromí GitHubu',
    personal:
      'Při telefonování, psaní e-mailu nebo návštěvě LinkedInu používáte zvolenou službu. Sdílejte prosím jen údaje potřebné pro vyřízení dotazu. O přístup k zaslaným osobním údajům, jejich opravu nebo výmaz si napište na',
    back: 'Zpět nahoru',
  },
};
