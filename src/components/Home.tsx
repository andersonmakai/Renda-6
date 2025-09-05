import React from "react";
import { Link } from "react-router-dom";

const cards = [
  {
    title: "Apartamento",
    price: "150.000 Kz/mês",
    img: "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?q=80&w=1200&auto=format&fit=crop&ixlib=rb-4.0.3&s=1",
  },
  {
    title: "Casa",
    price: "200.000 Kz/mês",
    img: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=1200&auto=format&fit=crop&ixlib=rb-4.0.3&s=2",
  },
  {
    title: "Quarto",
    price: "100.000 Kz/mês",
    img: "https://images.unsplash.com/photo-1519710164239-da123dc03ef4?q=80&w=1200&auto=format&fit=crop&ixlib=rb-4.0.3&s=3",
  },
];

export default function Home(){
  return (
    <div className="container">
      <div className="hero">
        <h1>Encontre seu próximo aluguel</h1>
        <p>Descubra espaços para alugar em AngoCasa</p>
      </div>

      <section className="card-grid">
        {cards.map(c => (
          <article className="property-card" key={c.title}>
            <div className="thumb">
              <img src={c.img} alt={c.title} />
            </div>
            <div className="card-body">
              <h3>{c.title}</h3>
              <div className="price">{c.price}</div>
              <Link className="btn-gold small" to="/simulador">Simular crédito</Link>
            </div>
          </article>
        ))}
      </section>
    </div>
  );
}
