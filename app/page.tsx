'use client';

import { useState, useEffect, useRef } from 'react';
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
  { name: 'ЛЬНЯНОЕ МАСЛО', image: '/assets/oil-linen.png', link: '/oil-linen' },
  { name: 'КУНЖУТНОЕ МАСЛО', image: '/assets/oil-sesame.png', link: '/oil-sesame' },
  { name: 'ГОРЧИЧНОЕ МАСЛО', image: '/assets/oil-mustard.png', link: '/oil-mustard' },
  { name: 'ПОДСОЛНЕЧНОЕ МАСЛО', image: '/assets/oil-sunflower.png', link: '/oil-sunflower' },
  { name: 'ЛЬНЯНАЯ МУКА', image: '/assets/flour-linen.png', link: '/flour-linen' },
  { name: 'КУНЖУТНАЯ МУКА', image: '/assets/flour-sesame.png' },
] as const;

const CONTACT_INFO = {
  phone: '8-800-201-69-39 (Многоканальный)',
  email: 'zlata_rus@inbox.ru',
  postalAddress: '658046, Алтайский край, Первомайский р-н, с. Санниково, ул. Ефремова, д. 8',
  legalAddress: '658046, Алтайский край, Первомайский р-н, с.п. Санниковский сельсовет, с. Санниково, мкр. Промышленный, влд. 7.',
} as const;

const GOOGLE_FORMS_URL = 'https://docs.google.com/forms/d/e/1FAIpQLSdv3fxAzTtGYdBerq2iiY62aVSoc9DRb14_uz27UrxZOTx0GA/viewform?embedded=true';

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

const DELIVERY_METHODS_DATA = [
  {
    title: 'Транспортными компаниями',
    details: [
      'Срок доставки от 2 до 30 рабочих дней. Зависит от удаленности терминалов и пунктов выдачи от наших складов. Они находятся в Алтайском крае, с. Поспелиха После оформления заказа и оплаты товара происходит его комплектация и передача транспортной компании. Это занимает 2-3 рабочих дня (не считая дня оплаты)',
      'Заказ Вы можете получить, приехав на склад транспортной компании, либо заказав доставку до дома или офиса. Как только товар будет готов к выдаче, Вам придет SMS-уведомление, либо позвонит оператор и сообщит адрес терминала, куда нужно приехать за получением.',
    ],
  },
  {
    title: 'Почтой России',
    details: [
      'Ваш заказ может быть доставлен практически в любую точку России. Вес заказа не более 20 кг.',
      'Срок доставки 7-30 дней. Срок доставки зависит от удаленности места доставки от нашего склада (он находится в с. Поспелиха). Стоимость доставки от 300 рублей. Точную стоимость доставки можно рассчитать при оформлении заказа, либо на сайте Почты России.',
    ],
  },
  {
    title: 'Грузовым автотранспортом',
    details: [
      'Наливом от 25 тонн, тара любая: на поддоне.',
    ],
  },
];

const PACKAGING_METHODS_DATA = [
  {
    title: 'Упаковка',
    details: [
      'Мешки, биг-беги, насыпью, поддоны, ящики.',
    ],
  },
  {
    title: 'Паллет',
    details: [
      'Товар упакован на стандартных паллетах размером 1200x800 мм. Груз надежно закреплен стрейч-пленкой и готов к транспортировке.',
      'Максимальная грузоподъемность одного паллета до 1000 кг. Подходит для перевозки крупных партий продукции.',
    ],
  },
  {
    title: 'Коробка',
    details: [
      'Продукция упакована в прочные картонные коробки различного размера. Каждая коробка маркирована и содержит информацию о содержимом.',
      'Идеально подходит для розничной торговли и небольших партий. Коробки защищают товар от повреждений при транспортировке.',
    ],
  },
];

const DELIVERY_METHODS = ['Транспортными компаниями', 'Почтой России', 'Грузовым автотранспортом'];
const PACKAGING_METHODS = ['Упаковка', 'Паллет', 'Коробка'];

const PARTNER_PARAGRAPHS = [
  'Мы производим свою продукцию из сырых семян подсолнечника, выращенных без использования химических удобрений. В процессе изготовления используется метод первого отжима, который позволяет маслу сохранять богатый витаминный состав семян и их натуральный вкус. Рафинированное масло теряет большую часть полезных свойств в процессе нагревания, поэтому мы не рекомендуем подвергать его температурной обработке. Лучше всего продукт подойдёт в качестве заправки для салатов, а также для приготовления соусов и консервирования',
'Подсолнечное масло необходимо хранить в прохладном месте, куда не попадают солнечные лучи. Оптимальная температура хранения подсолнечного масла – от +5 до +20 °С. У нерафинированного масла срок хранения всего несколько месяцев, причем вскрытую бутылку лучше всего употребить в течение 4–5 недель.',
];

const formatPhone = (phone: string) => phone.replace(/\s\(.*\)/, '').replace(/-/g, '');

function ExpandableText({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  const [isExpanded, setIsExpanded] = useState(false);
  const contentRef = useRef<HTMLDivElement>(null);
  
  useEffect(() => {
    if (contentRef.current) {
      if (isExpanded) {
        // Получаем реальную высоту контента для плавной анимации
        const fullHeight = contentRef.current.scrollHeight;
        contentRef.current.style.maxHeight = fullHeight + 'px';
        // Убираем line-clamp после небольшой задержки
        setTimeout(() => {
          if (contentRef.current && isExpanded) {
            contentRef.current.classList.remove('line-clamp-8');
          }
        }, 50);
      } else {
        // Возвращаем line-clamp и сбрасываем max-height
        contentRef.current.classList.add('line-clamp-8');
        contentRef.current.style.maxHeight = '';
      }
    }
  }, [isExpanded]);
  
  return (
    <div className={className}>
      {/* Desktop: всегда показываем полный текст */}
      <div className="hidden md:block">
        {children}
      </div>
      
      {/* Mobile: обрезанный текст с анимацией */}
      <div className="md:hidden">
        <div 
          ref={contentRef}
          className="overflow-hidden transition-all duration-500 ease-in-out line-clamp-8"
        >
          {children}
        </div>
        <button
          onClick={() => setIsExpanded(!isExpanded)}
          className="mt-4 w-full md:w-auto px-6 py-3 bg-[#D7B56D] hover:bg-[#fed272] text-[#1C3B3E] font-bold text-base rounded-lg transition-all duration-300 shadow-md hover:shadow-lg flex items-center justify-center gap-2 group active:scale-95"
        >
          <span>{isExpanded ? 'Скрыть' : 'Показать ещё'}</span>
          <svg 
            className={`w-5 h-5 transition-transform duration-300 ${isExpanded ? 'rotate-180' : ''}`} 
            fill="none" 
            stroke="currentColor" 
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </button>
      </div>
    </div>
  );
}

function SectionHeader({ title, heading }: { title: string; heading: string }) {
  return (
    <div className="text-center flex flex-col items-center gap-3">
      <img src="/assets/separator.svg" alt="decor" className="w-full h-auto opacity-70 my-4 md:my-8" />
      <p className="text-lg md:text-2xl lg:text-3xl font-semibold uppercase">{title}</p>
      <h2 className="text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-semibold uppercase tracking-tight mt-4 w-fit bg-linear-to-r from-[#1C3B3E] to-[#19474B] bg-clip-text text-transparent">{heading}</h2>
    </div>
  );
}

function NavLink({ href, label, className = '', onClick }: { href: string; label: string; className?: string; onClick?: () => void }) {
  return (
    <Link
      href={href}
      className={`text-[#D7B56D] hover:text-[#D7B56D] transition-all text-md uppercase relative group ${className}`}
      onClick={onClick}
    >
      {label}
      <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-[#D7B56D] transition-all duration-300 group-hover:w-full"></span>
    </Link>
  );
}

function BulletList({ items, className = '' }: { items: string[]; className?: string }) {
  return (
    <ul className={`space-y-2 md:space-y-4 leading-relaxed ${className}`}>
      {items.map((item, index) => (
        <li key={index} className="flex items-start">
          <span className="mr-2 md:mr-3 text-[#D7B56D] text-lg md:text-xl lg:text-2xl">•</span>
          <span className="text-sm md:text-base lg:text-lg xl:text-xl">{item}</span>
        </li>
      ))}
    </ul>
  );
}

function ContactBox({ icon, href, children, className = '' }: { icon: React.ReactNode; href: string; children: React.ReactNode; className?: string }) {
  return (
    <a
      href={href}
      className={`flex items-center gap-2 px-4 py-2 border border-[#D7B56D] rounded-lg text-[#D7B56D] hover:bg-[rgba(215,181,109,0.1)] transition-colors ${className}`}
    >
      {icon}
      {children}
    </a>
  );
}

function ToggleSection({ 
  title, 
  methods, 
  data, 
  selectedIndex, 
  opacity, 
  onSelect 
}: { 
  title: string; 
  methods: string[]; 
  data: { title: string; details: string[] }[]; 
  selectedIndex: number; 
  opacity: number; 
  onSelect: (index: number) => void;
}) {
  return (
    <div className="w-full">
      <h3 className="text-center text-xl md:text-2xl lg:text-3xl xl:text-4xl font-black mb-4 md:mb-6 text-[#0f2f31]">{title}</h3>
      <div className="text-base md:text-lg lg:text-xl xl:text-2xl w-full border border-[#D7B56D] bg-[#1C3B3E] shadow-lg shadow-neutral-700 gap-12 items-center rounded-2xl md:rounded-3xl lg:rounded-[48px] overflow-hidden">
        <div className="text-[#D7B56D] w-full p-4 md:p-6 lg:p-8 relative min-h-[150px] md:min-h-[200px]">
          <div
            style={{ opacity, transition: 'opacity 0.5s ease-in-out, transform 0.5s ease-in-out' }}
            className="will-change-[opacity,transform]"
          >
            <h4 className="text-xl md:text-2xl lg:text-3xl xl:text-4xl pb-4 md:pb-6 ml-2 md:ml-6 lg:ml-12 font-black bg-linear-to-r from-[#7C622B] to-[#FFD170] bg-clip-text w-fit text-transparent">
              {data[selectedIndex].title}
            </h4>
            <BulletList items={data[selectedIndex].details} className="border border-[#D7B56D] rounded-xl md:rounded-2xl py-4 md:py-6 px-4 md:px-6 lg:px-8 w-full" />
          </div>
        </div>
      </div>
      <div className="flex flex-wrap gap-2 md:gap-3 mt-4 md:mt-6 justify-center">
        {methods.map((method, index) => (
          <button
            key={method}
            onClick={() => onSelect(index)}
            className={`px-3 md:px-4 lg:px-6 py-2 md:py-3 rounded-full text-xs md:text-sm lg:text-base xl:text-lg focus:ring-0 border transition-colors cursor-pointer text-white ${
              index === selectedIndex
                ? 'bg-[#0f2f31] border-[#D7B56D]'
                : 'bg-neutral-400 border-[rgba(215,181,109,0.5)]'
            }`}
          >
            {method}
          </button>
        ))}
      </div>
    </div>
  );
}

export default function Home() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [chosenDelivery, setChosenDelivery] = useState(0);
  const [chosenPackaging, setChosenPackaging] = useState(0);
  const [isHeaderVisible, setIsHeaderVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);
  const [deliveryOpacity, setDeliveryOpacity] = useState(1);
  const [packagingOpacity, setPackagingOpacity] = useState(1);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      if (currentScrollY > lastScrollY && currentScrollY > 100) {
        setIsHeaderVisible(false);
      } else if (currentScrollY < lastScrollY) {
        setIsHeaderVisible(true);
      }
      if (currentScrollY < 10) {
        setIsHeaderVisible(true);
      }
      setLastScrollY(currentScrollY);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [lastScrollY]);

  const createToggleHandler = (setIndex: (val: number) => void, setOpacity: (val: number) => void) => {
    return (index: number) => {
      setOpacity(0);
      setTimeout(() => {
        setIndex(index);
        setOpacity(1);
      }, 250);
    };
  };

  const handleDeliveryChange = createToggleHandler(setChosenDelivery, setDeliveryOpacity);
  const handlePackagingChange = createToggleHandler(setChosenPackaging, setPackagingOpacity);

  return (
    <div className="min-h-screen w-full bg-transparent text-[#0f2f31]" style={{ backgroundImage: 'linear-gradient(rgba(255, 255, 255, 0.4), rgba(255, 255, 255, 0.4)), url(/assets/back.png)', backgroundSize: 'contain', backgroundRepeat: 'repeat', backgroundPosition: 'center top' }}>
      <header className={`top-0 left-0 w-full z-50 fixed bg-[#1C3B3E] border-b border-[rgba(215,181,109,0.2)] shadow-[0_12px_40px_rgba(3,10,12,0.65)] transition-transform duration-600 ease-in-out ${isHeaderVisible ? 'translate-y-0' : '-translate-y-11/12'}`}>
        <div className="w-full mx-auto px-4">
          <div className="hidden xl:flex justify-center py-4">
            <Link href="/" className="flex items-center justify-center">
              <img src="/assets/logo.svg" alt="Злата Русь" className="h-full w-auto object-contain" />
            </Link>
          </div>
          <div className="xl:hidden flex items-center justify-between w-full py-2">
            <Link href="/" className="flex items-center gap-3">
              <img src="/assets/logo.svg" alt="Злата Русь" className="h-12 md:h-16 w-auto object-contain" />
            </Link>
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="text-white p-2 hover:bg-white/10 rounded-lg transition-colors ml-auto"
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
        
        <div className="border-y-2 border-[#D7B56D] hidden lg:block fixed w-full py-2 z-40 bg-[#1C3B3E]/95 backdrop-blur-sm transition-all duration-700 shadow-[0_4px_20px_rgba(215,181,109,0.35)] border-b border-t">
          <div className="max-w-[1200px] w-full mx-auto px-6 py-2 border border-[#D7B56D] rounded-2xl relative flex items-center justify-between">
            <nav className="flex flex-wrap gap-10 items-center">
              {NAV_LINKS.map((link) => (
                <NavLink key={link.href} href={link.href} label={link.label} />
              ))}
            </nav>
            
            <div className="flex items-center gap-3">
              <ContactBox
                icon={
                  <svg className="w-5 h-5 text-[#D7B56D]" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                }
                href={`tel:${formatPhone(CONTACT_INFO.phone)}`}
              >
                <span className="text-md uppercase tracking-wide">{CONTACT_INFO.phone.split(' ')[0]}</span>
              </ContactBox>
              
              <ContactBox
                icon={
                  <svg className="w-5 h-5 text-[#D7B56D]" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                }
                href={`mailto:${CONTACT_INFO.email}`}
              >
                <span className="text-xs uppercase tracking-wide font-semibold">{CONTACT_INFO.email}</span>
              </ContactBox>
            </div>
          </div>
          
          <div className="absolute bottom-0 left-0 right-0 h-px bg-linear-to-r from-transparent via-[rgba(215,181,109,0.6)] to-transparent"></div>
        </div>
        
        <nav className="hidden">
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
        <div className={`xl:hidden absolute top-full left-0 w-full overflow-hidden transition-all duration-500 ease-in-out bg-[#1C3B3E] border-y-2 border-[#D7B56D] ${isMobileMenuOpen ? 'max-h-[500px] opacity-100' : 'max-h-0 opacity-0'}`}>
          <div className="flex flex-col p-4 md:p-6 gap-3 md:gap-4">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-white hover:text-[#D7B56D] text-center py-2 md:py-3 border-b border-white/10 last:border-0 uppercase tracking-[0.2em] md:tracking-[0.3em] font-medium text-xs md:text-sm"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      </header>

      <div className="h-20 md:h-28 lg:h-36 bg-[#1C3B3E]/30"></div>

      <main className="pb-8">
        <section className="relative isolate h-[400px] md:h-[500px] lg:h-[600px] flex items-center justify-center">
          <video
            src="/assets/header-video.mp4"
            autoPlay
            muted
            loop
            playsInline
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-linear-to-b from-[rgba(0,0,0,0.5)] to-[rgb(19,45,49)]" />
          <div className="relative z-10 mx-auto text-center px-4">
            <h1 className="text-xl sm:text-2xl md:text-4xl lg:text-5xl xl:text-7xl text-white/90 font-semibold leading-tight drop-shadow-[0_15px_45px_rgba(0,0,0,0.65)] flex justify-center">
              АЛТАЙСКОЕ МАСЛО ХОЛОДНОГО ОТЖИМА
            </h1>
          </div>
        </section>

        <section id="about" className="py-2 mx-4 overflow-hidden">
          <div className="max-w-[85%] mx-auto px-4">
            <SectionHeader title="О НАС" heading="КАЧЕСТВО АЛТАЯ - НА ВЕСЬ МИР" />
            <div className="py-4 md:py-6 text-base md:text-lg lg:text-xl xl:text-2xl mb-8 grid md:grid-cols-[1.6fr_0.4fr] border border-[#D7B56D] bg-[#1C3B3E] shadow-md shadow-neutral-500 gap-6 md:gap-12 items-center mt-6 md:mt-12 rounded-2xl md:rounded-4xl">
              <div className="p-4 md:p-6 lg:p-8 text-[#D7B56D]">
                <ExpandableText>
                  <p className="mb-4 md:mb-6 leading-6 md:leading-7 lg:leading-9">
                    Алтайский край – это сокровищница России. Наша главная задача – создать уникальный продукт премиум-класса, который станет эталоном качества. Чтобы, глядя на бутылку "Злата Русь" на полке в любом уголке России или за рубежом, люди сразу понимали: это лучшее, что может дать наша земля.
                  </p>
                  <p className="leading-6 md:leading-7 lg:leading-9">
                    Наше масло – это посол Алтая, его силы и чистоты. Мы активно развиваем экспорт, чтобы делиться этим русским качеством с миром. И наш логотип – голова медведя – выбран не случайно. Это символ мощи, надежности и духа нашей великой страны, которую во всем мире знают и уважают.
                  </p>
                </ExpandableText>
              </div>
              <div className="w-36 h-36 md:w-60 md:h-60 lg:w-72 lg:h-72 mx-auto md:mx-0">
                <img src="/assets/circle.svg" alt="Орнамент" className="w-full h-full object-contain p-6" />
              </div>
            </div>
          </div>
        </section>

        <section id="advantages" className="py-2 bg-transparent rounded-[28px] mx-4 overflow-hidden">
          <div className="max-w-[85%] mx-auto px-4">
            <SectionHeader title="ПОЧЕМУ ВЫБИРАЮТ НАС?" heading="НАШИ ПРЕИМУЩЕСТВА" />
            <div className="grid md:grid-cols-3 gap-4 mt-8">
              {ADVANTAGES.map((advantage) => (
                <div key={advantage.title} className="p-4 md:p-6 lg:p-8 rounded-[12px] md:rounded-[16px] border border-[#D7B56D] bg-[#1C3B3E] shadow-lg shadow-neutral-700">
                  <div className="flex items-start gap-3 md:gap-6 mb-4">
                    <div className="shrink-0">
                      <img src={advantage.icon} alt={advantage.title} className="h-12 w-12 md:h-14 md:w-14 lg:h-16 lg:w-16 object-contain" />
                    </div>
                    <div className="flex-1 flex flex-col gap-0.5">
                      <h3 className="text-lg md:text-xl lg:text-2xl xl:text-3xl font-semibold w-fit text-transparent bg-linear-to-r from-[#7C622B] to-[#FFD170] bg-clip-text">{advantage.title}</h3>
                      <p className="text-sm md:text-base text-[#D7B56D]">{advantage.subtitle}</p>
                    </div>
                  </div>
                  <div className="w-11/12 mx-auto my-4 md:my-6 h-px bg-[#D7B56D]"></div>
                  <p className="text-sm md:text-base lg:text-lg leading-6 md:leading-7 text-[#D7B56D] px-2 md:px-4">{advantage.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="partners" className="relative overflow-hidden rounded-[28px] mx-4">
          <div className="relative max-w-[85%] mx-auto px-4">
            <div className="space-y-4 md:space-y-8 text-base md:text-lg lg:text-xl xl:text-2xl mb-6 leading-relaxed rounded-[12px] md:rounded-[16px] p-4 md:p-6 lg:p-8 text-[#D7B56D] bg-[#1C3B3E] border border-[#D7B56D] shadow-lg shadow-neutral-500">
              <ExpandableText>
                {PARTNER_PARAGRAPHS.map((paragraph, index) => (
                  <p key={index} className="px-2 md:px-4 mb-4 last:mb-0">{paragraph}</p>
                ))}
              </ExpandableText>
            </div>
          </div>
        </section>

        <section id="catalog" className="py-2 rounded-[28px] mx-4 overflow-hidden">
          <div className="max-w-[85%] mx-auto px-4 py-2">
            <SectionHeader title="МЫ ПРОИЗВОДИМ ПРЕМИУМ МАСЛА И МУКУ" heading="КАТАЛОГ" />
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6 lg:gap-8 mt-8 mb-6">
              {PRODUCTS.map((product) => (
                <div key={product.name} className="border border-[#D7B56D] relative overflow-hidden rounded-2xl md:rounded-3xl lg:rounded-4xl pt-6 md:pt-8 lg:pt-10 pb-6 md:pb-8 bg-[#1C3B3E] text-center shadow-lg shadow-neutral-500">
                  <div className="absolute inset-x-4 md:inset-x-8 top-6 md:top-10"></div>
                  <div className="w-full mb-4 flex items-center justify-center relative z-10 p-2 md:p-4">
                    <img src={product.image} alt={product.name} className="h-48 md:h-56 lg:h-64 xl:h-72 max-h-72 object-contain" />
                  </div>
                  <div className="relative z-20">
                    <h3 className="text-base md:text-lg lg:text-xl xl:text-2xl mx-auto font-bold mb-2 md:mb-3 uppercase tracking-wide bg-linear-to-r from-[#7C622B] to-[#FFD170] bg-clip-text w-fit text-transparent px-2">{product.name}</h3>
                    <p className="text-sm md:text-base lg:text-lg xl:text-xl text-[#D7B56D] bg-clip-text">Цену уточняйте у менеджера</p>
                    <div className="w-full bg-[#D7B56D] h-px my-4 md:my-6"></div>
                    <a className="bg-transparent hover:underline underline-offset-4 cursor-pointer hover:text-[#fed272] transition-all duration-300 text-sm md:text-base lg:text-lg xl:text-xl border-[#D7B56D] text-[#D7B56D]">
                      Узнать подробнее
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="delivery" className="py-2 bg-transparent rounded-[28px] mx-4 overflow-hidden">
          <div className="max-w-[85%] mx-auto px-4 py-2">
            <div className="text-center mb-8 md:mb-16 flex flex-col items-center">
              <img src="/assets/separator.svg" alt="decor" className="w-full h-auto opacity-70 my-4 md:my-8" />
              <p className="text-lg md:text-2xl lg:text-3xl font-semibold uppercase">КУДА И КАК МЫ ДОСТАВЛЯЕМ?</p>
              <h2 className="text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-semibold uppercase tracking-tight mt-4 w-fit bg-linear-to-r from-[#1C3B3E] to-[#19474B] bg-clip-text text-transparent">ДОСТАВКА</h2>
            </div>
            <div className="px-4 md:px-6 lg:px-10 py-4 md:py-6 rounded-2xl md:rounded-3xl lg:rounded-4xl text-base md:text-lg lg:text-xl xl:text-2xl mb-8 md:mb-12 mt-6 md:mt-8 bg-[#1C3B3E] text-[#D7B56D] border border-[#D7B56D] shadow-lg shadow-neutral-700">
              <ul className="space-y-1 leading-relaxed">
                {DELIVERY_NOTICE.map((item, index) => (
                  <li key={index} className="flex items-start">
                    <span className="mr-2 md:mr-3 text-[#D7B56D] text-lg md:text-xl lg:text-2xl">•</span>
                    <span className={index % 2 === 1 ? "underline underline-offset-4 md:underline-offset-8" : ""}>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="w-full mt-8 space-y-12">
              <ToggleSection
                title="Способы доставки:"
                methods={DELIVERY_METHODS}
                data={DELIVERY_METHODS_DATA}
                selectedIndex={chosenDelivery}
                opacity={deliveryOpacity}
                onSelect={handleDeliveryChange}
              />
              <ToggleSection
                title="Способы транспортировки:"
                methods={PACKAGING_METHODS}
                data={PACKAGING_METHODS_DATA}
                selectedIndex={chosenPackaging}
                opacity={packagingOpacity}
                onSelect={handlePackagingChange}
              />
            </div>
          </div>
        </section>

        <section id="contacts" className="py-2 rounded-[28px] mx-4 overflow-hidden">
          <div className="max-w-[85%] mx-auto px-4 py-2">
            <div className="text-center flex flex-col items-center mb-8 md:mb-16">
              <img src="/assets/separator.svg" alt="decor" className="w-full h-auto opacity-70 my-4 md:my-8" />
              <p className="text-lg md:text-2xl lg:text-3xl font-semibold uppercase">СВЯЖИТЕСЬ С НАМИ:</p>
              <h2 className="text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-semibold uppercase tracking-tight mt-4 md:mt-6 w-fit bg-linear-to-r from-[#1C3B3E] to-[#19474B] bg-clip-text text-transparent">КОНТАКТЫ</h2>
            </div>
            <div className="grid md:grid-cols-[0.8fr_1.2fr] gap-8 md:gap-16 lg:gap-32 mt-6 md:mt-8">
              <div>
                <h3 className="text-lg md:text-xl lg:text-2xl font-semibold mb-3 md:mb-4 text-[#0f2f31]">Оставьте вашу заявку:</h3>
                <div className="p-4 md:p-6 lg:p-8 rounded-[12px] md:rounded-[16px] bg-[#1C3B3E] border border-[#D7B56D] shadow-lg shadow-neutral-700">
                  <p className="text-[#D7B56D] leading-6 md:leading-7 lg:leading-8 mb-4 md:mb-6 text-base md:text-lg lg:text-xl xl:text-2xl">
                    Для того, чтобы связаться с нами, заполните форму ниже и оставьте ваши данные.
                  </p>
                  <p className="text-[#D7B56D] leading-6 md:leading-7 lg:leading-8 mb-6 md:mb-8 text-base md:text-lg lg:text-xl xl:text-2xl">
                    Мы гарантируем защиту ваших данных и их конфиденциальность. Менеджер свяжется с вами в течении 3-х рабочих дней.
                  </p>
                  {GOOGLE_FORMS_URL ? (
                    <div className="w-full overflow-hidden rounded-lg">
                      <iframe
                        src={GOOGLE_FORMS_URL}
                        width="100%"
                        height="400"
                        frameBorder="0"
                        marginHeight={0}
                        marginWidth={0}
                        className="w-full"
                        title="Форма обратной связи"
                      >
                        Загрузка…
                      </iframe>
                    </div>
                  ) : (
                    <div className="text-center py-8 md:py-12 text-[#D7B56D] text-base md:text-lg lg:text-xl border-2 border-dashed border-[#D7B56D] rounded-lg">
                      <p>Ссылка на Google Forms будет добавлена позже</p>
                    </div>
                  )}
                </div>
              </div>
              <div className="text-[#D7B56D]">
                <p className="text-2xl md:text-3xl lg:text-4xl xl:text-5xl font-semibold mb-4 md:mb-6 w-fit bg-linear-to-r from-[#1C3B3E] to-[#19474B] bg-clip-text text-transparent">Мы всегда на связи:</p>
                <div className="p-4 md:p-6 lg:p-8 rounded-[12px] md:rounded-[16px] bg-[#1C3B3E] border border-[#D7B56D] shadow-lg shadow-neutral-700">
                  <div className="space-y-4 md:space-y-6">
                    <div>
                      <p className="text-base md:text-lg lg:text-xl xl:text-2xl 2xl:text-3xl">
                        <strong className="font-semibold">Телефон:</strong>{' '}
                        <a href={`tel:${formatPhone(CONTACT_INFO.phone)}`} className="hover:text-[#fed272] transition-colors underline underline-offset-2 md:underline-offset-4">{CONTACT_INFO.phone}</a>
                      </p>
                    </div>
                    <div>
                      <p className="text-base md:text-lg lg:text-xl xl:text-2xl 2xl:text-3xl">
                        <strong className="font-semibold">Email:</strong>{' '}
                        <a href={`mailto:${CONTACT_INFO.email}`} className="hover:text-[#fed272] transition-colors underline underline-offset-2 md:underline-offset-4 break-all">{CONTACT_INFO.email}</a>
                      </p>
                    </div>
                    <div>
                      <p className="text-base md:text-lg lg:text-xl xl:text-2xl 2xl:text-3xl">
                        <strong className="font-semibold">Почтовый адрес:</strong> {CONTACT_INFO.postalAddress}
                      </p>
                    </div>
                    <div>
                      <p className="text-base md:text-lg lg:text-xl xl:text-2xl 2xl:text-3xl">
                        <strong className="font-semibold">Юридический адрес:</strong> {CONTACT_INFO.legalAddress}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <img src="/assets/separator.svg" alt="decor" className="w-full h-auto opacity-70 mt-12" />
          </div>
        </section>
      </main>

      <footer className="pt-8 md:pt-12 lg:pt-16 text-white bg-[#1C3B3E]">
        <div className="max-w-[85%] mx-auto px-4 space-y-8 md:space-y-12">
          <div className="flex flex-col md:flex-row items-center md:items-start gap-x-96 gap-y-8 md:gap-y-16">
            <div className="flex items-center gap-5">
              <div className="h-24 md:h-32 lg:h-36 ml-2 md:ml-4">
                <img src="/assets/logo-footer.svg" alt="Злата Русь" className="h-full w-auto object-contain" />
              </div>
            </div>
            <div className="flex flex-col md:items-start gap-2 md:gap-3 text-center md:text-left border-l border-[#D7B56D] pl-4 md:pl-6">
              {FOOTER_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="text-white/90 hover:text-[#d7b56d] font-semibold text-sm md:text-base lg:text-lg transition-colors"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>
        </div>
        <div className="flex flex-col mt-8 md:mt-12 lg:mt-16 items-center text-center text-xs md:text-sm lg:text-md uppercase text-white/40 bg-[#183336] w-screen h-12 md:h-14 justify-center px-4">
          <p>© 2025 ZLATA RUS - ВСЕ ПРАВА ЗАЩИЩЕНЫ.</p>
        </div>
      </footer>
    </div>
  );
}