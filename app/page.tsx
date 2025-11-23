'use client';

import { useState } from 'react';
import Link from 'next/link';

const NAV_LINKS = [
  { href: '#about', label: 'О НАС' },
  { href: '#advantages', label: 'ПРЕИМУЩЕСТВА' },
  { href: '#catalog', label: 'КАТАЛОГ' },
  { href: '#partners', label: 'ПАРТНЕРАМ' },
  { href: '#delivery', label: 'ДОСТАВКА' },
  { href: '#contacts', label: 'КОНТАКТЫ' },
] as const;

const ADVANTAGES = [
  {
    title: 'Контроль качества',
    subtitle: 'Высокое качество',
    description: 'Каждый этап производства проходит строгий контроль, что гарантирует высочайшее качество продукции.',
    icon: '/assets/quality.svg',
  },
  {
    title: 'Экологичное сырье',
    subtitle: 'Только натуральное сырье',
    description: 'Мы используем только натуральное сырье с экологически чистых территорий Алтайского края.',
    icon: '/assets/ecology.svg',
  },
  {
    title: 'Лабораторный анализ',
    subtitle: 'Безопасность и польза прежде всего',
    description: 'Каждая партия продукции проходит тщательный лабораторный анализ, подтверждающий ее безопасность и пользу.',
    icon: '/assets/lab.svg',
  },
] as const;

const PRODUCTS = [
  { name: 'ЛЬНЯНОЕ МАСЛО', image: '/assets/oil-linen.png' },
  { name: 'КУНЖУТНОЕ МАСЛО', image: '/assets/oil-sesame.png' },
  { name: 'ГОРЧИЧНОЕ МАСЛО', image: '/assets/oil-mustard.png' },
  { name: 'ПОДСОЛНЕЧНОЕ МАСЛО', image: '/assets/oil-sunflower.png' },
  { name: 'ЛЬНЯНАЯ МУКА', image: '/assets/flour-linen.png' },
  { name: 'КУНЖУТНАЯ МУКА', image: '/assets/flour-sesame.png' },
] as const;

const CONTACT_INFO = {
  phone: '8-800-201-69-39 (Многоканальный)',
  email: 'zlata_rus@inbox.ru',
  postalAddress: '658046, Алтайский край, Первомайский р-н, с. Санниково, ул. Ефремова, д. 8',
  legalAddress: '658046, Алтайский край, Первомайский р-н, с.п. Санниковский сельсовет, с. Санниково, мкр. Промышленный, влд. 7.',
} as const;

const FOOTER_LINKS = [
  { href: '#1', label: 'УСЛОВИЯ ИСПОЛЬЗОВАНИЯ' },
  { href: '#2', label: 'КОНФИДЕНЦИАЛЬНОСТЬ' },
  { href: '#3', label: 'ПОЛИТИКА ИСПОЛЬЗОВАНИЯ ФАЙЛОВ COOKIE' },
  { href: '#contacts', label: 'КОНТАКТЫ' },
] as const;

const DELIVERY_NOTICE = [
  'Доставим Ваш заказ практически в любую точку России! Срок доставки от 7 дней, в зависимости от региона.',
  'Доставка осуществляется только после 100% оплаты заказа.',
];

const TRANSPORT_DETAILS = [
  'Срок доставки от 2 до 30 рабочих дней зависит от удаленности терминалов и пунктов выдачи от наших складов в Алтайском крае, с. Поспелиха.',
  'После оформления заказа и оплаты товара происходит комплектация и передача транспортной компании. Это занимает 2–3 рабочих дня (не считая дня оплаты).',
  'Заказ можно получить на складе транспортной компании или оформить доставку до двери. Когда товар будет готов, придет SMS или позвонит оператор.',
];

const PACKAGING_DETAILS = [
  'Мешки, биг-беги, насыпью, поддоны, ящики - подбираем упаковку под объем партии.',
  'Каждый заказ рассчитывается индивидуально, чтобы продукция приехала в целости.',
];

const DELIVERY_METHODS = ['Транспортными компаниями', 'Почтой России', 'Грузовым автотранспортом'];
const PACKAGING_METHODS = ['Упаковка', 'Паллет', 'Коробка'];

const PARTNER_PARAGRAPHS = [
  'Мы производим свою продукцию из сырых семян подсолнечника, выращенных без использования химических удобрений. Метод первого отжима позволяет маслу сохранять богатый витаминный состав и его натуральный вкус. Рафинированное масло теряет большую часть полезных свойств в процессе нагревания, поэтому мы рекомендуем употреблять продукт в свежем виде - для салатов, соусов и гастрономических экспериментов.',
  'Подсолнечное масло необходимо хранить в прохладном месте, избегая солнечных лучей. Оптимальная температура - от +5 до +20 °C. Срок хранения нерафинированного масла всего несколько месяцев, а вскрытую бутылку лучше употребить за 4–5 недель.',
];

export default function Home() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <div className="min-h-screen w-full bg-transparent text-[#0f2f31]" style={{ backgroundImage: 'linear-gradient(rgba(255, 255, 255, 0.9), rgba(255, 255, 255, 0.9)), url(/assets/back.png)', backgroundSize: 'auto', backgroundRepeat: 'repeat', backgroundPosition: 'top left' }}>
      <header className="top-0 left-0 w-full z-50 bg-[#0c2d30] border-b border-[rgba(215,181,109,0.2)] shadow-[0_12px_40px_rgba(3,10,12,0.65)]">
        <div className="max-w-[90%] mx-auto px-4">
          <div className="hidden xl:flex justify-center py-4">
            <div className="flex items-center justify-center h-20">
              <img src="/assets/logo.svg" alt="Злата Русь" className="h-[90%] w-auto object-contain" />
            </div>
          </div>
          <div className="xl:hidden flex items-center justify-center py-3">
            <Link href="/" className="flex items-center gap-3 py-2">
              <div className="h-16 flex items-center justify-center">
                <img src="/assets/logo.svg" alt="Злата Русь" className="h-[90%] w-auto object-contain" />
              </div>
            </Link>
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="text-white p-2 hover:bg-white/10 rounded-lg transition-colors"
              aria-label="Меню"
            >
              <div className="space-y-1.5 w-7">
                <span className={`block w-full h-0.5 transition-transform duration-300 bg-[#D7B56D] ${isMobileMenuOpen ? 'rotate-45 translate-y-2' : ''}`}></span>
                <span className={`block w-full h-0.5 transition-opacity duration-300 bg-[#D7B56D] ${isMobileMenuOpen ? 'opacity-0' : ''}`}></span>
                <span className={`block w-full h-0.5 transition-transform duration-300 bg-[#D7B56D] ${isMobileMenuOpen ? '-rotate-45 -translate-y-2' : ''}`}></span>
              </div>
            </button>
          </div>
        </div>
        <nav className="flex flex-wrap gap-6 justify-center">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-white hover:text-[#D7B56D] transition-colors text-xs tracking-[0.35em] uppercase font-semibold relative group"
            >
              {link.label}
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-[#D7B56D] transition-all duration-300 group-hover:w-full"></span>
            </Link>
          ))}
        </nav>
        <div className={`xl:hidden absolute top-full left-0 w-full overflow-hidden transition-all duration-500 ease-in-out bg-[#1C3B3E] border-t border-[rgba(215,181,109,0.2)] ${isMobileMenuOpen ? 'max-h-[500px] opacity-100' : 'max-h-0 opacity-0'}`}>
          <div className="flex flex-col p-6 gap-4">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-white hover:text-[#D7B56D] text-center py-3 border-b border-white/10 last:border-0 uppercase tracking-[0.3em] font-medium text-sm"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      </header>

      <main className="pb-8">
        <section className="relative isolate h-[700px] bg-[#0f2f31]">
          <video
            src="/assets/header-video.mp4"
            autoPlay
            muted
            loop
            playsInline
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[rgba(2,7,8,0.15)] via-[rgba(10,26,29,0.65)] to-[rgba(19,45,49,0.85)]" />
          <div className="relative z-10 max-w-5xl mx-auto px-4 text-center text-white py-32">
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-semibold leading-tight drop-shadow-[0_15px_45px_rgba(0,0,0,0.65)]">
              АЛТАЙСКОЕ МАСЛО <br /> ХОЛОДНОГО ОТЖИМА
            </h1>
          </div>
        </section>

        <section id="about" className="py-24 mx-4 my-12 overflow-hidden">
          <div className="max-w-[90%] mx-auto px-4 py-6">
            <div className="text-center mb-16 flex flex-col items-center">
              <img src="/assets/separator.svg" alt="decor" className="w-full h-auto mb-6 opacity-70" />
              <p className="text-2xl font-semibold uppercase">О НАС</p>
              <h2 className="text-6xl font-semibold uppercase tracking-tight mt-4">КАЧЕСТВО АЛТАЯ - НА ВЕСЬ МИР</h2>
              <div className="w-24 h-1 rounded-full mt-6 bg-[rgba(215,181,109,0.6)]"></div>
            </div>
            <div className="text-2xl grid md:grid-cols-[1.6fr_0.4fr] border-[#D7B56D] border bg-[#1C3B3E] shadow-gray-700/80 shadow-[-4px_4px_4px_-4px_rgba(0,0,0,0.1),2px_-2px_2px_-2px_rgba(0.1,0.1,0.1,0.1)] gap-12 items-center mt-12 rounded-4xl">
              <div className="p-6 md:p-8 text-[#D7B56D]">
                <p className="mb-6 leading-relaxed">
                  Алтайский край - это сокровищница России. Наша главная задача - создать уникальный продукт премиум-класса, который станет
                  эталоном качества. Чтобы, глядя на бутылку "Злата Русь" в любом уголке России или за рубежом, люди сразу понимали: это лучшее,
                  что может дать наша земля.
                </p>
                <p className="leading-relaxed">
                  Наше масло - это посол Алтая, его силы и чистоты. Мы активно развиваем экспорт, чтобы делиться русским качеством со всем миром.
                  И наш логотип - голова медведя - выбран не случайно. Это символ мощи, надежности и духа нашей великой страны.
                </p>
              </div>
              <div className="w-72 h-72">
                  <img
                    src="/assets/circle.svg"
                    alt="Орнамент"
                    className="w-full h-full object-contain"
                  />
                </div>
            </div>
          </div>
        </section>

        <section id="advantages" className="py-24 bg-transparent rounded-[28px] mx-4 my-12 overflow-hidden">
          <div className="max-w-[90%] mx-auto px-4 py-6">
            <div className="text-center mb-16 flex flex-col items-center">
              <img src="/assets/separator.svg" alt="decor" className="w-full h-auto mb-6 opacity-70" />
              <p className="text-2xl font-semibold uppercase">ПОЧЕМУ ВЫБИРАЮТ НАС</p>
              <h2 className="text-6xl font-semibold uppercase tracking-tight mt-4">НАШИ ПРЕИМУЩЕСТВА</h2>
              <div className="w-24 h-1 rounded-full mt-6 bg-[rgba(215,181,109,0.6)]"></div>
            </div>
            <div className="grid md:grid-cols-3 gap-8 mt-8">
              {ADVANTAGES.map((advantage) => (
                <div key={advantage.title} className="p-8 rounded-[16px] text-center border shadow-[0_25px_50px_rgba(9,22,24,0.4)] bg-[#1C3B3E] border-[rgba(215,181,109,0.25)] text-white">
                  <div className="h-20 w-full flex items-center justify-center mb-5">
                    <div className="w-20 h-20 rounded-full border flex items-center justify-center border-[rgba(215,181,109,0.4)] bg-[#0f2f31]">
                      <img src={advantage.icon} alt={advantage.title} className="h-12 w-12 object-contain" />
                    </div>
                  </div>
                  <p className="text-xs uppercase tracking-[0.4em] text-white/45 mb-3">{advantage.subtitle}</p>
                  <h3 className="text-xl font-bold mb-3 uppercase tracking-wider bg-gradient-to-r from-[#7C622B] to-[#FFD170] bg-clip-text text-transparent">{advantage.title}</h3>
                  <p className="text-sm leading-relaxed text-white/85">{advantage.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="partners" className="py-24 relative overflow-hidden rounded-[28px] mx-4 my-12">
          <div className="relative max-w-[90%] mx-auto px-4 py-8">
            <div className="space-y-8 text-lg leading-relaxed rounded-[16px] p-10 text-[#D7B56D] bg-[#1C3B3E]">
              {PARTNER_PARAGRAPHS.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>
          </div>
        </section>

        <section id="catalog" className="py-24 rounded-[28px] mx-4 my-12 overflow-hidden">
          <div className="max-w-[90%] mx-auto px-4 py-6">
            <div className="text-center mb-16 flex flex-col items-center">
              <img src="/assets/separator.svg" alt="decor" className="w-full h-auto mb-6 opacity-70" />
              <p className="text-2xl font-semibold uppercase">МЫ ПРОИЗВОДИМ ПРЕМИУМ МАСЛА И МУКУ</p>
              <h2 className="text-6xl font-semibold uppercase tracking-tight mt-4">КАТАЛОГ</h2>
              <div className="w-24 h-1 rounded-full mt-6 bg-[rgba(215,181,109,0.6)]"></div>
            </div>
            <div className="grid md:grid-cols-3 gap-8 mt-8">
              {PRODUCTS.map((product) => (
                <div key={product.name} className="border border-[#D7B56D] relative overflow-hidden rounded-4xl pt-10 pb-8 bg-[#1C3B3E] text-center shadow-[0_35px_60px_rgba(6,20,22,0.55)]">
                  <div className="absolute inset-x-8 top-10"></div>
                  <div className="w-full mb-4 flex items-center justify-center relative z-10 p-6">
                    <img src={product.image} alt={product.name} className="h-72 max-h-72 object-contain" />
                  </div>
                  <div className="relative z-20">
                    <h3 className="text-xl font-bold mb-3 uppercase tracking-wide bg-gradient-to-r from-[#7C622B] to-[#FFD170] bg-clip-text text-transparent">{product.name}</h3>
                    <p className="text-sm bg-gradient-to-r from-[#7C622B] to-[#FFD170] bg-clip-text text-transparent">Цену уточняйте у менеджера</p>
                    <div className={`w-full bg-[#D7B56D] h-px my-6`}></div>
                    <a className="bg-transparent hover:underline underline-offset-4 cursor-pointer hover:text-[#0f2f31] transition-all duration-300 font-semibold tracking-[0.2em] uppercase text-xs border-[#D7B56D] text-[#D7B56D]">
                      Узнать подробнее
                    </a>
                  </div>
                  <div className="absolute inset-x-6 h-[300px] blur-3xl bg-gradient-to-b from-[rgba(215,181,109,0.2)] to-transparent"></div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="delivery" className="py-24 bg-transparent rounded-[28px] mx-4 my-12 overflow-hidden">
          <div className="max-w-[90%] mx-auto px-4 py-6">
            <div className="text-center mb-16 flex flex-col items-center">
              <img src="/assets/separator.svg" alt="decor" className="w-full h-auto mb-6 opacity-70" />
              <p className="text-2xl font-semibold uppercase">КУДА И КАК МЫ ДОСТАВЛЯЕМ</p>
              <h2 className="text-6xl font-semibold uppercase tracking-tight mt-4">ДОСТАВКА</h2>
              <div className="w-24 h-1 rounded-full mt-6 bg-[rgba(215,181,109,0.6)]"></div>
            </div>
            <div className="p-6 md:p-8 rounded-4xl text-2xl mb-12 mt-8 bg-[#1C3B3E] text-[#D7B56D] border border-[#D7B56D] shadow-[0_20px_60px_rgba(13,23,25,0.08)]">
              <ul className="space-y-1 leading-relaxed">
                {DELIVERY_NOTICE.map((item, index) => (
                  <li key={index} className="flex items-start even:underline underline-offset-4">
                    <span className="mr-3 text-[#D7B56D] text-4xl no-underline!">•</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="w-full mt-8 space-y-12">
              <div className="w-full">
                <h3 className="text-2xl font-bold uppercase tracking-[0.35em] mb-6 text-[#0f2f31]">Способы доставки</h3>
                <div className="text-2xl grid md:grid-cols-[1.6fr_0.4fr] border-[#D7B56D] border bg-[#1C3B3E] shadow-gray-700/80 shadow-[-4px_4px_4px_-4px_rgba(0,0,0,0.1),2px_-2px_2px_-2px_rgba(0.1,0.1,0.1,0.1)] gap-12 items-center rounded-4xl">
                  <div className="p-6 md:p-8 text-[#D7B56D]">
                    <h4 className="text-xl font-bold mb-6 uppercase tracking-[0.2em]">Транспортными компаниями</h4>
                    <ul className="space-y-4 leading-relaxed">
                      {TRANSPORT_DETAILS.map((item, index) => (
                        <li key={index} className="flex items-start">
                          <span className="mr-3 text-[#D7B56D]">•</span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
                <div className="flex flex-wrap gap-3 mt-6">
                  {DELIVERY_METHODS.map((method, index) => (
                    <button
                      key={method}
                      className={`px-6 py-3 rounded-full text-xs uppercase tracking-[0.35em] border transition-colors ${index === 0 ? 'bg-[#0f2f31] border-[#D7B56D] text-[#D7B56D]' : 'bg-transparent border-[rgba(215,181,109,0.5)] text-[#4a5a5d]'}`}
                    >
                      {method}
                    </button>
                  ))}
                </div>
              </div>
              <div className="w-full">
                <h3 className="text-2xl font-bold uppercase tracking-[0.35em] mb-6 text-[#0f2f31]">Способы транспортировки</h3>
                <div className="text-2xl grid md:grid-cols-[1.6fr_0.4fr] border-[#D7B56D] border bg-[#1C3B3E] shadow-gray-700/80 shadow-[-4px_4px_4px_-4px_rgba(0,0,0,0.1),2px_-2px_2px_-2px_rgba(0.1,0.1,0.1,0.1)] gap-12 items-center rounded-4xl">
                  <div className="p-6 md:p-8 text-[#D7B56D]">
                    <h4 className="text-xl font-bold mb-6 uppercase tracking-[0.2em]">Упаковка</h4>
                    <ul className="space-y-4 leading-relaxed">
                      {PACKAGING_DETAILS.map((item, index) => (
                        <li key={index} className="flex items-start">
                          <span className="mr-3 text-[#D7B56D]">•</span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                    <p className="mt-6 text-sm">
                      Мы подберем оптимальный способ упаковки для вашего заказа, чтобы обеспечить сохранность продукции при транспортировке.
                    </p>
                  </div>
                  \
                </div>
                <div className="flex flex-wrap gap-3 mt-6">
                  {PACKAGING_METHODS.map((method, index) => (
                    <button
                      key={method}
                      className={`px-6 py-3 rounded-full text-xs uppercase tracking-[0.35em] border transition-colors ${index === 0 ? 'bg-[#0f2f31] border-[#D7B56D] text-[#D7B56D]' : 'bg-transparent border-[rgba(215,181,109,0.5)] text-[#4a5a5d]'}`}
                    >
                      {method}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="contacts" className="py-24 rounded-[28px] mx-4 my-12 overflow-hidden">
          <div className="max-w-[90%] mx-auto px-4 py-6">
            <div className="text-center mb-16 flex flex-col items-center">
              <img src="/assets/separator.svg" alt="decor" className="w-full h-auto mb-6 opacity-70" />
              <p className="text-2xl font-semibold uppercase">СВЯЖИТЕСЬ С НАМИ</p>
              <h2 className="text-6xl font-semibold uppercase tracking-tight mt-4">КОНТАКТЫ</h2>
              <div className="w-24 h-1 rounded-full mt-6 bg-[rgba(215,181,109,0.6)]"></div>
            </div>
            <div className="grid md:grid-cols-2 gap-10 mt-8">
              <div className="p-6 md:p-8 rounded-[16px] border-l-4 bg-white text-[#1d2f2e] border border-[rgba(215,181,109,0.25)] border-l-[#D7B56D] shadow-[0_20px_60px_rgba(13,23,25,0.08)]">
                <h3 className="text-2xl md:text-3xl font-bold uppercase tracking-[0.35em] mb-6 text-[#0f2f31]">Оставьте вашу заявку</h3>
                <p className="text-[#4d5a5a] leading-relaxed mb-10">
                  Перейдите по кнопке в форму и оставьте ваши данные. Мы гарантируем защиту и конфиденциальность. Менеджер свяжется с вами в течение
                  3 рабочих дней.
                </p>
                <div className="flex justify-center mb-8">
                  <div className="bg-[#f5f7fb] p-6 rounded-4xl border border-[#dbe1f5]">
                    <svg width="56" height="56" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4" />
                      <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
                      <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05" />
                      <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
                    </svg>
                  </div>
                </div>
                <button className="w-full border-2 px-8 py-4 rounded-full font-bold uppercase tracking-[0.4em] transition-all duration-300 bg-[#0f2f31] border-[#D7B56D] text-[#D7B56D] hover:bg-[#d7b56d] hover:text-[#0f2f31]">
                  Связаться
                </button>
              </div>
              <div className="bg-transparent border rounded-[16px] p-10 shadow-[0_35px_80px_rgba(8,20,23,0.12)] border-[rgba(215,181,109,0.5)]">
                <h3 className="text-3xl font-bold uppercase tracking-[0.35em] mb-3 text-[#0f2f31]">Контакты</h3>
                <p className="uppercase tracking-[0.4em] text-sm mb-10 text-[#D7B56D]">Мы всегда на связи</p>
                <div className="space-y-7 text-[#2a3b3f]">
                  <div>
                    <p className="text-xs uppercase tracking-[0.4em] text-[#8fa0a4] mb-2">Телефон</p>
                    <a href={`tel:${CONTACT_INFO.phone.split(' ')[0]}`} className="text-lg font-semibold hover:text-[#d7b56d] transition-colors">
                      {CONTACT_INFO.phone}
                    </a>
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-[0.4em] text-[#8fa0a4] mb-2">Email</p>
                    <a href={`mailto:${CONTACT_INFO.email}`} className="text-lg font-semibold hover:text-[#d7b56d] transition-colors">
                      {CONTACT_INFO.email}
                    </a>
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-[0.4em] text-[#8fa0a4] mb-2">Почтовый адрес</p>
                    <p className="leading-relaxed">{CONTACT_INFO.postalAddress}</p>
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-[0.4em] text-[#8fa0a4] mb-2">Юридический адрес</p>
                    <p className="leading-relaxed">{CONTACT_INFO.legalAddress}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="pt-16 pb-10 text-white mt-12 bg-[#1C3B3E]">
        <div className="max-w-[90%] mx-auto px-4 space-y-12">
          <div className="flex flex-col md:flex-row items-center md:items-start justify-between gap-10">
            <div className="flex items-center gap-5">
              <div className="w-20 h-20 rounded-full border-2 flex items-center justify-center border-[rgba(215,181,109,0.6)] bg-[#1C3B3E]">
                <img src="/assets/logo.svg" alt="Злата Русь" className="w-14 h-14 object-contain" />
              </div>
              <div>
                <p className="text-3xl font-bold tracking-[0.5em] text-[#D7B56D]">ЗЛАТА РУСЬ</p>
                <p className="text-xs uppercase tracking-[0.4em] text-white/50">Алтайское качество</p>
              </div>
            </div>
            <div className="flex flex-col md:items-end gap-3 text-center md:text-right">
              {FOOTER_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="text-white/70 hover:text-[#d7b56d] uppercase tracking-[0.4em] text-xs transition-colors"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>
          <div className="flex flex-col items-center text-center text-xs uppercase tracking-[0.4em] text-white/40 bg-[#183336] w-full h-20 justify-center">
            <p>© 2025 ЗЛАТА РУСЬ - ВСЕ ПРАВА ЗАЩИЩЕНЫ.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}