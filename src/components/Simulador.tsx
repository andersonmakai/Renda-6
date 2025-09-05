import React, { useMemo, useState } from "react";

const formatAOA = (v: number) =>
  new Intl.NumberFormat("pt-AO", { style: "currency", currency: "AOA" }).format(
    v || 0
  );

export default function Simulador() {
  const [valorImovel, setValorImovel] = useState<number>(15000000);
  const [entrada, setEntrada] = useState<number>(1500000);
  const [anos, setAnos] = useState<number>(10);
  const [taxaAnual, setTaxaAnual] = useState<number>(12);

  const principal = Math.max(0, valorImovel - entrada);
  const meses = anos * 12;
  const jurosMensal = taxaAnual / 100 / 12;

  const mensalidade = useMemo(() => {
    if (principal <= 0 || meses <= 0) return 0;
    if (jurosMensal === 0) return principal / meses;
    const fator = Math.pow(1 + jurosMensal, -meses);
    return (principal * jurosMensal) / (1 - fator);
  }, [principal, meses, jurosMensal]);

  const totalPago = mensalidade * meses;
  const totalJuros = Math.max(0, totalPago - principal);

  return (
    <div className="container">
      <h1>Simulador de Crédito</h1>

      <form
        className="form-grid"
        onSubmit={(e) => {
          e.preventDefault();
        }}
      >
        <label>
          Valor do imóvel (AOA)
          <input type="number" value={valorImovel} onChange={(e) => setValorImovel(Number(e.target.value))} />
        </label>

        <label>
          Entrada (AOA)
          <input type="number" value={entrada} onChange={(e) => setEntrada(Number(e.target.value))} />
        </label>

        <label>
          Prazo (anos)
          <input type="number" min={1} value={anos} onChange={(e) => setAnos(Number(e.target.value))} />
        </label>

        <label>
          Taxa de juro (% a.a.)
          <input type="number" step="0.01" value={taxaAnual} onChange={(e) => setTaxaAnual(Number(e.target.value))} />
        </label>

        <div style={{ gridColumn: "1/-1" }}>
          <button className="btn-gold" type="submit">Calcular</button>
        </div>
      </form>

      <section className="result">
        <div className="result-item">
          <span>Prestação mensal</span>
          <strong>{formatAOA(mensalidade)}</strong>
        </div>
        <div className="result-item">
          <span>Total financiado</span>
          <strong>{formatAOA(principal)}</strong>
        </div>
        <div className="result-item">
          <span>Total de juros</span>
          <strong>{formatAOA(totalJuros)}</strong>
        </div>
        <div className="result-item">
          <span>Total pago</span>
          <strong>{formatAOA(totalPago)}</strong>
        </div>
      </section>
    </div>
  );
}
