"use client";
import { useState } from "react";
import styles from "./orders.module.css";

const orders = [
  {
    number: 1083,
    count: 8,
    status: "Revisar cantidades",
    group: "pending",
    invoice: false,
    guide: false,
    detail:
      "El cliente pidió 24 unidades y se registraron 42. La factura queda en pausa hasta que el equipo confirme la cantidad.",
  },
  {
    number: 1084,
    count: 12,
    status: "Listo para despacho",
    group: "ready",
    invoice: true,
    guide: true,
    detail:
      "La factura y la guía están listas. Bodega ya puede entregar el pedido a la transportadora.",
  },
  {
    number: 1082,
    count: 16,
    status: "Despachado",
    group: "sent",
    invoice: true,
    guide: true,
    detail:
      "La transportadora recogió el pedido. Tu equipo puede compartir la guía con el cliente sin pedirte que la busques.",
  },
  {
    number: 1081,
    count: 5,
    status: "Falta la guía",
    group: "pending",
    invoice: true,
    guide: false,
    detail:
      "La factura ya está lista. Falta confirmar la dirección de entrega para generar la guía.",
  },
];
const filters = [
  ["all", "Todos"],
  ["pending", "Por revisar"],
  ["sent", "Despachados"],
];

export default function OrderPreview() {
  const [filter, setFilter] = useState("all");
  const [selected, setSelected] = useState(1083);
  const [confirmed, setConfirmed] = useState(false);
  const visible = orders.filter((o) => filter === "all" || filter === o.group);
  const current = visible.find((o) => o.number === selected) ?? visible[0];
  return (
    <section className={styles.dashboard} id="ejemplo">
      <h2>¿Ya salió el pedido?</h2>
      <p>
        Tu equipo puede responder sin preguntarte a ti. Elige un pedido para ver
        qué pasó y qué falta.
      </p>
      <div className={styles.desk}>
        <div className={styles.bar}>
          <div>
            <small>Simulación · Datos de ejemplo</small>
            <h3>Pedidos de hoy</h3>
          </div>
          <fieldset className={styles.filters}>
            <legend className="sr-only">Filtrar por estado</legend>
            {filters.map(([value, label]) => (
              <label key={value}>
                <input
                  name="estado"
                  type="radio"
                  value={value}
                  checked={value === filter}
                  onChange={() => setFilter(value)}
                />
                {label}
              </label>
            ))}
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
              {visible.map((o) => (
                <tr
                  key={o.number}
                  data-state={o.group}
                  onClick={() => setSelected(o.number)}
                  data-selected={current === o}
                >
                  <th scope="row">
                    <button
                      type="button"
                      onClick={() => setSelected(o.number)}
                      aria-pressed={current === o}
                    >
                      OC-{o.number}
                    </button>
                  </th>
                  <td>{o.count} referencias</td>
                  <td>{o.invoice ? "Emitida" : "Pendiente"}</td>
                  <td>{o.guide ? "Asignada" : "Sin asignar"}</td>
                  <td>
                    <b>
                      {o.number === 1083 && confirmed
                        ? "Revisar factura"
                        : o.status}
                    </b>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className={styles.insight}>
          <div aria-live="polite">
            <strong>OC-{current.number}</strong>
            <p>
              {current.number === 1083 && confirmed
                ? "Cantidad corregida a 24 unidades. La factura está lista para que la revise la persona que tú autorizaste."
                : current.detail}
            </p>
          </div>
          {current.number === 1083 && (
            <button type="button" onClick={() => setConfirmed(!confirmed)}>
              {confirmed ? "Reiniciar ejemplo" : "Confirmar 24 unidades"}
            </button>
          )}
        </div>
      </div>
    </section>
  );
}
