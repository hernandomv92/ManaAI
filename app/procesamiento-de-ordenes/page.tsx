import { siteContent } from "@/lib/content";
import ScopeSelector from "./ScopeSelector";
import type { Metadata } from "next";
import { Mail, SlidersHorizontal, Box, Check } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Manrope, IBM_Plex_Mono } from "next/font/google";
import styles from "./orders.module.css";

const route = "/procesamiento-de-ordenes";
const title = "Atiende tus pedidos a tiempo sin que todo dependa de ti";
const description =
  "Automatiza las tareas repetitivas de tus pedidos sin perder el control. En una llamada de 30 minutos identificamos dónde se frena tu proceso y por dónde empezar.";
const schedulingUrl = "https://calendly.com/hernandomv-xnsf/30min";

const checklist = [
  [
    "Revisar lo mismo dos veces",
    "¿Vuelves al correo para confirmar qué pidió el cliente antes de facturar?",
  ],
  [
    "Trabajar fuera de horario",
    "¿Terminas por la noche los pedidos que no alcanzaste a despachar?",
  ],
  [
    "Ser la única persona con la respuesta",
    "¿Tu equipo tiene que preguntarte si ya se facturó o salió un pedido?",
  ],
];

const comparison = [
  [
    "Volvían al PDF para saber qué podían facturar.",
    "Las referencias listas para facturar quedan identificadas.",
  ],
  [
    "Preparaban los documentos de despacho por separado.",
    "Los datos de la orden se usan para preparar la guía de envío.",
  ],
  [
    "Consultaban varios sistemas para responder al cliente.",
    "El equipo sigue cada pedido desde un solo portal.",
  ],
];

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: route },
  openGraph: { title, description, url: route },
  twitter: { title, description },
};

const kickoff = [
  [
    "Entendemos tu proceso",
    "Identificamos dónde se pierde tiempo y qué decisiones quieres conservar.",
  ],
  [
    "Configuramos el cambio",
    "Conectamos y probamos los pasos acordados. Tu equipo no tiene que aprender a configurar herramientas.",
  ],
  [
    "Tú das el visto bueno",
    "Revisamos juntos el resultado. Tú decides cuándo ponerlo en marcha y si quieres ir más allá.",
  ],
];

const display = Manrope({ subsets: ["latin"], variable: "--displayface" });
const mono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["500", "600"],
  variable: "--mono",
});
const icons = [Mail, SlidersHorizontal, Box];

function ScheduleAction() {
  return (
    <a className={styles.cta} href={schedulingUrl}>
      Agendar una llamada
    </a>
  );
}

function OrderPath() {
  return (
    <figure>
      <svg aria-hidden="true" viewBox="0 0 483 430" width="483" height="430">
        <path
          d="M78 127L405 315"
          stroke="var(--navy)"
          opacity=".37"
          strokeDasharray="6 7"
          strokeWidth="2"
        />
        <path
          d="M78 127 C78 209 296 62 337 188 S103 332 129 193 S377 266 245 314 S146 66 242 98 S285 341 172 282 S299 97 308 249 Q313 314 361 315"
          fill="none"
          stroke="var(--blue)"
          strokeWidth="9"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <g transform="translate(78 94) rotate(-12)">
          <rect
            x="-45"
            y="-31"
            width="90"
            height="62"
            rx="4"
            fill="var(--navy)"
          />
          <path
            d="M-43 -28L0 5 43 -28"
            fill="none"
            stroke="var(--white)"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </g>
        <g transform="translate(405 315)">
          <path d="M-41 -21L0 -42 41 -21V24L0 45 -41 24Z" fill="var(--blue)" />
          <path
            d="M-41 -21L0 0 41 -21M0 0V45M-21 -31L20 -10V5"
            fill="none"
            stroke="var(--white)"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </g>
        <text
          x="185"
          y="60"
          textAnchor="middle"
          fill="var(--navy)"
          fontSize="14"
          fontWeight="650"
        >
          Correo
        </text>
        <text
          x="393"
          y="389"
          textAnchor="middle"
          fill="var(--navy)"
          fontSize="14"
          fontWeight="650"
        >
          Despacho
        </text>
        <text
          x="104"
          y="335"
          textAnchor="middle"
          fill="var(--alert)"
          fontSize="15"
          fontWeight="650"
        >
          Revisar
        </text>
        <text
          x="358"
          y="133"
          textAnchor="middle"
          fill="var(--alert)"
          fontSize="15"
          fontWeight="650"
        >
          Copiar
        </text>
        <text
          x="256"
          y="364"
          textAnchor="middle"
          fill="var(--alert)"
          fontSize="15"
          fontWeight="650"
        >
          Corregir
        </text>
      </svg>
      <figcaption>Del correo al despacho, demasiadas vueltas.</figcaption>
    </figure>
  );
}

const orders = [
  {
    number: 1084,
    count: 12,
    status: "Listo para despacho",
    group: "ready",
    invoice: true,
    guide: true,
  },
  {
    number: 1083,
    count: 8,
    status: "Revisar cantidades",
    group: "pending",
    invoice: false,
    guide: false,
  },
  {
    number: 1082,
    count: 16,
    status: "Despachado",
    group: "sent",
    invoice: true,
    guide: true,
  },
  {
    number: 1081,
    count: 5,
    status: "Falta la guía",
    group: "pending",
    invoice: true,
    guide: false,
  },
];

function OrderPreview() {
  return (
    <section className={styles.dashboard}>
      <h2>¿Ya salió el pedido?</h2>
      <p>
        Tu equipo puede responder sin preguntarte a ti. Prueba los filtros para
        ver qué pedidos ya salieron y cuáles necesitan atención.
      </p>
      <div className={styles.desk}>
        <div className={styles.bar}>
          <div>
            <small>Vista de ejemplo</small>
            <h3>Pedidos de hoy</h3>
          </div>
          <fieldset className={styles.filters}>
            <legend className="sr-only">Filtrar por estado</legend>
            <label>
              <input name="estado" type="radio" value="all" defaultChecked />
              Todos
            </label>
            <label>
              <input name="estado" type="radio" value="pending" />
              Por revisar
            </label>
            <label>
              <input name="estado" type="radio" value="sent" />
              Despachados
            </label>
          </fieldset>
        </div>
        <div className={styles.table}>
          <table aria-label="Pedidos de ejemplo">
            <thead>
              <tr>
                {["Pedido", "Contenido", "Factura", "Guía", "Estado"].map(
                  (col) => (
                    <th key={col} scope="col">
                      {col}
                    </th>
                  ),
                )}
              </tr>
            </thead>
            <tbody>
              {orders.map((o) => (
                <tr key={o.number} data-state={o.group}>
                  <th scope="row">OC-{o.number}</th>
                  <td>{o.count} referencias</td>
                  <td>{o.invoice ? "Emitida" : "Pendiente"}</td>
                  <td>{o.guide ? "Asignada" : "Sin asignar"}</td>
                  <td>
                    <b>{o.status}</b>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}

export default function OrderProcessingPage() {
  return (
    <div className={`${styles.page} ${display.variable} ${mono.variable}`}>
      <nav aria-label="Navegación principal">
        <Link className={styles.brand} href="/">
          Lumora Partner
        </Link>
        <div className={styles.links}>
          <a href="#pedidos">Pedidos</a>
          <a href="#caso">Caso Genyx</a>
          <a href="#alcance">Cómo funciona</a>
        </div>
        <ScheduleAction />
      </nav>
      <main>
        <header>
          <div className={styles.stripe} />
          <Image
            src="/images/empresario-pedidos.webp"
            priority
            width={1254}
            height={1254}
            sizes="(max-width: 850px) 93vw, 51vw"
            alt="Un empresario revisa los pedidos de su negocio en una tableta"
            className={styles.portrait}
          />
          <div className={styles.intro}>
            <div className={styles.tag}>Pedidos para pymes farmacéuticas</div>
            <h1>
              Atiende tus
              <br />
              pedidos <em>a tiempo</em>
              <br />
              sin que todo
              <br />
              dependa de ti.
            </h1>
            <p>
              Automatizamos las tareas repetitivas desde que llega la orden
              hasta el despacho. Tu equipo puede avanzar sin esperar por ti y tú
              decides qué aprobar.
            </p>
            <ScheduleAction />
            <p className={styles.note}>
              En 30 minutos identificamos dónde se frena tu proceso y qué
              conviene resolver primero.
            </p>
          </div>
          <div className={styles.float}>
            <i>
              <Check aria-hidden="true" size={20} />
            </i>
            <div>
              <small>Pedido 1084</small>
              <strong>Listo para despacho</strong>
            </div>
          </div>
        </header>
        <section className={styles.problem} id="pedidos">
          <OrderPath />
          <div>
            <h2>¿Cuánto de tu día se va en resolver pedidos?</h2>
            <p>
              Una orden llega cuando estás ocupado. Queda para después. Con las
              prisas, basta con copiar mal una cantidad para retrasar el
              despacho.
            </p>
            <ol className={styles.questions}>
              {checklist.map(([name, question], i) => (
                <li key={name}>
                  <strong aria-hidden="true">0{i + 1}</strong>
                  <div>
                    <h3>{name}</h3>
                    {question}
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>
        <section className={styles.case} id="caso">
          <div className={styles.tag}>Caso real · Genyx</div>
          <h2>
            De buscar en varios sistemas a seguir cada pedido en un solo portal.
          </h2>
          <div className={styles.compare}>
            {["Antes", "Ahora"].map((label, i) => (
              <div key={label}>
                <h3>{label}</h3>
                <ul>
                  {comparison.map((row) => (
                    <li key={row[0]}>
                      {i === 1 ? (
                        <Check size={19} aria-hidden="true" />
                      ) : (
                        <span aria-hidden="true">−</span>
                      )}
                      {row[i]}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>
        <OrderPreview />
        <ScopeSelector />
        <section id="proceso" className={styles.how}>
          <h2>Implementar el cambio no debería darte otro trabajo.</h2>
          <ol className={styles.phases}>
            {kickoff.map(([name, detail], i) => {
              const Icon = icons[i];
              return (
                <li key={name} className={styles.phase}>
                  <b aria-hidden="true">0{i + 1}</b>
                  <Icon aria-hidden="true" strokeWidth={1} />
                  <h3>{name}</h3>
                  <p>{detail}</p>
                </li>
              );
            })}
          </ol>
        </section>
      </main>
      <footer>
        <Image
          src={siteContent.about.story.founder.image}
          alt={siteContent.about.story.founder.name}
          width={144}
          height={144}
          className={styles.founder}
        />
        <div>
          <small>Hernando Morales · Lumora Partner</small>
          <h2>¿Dónde se frenan tus pedidos?</h2>
          <p>
            Cuéntame cómo trabaja tu equipo. En 30 minutos identificaremos el
            cuello de botella y elegiremos un primer paso para resolverlo.
          </p>
          <ScheduleAction />
          <p className={styles.reassurance}>No necesitas preparar nada.</p>
        </div>
      </footer>
      <div className={styles.foot}>
        <Link className={styles.brand} href="/">
          Lumora Partner
        </Link>
        <Link href="/politica-de-privacidad">Política de privacidad</Link>
      </div>
    </div>
  );
}
