"use client";
import { useState } from "react";
import styles from "./orders.module.css";

// Colombia, 2027. Decrees 1985 and 1986 of 2026. Office role, ARL class I.
const salary = 1.5 * 1_927_746;
const transport = 294_254;
const benefitsBase = salary + transport;
const severance = benefitsBase / 12;
const bonus = benefitsBase / 12;
const vacations = salary / 24;
const contributions = salary * (0.12 + 0.04 + 0.00522);
const monthlyCost =
  benefitsBase +
  severance +
  bonus +
  severance * 0.12 +
  vacations +
  contributions;
const hoursPerMonth = (42 * 52) / 12;

function hourlyCost(monthly: number) {
  return Math.round(monthly / hoursPerMonth / 100) * 100;
}

const defaultRate = hourlyCost(monthlyCost);
const nonExemptRate = hourlyCost(monthlyCost + salary * (0.085 + 0.02 + 0.03));
const pesos = new Intl.NumberFormat("es-CO", { maximumFractionDigits: 0 });
function money(amount: number) {
  return "$" + pesos.format(amount);
}

const sliders = [
  {
    id: "orders",
    label: "Pedidos por semana",
    min: 0,
    max: 500,
    step: 1,
    format: (value: number) => String(value),
  },
  {
    id: "minutes",
    label: "Tiempo manual por pedido",
    min: 0,
    max: 120,
    step: 1,
    format: (value: number) => value + " min",
  },
  {
    id: "rate",
    label: "Costo por hora para la empresa",
    min: 0,
    max: 100000,
    step: 100,
    format: (value: number) => money(value) + " COP",
  },
] as const;

export default function Workload({ children }: { children: React.ReactNode }) {
  const [values, setValues] = useState({
    orders: 60,
    minutes: 15,
    rate: defaultRate,
  });
  const total = values.orders * values.minutes;
  const hours = Math.floor(total / 60);
  const minutes = total % 60;
  const duration =
    [hours && hours + " h", minutes && minutes + " min"]
      .filter(Boolean)
      .join(" ") || "0 min";
  return (
    <section id="tiempo" className={styles.workload}>
      <div>
        <h2>¿Cuánto cuesta repetir tareas?</h2>
        <p>
          Incluye el tiempo que tu equipo dedica a copiar datos, revisar
          cantidades y consultar el estado de cada pedido.
        </p>
        <div className={styles.inputs}>
          {sliders.map(({ id, label, min, max, step, format }) => (
            <div key={id}>
              <label htmlFor={id}>
                {label}
                <strong aria-hidden="true">{format(values[id])}</strong>
              </label>
              <input
                id={id}
                type="range"
                min={min}
                max={max}
                step={step}
                value={values[id]}
                aria-valuetext={format(values[id])}
                onChange={(event) =>
                  setValues({ ...values, [id]: event.target.valueAsNumber })
                }
              />
            </div>
          ))}
        </div>
        <details className={styles.basis}>
          <summary>¿Cómo estimamos el costo por hora?</summary>
          <p>
            Colombia, 2027. El ejemplo parte de 1,5 salarios mínimos (
            {money(salary)}) y {money(transport)} de auxilio de transporte al
            mes.
          </p>
          <p>
            Incluye pensión (12 %), caja de compensación (4 %), riesgos
            laborales de clase I (0,522 %), prima, cesantías, intereses y
            vacaciones. Para una empresa exonerada, son {money(monthlyCost)} al
            mes.
          </p>
          <p>
            Dividimos el costo mensual entre {hoursPerMonth} horas de trabajo
            (42 horas por semana en promedio) y redondeamos a la centena. La
            referencia es {money(defaultRate)} COP por hora. Sin exoneración de
            salud, SENA e ICBF, usa {money(nonExemptRate)} COP. Ajusta el valor
            si tienes otros costos, como dotación o recargos.
          </p>
        </details>
      </div>
      <div className={styles.result}>
        <small>Costo semanal estimado</small>
        <output aria-live="polite" aria-atomic="true">
          <strong>{money((total * values.rate) / 60)}</strong>
          <span>COP por {duration} de trabajo manual</span>
        </output>
        <p>
          En la llamada identificamos qué tareas puedes automatizar y cuánto
          tiempo podrías recuperar.
        </p>
        {children}
      </div>
    </section>
  );
}
