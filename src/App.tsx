import React from 'react';
import Baralho from './Baralho';

const GITHUB = 'https://github.com/nullrootd';
const DISCORD = 'https://discord.com/users/936545483378290708';

const CODIGO = `def draw_card(self, deck):
  if deck:
    card = deal_card(deck)
    self.hand.append(card)
    print(f'{self.name} drew {card}')
  else:
    print('No more cards inside the deck.')`;

const ETAPAS = [
  'Localiza a GameAssembly.dll na memória do jogo',
  'Conecta ao runtime IL2CPP',
  'Instala os hooks com MinHook',
  'Oferece uma API simples para quem cria mods',
];

const ESTADOS = [
  { nome: 'Doado', classe: 'doado', ate: 52 },
  { nome: 'Pronto para doar', classe: 'pronto', ate: 61 },
  { nome: 'Encontrado', classe: 'encontrado', ate: 74 },
  { nome: 'Faltando', classe: 'faltando', ate: 95 },
];

const LINGUAGENS = [
  { nome: 'Python', uso: 'Automação, scripts e estudos de cibersegurança' },
  { nome: 'JavaScript', uso: 'Aplicações web e estudos com React' },
  { nome: 'C', uso: 'Fundamentos e programação de baixo nível' },
];

const ESTUDOS = [
  'Segurança de aplicações web',
  'Coleta de informações e análise de vulnerabilidades',
  'Active Directory, em laboratório próprio',
];

const Externo: React.FC<{ href: string; className?: string; children: React.ReactNode }> = ({
  href,
  className,
  children,
}) => (
  <a href={href} className={className} target="_blank" rel="noopener noreferrer">
    {children}
  </a>
);

const Projeto: React.FC<{
  nome: string;
  tecnologias: string;
  repositorio: string;
  resumo: string;
  children: React.ReactNode;
}> = ({ nome, tecnologias, repositorio, resumo, children }) => (
  <article className="projeto">
    <div className="texto">
      <h3>{nome}</h3>
      <p className="tecnologias">{tecnologias}</p>
      <p>{resumo}</p>
      <Externo className="link" href={`${GITHUB}/${repositorio}`}>
        Ver {nome} no GitHub
      </Externo>
    </div>
    <div className="imagem">{children}</div>
  </article>
);

const App: React.FC = () => (
  <>
    <a className="pular" href="#conteudo">Pular para o conteúdo</a>

    <header className="topo faixa">
      <a className="nome" href="#inicio">Victor</a>
      <nav aria-label="Seções">
        <a href="#projetos">Projetos</a>
        <a href="#sobre">Sobre</a>
        <a href="#contato">Contato</a>
      </nav>
    </header>

    <main id="conteudo">
      <section id="inicio" className="abertura faixa">
        <div className="largura">
          <div className="apresentacao">
            <h1>Oi, eu sou o Victor. Estudo ADS e programo em Python, JavaScript e C.</h1>
            <p>
              Busco estágio ou vaga júnior em <span className="junto">back-end</span>, suporte ou
              segurança da informação.
            </p>
            <div className="acoes">
              <a className="botao claro" href="#projetos">Ver projetos</a>
              <Externo className="botao vazado" href={GITHUB}>Abrir GitHub</Externo>
            </div>
          </div>
          <Baralho />
        </div>
      </section>

      <section id="projetos" className="faixa">
        <div className="largura">
          <h2>Projetos</h2>

          <Projeto
            nome="Card Game Engine"
            tecnologias="Python"
            repositorio="card-game-engine"
            resumo="Um baralho de 52 cartas com jogadores, compra e mão, para praticar orientação a objetos. As cartas do início desta página seguem a mesma lógica."
          >
            <pre className="codigo" tabIndex={0} aria-label="Trecho do código em Python">
              <code>{CODIGO}</code>
            </pre>
          </Projeto>

          <Projeto
            nome="Gunther's Guide"
            tecnologias="C#, .NET e SMAPI"
            repositorio="Stardew-Museum-Tip-PT-BR"
            resumo="Mod para Stardew Valley que acompanha os 95 itens do museu sem sair do jogo, com busca, filtros e um aviso quando há itens prontos para doar."
          >
            <figure className="museu">
              <div className="itens" aria-hidden="true">
                {Array.from({ length: 95 }, (_, i) => {
                  const estado = ESTADOS.filter((e) => i < e.ate)[0];
                  return <i key={i} className={estado.classe} />;
                })}
              </div>
              <ul>
                {ESTADOS.map((estado) => (
                  <li key={estado.nome}>
                    <i className={estado.classe} aria-hidden="true" />
                    {estado.nome}
                  </li>
                ))}
              </ul>
              <figcaption>Exemplo de coleção: cada quadrado é um dos 95 itens.</figcaption>
            </figure>
          </Projeto>

          <Projeto
            nome="Bridgenautica"
            tecnologias="C++, CMake e MinHook"
            repositorio="bridgenautica"
            resumo="SDK de código aberto para criar mods de Subnautica. Pode ser compilado e testado sem ter o jogo instalado."
          >
            <ol className="etapas">
              {ETAPAS.map((etapa) => (
                <li key={etapa}>{etapa}</li>
              ))}
            </ol>
          </Projeto>

          <p className="outros">
            Também fiz estudos menores em React:{' '}
            <Externo href={`${GITHUB}/todolist-react`}>lista de tarefas</Externo> e{' '}
            <Externo href={`${GITHUB}/counter-tsx`}>contador em TypeScript</Externo>.
          </p>
        </div>
      </section>

      <section id="sobre" className="sobre faixa">
        <div className="largura">
          <div>
            <h2>Sobre mim</h2>
            <p>
              Curso Análise e Desenvolvimento de Sistemas na Unicesumar, com formatura prevista
              para 2028.
            </p>
            <p>
              Moro em Assis, SP, e tenho disponibilidade para mudança para Fortaleza, CE, e para
              trabalho remoto.
            </p>
          </div>
          <div>
            <h3>Linguagens</h3>
            <dl>
              {LINGUAGENS.map((linguagem) => (
                <div key={linguagem.nome}>
                  <dt>{linguagem.nome}</dt>
                  <dd>{linguagem.uso}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div>
            <h3>Estudando agora</h3>
            <ul>
              {ESTUDOS.map((estudo) => (
                <li key={estudo}>{estudo}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section id="contato" className="contato faixa">
        <div className="largura">
          <h2>Tem uma vaga ou quer conversar sobre um projeto?</h2>
          <div className="acoes">
            <Externo className="botao claro" href={DISCORD}>Falar no Discord</Externo>
            <Externo className="botao vazado" href={GITHUB}>Abrir GitHub</Externo>
          </div>
        </div>
      </section>
    </main>

    <footer className="rodape faixa">
      <p>Victor, {new Date().getFullYear()}</p>
      <Externo href={`${GITHUB}/portfolio`}>Código deste site</Externo>
    </footer>
  </>
);

export default App;
