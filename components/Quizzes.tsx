'use client';

import Link from 'next/link';
import { useCallback, useEffect, useRef, useState } from 'react';
import { QUIZZES, apurar, type Quiz } from '@/lib/quizzes';
import { wa } from '@/lib/site';

/** tempo para a pessoa ver a própria escolha marcada antes de a pergunta trocar */
const PAUSA = 320;


export default function Quizzes() {
  const [aberto, setAberto] = useState<Quiz | null>(null);
  const [indice, setIndice] = useState(0);
  const [respostas, setRespostas] = useState<number[]>([]);
  const [concluido, setConcluido] = useState(false);
  const painel = useRef<HTMLDivElement>(null);
  const espera = useRef<number | undefined>(undefined);
  const abridor = useRef<HTMLButtonElement | null>(null);

  const fechar = useCallback(() => {
    window.clearTimeout(espera.current);
    setAberto(null);
    setConcluido(false);
    abridor.current?.focus();
  }, []);

  const abrir = (quiz: Quiz, gatilho: HTMLButtonElement) => {
    abridor.current = gatilho;
    setAberto(quiz);
    setIndice(0);
    setRespostas([]);
    setConcluido(false);
  };

  const refazer = () => {
    setIndice(0);
    setRespostas([]);
    setConcluido(false);
  };

  /* Esc fecha; trava o scroll do fundo enquanto o quiz está aberto */
  useEffect(() => {
    if (!aberto) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') fechar();
    };
    document.addEventListener('keydown', onKey);
    const anterior = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    painel.current?.focus();
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = anterior;
    };
  }, [aberto, fechar]);

  /* a cada tela nova, volta ao topo do painel: no celular a anterior pode ter rolado */
  useEffect(() => {
    painel.current?.scrollTo({ top: 0 });
  }, [indice, concluido]);

  useEffect(() => () => window.clearTimeout(espera.current), []);

  const responder = (opcao: number) => {
    if (!aberto) return;
    const proximas = [...respostas];
    proximas[indice] = opcao;
    setRespostas(proximas);

    window.clearTimeout(espera.current);
    espera.current = window.setTimeout(() => {
      if (indice + 1 < aberto.perguntas.length) setIndice(indice + 1);
      else setConcluido(true);
    }, PAUSA);
  };

  const voltar = () => {
    window.clearTimeout(espera.current);
    setIndice(indice - 1);
  };

  const pergunta = aberto?.perguntas[indice];
  const resultado = aberto && concluido ? apurar(aberto, respostas) : null;
  const progresso = aberto ? (concluido ? 100 : (indice / aberto.perguntas.length) * 100) : 0;

  return (
    <>
      {/* ——— lista de quizzes ——— */}
      <ul>
        {QUIZZES.map((q) => (
          <li key={q.slug} className="border-t border-linha last:border-b">
            <button
              type="button"
              onClick={(e) => abrir(q, e.currentTarget)}
              className="group grid w-full grid-cols-1 items-start gap-4 py-9 text-left md:grid-cols-[1fr_auto] md:gap-12"
            >
              <div>
                <p className="eyebrow">{q.categoria}</p>
                <h2 className="display text-d3 mt-3 transition-colors group-hover:text-roxo">{q.titulo}</h2>
                <p className="mt-3 max-w-medida text-[15px] text-tinta-2">{q.descricao}</p>
              </div>
              <span className="rotulo whitespace-nowrap text-roxo md:self-center">
                {q.perguntas.length} perguntas <span className="spark ml-1 text-[10px]">✦</span>
              </span>
            </button>
          </li>
        ))}
      </ul>

      {/* ——— quiz ——— */}
      {aberto && (
        <div
          className="fixed inset-0 z-[60] flex items-end justify-center bg-ameixa/90 p-0 sm:items-center sm:p-6"
          onMouseDown={(e) => {
            if (e.target === e.currentTarget) fechar();
          }}
        >
          <div
            ref={painel}
            tabIndex={-1}
            role="dialog"
            aria-modal="true"
            aria-label={aberto.titulo}
            className="flex h-[100dvh] w-full max-w-[660px] flex-col overflow-y-auto overscroll-contain bg-papel outline-none animate-surgir sm:h-auto sm:max-h-[92vh] sm:border sm:border-linha"
          >
            {/* cabeçalho */}
            <div className="flex items-center justify-between gap-6 px-6 pt-4 md:px-9 md:pt-6">
              <p className="rotulo text-tinta-3">{aberto.titulo}</p>
              <button
                type="button"
                onClick={fechar}
                aria-label="Fechar quiz"
                className="-mr-3 grid h-11 w-11 shrink-0 place-items-center text-[26px] leading-none text-tinta-3 transition-colors hover:text-roxo"
              >
                ×
              </button>
            </div>

            {/* progresso */}
            <div className="mt-3 h-[2px] w-full shrink-0 bg-linha">
              <div
                className="h-full bg-roxo transition-[width] duration-500 ease-suave"
                style={{ width: `${progresso}%` }}
              />
            </div>

            <div className="px-6 pb-8 pt-7 md:px-9 md:pb-10">
              {!concluido && pergunta && (
                <div key={indice} className="quiz-passo">
                  <p className="rotulo text-roxo" aria-live="polite">
                    Pergunta {indice + 1} de {aberto.perguntas.length}
                  </p>
                  <h3 className="display text-d3 mt-4">{pergunta.texto}</h3>
                  {pergunta.apoio && (
                    <p className="mt-3 text-[14px] leading-relaxed text-tinta-3">{pergunta.apoio}</p>
                  )}

                  <ul className="mt-7">
                    {pergunta.opcoes.map((opcao, i) => {
                      const escolhida = respostas[indice] === i;
                      return (
                        <li key={opcao.texto} className={i > 0 ? 'pontilhada' : ''}>
                          <button
                            type="button"
                            onClick={() => responder(i)}
                            aria-pressed={escolhida}
                            className={`group flex min-h-[56px] w-full items-center gap-4 py-3.5 text-left text-[16px] leading-snug transition-colors ${
                              escolhida ? 'text-roxo' : 'text-tinta-2 hover:text-roxo'
                            }`}
                          >
                            <span
                              aria-hidden
                              className={`spark shrink-0 text-[11px] transition-opacity ${
                                escolhida ? 'rotate-90 opacity-100' : 'opacity-30 group-hover:opacity-100'
                              }`}
                            >
                              ✦
                            </span>
                            {opcao.texto}
                          </button>
                        </li>
                      );
                    })}
                  </ul>

                  {indice > 0 && (
                    <button
                      type="button"
                      onClick={voltar}
                      className="rotulo mt-6 inline-flex min-h-[44px] items-center text-tinta-3 transition-colors hover:text-roxo"
                    >
                      Voltar uma pergunta
                    </button>
                  )}
                </div>
              )}

              {resultado && (
                <div className="quiz-passo">
                  <p className="eyebrow">Seu ponto de partida</p>
                  <h3 className="display text-d2 mt-3">{resultado.principal.titulo}</h3>
                  <p className="corpo mt-4 text-[16px]">{resultado.principal.descricao}</p>

                  {resultado.avisos.length > 0 && (
                    <div className="rail mt-7">
                      <p className="rotulo text-roxo">Leve isto para a avaliação</p>
                      {resultado.avisos.map((a) => (
                        <p key={a} className="mt-2 text-[15px] leading-relaxed text-tinta-2">
                          {a}
                        </p>
                      ))}
                    </div>
                  )}

                  <p className="rotulo mt-9 text-tinta-3">O que conhecer primeiro</p>
                  <ul className="mt-2">
                    {resultado.principal.recomendacoes.map((r, i) => (
                      <li key={r.href} className={i > 0 ? 'pontilhada' : ''}>
                        <Link href={r.href} onClick={fechar} className="group block py-3.5">
                          <span className="display block text-[20px] transition-colors group-hover:text-roxo">
                            {r.label}
                          </span>
                          <span className="mt-0.5 block text-[14px] text-tinta-3">{r.texto}</span>
                        </Link>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-7 bg-malva-nevoa px-5 py-5">
                    <p className="rotulo text-tinta-3">Uma boa pergunta para fazer na consulta</p>
                    <p className="display mt-2 text-[19px] italic leading-snug">{resultado.principal.pergunte}</p>
                  </div>

                  {resultado.tambem && (
                    <p className="mt-7 text-[15px] text-tinta-2">
                      Também apareceu nas suas respostas:{' '}
                      <strong className="font-semibold text-tinta">{resultado.tambem.titulo.toLowerCase()}</strong>. Vale
                      conversar sobre os dois.
                    </p>
                  )}

                  <Link
                    href={resultado.principal.artigo.href}
                    onClick={fechar}
                    className="rotulo mt-7 inline-flex min-h-[44px] items-center gap-2 text-roxo"
                  >
                    {resultado.principal.artigo.label} <span className="spark text-[10px]">✦</span>
                  </Link>

                  <div className="mt-5 flex flex-wrap items-center gap-3 border-t border-linha pt-6">
                    <a
                      href={wa(
                        `Olá! Fiz o quiz "${aberto.titulo}" no site e o resultado foi "${resultado.principal.titulo}". Gostaria de agendar uma avaliação.`,
                      )}
                      target="_blank"
                      rel="noopener"
                      className="btn"
                    >
                      Levar para o WhatsApp
                    </a>
                    <button type="button" onClick={refazer} className="rotulo min-h-[44px] px-2 text-tinta-3 hover:text-roxo">
                      Refazer
                    </button>
                  </div>
                  <p className="mt-6 text-[12.5px] leading-relaxed text-tinta-3">
                    Este quiz é informativo e não é diagnóstico. A indicação depende de avaliação individual. Suas
                    respostas não são guardadas.
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
