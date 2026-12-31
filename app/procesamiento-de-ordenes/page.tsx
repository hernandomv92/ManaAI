import { siteContent } from "@/lib/content";
import OrderPreview from "./OrderPreview";
import Workload from "./Workload";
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

const questions = [
  [
    "¿Tengo que cambiar mi sistema de facturación?",
    "Primero revisamos cómo trabajas y qué conexiones permite tu sistema. Si algún paso necesita otra herramienta, lo vemos contigo antes de implementar el cambio.",
  ],
  [
    "¿Puedo empezar sin automatizar la facturación?",
    "Sí. Podemos empezar por recibir las órdenes y revisar las cantidades. Tu equipo puede seguir facturando como lo hace hoy.",
  ],
  [
    "¿Qué pasa si una cantidad no coincide?",
    "Podemos marcar el pedido para revisión y detener ese paso hasta que alguien de tu equipo confirme la cantidad. Tú defines quién lo autoriza.",
  ],
  [
    "¿Cuánto cuesta implementar el cambio?",
    "Depende de los pasos que quieras automatizar y de los sistemas que haya que conectar. En la llamada definimos por dónde empezar para poder cotizar ese alcance.",
  ],
  [
    "¿Qué necesito para la llamada?",
    "Solo contarnos cómo llega un pedido, quién lo procesa y en qué punto suele detenerse. No hace falta enviar documentos ni dar acceso a tus sistemas.",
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

export default function OrderProcessingPage() {
  return (
    <div className={`${styles.page} ${display.variable} ${mono.variable}`}>
      <nav aria-label="Navegación principal">
        <Link className={styles.brand} href="/">
          Lumora Partner
        </Link>
        <div className={styles.links}>
          <a href="#tiempo">Calcula tu tiempo</a>
          <a href="#caso">Caso Genyx</a>
          <a href="#alcance">Cómo funciona</a>
          <a href="#preguntas">Preguntas</a>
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
              Automatizamos la lectura de las órdenes que llegan por correo y la
              preparación de facturas y guías. Si una cantidad no coincide, tu
              equipo puede revisarla antes de despachar.
            </p>
            <div className={styles.actions}>
              <ScheduleAction />
              <a href="#ejemplo">Ver un pedido de ejemplo</a>
            </div>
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
            <h2>¿Qué pasa cuando no estás?</h2>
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
        <Workload>
          <ScheduleAction />
        </Workload>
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
        <section className={styles.faq} id="preguntas">
          <h2>Antes de agendar</h2>
          <div>
            {questions.map(([question, answer]) => (
              <details key={question}>
                <summary>{question}</summary>
                <p>{answer}</p>
              </details>
            ))}
          </div>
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
