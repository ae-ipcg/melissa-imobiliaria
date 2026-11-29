import React, { useMemo, useState } from "react";
import {
  Routes,
  Route,
  Link,
  NavLink,
  useParams,
  useNavigate,
} from "react-router-dom";
import {
  Search,
  Menu,
  X,
  MapPin,
  BedDouble,
  Bath,
  Maximize2,
  Heart,
  ArrowRight,
  ChevronDown,
  SlidersHorizontal,
  CheckCircle2,
  ShieldCheck,
  Phone,
  Mail,
  Instagram,
  Linkedin,
  Youtube,
  Play,
  CalendarDays,
  Share2,
  ChevronLeft,
  ChevronRight,
  Building2,
  KeyRound,
  TrendingUp,
  Users,
  Clock3,
  Sparkles,
  Facebook,
  Send,
  Check,
  Home as HomeIcon,
  Filter,
  Map,
  Camera,
  MessageCircle,
} from "lucide-react";
import { Button } from "./components/ui/button";

const properties = [
  {
    id: 1,
    title: "Moradia contemporânea com piscina",
    type: "Vivenda",
    deal: "Comprar",
    location: "Talatona, Luanda",
    price: 285000000,
    beds: 4,
    baths: 5,
    area: 420,
    tag: "Destaque",
    verified: true,
    image:
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=85",
    description:
      "Uma moradia de arquitectura contemporânea, com espaços amplos, acabamentos de qualidade e uma zona exterior pensada para momentos de convívio.",
  },
  {
    id: 2,
    title: "Apartamento elegante com vista aberta",
    type: "Apartamento",
    deal: "Arrendar",
    location: "Talatona, Luanda",
    price: 1800000,
    beds: 3,
    baths: 3,
    area: 185,
    tag: "Novo",
    verified: true,
    image:
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=85",
    description:
      "Apartamento luminoso, com uma distribuição funcional, varanda e áreas sociais confortáveis, numa localização conveniente.",
  },
  {
    id: 3,
    title: "Vivenda familiar em condomínio",
    type: "Vivenda",
    deal: "Comprar",
    location: "Nova Vida, Luanda",
    price: 195000000,
    beds: 4,
    baths: 4,
    area: 360,
    tag: "Verificado",
    verified: true,
    image:
      "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1200&q=85",
    description:
      "Uma casa acolhedora e funcional, inserida num ambiente residencial tranquilo.",
  },
  {
    id: 4,
    title: "Apartamento minimalista e luminoso",
    type: "Apartamento",
    deal: "Arrendar",
    location: "Maianga, Luanda",
    price: 1250000,
    beds: 2,
    baths: 2,
    area: 130,
    tag: "",
    verified: false,
    image:
      "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1200&q=85",
    description:
      "Apartamento de linhas simples, com boa entrada de luz natural e áreas bem aproveitadas.",
  },
  {
    id: 5,
    title: "Moradia de assinatura arquitectónica",
    type: "Vivenda",
    deal: "Comprar",
    location: "Miramar, Luanda",
    price: 410000000,
    beds: 5,
    baths: 6,
    area: 510,
    tag: "Premium",
    verified: true,
    image:
      "https://images.unsplash.com/photo-1600607687644-c7171b42498f?auto=format&fit=crop&w=1200&q=85",
    description:
      "Uma propriedade de carácter singular, com arquitectura marcante e ambientes de representação.",
  },
  {
    id: 6,
    title: "Apartamento moderno junto aos serviços",
    type: "Apartamento",
    deal: "Arrendar",
    location: "Kilamba, Luanda",
    price: 750000,
    beds: 3,
    baths: 2,
    area: 112,
    tag: "",
    verified: false,
    image:
      "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1200&q=85",
    description:
      "Uma solução prática para quem procura conforto e acesso facilitado a serviços essenciais.",
  },
];

const money = (n, deal) =>
  deal === "Arrendar"
    ? `${n.toLocaleString("pt-PT")} Kz / mês`
    : `${n.toLocaleString("pt-PT")} Kz`;
const navItems = [
  ["Início", "/"],
  ["Imóveis", "/imoveis"],
  ["Sobre nós", "/sobre"],
  ["Contactos", "/contactos"],
];

function Logo() {
  return (
    <Link to="/" className="logo-wrap">
      <img
        src="https://drive.google.com/file/d/10iw3iyPfTdJ-Ebyu5eaZF-uLkTqcFlDt/view?usp=drive_link"
        alt="MELISSA Imobiliária"
      />
    </Link>
  );
}

function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="site-header">
      <div className="container header-inner">
        <Logo />
        <nav className={`nav-links ${open ? "nav-open" : ""}`}>
          {navItems.map(([label, to]) => (
            <NavLink
              key={label}
              to={to}
              onClick={() => setOpen(false)}
              className={({ isActive }) =>
                isActive && to !== "#" ? "active" : ""
              }
            >
              {label}
            </NavLink>
          ))}
        </nav>
        <div className="header-actions">
          <button
            className="login-link"
            onClick={() => window.dispatchEvent(new Event("melissa:login"))}
          >
            Entrar
          </button>
          <Link to="/publicar" className="publish-link">
            Publicar imóvel <ArrowRight size={15} />
          </Link>
        </div>
        <button
          className="mobile-menu"
          aria-label={open ? "Fechar menu" : "Abrir menu"}
          onClick={() => setOpen(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>
    </header>
  );
}

function Footer() {
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-top">
          <div className="footer-brand">
            <Logo />
            <p>As melhores oportunidades imobiliárias para si.</p>
            <p className="footer-copy">
              Ligamos pessoas a espaços e oportunidades, com proximidade,
              transparência e conhecimento do mercado angolano.
            </p>
            <div className="socials">
              <a href="#instagram" aria-label="Instagram">
                <Instagram />
              </a>
              <a href="#tiktok" aria-label="TikTok">
                <span className="tiktok">♪</span>
              </a>
              <a href="#youtube" aria-label="YouTube">
                <Youtube />
              </a>
              <a href="#linkedin" aria-label="LinkedIn">
                <Linkedin />
              </a>
            </div>
          </div>
          <div>
            <h4>Explorar</h4>
            <Link to="/imoveis">Comprar imóvel</Link>
            <Link to="/imoveis?deal=Arrendar">Arrendar imóvel</Link>
            <Link to="/imoveis">Imóveis em destaque</Link>
            <Link to="/sobre">Sobre nós</Link>
          </div>
          <div>
            <h4>Empresa</h4>
            <Link to="/contactos">Contactos</Link>
            <Link to="/publicar">Publicar imóvel</Link>
            <a href="#privacidade">Privacidade</a>
            <a href="#termos">Termos e condições</a>
          </div>
          <div className="newsletter">
            <h4>O mercado, na sua caixa de entrada.</h4>
            <p>Receba oportunidades e novidades imobiliárias.</p>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setSent(true);
              }}
            >
              <input
                type="email"
                required
                placeholder="O seu email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
              <button aria-label="Subscrever">
                <Send size={17} />
              </button>
            </form>
            {sent && (
              <small className="success-text">
                <Check size={13} /> Subscrição registada no protótipo.
              </small>
            )}
          </div>
        </div>
        <div className="footer-bottom">
          <span>
            © {new Date().getFullYear()} MELISSA IMOBILIÁRIA, LDA. Todos os
            direitos reservados.
          </span>
          <span>Talatona · Luanda · Angola</span>
        </div>
      </div>
    </footer>
  );
}

function PropertyCard({ p }) {
  const [saved, setSaved] = useState(false);
  return (
    <article className="property-card">
      <div className="property-image-wrap">
        <Link to={`/imovel/${p.id}`}>
          <img src={p.image} alt={p.title} />
        </Link>
        <div className="image-badges">
          {p.tag && <span className="tag-badge">{p.tag}</span>}
          {p.verified && (
            <span className="verified-badge">
              <ShieldCheck size={12} /> Verificado
            </span>
          )}
        </div>
        <button
          className={`save-btn ${saved ? "saved" : ""}`}
          onClick={() => setSaved(!saved)}
          aria-label={saved ? "Remover dos guardados" : "Guardar imóvel"}
        >
          <Heart size={18} fill={saved ? "currentColor" : "none"} />
        </button>
      </div>
      <div className="property-info">
        <div className="property-kicker">
          <span>{p.type}</span>
          <span className="dot" /> <span>{p.deal}</span>
        </div>
        <Link to={`/imovel/${p.id}`} className="property-title">
          {p.title}
        </Link>
        <p className="property-location">
          <MapPin size={14} />
          {p.location}
        </p>
        <div className="property-specs">
          <span>
            <BedDouble />
            {p.beds} quartos
          </span>
          <span>
            <Bath />
            {p.baths} WC
          </span>
          <span>
            <Maximize2 />
            {p.area} m²
          </span>
        </div>
        <div className="property-card-bottom">
          <strong>{money(p.price, p.deal)}</strong>
          <Link to={`/imovel/${p.id}`} aria-label="Ver imóvel">
            <ArrowRight size={19} />
          </Link>
        </div>
      </div>
    </article>
  );
}

function SearchPanel({ compact = false }) {
  const [deal, setDeal] = useState("Comprar"),
    [location, setLocation] = useState(""),
    [type, setType] = useState("Todos os tipos"),
    [price, setPrice] = useState("Qualquer preço");
  const navigate = useNavigate();
  const search = () =>
    navigate(
      `/imoveis?deal=${encodeURIComponent(deal)}&location=${encodeURIComponent(location)}&type=${encodeURIComponent(type)}&price=${encodeURIComponent(price)}`,
    );
  return (
    <div className={`search-panel ${compact ? "compact" : ""}`}>
      <div className="deal-tabs">
        <button
          className={deal === "Comprar" ? "selected" : ""}
          onClick={() => setDeal("Comprar")}
        >
          Comprar
        </button>
        <button
          className={deal === "Arrendar" ? "selected" : ""}
          onClick={() => setDeal("Arrendar")}
        >
          Arrendar
        </button>
      </div>
      <div className="search-fields">
        <label>
          <span>Localização</span>
          <div>
            <MapPin size={22} />
            <input
              placeholder="Ex.: Talatona, Luanda"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
            />
          </div>
        </label>
        <label>
          <span>Tipo de imóvel</span>
          <div>
            <Building2 size={22} />
            <select value={type} onChange={(e) => setType(e.target.value)}>
              <option>Todos os tipos</option>
              <option>Apartamento</option>
              <option>Vivenda</option>
              <option>Terreno</option>
              <option>Escritório</option>
            </select>
            <ChevronDown size={20} />
          </div>
        </label>
        <label>
          <span>Faixa de preço</span>
          <div>
            <KeyRound size={22} />
            <select value={price} onChange={(e) => setPrice(e.target.value)}>
              <option>Qualquer preço</option>
              <option>Até 1.000.000 Kz</option>
              <option>1M – 50M Kz</option>
              <option>50M – 200M Kz</option>
              <option>Mais de 200M Kz</option>
            </select>
            <ChevronDown size={20} />
          </div>
        </label>
        <Button onClick={search}>
          <Search size={22} /> Pesquisar
        </Button>
      </div>
    </div>
  );
}

function Home() {
  return (
    <>
      <section className="hero">
        <div className="hero-photo"></div>
        <div className="hero-shade"></div>
        <div className="container hero-content">
          <h1>
            O seu próximo
            <br />
            <em>imóvel começa aqui.</em>
          </h1>
          <p>
            Encontre oportunidades e soluções para tomar melhores decisões no
            mercado imobiliário.
          </p>
          <SearchPanel />
        </div>
      </section>
      <section className="section container">
        <div className="section-heading">
          <div>
            <h2>
              Imóveis em destaque<span>.</span>
            </h2>
          </div>
          <Link className="text-link" to="/imoveis">
            Explorar todos os imóveis <ArrowRight size={17} />
          </Link>
        </div>
        <div className="property-grid">
          {properties.slice(0, 3).map((p) => (
            <PropertyCard key={p.id} p={p} />
          ))}
        </div>
      </section>
      <section className="editorial-band">
        <div className="container editorial-inner">
          <div className="editorial-image">
            <img
              src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1100&q=85"
              alt="Interior contemporâneo de uma moradia"
            />
          </div>
          <div className="editorial-copy">
            <h2>Uma boa decisão começa com a orientação certa.</h2>
            <p>
              Comprar, vender ou arrendar é uma decisão importante. Estamos aqui
              para tornar o processo mais claro, próximo e informado — com
              atenção às suas necessidades e ao contexto do mercado angolano.
            </p>
            <Link to="/sobre" className="text-link">
              Conheça a MELISSA <ArrowRight size={17} />
            </Link>
          </div>
        </div>
      </section>
      <section className="section container">
        <div className="section-heading">
          <div>
            <h2>
              Explore por categoria<span>.</span>
            </h2>
            <p>Comece pelo tipo de espaço que faz sentido para si.</p>
          </div>
        </div>
        <div className="category-grid">
          <Link to="/imoveis?type=Vivenda" className="category-card">
            <img
              src="https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=700&q=80"
              alt="Vivendas"
            />
            <span>Vivendas</span>
            <small>
              Espaço para viver melhor <ArrowRight size={15} />
            </small>
          </Link>
          <Link to="/imoveis?type=Apartamento" className="category-card">
            <img
              src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=700&q=80"
              alt="Apartamentos"
            />
            <span>Apartamentos</span>
            <small>
              Conforto e localização <ArrowRight size={15} />
            </small>
          </Link>
          <Link to="/imoveis?type=Terreno" className="category-card">
            <img
              src="https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=700&q=80"
              alt="Terrenos"
            />
            <span>Terrenos</span>
            <small>
              O potencial começa aqui <ArrowRight size={15} />
            </small>
          </Link>
        </div>
      </section>
      <section className="cta-section">
        <div className="container cta-inner">
          <div>
            <div className="eyebrow light">Tem um imóvel?</div>
            <h2>O próximo passo pode começar consigo.</h2>
            <p>
              Partilhe os detalhes do seu imóvel. A nossa equipa entrará em
              contacto para compreender como podemos ajudar.
            </p>
          </div>
          <Link to="/publicar" className="cta-button">
            Quero anunciar um imóvel <ArrowRight size={17} />
          </Link>
        </div>
      </section>
    </>
  );
}

function Explore() {
  const params = new URLSearchParams(window.location.search);
  const [deal, setDeal] = useState(params.get("deal") || "Todos"),
    [type, setType] = useState(params.get("type") || "Todos os tipos"),
    [location, setLocation] = useState(params.get("location") || ""),
    [verified, setVerified] = useState(false),
    [maxPrice, setMaxPrice] = useState(""),
    [mobileFilters, setMobileFilters] = useState(false);
  const filtered = useMemo(
    () =>
      properties.filter(
        (p) =>
          (deal === "Todos" || p.deal === deal) &&
          (type === "Todos os tipos" || p.type === type) &&
          (!location ||
            p.location.toLowerCase().includes(location.toLowerCase())) &&
          (!verified || p.verified) &&
          (!maxPrice || p.price <= Number(maxPrice)),
      ),
    [deal, type, location, verified, maxPrice],
  );
  const filters = (
    <>
      <div className="filter-group">
        <h4>Finalidade</h4>
        <div className="filter-pills">
          <button
            className={deal === "Todos" ? "on" : ""}
            onClick={() => setDeal("Todos")}
          >
            Todos
          </button>
          <button
            className={deal === "Comprar" ? "on" : ""}
            onClick={() => setDeal("Comprar")}
          >
            Comprar
          </button>
          <button
            className={deal === "Arrendar" ? "on" : ""}
            onClick={() => setDeal("Arrendar")}
          >
            Arrendar
          </button>
        </div>
      </div>
      <div className="filter-group">
        <h4>Localização</h4>
        <div className="filter-input">
          <MapPin size={16} />
          <input
            placeholder="Zona ou município"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
          />
        </div>
      </div>
      <div className="filter-group">
        <h4>Tipo de imóvel</h4>
        <select
          className="filter-select"
          value={type}
          onChange={(e) => setType(e.target.value)}
        >
          <option>Todos os tipos</option>
          <option>Apartamento</option>
          <option>Vivenda</option>
          <option>Terreno</option>
          <option>Escritório</option>
        </select>
      </div>
      <div className="filter-group">
        <h4>Preço máximo (Kz)</h4>
        <input
          className="filter-select"
          type="number"
          placeholder="Sem limite"
          value={maxPrice}
          onChange={(e) => setMaxPrice(e.target.value)}
        />
      </div>
      <div className="filter-group">
        <label className="check-filter">
          <input
            type="checkbox"
            checked={verified}
            onChange={(e) => setVerified(e.target.checked)}
          />{" "}
          Apenas imóveis verificados
        </label>
      </div>
      <button
        className="clear-filters"
        onClick={() => {
          setDeal("Todos");
          setType("Todos os tipos");
          setLocation("");
          setVerified(false);
          setMaxPrice("");
        }}
      >
        Limpar filtros
      </button>
    </>
  );
  return (
    <main className="container page-content">
      <div className="page-title-row">
        <div>
          <h1>
            Explore imóveis<span>.</span>
          </h1>
          <p>Descubra espaços e oportunidades em Luanda.</p>
        </div>
        <Button
          variant="secondary"
          className="mobile-filter-button"
          onClick={() => setMobileFilters(true)}
        >
          <SlidersHorizontal size={16} /> Filtros
        </Button>
      </div>
      <div className="explore-layout">
        <aside className="filter-sidebar">
          <div className="filter-head">
            <h3>Filtros</h3>
            <SlidersHorizontal size={17} />
          </div>
          {filters}
        </aside>
        <div className="results-area">
          <div className="results-toolbar">
            <span>
              <b>{filtered.length}</b> imóveis encontrados
            </span>
            <select aria-label="Ordenar imóveis">
              <option>Mais recentes</option>
              <option>Preço: menor para maior</option>
              <option>Preço: maior para menor</option>
            </select>
          </div>
          {filtered.length ? (
            <div className="property-grid">
              {filtered.map((p) => (
                <PropertyCard key={p.id} p={p} />
              ))}
            </div>
          ) : (
            <div className="empty-state">
              <div>
                <Search size={28} />
              </div>
              <h3>Não encontrámos imóveis com estes critérios.</h3>
              <p>
                Experimente ajustar os filtros ou pesquisar outra localização.
              </p>
              <Button
                variant="secondary"
                onClick={() => {
                  setDeal("Todos");
                  setType("Todos os tipos");
                  setLocation("");
                  setVerified(false);
                  setMaxPrice("");
                }}
              >
                Limpar filtros
              </Button>
            </div>
          )}
        </div>
      </div>
      {mobileFilters && (
        <div className="modal-backdrop" onClick={() => setMobileFilters(false)}>
          <div
            className="mobile-filter-sheet"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="modal-head">
              <h3>Filtrar imóveis</h3>
              <button onClick={() => setMobileFilters(false)}>
                <X />
              </button>
            </div>
            {filters}
            <Button block onClick={() => setMobileFilters(false)}>
              Ver {filtered.length} imóveis
            </Button>
          </div>
        </div>
      )}
    </main>
  );
}

function PropertyDetail() {
  const { id } = useParams();
  const p = properties.find((x) => x.id === Number(id)) || properties[0];
  const [modal, setModal] = useState("");
  const [saved, setSaved] = useState(false);
  return (
    <main className="container detail-page">
      <div className="breadcrumb">
        <Link to="/">Início</Link>
        <ChevronRight size={13} />
        <Link to="/imoveis">Imóveis</Link>
        <ChevronRight size={13} />
        <span>{p.title}</span>
      </div>
      <div className="detail-heading">
        <div>
          <div className="property-kicker">
            {p.type} <span className="dot" /> {p.deal}
          </div>
          <h1>{p.title}</h1>
          <p>
            <MapPin size={16} />
            {p.location}
          </p>
        </div>
        <div className="detail-price">
          <strong>{money(p.price, p.deal)}</strong>
          <span>Preço anunciado</span>
        </div>
      </div>
      <div className="gallery">
        <div className="gallery-main">
          <img src={p.image} alt={p.title} />
          <span className="gallery-count">
            <Camera size={14} /> 1 / 8 fotografias
          </span>
        </div>
        <div className="gallery-side">
          <img
            src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=700&q=80"
            alt="Interior do imóvel"
          />
          <img
            src="https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=700&q=80"
            alt="Sala do imóvel"
          />
        </div>
      </div>
      <div className="detail-actions">
        <span className="verified-inline">
          <ShieldCheck size={16} />{" "}
          {p.verified
            ? "Imóvel verificado pela MELISSA"
            : "Informação sujeita a validação"}
        </span>
        <div>
          <button onClick={() => setSaved(!saved)}>
            <Heart size={17} fill={saved ? "currentColor" : "none"} />{" "}
            {saved ? "Guardado" : "Guardar"}
          </button>
          <button
            onClick={() => navigator.clipboard?.writeText(window.location.href)}
          >
            <Share2 size={17} /> Partilhar
          </button>
        </div>
      </div>
      <div className="detail-layout">
        <div className="detail-main">
          <section className="detail-section">
            <h2>Características do imóvel</h2>
            <div className="detail-spec-grid">
              <div>
                <BedDouble />
                <b>{p.beds}</b>
                <span>Quartos</span>
              </div>
              <div>
                <Bath />
                <b>{p.baths}</b>
                <span>Casas de banho</span>
              </div>
              <div>
                <Maximize2 />
                <b>{p.area} m²</b>
                <span>Área</span>
              </div>
              <div>
                <Building2 />
                <b>{p.type}</b>
                <span>Tipologia</span>
              </div>
            </div>
          </section>
          <section className="detail-section">
            <h2>Sobre este imóvel</h2>
            <p>
              {p.description} A equipa MELISSA poderá esclarecer dúvidas e
              ajudar a agendar uma visita para conhecer o espaço.
            </p>
          </section>
          <section className="verification-card">
            <div className="verification-icon">
              <ShieldCheck />
            </div>
            <div>
              <h3>Verificação MELISSA IMOBILIÁRIA, LDA.</h3>
              <p>
                {p.verified
                  ? "Este anúncio está assinalado como verificado no protótipo. A validação documental e física deve ser confirmada pela equipa antes de qualquer compromisso."
                  : "Este imóvel ainda não apresenta o selo de verificação. Solicite informações adicionais à equipa."}
              </p>
              <span>
                <CheckCircle2 size={14} /> Transparência em cada etapa
              </span>
            </div>
          </section>
          <section className="detail-section">
            <h2>Localização</h2>
            <div className="map-placeholder">
              <Map size={28} />
              <b>{p.location}</b>
            </div>
          </section>
        </div>
        <aside className="contact-card">
          <div className="agent-top">
            <div className="agent-avatar">M</div>
            <div>
              <b>Equipa MELISSA</b>
              <span>Mediação imobiliária</span>
            </div>
            <span className="online-dot" />
          </div>
          <h3>Interessado neste imóvel?</h3>
          <p>Fale connosco para obter mais informações ou marcar uma visita.</p>
          <Button block onClick={() => setModal("contact")}>
            <MessageCircle size={17} /> Contactar
          </Button>
          <Button block variant="secondary" onClick={() => setModal("visit")}>
            <CalendarDays size={17} /> Agendar visita
          </Button>
          <small>
            <ShieldCheck size={13} /> Os seus dados são tratados com
            confidencialidade.
          </small>
        </aside>
      </div>
      <section className="section related-section">
        <div className="section-heading">
          <div>
            <div className="eyebrow">Pode também interessar-lhe</div>
            <h2>
              Imóveis semelhantes<span>.</span>
            </h2>
          </div>
        </div>
        <div className="property-grid">
          {properties
            .filter((x) => x.id !== p.id)
            .slice(0, 3)
            .map((x) => (
              <PropertyCard key={x.id} p={x} />
            ))}
        </div>
      </section>
      {modal && (
        <ContactModal mode={modal} onClose={() => setModal("")} property={p} />
      )}
    </main>
  );
}

function ContactModal({ mode, onClose, property }) {
  const [done, setDone] = useState(false);
  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="contact-modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal-head">
          <div>
            <div className="eyebrow">
              {mode === "visit" ? "Agendamento" : "Contacto"}
            </div>
            <h3>
              {mode === "visit"
                ? "Agende uma visita"
                : "Fale com a nossa equipa"}
            </h3>
          </div>
          <button onClick={onClose}>
            <X />
          </button>
        </div>
        {done ? (
          <div className="form-success">
            <div>
              <Check size={25} />
            </div>
            <h3>Pedido registado!</h3>
            <p>
              Esta é uma confirmação demonstrativa. A integração com o sistema
              de contactos será feita no backend.
            </p>
            <Button onClick={onClose}>Concluir</Button>
          </div>
        ) : (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              setDone(true);
            }}
            className="contact-form"
          >
            <p className="modal-property">
              {property?.title || "MELISSA IMOBILIÁRIA, LDA."}
            </p>
            <label>
              Nome completo
              <input required placeholder="Como se chama?" />
            </label>
            <label>
              Telefone / WhatsApp
              <input required placeholder="+244 9XX XXX XXX" />
            </label>
            <label>
              Email (opcional)
              <input type="email" placeholder="nome@email.com" />
            </label>
            {mode === "visit" && (
              <>
                <label>
                  Data preferencial
                  <input type="date" required />
                </label>
                <label>
                  Período
                  <select>
                    <option>Manhã</option>
                    <option>Tarde</option>
                    <option>Flexível</option>
                  </select>
                </label>
              </>
            )}
            <label>
              Mensagem
              <textarea rows="3" placeholder="Escreva a sua mensagem..." />
            </label>
            <Button block type="submit">
              {mode === "visit" ? "Solicitar visita" : "Enviar mensagem"}{" "}
              <ArrowRight size={16} />
            </Button>
            <small>
              Ao enviar, concorda em ser contactado sobre este pedido.
            </small>
          </form>
        )}
      </div>
    </div>
  );
}

function About() {
  return (
    <main>
      <section className="simple-hero container">
        <h1>
          Ligamos pessoas
          <br />a novas possibilidades<span>.</span>
        </h1>
        <p>
          A MELISSA IMOBILIÁRIA, LDA. nasceu com um propósito claro: aproximar
          pessoas que desejam comprar, vender ou arrendar imóveis, através de um
          serviço profissional, transparente e próximo.
        </p>
        {/* <img
          src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1600&q=85"
          alt="Arquitectura contemporânea"
        /> */}
        <img
          src="https://drive.google.com/file/d/10iw3iyPfTdJ-Ebyu5eaZF-uLkTqcFlDt/view?usp=drive_link"
          alt="Logotipo MELISSA IMOBILIÁRIA"
        />
      </section>
      <section className="section container about-values">
        <div>
          <div className="eyebrow">A nossa forma de trabalhar</div>
          <h2>
            O imóvel é importante.
            <br />A relação é essencial.
          </h2>
        </div>
        <div className="values-grid">
          <article>
            <ShieldCheck />
            <h3>Confiança</h3>
            <p>
              Construímos relações assentes na clareza, responsabilidade e
              transparência.
            </p>
          </article>
          <article>
            <Users />
            <h3>Proximidade</h3>
            <p>
              Ouvimos cada pessoa e procuramos compreender o que realmente
              precisa.
            </p>
          </article>
          <article>
            <TrendingUp />
            <h3>Conhecimento</h3>
            <p>
              Valorizamos a leitura do mercado e a informação que apoia boas
              decisões.
            </p>
          </article>
        </div>
      </section>
    </main>
  );
}

function ContactPage() {
  const [sent, setSent] = useState(false);
  return (
    <main className="container contact-page">
      <div className="eyebrow">Estamos por perto</div>
      <h1>
        Vamos conversar<span>.</span>
      </h1>
      <p className="page-lead">
        Conte-nos o que procura. A nossa equipa está disponível para o orientar.
      </p>
      <div className="contact-page-grid">
        <div className="contact-details">
          <div>
            <MapPin />
            <span>
              <b>Localização</b>Talatona, Luanda, Angola
            </span>
          </div>
          <div>
            <Phone />
            <span>
              <b>Telefone</b>+244 933 123 321
            </span>
          </div>
          <div>
            <Mail />
            <span>
              <b>Email</b>melissa@imobiliaria.com
            </span>
          </div>
          <div className="contact-hours">
            <Clock3 />
            <span>
              <b>Atendimento</b>Mediante agendamento
            </span>
          </div>
        </div>
        {sent ? (
          <div className="form-success contact-success">
            <div>
              <Check />
            </div>
            <h3>Mensagem preparada!</h3>
            <p>
              A sua mensagem foi registada. A MELISSA IMOBILIÁRIA, LDA. entrará
              em contacto em breve.
            </p>
          </div>
        ) : (
          <form
            className="contact-form contact-page-form"
            onSubmit={(e) => {
              e.preventDefault();
              setSent(true);
            }}
          >
            <label>
              Nome
              <input required placeholder="O seu nome" />
            </label>
            <label>
              Email
              <input type="email" required placeholder="nome@email.com" />
            </label>
            <label>
              Assunto
              <select>
                <option>Comprar um imóvel</option>
                <option>Arrendar um imóvel</option>
                <option>Vender / anunciar imóvel</option>
                <option>Outro assunto</option>
              </select>
            </label>
            <label>
              Mensagem
              <textarea rows="4" required placeholder="Como podemos ajudar?" />
            </label>
            <Button type="submit">
              Enviar mensagem <ArrowRight size={16} />
            </Button>
          </form>
        )}
      </div>
    </main>
  );
}

function Publish() {
  const [done, setDone] = useState(false);
  return (
    <main className="container contact-page publish-page">
      <div className="eyebrow">Anuncie connosco</div>
      <h1>
        O seu imóvel merece
        <br />
        ser encontrado<span>.</span>
      </h1>
      <p className="page-lead">
        Partilhe algumas informações e a equipa MELISSA entrará em contacto.
      </p>
      {done ? (
        <div className="form-success">
          <div>
            <Check />
          </div>
          <h3>Pedido submetido!</h3>
          <p>
            Este é um fluxo demonstrativo. Os dados ainda não são enviados para
            um servidor.
          </p>
        </div>
      ) : (
        <form
          className="publish-form"
          onSubmit={(e) => {
            e.preventDefault();
            setDone(true);
          }}
        >
          <div className="form-two">
            <label>
              Nome do proprietário
              <input required placeholder="Nome completo" />
            </label>
            <label>
              Telefone / WhatsApp
              <input required placeholder="+244 9XX XXX XXX" />
            </label>
            <label>
              Finalidade
              <select>
                <option>Venda</option>
                <option>Arrendamento</option>
              </select>
            </label>
            <label>
              Tipo de imóvel
              <select>
                <option>Vivenda</option>
                <option>Apartamento</option>
                <option>Terreno</option>
                <option>Comercial</option>
              </select>
            </label>
            <label className="full-field">
              Localização
              <input required placeholder="Bairro, município, província" />
            </label>
            <label className="full-field">
              Informações adicionais
              <textarea
                rows="4"
                placeholder="Descreva brevemente o imóvel..."
              />
            </label>
          </div>
          <Button type="submit">
            Enviar dados do imóvel <ArrowRight size={16} />
          </Button>
        </form>
      )}
    </main>
  );
}

function LoginModal({ close }) {
  return (
    <div className="modal-backdrop" onClick={close}>
      <div
        className="contact-modal login-modal"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="modal-head">
          <div>
            <div className="eyebrow">Área reservada</div>
            <h3>Bem-vindo de volta</h3>
          </div>
          <button onClick={close}>
            <X />
          </button>
        </div>
        <form
          className="contact-form"
          onSubmit={(e) => {
            e.preventDefault();
            alert("Autenticação indisponível por enquanto.");
          }}
        >
          <label>
            Email
            <input type="email" required placeholder="nome@email.com" />
          </label>
          <label>
            Palavra-passe
            <input type="password" required placeholder="A sua palavra-passe" />
          </label>
          <Button block type="submit">
            Entrar <ArrowRight size={16} />
          </Button>
          <small>
            Área de autenticação demonstrativa. Sem criação de conta nesta
            versão.
          </small>
        </form>
      </div>
    </div>
  );
}

export default function App() {
  const [login, setLogin] = useState(false);
  React.useEffect(() => {
    const fn = () => setLogin(true);
    window.addEventListener("melissa:login", fn);
    return () => window.removeEventListener("melissa:login", fn);
  }, []);
  return (
    <>
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/imoveis" element={<Explore />} />
        <Route path="/imovel/:id" element={<PropertyDetail />} />
        <Route path="/sobre" element={<About />} />
        <Route path="/contactos" element={<ContactPage />} />
        <Route path="/publicar" element={<Publish />} />
        <Route
          path="*"
          element={
            <main className="container page-content">
              <h1>
                Página não encontrada<span>.</span>
              </h1>
              <Link to="/">Voltar ao início</Link>
            </main>
          }
        />
      </Routes>
      <Footer />
      {login && <LoginModal close={() => setLogin(false)} />}
    </>
  );
}
