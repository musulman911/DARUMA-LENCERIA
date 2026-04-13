import React from 'react';
const categories = ['Conjuntos', 'Corpiños', 'Bombachas', 'Ofertas'];

const products = [
  {
    name: 'Próximamente | Conjuntos',
    price: 'Próximamente',
    sizes: 'Talles a confirmar',
    description: 'Muy pronto vas a encontrar acá los primeros conjuntos reales de Daruma Lencería.',
    image:
      'https://images.unsplash.com/photo-1591369822096-ffd140ec948f?auto=format&fit=crop&w=900&q=80',
  },
  {
    name: 'Próximamente | Corpiños',
    price: 'Próximamente',
    sizes: '85 al 115',
    description: 'Sección lista para sumar corpiños con stock disponible o por encargo.',
    image:
      'https://images.unsplash.com/photo-1618336753974-aae8e04506aa?auto=format&fit=crop&w=900&q=80',
  },
  {
    name: 'Próximamente | Bombachas',
    price: 'Próximamente',
    sizes: '1 al 4',
    description: 'Espacio preparado para cargar partes de abajo, talles y disponibilidad real.',
    image:
      'https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=900&q=80',
  },
  {
    name: 'Próximamente | Ofertas / Destacados',
    price: 'Próximamente',
    sizes: 'Variable',
    description: 'Acá también van a entrar promociones, destacados y nuevos ingresos de la marca.',
    image:
      'https://images.unsplash.com/photo-1581044777550-4cfa60707c03?auto=format&fit=crop&w=900&q=80',
  },
];

const whatsappNumber = '5492657675407';
const instagramUrl = 'https://instagram.com/darumalenceria';
const whatsappMessage = encodeURIComponent(
  'Hola, vengo desde la web de Daruma Lencería y quiero hacer una consulta 💋'
);

function ProductCard({ product }) {
  return (
    <article className="card product-card">
      <div className="product-image-wrap">
        <img src={product.image} alt={product.name} className="product-image" />
      </div>
      <div className="product-body">
        <div className="product-head">
          <h4>{product.name}</h4>
          <span className="price-badge">{product.price}</span>
        </div>
        <p>{product.description}</p>
        <p>
          <strong>Talles:</strong> {product.sizes}
        </p>
        <a
          className="button dark"
          href={`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
            `Hola, quiero consultar por ${product.name} en Daruma Lencería 💋`
          )}`}
          target="_blank"
          rel="noreferrer"
        >
          Consultar por WhatsApp
        </a>
      </div>
    </article>
  );
}

export default function App() {
  return (
    <div className="page">
      <header className="topbar">
        <div className="container topbar-inner">
          <a href="#inicio" className="brand">
            <img src="/logo-daruma.jpeg" alt="Daruma Lencería" className="brand-logo" />
            <div>
              <p className="eyebrow">Ropa íntima</p>
              <h1>Daruma Lencería</h1>
            </div>
          </a>

          <nav className="nav desktop-only">
            <a href="#inicio">Inicio</a>
            <a href="#catalogo">Catálogo</a>
            <a href="#talles">Talles</a>
            <a href="#comprar">Cómo comprar</a>
            <a href="#contacto">Contacto</a>
          </nav>

          <a
            className="button primary"
            href={`https://wa.me/${whatsappNumber}?text=${whatsappMessage}`}
            target="_blank"
            rel="noreferrer"
          >
            WhatsApp
          </a>
        </div>
      </header>

      <main>
        <section id="inicio" className="hero container">
          <div className="hero-copy">
            <p className="pill">Catálogo online</p>
            <h2>Daruma Lencería — delicadeza que se siente.</h2>
            <p className="lead">
              Descubrí una propuesta de ropa íntima femenina con una identidad delicada, sensual y
              elegante. La web arranca como catálogo con atención por WhatsApp y queda lista para
              crecer junto a la marca.
            </p>
            <div className="hero-actions">
              <a className="button primary" href="#catalogo">
                Ver catálogo
              </a>
              <a className="button secondary" href="#talles">
                Guía de talles
              </a>
            </div>
            <div className="hero-badges">
              <div className="card badge-card">
                <strong>Atención personalizada</strong>
                <span>Consultas y pedidos directos.</span>
              </div>
              <div className="card badge-card">
                <strong>Envíos</strong>
                <span>Dentro de Villa Mercedes.</span>
              </div>
              <div className="card badge-card">
                <strong>Pagos</strong>
                <span>Transferencia, efectivo y tarjetas.</span>
              </div>
            </div>
          </div>

          <div className="hero-logo-panel card">
            <img src="/logo-daruma.jpeg" alt="Logo Daruma Lencería" className="hero-logo" />
            <p className="logo-caption">Identidad visual base de la marca.</p>
          </div>
        </section>

        <section className="category-strip">
          <div className="container">
            <p className="section-eyebrow centered">Categorías</p>
            <div className="chips">
              {categories.map((category) => (
                <span className="chip" key={category}>
                  {category}
                </span>
              ))}
            </div>
          </div>
        </section>

        <section id="catalogo" className="container section">
          <div className="section-head">
            <div>
              <p className="section-eyebrow">Daruma Lencería</p>
              <h3>Destacados y nuevos ingresos</h3>
            </div>
            <p className="muted">
              Por ahora esta sección queda en próximamente. La estructura ya está preparada para
              cargar productos, precios, stock y modificaciones sin necesidad de rehacer la web.
            </p>
          </div>

          <div className="product-grid">
            {products.map((product) => (
              <ProductCard key={product.name} product={product} />
            ))}
          </div>
        </section>

        <section id="talles" className="container section">
          <div className="section-head single">
            <div>
              <p className="section-eyebrow">Guía útil</p>
              <h3>Guía de talles</h3>
              <p className="muted">
                Referencia inicial de la marca. Se puede seguir ajustando a medida que definan
                modelos, moldería y medidas exactas.
              </p>
            </div>
          </div>

          <div className="card table-card">
            <div className="table-row table-head">
              <div>Prenda</div>
              <div>Rango</div>
              <div>Modalidad</div>
              <div>Detalle</div>
            </div>
            {[
              ['Bombachas / partes de abajo', 'Talle 1 al 4', 'Stock', 'Según modelo disponible'],
              ['Corpiños / partes de arriba', '85 al 105', 'Stock', 'Sujetos a disponibilidad'],
              ['Corpiños / partes de arriba', 'Más de 105 hasta 115', 'Por encargo', 'Hechos a pedido'],
              ['Modelos seleccionados', 'A medida', 'Encargo', 'Con seña previa'],
            ].map((row) => (
              <div className="table-row" key={row.join('-')}>
                {row.map((cell) => (
                  <div key={cell}>{cell}</div>
                ))}
              </div>
            ))}
          </div>
        </section>

        <section id="comprar" className="container section">
          <div className="section-head single">
            <div>
              <p className="section-eyebrow">Paso a paso</p>
              <h3>Cómo comprar</h3>
            </div>
          </div>

          <div className="info-grid three">
            {[
              {
                title: '1. Elegí tu producto',
                text: 'Mirás el catálogo, elegís el modelo que te gusta y consultás talle, stock o posibilidad de hacerlo por encargo.',
              },
              {
                title: '2. Escribinos',
                text: 'Nos escribís por WhatsApp con el producto que te interesa para confirmar disponibilidad, precio final y modalidad de entrega.',
              },
              {
                title: '3. Coordinamos',
                text: 'Coordinamos pago, retiro o envío dentro de la ciudad. Si es con envío, se abona la totalidad del producto y el envío corre por cuenta del comprador.',
              },
            ].map((item) => (
              <div className="card info-card" key={item.title}>
                <h4>{item.title}</h4>
                <p>{item.text}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="soft-section">
          <div className="container info-grid two">
            <div className="card info-card">
              <p className="section-eyebrow">Pagos</p>
              <h3>Medios de pago</h3>
              <p>
                Aceptamos transferencia, efectivo y tarjetas. La seña se solicita únicamente para
                encargos o modelos hechos a medida.
              </p>
            </div>
            <div className="card info-card">
              <p className="section-eyebrow">Envíos</p>
              <h3>Entregas y envíos</h3>
              <p>
                Hacemos envíos dentro de Villa Mercedes y también se puede retirar. Por ahora no
                realizamos envíos a todo el país.
              </p>
            </div>
          </div>
        </section>

        <section className="container section">
          <div className="info-grid two">
            <div className="card info-card">
              <p className="section-eyebrow">Cambios</p>
              <h3>Políticas de cambio</h3>
              <p>
                Solo se realizan cambios si la prenda llega con falla. La ropa íntima no tiene
                cambio por cuestiones de higiene.
              </p>
            </div>
            <div className="card info-card">
              <p className="section-eyebrow">Edición futura</p>
              <h3>Carga de stock y productos</h3>
              <p>
                Esta versión no necesita usuario admin. Para evitar tocar el código a mano más
                adelante, el siguiente paso recomendado es conectar un CMS editable como Sanity,
                así cargan productos y stock desde un panel. Sanity Studio genera un entorno de
                edición a partir de esquemas definidos por el desarrollador. citeturn548163search5turn548163search15
              </p>
            </div>
          </div>
        </section>

        <section id="contacto" className="container section">
          <div className="contact-box">
            <p className="section-eyebrow on-dark">Contacto</p>
            <h3>¿Querés hacer un pedido o consultar por un modelo?</h3>
            <p>
              Escribinos por WhatsApp o seguinos en Instagram para ver nuevos ingresos, destacados
              y cada novedad de la marca.
            </p>
            <div className="hero-actions">
              <a
                className="button light"
                href={`https://wa.me/${whatsappNumber}?text=${whatsappMessage}`}
                target="_blank"
                rel="noreferrer"
              >
                Hablar por WhatsApp
              </a>
              <a className="button ghost" href={instagramUrl} target="_blank" rel="noreferrer">
                Ver Instagram
              </a>
            </div>
            <p className="contact-location">Villa Mercedes, San Luis</p>
          </div>
        </section>
      </main>

      <a
        className="floating-whatsapp"
        href={`https://wa.me/${whatsappNumber}?text=${whatsappMessage}`}
        target="_blank"
        rel="noreferrer"
      >
        WhatsApp
      </a>

      <footer className="footer">
        <div className="container footer-inner">
          <p>© 2026 Daruma Lencería. Todos los derechos reservados.</p>
          <p>Diseño delicado, sensual y elegante, pensado para crecer con la marca.</p>
        </div>
      </footer>
    </div>
  );
}
