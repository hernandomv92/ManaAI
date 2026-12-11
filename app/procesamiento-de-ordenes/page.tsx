import type { Metadata } from "next";
import { ArrowUpRight, Check } from "lucide-react";

const route = "/procesamiento-de-ordenes";
const title = "Atiende tus pedidos a tiempo sin que todo dependa de ti";
const description =
  "Revisamos contigo cómo pasan tus pedidos del correo a la factura y al despacho. Empezamos por el paso que más tiempo le quita a tu equipo y nos encargamos de configurar y probar el cambio.";
const schedulingUrl = "https://calendly.com/hernandomv-xnsf/30min";
const schedulingNote =
  "Puedes traer una orden sin datos sensibles. Revisaremos dónde se repite el trabajo y qué conviene resolver primero.";

const checklist = [
  "¿Vuelves al correo para comprobar qué pidió el cliente antes de facturar o despachar?",
  "¿Te toca responder fuera de horario porque un pedido quedó sin resolver?",
  "¿Tu equipo tiene que preguntarte si una orden ya se facturó, se despachó o sigue pendiente?",
];

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: route },
  openGraph: { title, description, url: route },
  twitter: { title, description },
};

const kickoff = [
  ["Nos muestras una orden", "Vemos cómo la gestionas hoy y qué pasos quieres conservar bajo tu control."],
  ["Configuramos y probamos", "Nos encargamos de poner a prueba lo acordado. No necesitas saber de tecnología ni aprender a configurar herramientas."],
  ["Revisas el resultado", "Validamos contigo que el proceso funcione como esperas antes de ampliar el alcance."],
];

function ScheduleAction({ placement }: { placement: "hero" | "checklist" | "closing" }) {
  const noteId = `schedule-note-${placement}`;

  return (
    <div>
      <a
        href={schedulingUrl}
        aria-describedby={noteId}
        className="inline-flex min-h-12 max-w-full items-center gap-2 rounded-md bg-[#155EEF] px-4 py-3 text-sm font-semibold text-white hover:bg-[#0B4DD8] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#155EEF]"
      >
        Revisemos tus pedidos
        <ArrowUpRight aria-hidden="true" className="h-4 w-4 shrink-0" />
      </a>
      <p id={noteId} className="mt-2 max-w-sm text-sm leading-5 text-[#46586C] sm:mt-3 sm:leading-6">
        {placement === "checklist"
          ? "Revisaremos un pedido real para ver qué tareas puedes dejar de repetir y qué decisiones quieres seguir tomando."
          : schedulingNote}
      </p>
    </div>
  );
}

export default function OrderProcessingPage() {
  return (
    <div className="min-h-screen bg-white text-[#0B2440]">
      <main>
        <section aria-labelledby="orders-title" className="border-b border-[#D7E0EA] bg-[#F7F9FC]">
          <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#155EEF]">
              Para pymes farmacéuticas que reciben órdenes de compra
            </p>
            <h1 id="orders-title" className="mt-4 max-w-3xl text-[clamp(2.25rem,5.5vw,4rem)] font-semibold leading-[1.08] tracking-tight">
              {title}.
            </h1>
            <p className="mb-6 mt-5 max-w-xl text-base leading-relaxed text-[#46586C] sm:text-lg">
              {description}
            </p>
            <ScheduleAction placement="hero" />
          </div>
        </section>

        <section aria-labelledby="late-order-title" className="border-b border-[#D7E0EA]">
          <div className="mx-auto grid max-w-6xl gap-4 px-4 py-12 sm:px-6 sm:py-16 md:grid-cols-2 md:gap-10 lg:px-8">
            <h2 id="late-order-title" className="max-w-xl text-3xl font-semibold tracking-tight sm:text-4xl">
              Un pedido puede llegar justo cuando no puedes atenderlo.
            </h2>
            <p className="max-w-xl text-base leading-relaxed text-[#46586C]">
              Ves la orden en el correo, pero estás resolviendo otra cosa y la dejas para más tarde. Cuando vuelves a ella, ya no alcanzas a procesarla. Queda para el día siguiente o terminas resolviéndola fuera de horario.
            </p>
          </div>
        </section>

        <aside aria-labelledby="genyx-title" className="mx-auto max-w-6xl px-4 py-7 sm:px-6 sm:py-9 lg:px-8">
          <div className="max-w-3xl border-l-2 border-[#A9BDDA] pl-4 sm:pl-5">
            <h2 id="genyx-title" className="text-sm font-semibold text-[#1249AB]">
              Caso real · Genyx
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#46586C] sm:text-base">
              Organizamos las referencias que podían facturarse y conectamos la preparación de los documentos de despacho. El equipo dejó de volver al PDF para resolver cada paso por separado. También reunimos el seguimiento de los pedidos en un portal, para que el equipo pudiera consultar su estado sin entrar a cada sistema por separado.
            </p>
          </div>
        </aside>

        <section aria-labelledby="order-checklist-title" className="border-y border-[#D7E0EA] bg-[#F7F9FC]">
          <div className="mx-auto grid max-w-6xl gap-6 px-4 py-12 sm:px-6 sm:py-16 md:grid-cols-2 md:gap-10 lg:px-8">
            <h2 id="order-checklist-title" className="max-w-md text-3xl font-semibold tracking-tight sm:text-4xl">
              ¿Cuánto de tu día se va en resolver pedidos?
            </h2>
            <div>
              <ul role="list" className="divide-y divide-[#D7E0EA] border-y border-[#D7E0EA]">
                {checklist.map((item) => (
                  <li key={item} className="flex items-start gap-3 py-4 leading-relaxed">
                    <Check aria-hidden="true" className="mt-1 h-5 w-5 shrink-0 text-[#1249AB]" />
                    {item}
                  </li>
                ))}
              </ul>
              <p className="mb-4 mt-6 leading-relaxed text-[#46586C]">
                Si alguna de estas situaciones te resulta familiar, podemos ayudarte a recuperar parte de ese tiempo.
              </p>
              <ScheduleAction placement="checklist" />
            </div>
          </div>
        </section>

        <section aria-labelledby="delegate-title" className="mx-auto grid max-w-6xl gap-4 px-4 py-12 sm:px-6 sm:py-16 md:grid-cols-2 md:gap-10 lg:px-8">
          <h2 id="delegate-title" className="max-w-xl text-3xl font-semibold tracking-tight sm:text-4xl">
            Consulta el estado de tus pedidos en un solo lugar.
          </h2>
          <p className="max-w-xl text-base leading-relaxed text-[#46586C]">
            Tu equipo puede ver si una orden ya se facturó, si tiene guía cuando corresponde y qué falta para el despacho. Así pueden responderle al cliente sin tener que ir del correo a Siigo y luego a la transportadora para reconstruir lo que pasó.
          </p>
        </section>

        <section aria-labelledby="kickoff-title" className="bg-[#EEF4FF]">
          <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
            <h2 id="kickoff-title" className="text-3xl font-semibold tracking-tight sm:text-4xl">
              Implementar el cambio no debería darte otro trabajo
            </h2>
            <ol className="my-7 grid list-none gap-5 sm:my-9 md:grid-cols-3 md:gap-8" role="list">
              {kickoff.map(([step, detail], index) => (
                <li key={step} className="border-t border-[#A9BDDA] pt-3">
                  <h3 className="text-base font-semibold">
                    <span className="mr-2 text-[#155EEF]">{index + 1}.</span>{step}
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-[#46586C]">{detail}</p>
                </li>
              ))}
            </ol>
            <ScheduleAction placement="closing" />
          </div>
        </section>
      </main>
    </div>
  );
}
