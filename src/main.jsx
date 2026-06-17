import React, { useEffect, useMemo, useState } from 'react';
import { createRoot } from 'react-dom/client';
import {
  Ambulance,
  BookOpen,
  CalendarHeart,
  CheckCircle2,
  HeartHandshake,
  Home,
  MapPin,
  Menu,
  Phone,
  ShieldCheck,
  Sparkles,
  Users,
  X,
} from 'lucide-react';
import { QRCodeSVG } from 'qrcode.react';
import {
  contact,
  differentiators,
  galleryPages,
  pages,
  servicesPage,
  structure,
  structureGallery,
} from './content';
import './styles.css';

const icons = {
  ambulance: Ambulance,
  book: BookOpen,
  calendar: CalendarHeart,
  heart: HeartHandshake,
  home: Home,
  phone: Phone,
  shield: ShieldCheck,
  users: Users,
};

const whatsappUrl = `https://wa.me/${contact.whatsappNumber}?text=${encodeURIComponent(
  contact.whatsappMessage,
)}`;

function publicAsset(path) {
  return `${import.meta.env.BASE_URL}${path.replace(/^\/+/, '')}`;
}

const vCard = [
  'BEGIN:VCARD',
  'VERSION:3.0',
  `FN:${contact.representative}`,
  'ORG:Comunidade Terapêutica Recuperando Vidas',
  `TEL;TYPE=CELL:${contact.phoneTel}`,
  'NOTE:Representante para contato com famílias e ponte com a diretoria da clínica.',
  'END:VCARD',
].join('\n');

function App() {
  const [page, setPage] = useState(getInitialPage);
  const [menuOpen, setMenuOpen] = useState(false);
  const [selectedPhoto, setSelectedPhoto] = useState(null);

  useEffect(() => {
    const onHashChange = () => setPage(getInitialPage());
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  useEffect(() => {
    function onKeyDown(event) {
      if (event.key === 'Escape') {
        setSelectedPhoto(null);
      }
    }

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const activePage = useMemo(() => pages.find((item) => item.id === page) || pages[0], [page]);

  function navigate(nextPage) {
    window.location.hash = nextPage === 'home' ? '' : nextPage;
    setPage(nextPage);
    setMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  return (
    <div className="min-h-screen bg-white text-ink">
      <Header
        activePage={activePage.id}
        menuOpen={menuOpen}
        onMenuToggle={() => setMenuOpen((open) => !open)}
        onNavigate={navigate}
      />
      <main>
        {page === 'home' && <HomePage onPhotoOpen={setSelectedPhoto} />}
        {page === 'tratamentos' && <ServicesPage onPhotoOpen={setSelectedPhoto} />}
        {page === 'eventos' && <GalleryPage {...galleryPages.eventos} onPhotoOpen={setSelectedPhoto} />}
        {page === 'aulas' && <GalleryPage {...galleryPages.aulas} onPhotoOpen={setSelectedPhoto} />}
        {page === 'contato' && <ContactPage />}
      </main>
      <Footer onNavigate={navigate} />
      <FloatingWhatsapp />
      {selectedPhoto && <Lightbox photo={selectedPhoto} onClose={() => setSelectedPhoto(null)} />}
    </div>
  );
}

function getInitialPage() {
  const hash = window.location.hash.replace('#', '');
  return pages.some((item) => item.id === hash) ? hash : 'home';
}

function Header({ activePage, menuOpen, onMenuToggle, onNavigate }) {
  return (
    <header className="sticky top-0 z-40 border-b border-ocean-100/80 bg-white/92 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6">
        <button
          className="flex min-w-0 items-center gap-3 text-left"
          onClick={() => onNavigate('home')}
          aria-label="Ir para a página inicial"
        >
          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-garden-100 text-garden-700">
            <HeartHandshake size={24} />
          </span>
          <span>
            <span className="block text-sm font-semibold leading-tight text-ocean-900">
              Recuperando Vidas
            </span>
            <span className="block text-xs text-ink/65">Fabricio Alves</span>
          </span>
        </button>

        <nav className="hidden items-center gap-1 md:flex" aria-label="Navegação principal">
          {pages.map((item) => (
            <NavButton
              key={item.id}
              item={item}
              active={activePage === item.id}
              onClick={() => onNavigate(item.id)}
            />
          ))}
        </nav>

        <button
          className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-ocean-100 text-ocean-900 md:hidden"
          onClick={onMenuToggle}
          aria-label={menuOpen ? 'Fechar menu' : 'Abrir menu'}
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {menuOpen && (
        <div className="border-t border-ocean-100 bg-white px-4 py-3 md:hidden">
          <nav className="mx-auto grid max-w-6xl gap-2" aria-label="Navegação mobile">
            {pages.map((item) => (
              <NavButton
                key={item.id}
                item={item}
                active={activePage === item.id}
                onClick={() => onNavigate(item.id)}
              />
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}

function NavButton({ item, active, onClick }) {
  const Icon = icons[item.icon];

  return (
    <button
      className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium transition ${
        active
          ? 'bg-ocean-900 text-white shadow-sm'
          : 'text-ink/75 hover:bg-ocean-50 hover:text-ocean-900'
      }`}
      onClick={onClick}
    >
      <Icon size={17} />
      {item.label}
    </button>
  );
}

function HomePage({ onPhotoOpen }) {
  return (
    <>
      <section className="overflow-hidden bg-gradient-to-br from-ocean-50 via-white to-garden-50">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-[1.05fr_0.95fr] md:items-center md:py-20">
          <div>
            <p className="mb-4 inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-semibold text-garden-700 shadow-sm">
              <Sparkles size={16} />
              Esperança, cuidado e recomeço
            </p>
            <h1 className="max-w-3xl text-4xl font-bold leading-tight text-ocean-900 sm:text-5xl lg:text-6xl">
              Ajuda humana para quem precisa encontrar tratamento agora
            </h1>
            <p className="mt-5 max-w-2xl text-lg leading-8 text-ink/75">
              A Comunidade Terapêutica Recuperando Vidas acolhe pessoas em tratamento contra o
              alcoolismo e a dependência química. Fabricio Alves orienta famílias no primeiro
              contato com a diretoria da clínica.
            </p>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <PrimaryLink href={whatsappUrl} icon={HeartHandshake}>
                Chamar no WhatsApp
              </PrimaryLink>
              <SecondaryLink href={`tel:${contact.phoneTel}`} icon={Phone}>
                Ligar agora
              </SecondaryLink>
            </div>
          </div>

          <button
            className="hero-visual image-open-button min-h-[420px] rounded-[2rem] shadow-soft"
            style={{
              backgroundImage: `linear-gradient(145deg, rgba(21, 61, 77, 0.12), rgba(75, 169, 109, 0.08)), url("${publicAsset('CT-Recuperando-Vidas.jpeg')}")`,
            }}
            onClick={() =>
              onPhotoOpen({
                src: publicAsset('CT-Recuperando-Vidas.jpeg'),
                alt: 'CT Recuperando Vidas',
              })
            }
            type="button"
            aria-label="Abrir imagem da CT Recuperando Vidas em tela cheia"
          >
            <div className="hero-panel">
              <span>24h</span>
              <strong>Remoções em todo o Brasil</strong>
            </div>
          </button>
        </div>
      </section>

      <Section eyebrow="Sobre a comunidade" title="Tratamento humanizado em ambiente seguro">
        <div className="grid gap-8 lg:grid-cols-[0.95fr_1.05fr] lg:items-start">
          <div className="space-y-4 text-base leading-8 text-ink/75">
            <p>
              A Recuperando Vidas atua no cuidado de alcoólicos e dependentes químicos, oferecendo
              acolhimento em uma rotina estruturada, profissional e familiar.
            </p>
            <p>
              A unidade fica em Suzano-SP e recebe homens, mulheres e adolescentes. O atendimento
              pode ocorrer por internação voluntária ou involuntária, sempre respeitando as
              necessidades de cada família.
            </p>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            {differentiators.map((item) => (
              <div key={item} className="flex gap-3 rounded-lg border border-ocean-100 bg-white p-4">
                <CheckCircle2 className="mt-1 shrink-0 text-garden-500" size={20} />
                <span className="text-sm leading-6 text-ink/75">{item}</span>
              </div>
            ))}
          </div>
        </div>
      </Section>

      <section className="bg-ocean-900 text-white">
        <div className="mx-auto grid max-w-6xl gap-8 px-4 py-14 sm:px-6 md:grid-cols-[0.85fr_1.15fr] md:items-center">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.16em] text-garden-100">
              História do Fabricio Alves
            </p>
            <h2 className="mt-3 text-3xl font-bold leading-tight sm:text-4xl">
              De uma vida recuperada ao compromisso de ajudar outras famílias
            </h2>
          </div>
          <div className="space-y-4 text-base leading-8 text-white/82">
            <p>
              Fabricio Alves viveu a realidade da dependência química e do alcoolismo. Depois da
              própria recuperação, encontrou um novo sentido: orientar pessoas e famílias que
              enfrentam esse momento difícil.
            </p>
            <p>
              Hoje, seu papel é acolher o primeiro pedido de ajuda, ouvir a situação com seriedade
              e fazer a ponte com a diretoria da Comunidade Terapêutica Recuperando Vidas.
            </p>
          </div>
        </div>
      </section>

      <Section eyebrow="Diferenciais" title="Cuidado para diferentes momentos do tratamento">
        <div className="grid gap-4 md:grid-cols-3">
          {structure.map((item) => (
            <Feature key={item.title} {...item} />
          ))}
        </div>
      </Section>

      <Section eyebrow="Estrutura" title="Conheça alguns ambientes da CT Recuperando Vidas">
        <div className="photo-layout">
          {structureGallery.map((item, index) => (
            <PhotoPlaceholder
              key={item.title}
              title={item}
              index={index}
              onPhotoOpen={onPhotoOpen}
            />
          ))}
        </div>
      </Section>

      <section className="bg-garden-50">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-14 sm:px-6 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.16em] text-garden-700">
              Precisa conversar?
            </p>
            <h2 className="mt-2 max-w-2xl text-3xl font-bold leading-tight text-ocean-900">
              Fabricio pode orientar o primeiro contato com discrição e acolhimento.
            </h2>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <PrimaryLink href={whatsappUrl} icon={HeartHandshake}>
              WhatsApp
            </PrimaryLink>
            <SecondaryLink href={`tel:${contact.phoneTel}`} icon={Phone}>
              Ligar
            </SecondaryLink>
          </div>
        </div>
      </section>
    </>
  );
}

function ServicesPage({ onPhotoOpen }) {
  return (
    <>
      <section className="overflow-hidden bg-gradient-to-br from-ocean-900 via-ocean-700 to-garden-700 text-white">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-[1.05fr_0.95fr] md:items-center md:py-20">
          <div>
            <p className="mb-4 inline-flex items-center gap-2 rounded-full bg-white/12 px-4 py-2 text-sm font-semibold text-garden-100 ring-1 ring-white/16">
              <HeartHandshake size={16} />
              {servicesPage.hero.eyebrow}
            </p>
            <h1 className="max-w-4xl text-4xl font-bold leading-tight sm:text-5xl lg:text-6xl">
              {servicesPage.hero.title}
            </h1>
            <p className="mt-5 max-w-2xl text-lg leading-8 text-white/82">{servicesPage.hero.text}</p>
            <p className="mt-4 max-w-2xl text-base font-semibold leading-7 text-garden-100">
              {servicesPage.hero.highlight}
            </p>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <PrimaryLink href={whatsappUrl} icon={HeartHandshake}>
                Falar com Fabricio
              </PrimaryLink>
              <a
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-white/35 bg-white/10 px-6 py-3 font-semibold text-white transition hover:bg-white/16"
                href={`tel:${contact.phoneTel}`}
              >
                <Phone size={20} />
                Ligar agora
              </a>
            </div>
          </div>

          <button
            className="service-hero-visual image-open-button min-h-[420px] rounded-[2rem] shadow-soft"
            style={{
              backgroundImage: `linear-gradient(145deg, rgba(21, 61, 77, 0.12), rgba(75, 169, 109, 0.16)), url("${publicAsset('capela.jpeg')}")`,
            }}
            onClick={() =>
              onPhotoOpen({
                src: publicAsset('capela.jpeg'),
                alt: 'Capela da CT Recuperando Vidas',
              })
            }
            type="button"
            aria-label="Abrir imagem da capela em tela cheia"
          >
            <div className="hero-panel">
              <span>CT</span>
              <strong>Recuperando Vidas</strong>
            </div>
          </button>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6 md:py-16">
        <div className="grid gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:items-start">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.16em] text-garden-700">
              Como funciona
            </p>
            <h2 className="mt-3 text-3xl font-bold leading-tight text-ocean-900 sm:text-4xl">
              Cuidado profissional, acolhimento e orientação para a família
            </h2>
          </div>
          <div className="space-y-5">
            <p className="text-lg leading-8 text-ink/75">{servicesPage.intro}</p>
            <InlineCTA />
          </div>
        </div>
      </section>

      <section className="bg-ocean-50">
        <div className="mx-auto grid max-w-6xl gap-5 px-4 py-12 sm:px-6 md:py-16">
          {servicesPage.sections.map((section, index) => (
            <ServiceSection key={section.title} section={section} showCta={index % 2 === 0} />
          ))}
        </div>
      </section>

      <FabricioContactBlock />
      <FinalServicesCTA />
    </>
  );
}

function ServiceSection({ section, showCta }) {
  const Icon = icons[section.icon];

  return (
    <article className="rounded-lg border border-ocean-100 bg-white p-5 shadow-sm sm:p-6 lg:p-8">
      <div className="grid gap-6 lg:grid-cols-[0.82fr_1.18fr] lg:items-start">
        <div>
          <span className="flex h-12 w-12 items-center justify-center rounded-full bg-garden-100 text-garden-700">
            <Icon size={24} />
          </span>
          <p className="mt-5 text-sm font-semibold uppercase tracking-[0.16em] text-garden-700">
            {section.eyebrow}
          </p>
          <h2 className="mt-3 text-2xl font-bold leading-tight text-ocean-900 sm:text-3xl">
            {section.title}
          </h2>
        </div>
        <div>
          <p className="text-base leading-8 text-ink/75">{section.text}</p>

          {section.items && (
            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              {section.items.map((item) => (
                <div key={item.title} className="rounded-lg border border-ocean-100 bg-ocean-50 p-4">
                  <h3 className="font-semibold text-ocean-900">{item.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-ink/70">{item.text}</p>
                </div>
              ))}
            </div>
          )}

          {section.bullets && (
            <ul className="mt-5 grid gap-3 sm:grid-cols-2">
              {section.bullets.map((item) => (
                <li key={item} className="flex gap-3 rounded-lg bg-ocean-50 p-3 text-sm leading-6 text-ink/75">
                  <CheckCircle2 className="mt-0.5 shrink-0 text-garden-500" size={18} />
                  {item}
                </li>
              ))}
            </ul>
          )}

          {showCta && <InlineCTA className="mt-6" />}
        </div>
      </div>
    </article>
  );
}

function InlineCTA({ className = '' }) {
  return (
    <div className={`flex flex-col gap-3 rounded-lg border border-garden-100 bg-garden-50 p-4 sm:flex-row sm:items-center sm:justify-between ${className}`}>
      <p className="text-sm font-semibold leading-6 text-ocean-900">
        Precisa entender qual caminho faz sentido para sua família?
      </p>
      <PrimaryLink href={whatsappUrl} icon={HeartHandshake}>
        Chamar no WhatsApp
      </PrimaryLink>
    </div>
  );
}

function FabricioContactBlock() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6 md:py-16">
      <div className="rounded-lg border border-ocean-100 bg-white p-5 shadow-sm sm:p-6 lg:p-8">
        <div>
          <span className="flex h-12 w-12 items-center justify-center rounded-full bg-garden-100 text-garden-700">
            <HeartHandshake size={24} />
          </span>
          <p className="mt-5 text-sm font-semibold uppercase tracking-[0.16em] text-garden-700">
            Orientação inicial
          </p>
          <h2 className="mt-3 text-3xl font-bold leading-tight text-ocean-900">
            Fale com Fabricio Alves com sigilo e acolhimento
          </h2>
          <p className="mt-4 text-base leading-8 text-ink/75">
            Se você ou alguém próximo precisa de ajuda para enfrentar a dependência química ou o
            alcoolismo, entre em contato. Fabricio pode ouvir a situação, esclarecer dúvidas e
            orientar sobre as melhores opções de tratamento junto à CT Recuperando Vidas.
          </p>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <PrimaryLink href={whatsappUrl} icon={HeartHandshake}>
              Falar com Fabricio no WhatsApp
            </PrimaryLink>
            <SecondaryLink href={`tel:${contact.phoneTel}`} icon={Phone}>
              Ligar agora
            </SecondaryLink>
          </div>
        </div>
      </div>
    </section>
  );
}

function FinalServicesCTA() {
  return (
    <section className="bg-ocean-900 text-white">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-14 sm:px-6 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.16em] text-garden-100">
            Dê o primeiro passo
          </p>
          <h2 className="mt-3 max-w-3xl text-3xl font-bold leading-tight sm:text-4xl">
            Nossa equipe está preparada para esclarecer dúvidas de forma sigilosa.
          </h2>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row md:shrink-0">
          <PrimaryLink href={whatsappUrl} icon={HeartHandshake}>
            Falar com Fabricio no WhatsApp
          </PrimaryLink>
          <a
            className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-white/35 bg-white px-6 py-3 font-semibold text-ocean-900 transition hover:bg-ocean-50"
            href={`tel:${contact.phoneTel}`}
          >
            <Phone size={20} />
            Ligar agora
          </a>
        </div>
      </div>
    </section>
  );
}

function Section({ eyebrow, title, children }) {
  return (
    <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6 md:py-16">
      <p className="text-sm font-semibold uppercase tracking-[0.16em] text-garden-700">{eyebrow}</p>
      <h2 className="mt-3 max-w-3xl text-3xl font-bold leading-tight text-ocean-900 sm:text-4xl">
        {title}
      </h2>
      <div className="mt-8">{children}</div>
    </section>
  );
}

function Feature({ title, text, icon }) {
  const Icon = icons[icon];

  return (
    <article className="rounded-lg border border-ocean-100 bg-white p-6 shadow-sm">
      <span className="flex h-12 w-12 items-center justify-center rounded-full bg-ocean-50 text-ocean-700">
        <Icon size={24} />
      </span>
      <h3 className="mt-5 text-xl font-semibold text-ocean-900">{title}</h3>
      <p className="mt-3 text-sm leading-7 text-ink/70">{text}</p>
    </article>
  );
}

function GalleryPage({ eyebrow, title, text, items, onPhotoOpen }) {
  return (
    <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6 md:py-16">
      <p className="text-sm font-semibold uppercase tracking-[0.16em] text-garden-700">{eyebrow}</p>
      <h1 className="mt-3 max-w-4xl text-4xl font-bold leading-tight text-ocean-900 sm:text-5xl">
        {title}
      </h1>
      <p className="mt-5 max-w-3xl text-lg leading-8 text-ink/72">{text}</p>
      <div className="gallery-grid mt-10">
        {items.map((item, index) => (
          <PhotoPlaceholder
            key={typeof item === 'string' ? item : item.title}
            title={item}
            index={index}
            onPhotoOpen={onPhotoOpen}
          />
        ))}
      </div>
    </section>
  );
}

function PhotoPlaceholder({ title, index, onPhotoOpen }) {
  const itemTitle = typeof title === 'string' ? title : title.title;
  const itemImage = typeof title === 'string' ? null : title.image;
  const itemImageSrc = itemImage ? publicAsset(itemImage) : null;

  return (
    <figure
      className={`photo-placeholder ${itemImage ? 'has-photo is-clickable' : ''}`}
      onClick={() => itemImageSrc && onPhotoOpen?.({ src: itemImageSrc, alt: itemTitle })}
      onKeyDown={(event) => {
        if (itemImage && (event.key === 'Enter' || event.key === ' ')) {
          event.preventDefault();
          onPhotoOpen?.({ src: itemImageSrc, alt: itemTitle });
        }
      }}
      role={itemImage ? 'button' : undefined}
      tabIndex={itemImage ? 0 : undefined}
    >
      {itemImageSrc && <img className="photo-image" src={itemImageSrc} alt={itemTitle} loading="lazy" />}
      <figcaption className="photo-placeholder-inner">
        <span>{String(index + 1).padStart(2, '0')}</span>
        <strong>{itemTitle}</strong>
        {!itemImage && <small>Adicionar foto vertical</small>}
      </figcaption>
    </figure>
  );
}

function Lightbox({ photo, onClose }) {
  return (
    <div className="lightbox" role="dialog" aria-modal="true" aria-label={photo.alt}>
      <button className="lightbox-backdrop" onClick={onClose} type="button" aria-label="Fechar imagem" />
      <div className="lightbox-content">
        <button className="lightbox-close" onClick={onClose} type="button" aria-label="Fechar imagem">
          <X size={24} />
        </button>
        <img src={photo.src} alt={photo.alt} />
        <p>{photo.alt}</p>
      </div>
    </div>
  );
}

function ContactPage() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6 md:py-16">
      <div className="grid gap-10 lg:grid-cols-[1fr_0.85fr] lg:items-start">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.16em] text-garden-700">
            Contato
          </p>
          <h1 className="mt-3 max-w-3xl text-4xl font-bold leading-tight text-ocean-900 sm:text-5xl">
            Fale com Fabricio Alves
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-8 text-ink/72">
            Um primeiro contato pode ajudar a família a entender os próximos passos com calma,
            respeito e sigilo.
          </p>

          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            <a className="contact-action bg-garden-500 text-white" href={whatsappUrl}>
              <HeartHandshake size={24} />
              <span>
                <strong>WhatsApp</strong>
              </span>
            </a>
            <a className="contact-action bg-ocean-900 text-white" href={`tel:${contact.phoneTel}`}>
              <Phone size={24} />
              <span>
                <strong>{contact.phoneDisplay}</strong>
              </span>
            </a>
          </div>

          <div className="mt-10 grid gap-4 sm:grid-cols-3">
            <Info icon={MapPin} title="Unidade" text="Suzano-SP" />
            <Info icon={Users} title="Público" text="Homens, mulheres e adolescentes" />
            <Info icon={Ambulance} title="Remoções" text="24 horas, em todo o Brasil" />
          </div>
        </div>

        <aside className="rounded-lg border border-ocean-100 bg-ocean-50 p-6">
          <h2 className="text-xl font-semibold text-ocean-900">Salvar contato</h2>
          <p className="mt-2 text-sm leading-6 text-ink/70">
            Aponte a câmera para o QR Code para salvar o contato do Fabricio Alves.
          </p>
          <div className="mt-6 flex justify-center rounded-lg bg-white p-6">
            <QRCodeSVG value={vCard} size={220} fgColor="#153d4d" bgColor="#ffffff" />
          </div>
        </aside>
      </div>
    </section>
  );
}

function Info({ icon: Icon, title, text }) {
  return (
    <div className="rounded-lg border border-ocean-100 bg-white p-4">
      <Icon className="text-garden-700" size={22} />
      <h3 className="mt-3 font-semibold text-ocean-900">{title}</h3>
      <p className="mt-1 text-sm leading-6 text-ink/70">{text}</p>
    </div>
  );
}

function PrimaryLink({ href, icon: Icon, children }) {
  return (
    <a
      className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-garden-500 px-6 py-3 font-semibold text-white shadow-sm transition hover:bg-garden-700"
      href={href}
      target={href.startsWith('http') ? '_blank' : undefined}
      rel={href.startsWith('http') ? 'noreferrer' : undefined}
    >
      <Icon size={20} />
      {children}
    </a>
  );
}

function SecondaryLink({ href, icon: Icon, children }) {
  return (
    <a
      className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-ocean-200 bg-white px-6 py-3 font-semibold text-ocean-900 transition hover:bg-ocean-50"
      href={href}
    >
      <Icon size={20} />
      {children}
    </a>
  );
}

function FloatingWhatsapp() {
  return (
    <a
      className="fixed bottom-5 right-5 z-50 inline-flex h-14 w-14 items-center justify-center rounded-full bg-garden-500 text-white shadow-soft transition hover:bg-garden-700"
      href={whatsappUrl}
      target="_blank"
      rel="noreferrer"
      aria-label="Chamar Fabricio Alves no WhatsApp"
    >
      <HeartHandshake size={27} />
    </a>
  );
}

function Footer({ onNavigate }) {
  return (
    <footer className="border-t border-ocean-100 bg-white">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-8 sm:px-6 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="font-semibold text-ocean-900">Comunidade Terapêutica Recuperando Vidas</p>
          <p className="mt-1 text-sm text-ink/65">
            Atendimento para alcoolismo e dependência química em Suzano-SP, Ferraz de
            Vasconcelos, Itaquaquecetuba, Poá, Mogi das Cruzes e Alto Tietê.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          {pages.map((item) => (
            <button
              key={item.id}
              className="rounded-full px-3 py-2 text-sm text-ink/70 hover:bg-ocean-50 hover:text-ocean-900"
              onClick={() => onNavigate(item.id)}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>
    </footer>
  );
}

createRoot(document.getElementById('root')).render(<App />);
