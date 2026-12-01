import { useState } from "react";

export default function Card({ title, value, accent }) {
  const [count, setCount] = useState(value);

  return (
    <article className="card">
      <span className={`card-accent ${accent}`} />
      <p className="card-label">{title}</p>
      <h2>{count}</h2>
      <button onClick={() => setCount((current) => current + 1)}>Increase</button>
    </article>
  );
}
