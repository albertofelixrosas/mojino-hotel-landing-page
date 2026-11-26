import { useEffect, useState } from "react";

const hotelAddress = "Calle Privada, s/n, Chalaton, 85760 Álamos, Son.";
const encodedAddress = encodeURIComponent(`${hotelAddress}, México`);
const mapsSearchUrl = `https://www.google.com/maps/search/?api=1&query=${encodedAddress}`;
const mapsEmbedUrl = `https://maps.google.com/maps?q=${encodedAddress}&output=embed`;

const navigation = [
  { label: "Inicio", href: "#inicio" },
  { label: "Nosotros", href: "#nosotros" },
  { label: "Servicios", href: "#servicios" },
  { label: "Misión y visión", href: "#inspiracion" },
  { label: "Contacto", href: "#contacto" },
];

const services = [
  {
    number: "01",
    title: "Hospedaje",
    description:
      "Encuentra descanso y comodidad en un entorno lleno de historia y encanto, con una atención cercana y personalizada.",
    image:
      "https://cf.bstatic.com/xdata/images/hotel/max1024x768/419746846.jpg?k=b36f7cfa9533fbc06c253ec516ca0524bdd38699e0d6b23e2b2ad55fded80f9f&o=",
    alt: "Habitación acogedora con detalles cálidos y luz natural",
  },
  {
    number: "02",
    title: "Spa y bienestar",
    description:
      "Regálate un momento para desconectar de la rutina y reconectar con tu bienestar, en calma y a tu propio ritmo.",
    image:
      "https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=1100&q=85",
    alt: "Espacio sereno de spa con luz tenue",
  },
  {
    number: "03",
    title: "Gastronomía",
    description:
      "Disfruta sabores y momentos alrededor de la mesa, en un ambiente acogedor inspirado en la esencia de la región.",
    image:
      "https://visitmexico.com/media/usercontent/68068b7fa9b6a-gastronomi%CC%81a---carne-con-chile-y_gmxdot_jpg",
    alt: "Mesa preparada para una experiencia gastronómica",
  },
];

const values = [
  ["Hospitalidad", "Atención cálida, amable y genuina."],
  ["Autenticidad", "Respeto por la identidad y las tradiciones de Álamos."],
  ["Bienestar", "Experiencias para el descanso y el equilibrio personal."],
  ["Calidad", "Cuidado y dedicación en cada detalle."],
  ["Cercanía", "Un trato personal que crea vínculos significativos."],
  ["Respeto por la historia", "Valoramos el patrimonio cultural de nuestro entorno."],
];

function ArrowIcon({ diagonal = false }: { diagonal?: boolean }) {
  return (
    <svg
      aria-hidden="true"
      className={diagonal ? "arrow-icon arrow-icon--diagonal" : "arrow-icon"}
      viewBox="0 0 20 20"
      fill="none"
    >
      <path d="M3.5 10h12m-5-5 5 5-5 5" />
    </svg>
  );
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const items = document.querySelectorAll<HTMLElement>(".reveal");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 },
    );

    items.forEach((item) => observer.observe(item));
    return () => observer.disconnect();
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      <header className="site-header">
        <a className="brand" href="#inicio" aria-label="Mojino, ir al inicio" onClick={closeMenu}>
          <img src="/ISOTIPO.png" alt="" className="brand__mark" />
          <span className="brand__name">MOJINO</span>
          <span className="brand__place">ÁLAMOS · SONORA</span>
        </a>

        <button
          className={`menu-toggle${menuOpen ? " is-open" : ""}`}
          type="button"
          aria-label={menuOpen ? "Cerrar menú" : "Abrir menú"}
          aria-expanded={menuOpen}
          aria-controls="primary-navigation"
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span />
          <span />
        </button>

        <nav
          id="primary-navigation"
          className={`primary-navigation${menuOpen ? " is-open" : ""}`}
          aria-label="Navegación principal"
        >
          {navigation.map((item) => (
            <a key={item.href} href={item.href} onClick={closeMenu}>
              {item.label}
            </a>
          ))}
          <a className="nav-cta" href="#contacto" onClick={closeMenu}>
            Planea tu visita <ArrowIcon diagonal />
          </a>
        </nav>
      </header>

      <main>
        <section className="hero" id="inicio">
          <div className="hero__image" role="img" aria-label="Detalle decorativo de aves doradas" />
          <div className="hero__shade" />
          <div className="hero__content">
            <p className="eyebrow eyebrow--light"><span /> UNA CASONA, MUCHAS HISTORIAS</p>
            <h1>Un lugar para descansar, disfrutar y <em>reconectar.</em></h1>
            <p className="hero__copy">
              La historia, el bienestar y la gastronomía se encuentran. Vive la esencia de
              Álamos en un espacio creado para disfrutar cada momento.
            </p>
            <div className="hero__actions">
              <a className="button button--light" href="#nosotros">
                Conoce Mojino <ArrowIcon />
              </a>
              <a className="text-link text-link--light" href="#servicios">
                Descubre nuestros servicios
              </a>
            </div>
          </div>
          <div className="hero__note">
            <span className="hero__note-line" />
            <span>Hospitalidad con historia</span>
            <span>Álamos, Sonora</span>
          </div>
{/*
          <a className="hero__scroll" href="#nosotros" aria-label="Desplazarse a la siguiente sección">
            <span>Desliza para descubrir</span>
            <span className="scroll-line" />
          </a>
*/}
        </section>

        <section className="about section-wrap" id="nosotros">
          <div className="about__intro reveal">
            <p className="eyebrow"><span /> NUESTRA ESENCIA</p>
            <h2>Un refugio donde<br />el tiempo <em>se siente distinto.</em></h2>
            <p className="about__body">
              Mojino es un espacio donde la historia y la hospitalidad se unen para ofrecer
              una experiencia única. Desde nuestra casona histórica en Álamos, creamos un
              ambiente de tranquilidad y confort en el que cada detalle invita a disfrutar
              de la cultura, la arquitectura y las tradiciones de nuestra región.
            </p>
            <a className="text-link" href="#inspiracion">
              La historia que nos inspira <ArrowIcon />
            </a>
          </div>
          <div className="about__visual reveal">
            <img
              className="about__photo"
              src={new URL("../about-photo.png", import.meta.url).href}
              alt="Puerta y arco de estilo colonial con una reja de hierro"
              loading="lazy"
            />
            <div className="about__caption">
              <span className="about__caption-mark">M</span>
              <span>El encanto de lo auténtico</span>
            </div>
            <div className="about__stamp" aria-hidden="true">
              <span>MOJINO</span><span>·</span><span>DESDE 1988</span>
            </div>
          </div>
        </section>

        <section className="services" id="servicios">
          <div className="section-wrap">
            <div className="section-heading reveal">
              <div>
                <p className="eyebrow"><span /> MOMENTOS PARA TI</p>
                <h2>Experiencias para <em>disfrutar.</em></h2>
              </div>
              <p className="section-heading__aside">
                Cada momento tiene su propio ritmo. Encuentra el tuyo en Mojino.
              </p>
            </div>
            <div className="service-grid">
              {services.map((service) => (
                <article className="service-card reveal" key={service.number}>
                  {
                    /*
                    <a className="service-card__image-link" href="#contacto" aria-label={`Conoce más sobre ${service.title}`}>
                    <img src={service.image} alt={service.alt} loading="lazy" />
                    <span className="service-card__number">{service.number}</span>
                    <span className="service-card__arrow"><ArrowIcon diagonal /></span>
                  </a>
                    */
                  }
                  <div className="service-card__content">
                    <h3>{service.title}</h3>
                    <p>{service.description}</p>
                    <a className="service-card__link" href="#contacto">
                      Descubrir <ArrowIcon />
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="manifesto" id="inspiracion">
          <div className="manifesto__ornament" aria-hidden="true">✳</div>
          <div className="manifesto__inner reveal">
            <p className="eyebrow eyebrow--light"><span /> LO QUE NOS INSPIRA</p>
            <h2>Honrar lo que fuimos.<br /><em>Cuidar lo que somos.</em></h2>
            <div className="manifesto__columns">
              <article>
                <span className="manifesto__label">01 — NUESTRA MISIÓN</span>
                <p>
                  Brindar experiencias integrales de descanso, bienestar y hospitalidad,
                  combinando la comodidad contemporánea con el encanto histórico y cultural
                  de Álamos. Queremos que cada huésped encuentre tranquilidad y una atención
                  auténtica y personalizada.
                </p>
              </article>
              <article>
                <span className="manifesto__label">02 — NUESTRA VISIÓN</span>
                <p>
                  Ser un referente de hospitalidad boutique en Álamos, reconocido por
                  celebrar la riqueza cultural, arquitectónica y gastronómica de la región,
                  preservar el encanto de nuestro entorno y crear estancias memorables.
                </p>
              </article>
            </div>
          </div>
        </section>

        <section className="values section-wrap">
          <div className="values__heading reveal">
            <p className="eyebrow"><span /> NUESTRA FORMA DE RECIBIRTE</p>
            <h2>Lo que nos <em>define.</em></h2>
          </div>
          <div className="values__grid">
            {values.map(([title, description], index) => (
              <article className="value reveal" key={title}>
                <span className="value__number">0{index + 1}</span>
                <h3>{title}</h3>
                <p>{description}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="location" id="ubicacion">
          <iframe
            className="location__map"
            title={`Mapa de ubicación: ${hotelAddress}`}
            src={mapsEmbedUrl}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
          <div className="location__panel reveal">
            <p className="eyebrow"><span /> AQUÍ COMIENZA TU VIAJE</p>
            <h2>Descubre el encanto de <em>Álamos.</em></h2>
            <p>
              Un destino lleno de historia, arquitectura y tradición. Déjate envolver por
              sus calles y encuentra una experiencia de hospitalidad que conecta con la
              esencia de nuestra región.
            </p>
            <a
              className="text-link"
              href={mapsSearchUrl}
              target="_blank"
              rel="noreferrer"
            >
              Ver ubicación en Google Maps <ArrowIcon diagonal />
            </a>
            <div className="location__coordinates">
              <span className="location__pin" aria-hidden="true">⌖</span>
              <span><strong>{hotelAddress}</strong><br />México</span>
            </div>
          </div>
        </section>

        <section className="contact" id="contacto">
          <div className="contact__inner reveal">
            <p className="eyebrow eyebrow--light"><span /> SERÁ UN GUSTO RECIBIRTE</p>
            <h2>Tu próxima experiencia<br />comienza <em>aquí.</em></h2>
            <p>
              Permítenos ser parte de tu próxima visita a Álamos. Estamos listos para
              recibirte con momentos de descanso, bienestar y hospitalidad.
            </p>
            <a className="button button--light" href="#servicios">
              Conoce nuestros servicios <ArrowIcon />
            </a>
            <span className="contact__note">
              Próximamente, más formas de ponernos en contacto.
            </span>
          </div>
          <div className="contact__seal" aria-hidden="true">
            <div className="contact__seal-mark">
              <img src="/ISOTIPO.png" alt="" />
            </div>
            <span>MOJINO</span>
            <span>ÁLAMOS · SONORA</span>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="footer__main">
          <a className="brand brand--footer" href="#inicio" aria-label="Mojino, volver al inicio">
            <img src="/ISOTIPO.png" alt="" className="brand__mark" />
            <span className="brand__name">MOJINO</span>
            <span className="brand__place">ÁLAMOS · SONORA</span>
          </a>
          <p className="footer__description">
            Hospitalidad con historia. Un espacio para descansar, disfrutar y reconectar.
          </p>
          <nav className="footer__nav" aria-label="Navegación del pie de página">
            {navigation.map((item) => <a key={item.href} href={item.href}>{item.label}</a>)}
          </nav>
          <a
            className="footer__location"
            href={mapsSearchUrl}
            target="_blank"
            rel="noreferrer"
          >
            {hotelAddress} <ArrowIcon diagonal />
          </a>
        </div>
        <div className="footer__bottom">
          <span>© {new Date().getFullYear()} Mojino. Todos los derechos reservados.</span>
          <span>Hecho con cariño en Álamos.</span>
        </div>
      </footer>
    </>
  );
}

export default App;
