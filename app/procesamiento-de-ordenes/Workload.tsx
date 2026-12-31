"use client";
import { useState } from "react";
import styles from "./orders.module.css";

const fields = [
  { id: "orders", label: "Pedidos por semana", max: 9999 },
  { id: "minutes", label: "Minutos de trabajo manual por pedido", max: 1440 },
] as const;

export default function Workload({ children }: { children: React.ReactNode }) {
  const [values, setValues] = useState({ orders: "60", minutes: "8" });
  const valid = fields.every(
    ({ id, max }) => /^\d+$/.test(values[id]) && Number(values[id]) <= max,
  );
  const total = Number(values.orders) * Number(values.minutes);
  const hours = Math.floor(total / 60);
  const minutes = total % 60;
  return (
    <section id="tiempo" className={styles.workload}>
      <div>
        <h2>¿Cuánto tiempo se va en repetir tareas?</h2>
        <p>
          Piensa en los minutos que dedica tu equipo a copiar datos, revisar
          cantidades y buscar el estado de cada pedido.
        </p>
        <div className={styles.inputs}>
          {fields.map(({ id, label, max }) => (
            <label key={id}>
              {label}
              <input
                type="number"
                inputMode="numeric"
                min={0}
                max={max}
                step={1}
                required
                value={values[id]}
                onChange={(event) =>
                  setValues({ ...values, [id]: event.target.value })
                }
              />
            </label>
          ))}
        </div>
      </div>
      <div className={styles.result}>
        <small>Tiempo semanal estimado</small>
        <output aria-live="polite">
          {valid ? (
            <>
              {hours > 0 && <span>{hours} h</span>}
              {(minutes > 0 || hours === 0) && <span>{minutes} min</span>}
            </>
          ) : (
            "-"
          )}
        </output>
        <p>
          {valid
            ? "Ajusta el ejemplo con tus cifras. En la llamada vemos qué parte de ese tiempo puedes recuperar."
            : "Ingresa números enteros de 0 a 9999 pedidos y de 0 a 1440 minutos."}
        </p>
        {children}
      </div>
    </section>
  );
}
