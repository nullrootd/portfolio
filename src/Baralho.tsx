import React, { useState } from 'react';

type Naipe = 'Copas' | 'Ouros' | 'Paus' | 'Espadas';

interface Carta {
  valor: string;
  naipe: Naipe;
}

const NAIPES: Naipe[] = ['Copas', 'Ouros', 'Paus', 'Espadas'];
const VALORES = ['2', '3', '4', '5', '6', '7', '8', '9', '10', 'J', 'Q', 'K', 'A'];
const NOMES: Record<string, string> = { A: 'Ás', J: 'Valete', Q: 'Dama', K: 'Rei' };
const TAMANHO_DA_MAO = 5;

const DESENHOS: Record<Naipe, string> = {
  Copas: 'M12 21C5 15.500 2 12 2 8a5 5 0 0 1 10-1.500A5 5 0 0 1 22 8c0 4-3 7.500-10 13z',
  Ouros: 'M12 1.500C14 5.500 17 9 20 12c-3 3-6 6.500-8 10.500C10 18.500 7 15 4 12c3-3 6-6.500 8-10.500z',
  Paus: 'M12 2a4.600 4.600 0 0 1 4.300 6.300A4.600 4.600 0 1 1 13 15.400c.2 2.800 1 4.600 2.800 6.600H8.200c1.800-2 2.600-3.800 2.800-6.600a4.600 4.600 0 1 1-3.300-7.100A4.600 4.600 0 0 1 12 2z',
  Espadas: 'M12 2c5 5.500 10 8.500 10 13a4.600 4.600 0 0 1-8.700 2c.3 2 1 3.500 2.500 5H8.200c1.500-1.500 2.200-3 2.500-5A4.600 4.600 0 0 1 2 15C2 10.500 7 7.500 12 2z',
};

// Posição de cada símbolo na carta: [coluna, altura], de 0 a 1.
const lados = (...alturas: number[]) =>
  alturas.reduce<number[][]>((lista, y) => lista.concat([[0, y], [1, y]]), []);
const meio = (...alturas: number[]) => alturas.map((y) => [0.5, y]);

const POSICOES: Record<string, number[][]> = {
  A: meio(0.5),
  '2': meio(0, 1),
  '3': meio(0, 0.5, 1),
  '4': lados(0, 1),
  '5': [...lados(0, 1), ...meio(0.5)],
  '6': lados(0, 0.5, 1),
  '7': [...lados(0, 0.5, 1), ...meio(0.25)],
  '8': [...lados(0, 0.5, 1), ...meio(0.25, 0.75)],
  '9': [...lados(0, 1 / 3, 2 / 3, 1), ...meio(0.5)],
  '10': [...lados(0, 1 / 3, 2 / 3, 1), ...meio(1 / 6, 5 / 6)],
};

const nomeDa = (carta: Carta) => `${NOMES[carta.valor] || carta.valor} de ${carta.naipe}`;

const Simbolo: React.FC<{ naipe: Naipe }> = ({ naipe }) => (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <path d={DESENHOS[naipe]} fill="currentColor" />
  </svg>
);

const FrenteDaCarta: React.FC<{ carta: Carta }> = ({ carta }) => {
  const vermelha = carta.naipe === 'Copas' || carta.naipe === 'Ouros';
  const posicoes = POSICOES[carta.valor];
  const indice = (
    <>
      <b>{carta.valor}</b>
      <Simbolo naipe={carta.naipe} />
    </>
  );

  return (
    <div className={`carta${vermelha ? ' vermelha' : ''}`} role="img" aria-label={nomeDa(carta)}>
      <span className="indice">{indice}</span>
      {posicoes ? (
        <div className={`simbolos${carta.valor === 'A' ? ' as' : ''}`}>
          {posicoes.map(([x, y]) => (
            <i
              key={`${x}-${y}`}
              className={y > 0.5 ? 'virado' : undefined}
              style={{ left: `${x * 100}%`, top: `${y * 100}%` }}
            >
              <Simbolo naipe={carta.naipe} />
            </i>
          ))}
        </div>
      ) : (
        <div className="figura">
          <b>{carta.valor}</b>
          <Simbolo naipe={carta.naipe} />
        </div>
      )}
      <span className="indice embaixo">{indice}</span>
    </div>
  );
};

const embaralhar = (): Carta[] => {
  const cartas = NAIPES.reduce<Carta[]>(
    (lista, naipe) => lista.concat(VALORES.map((valor) => ({ valor, naipe }))),
    []
  );
  for (let i = cartas.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [cartas[i], cartas[j]] = [cartas[j], cartas[i]];
  }
  return cartas;
};

const novoJogo = () => {
  const cartas = embaralhar();
  return { mao: cartas.slice(-TAMANHO_DA_MAO), monte: cartas.slice(0, -TAMANHO_DA_MAO), comprou: false };
};

const Baralho: React.FC = () => {
  const [jogo, setJogo] = useState(novoJogo);
  const { mao, monte, comprou } = jogo;
  const acabou = monte.length === 0;

  const comprar = () =>
    setJogo((atual) => {
      if (atual.monte.length === 0) return atual;
      const carta = atual.monte[atual.monte.length - 1];
      return {
        mao: [...atual.mao, carta].slice(-TAMANHO_DA_MAO),
        monte: atual.monte.slice(0, -1),
        comprou: true,
      };
    });

  let aviso = `Restam ${monte.length} cartas no monte.`;
  if (monte.length === 1) aviso = 'Resta 1 carta no monte.';
  if (comprou) aviso = `Você comprou ${nomeDa(mao[mao.length - 1])}. ${aviso}`;
  if (acabou) aviso = 'As cartas acabaram. Embaralhe para jogar de novo.';

  return (
    <div className="baralho">
      <div className="mao">
        {mao.map((carta, i) => (
          <div
            key={nomeDa(carta)}
            className="lugar"
            style={{ '--n': i - (mao.length - 1) / 2 } as React.CSSProperties}
          >
            <FrenteDaCarta carta={carta} />
          </div>
        ))}
      </div>
      <div className="controles">
        <button type="button" className="botao claro" onClick={comprar} disabled={acabou}>
          Comprar carta
        </button>
        <button type="button" className="botao vazado" onClick={() => setJogo(novoJogo())}>
          Embaralhar
        </button>
      </div>
      <p className="aviso" aria-live="polite">{aviso}</p>
    </div>
  );
};

export default Baralho;
