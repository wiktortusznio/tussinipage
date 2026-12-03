// Wszystkie dane firmy w jednym miejscu.
// Brakujące informacje są oznaczone jako TODO i wyświetlają się na stronie
// jako wyróżniony znacznik [DO UZUPEŁNIENIA].

export const TODO = '[DO UZUPEŁNIENIA]';

export const site = {
  // true = wersja demonstracyjna: strona nie jest indeksowana przez Google
  // (meta robots noindex). Przed publikacją pod docelową domeną zmień na false.
  demo: true,

  brand: 'Tussini',
  fullName: 'Tussini Konserwacja Dzieł Sztuki Radosław Tusznio',
  owner: 'Radosław Tusznio',
  ownerRole: 'dyplomowany konserwator dzieł sztuki i rzeźbiarz',
  since: 2012,
  city: 'Skarżysko-Kamienna',

  phone: '665 208 000',
  phoneHref: 'tel:+48665208000',
  email: TODO,
  nip: TODO,
  education: TODO,

  // Formularz kontaktowy: wklej tu klucz z https://web3forms.com (darmowy),
  // a wiadomości z formularza zaczną przychodzić na podany tam e-mail.
  // Dopóki pole jest puste, formularz działa w trybie demo i niczego nie wysyła.
  web3formsKey: '',

  description:
    'Pracownia konserwacji dzieł sztuki Radosława Tusznio ze Skarżyska-Kamiennej. Konserwacja zabytków kamiennych i ceglanych, detali architektonicznych, pomników i nagrobków, rekonstrukcje historyczne i archeologiczne, tynki i sztukateria.',
};

export const services = [
  { title: 'Konserwacja zabytków kamiennych i ceglanych', anchor: 'kamien-cegla' },
  { title: 'Konserwacja detali architektonicznych', anchor: 'detale' },
  { title: 'Konserwacja pomników i nagrobków', anchor: 'pomniki-nagrobki' },
  { title: 'Rekonstrukcje historyczne i archeologiczne', anchor: 'rekonstrukcje' },
  { title: 'Prace tynkarskie i sztukatorskie', anchor: 'tynki-sztukateria' },
];

// Kraje, w których pracownia prowadziła prace (na podstawie podanych informacji)
export const countries = ['Polska', 'Czechy', 'Luksemburg', 'Mołdawia', 'Libia'];
