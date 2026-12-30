"use client";

import { useState } from "react";
import styles from "./orders.module.css";

const stages = [
  {
    name: "Recibir",
    automatic: "Extraer del correo las referencias y cantidades del pedido.",
    control: "Tu equipo revisa los datos y decide si acepta la orden.",
  },
  {
    name: "Validar",
    automatic:
      "Leer la orden y señalar cantidades o referencias que no coinciden.",
    control: "Tu equipo resuelve las diferencias antes de facturar.",
  },
  {
    name: "Facturar",
    automatic:
      "Usar los datos validados para preparar la factura sin volver a digitarlos.",
    control: "Tú eliges quién revisa y autoriza la emisión de la factura.",
  },
  {
    name: "Despachar",
    automatic:
      "Preparar la guía de envío y avisar a bodega cuando la orden esté lista.",
    control:
      "Tu equipo confirma la salida de la mercancía y gestiona las excepciones.",
  },
];

export default function ScopeSelector() {
  const [index, setIndex] = useState(1);
  const stage = stages[index];
  return (
    <section id="alcance" className={styles.scope}>
      <h2>Tú decides hasta dónde automatizar.</h2>
      <p>
        Elige una etapa para ver un ejemplo de lo que puedes delegar y lo que
        sigue en tus manos.
      </p>
      <div className={styles.selector}>
        <input
          type="range"
          min={0}
          max={stages.length - 1}
          step={1}
          value={index}
          aria-label="Hasta qué etapa automatizar"
          aria-valuetext={stage.name}
          onChange={(event) => setIndex(event.target.valueAsNumber)}
        />
        <div className={styles.stages}>
          {stages.map(({ name }, i) => (
            <button
              type="button"
              key={name}
              aria-pressed={i === index}
              onClick={() => setIndex(i)}
            >
              {name}
            </button>
          ))}
        </div>
      </div>
      <div className={styles.answers} aria-live="polite" aria-atomic="true">
        <div>
          <h3>Qué puedes automatizar</h3>
          <p>{stage.automatic}</p>
        </div>
        <div>
          <h3>Qué sigues controlando</h3>
          <p>{stage.control}</p>
        </div>
      </div>
    </section>
  );
}
