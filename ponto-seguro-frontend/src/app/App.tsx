import { lazy, useLayoutEffect } from 'react';
import { ModeloApp } from '../components/templates/ModeloApp';
import { aplicarLeitura } from '../lib/leitura';
import { enderecoCurto, localDoPerfil } from '../lib/local';
import { useRota } from '../lib/router';
import { useEstado } from '../lib/store';
import { BoasVindas } from '../pages/BoasVindas';
import { Inicio } from '../pages/Inicio';
import type { Contexto } from './contexto';

// Só as telas de entrada vêm no primeiro arquivo. As outras chegam quando abertas (e ficam guardadas para o modo offline).
const Ajustes = lazy(() => import('../pages/Ajustes').then((m) => ({ default: m.Ajustes })));
const Emergencia = lazy(() => import('../pages/Emergencia').then((m) => ({ default: m.Emergencia })));
const ForaDeCasa = lazy(() => import('../pages/ForaDeCasa').then((m) => ({ default: m.ForaDeCasa })));
const Privacidade = lazy(() => import('../pages/Privacidade').then((m) => ({ default: m.Privacidade })));
const Pesquisar = lazy(() => import('../pages/Pesquisar').then((m) => ({ default: m.Pesquisar })));
const Avisos = lazy(() => import('../pages/Avisos').then((m) => ({ default: m.Avisos })));
const Guia = lazy(() => import('../pages/Guia').then((m) => ({ default: m.Guia })));
const Guias = lazy(() => import('../pages/Guias').then((m) => ({ default: m.Guias })));
const Leitura = lazy(() => import('../pages/Leitura').then((m) => ({ default: m.Leitura })));
const ModoAcs = lazy(() => import('../pages/ModoAcs').then((m) => ({ default: m.ModoAcs })));
const QuandoProcurarUbs = lazy(() => import('../pages/QuandoProcurarUbs').then((m) => ({ default: m.QuandoProcurarUbs })));
const ReceberPlano = lazy(() => import('../pages/ReceberPlano').then((m) => ({ default: m.ReceberPlano })));
const Mochila = lazy(() => import('../pages/Mochila').then((m) => ({ default: m.Mochila })));
const Passos = lazy(() => import('../pages/Passos').then((m) => ({ default: m.Passos })));
const PlanoFamiliar = lazy(() => import('../pages/PlanoFamiliar').then((m) => ({ default: m.PlanoFamiliar })));
const PlanoPronto = lazy(() => import('../pages/PlanoPronto').then((m) => ({ default: m.PlanoPronto })));

export function App() {
  const estado = useEstado();
  const rota = useRota();
  const perfil = estado.perfil;
  const municipio = perfil ? localDoPerfil(perfil) : undefined;
  const local = perfil ? enderecoCurto(perfil.endereco) : undefined;

  // Antes de pintar a tela, para a letra e o contraste não piscarem ao abrir.
  useLayoutEffect(() => aplicarLeitura(estado.preferencias), [estado.preferencias]);

  if (rota.nome === 'emergencia') {
    return (
      <ModeloApp rota={rota} local={local} perfil={perfil}>
        <Emergencia municipio={municipio} perfil={perfil ?? undefined} />
      </ModeloApp>
    );
  }

  if (rota.nome === 'privacidade' || rota.nome === 'pesquisar' || rota.nome === 'leitura') {
    const paginaLivre = { privacidade: <Privacidade />, pesquisar: <Pesquisar />, leitura: <Leitura preferencias={estado.preferencias} /> };
    return (
      <ModeloApp rota={rota} local={local} perfil={perfil}>
        {paginaLivre[rota.nome]}
      </ModeloApp>
    );
  }

  // Páginas que funcionam com ou sem plano salvo: a de saúde usa os riscos da casa quando há um.
  if (rota.nome === 'saude' || rota.nome === 'acs' || rota.nome === 'receber') {
    const pagina =
      rota.nome === 'saude' ? (
        <QuandoProcurarUbs municipio={municipio} endereco={perfil?.endereco} />
      ) : rota.nome === 'acs' ? (
        <ModoAcs />
      ) : (
        <ReceberPlano codigo={rota.codigo} perfilAtual={perfil} />
      );
    return (
      <ModeloApp rota={rota} local={local} perfil={perfil}>
        {pagina}
      </ModeloApp>
    );
  }

  if (rota.nome === 'fora') {
    return (
      <ModeloApp rota={rota} local={local} perfil={perfil}>
        <ForaDeCasa />
      </ModeloApp>
    );
  }

  if (!perfil && (rota.nome === 'guias' || rota.nome === 'guia')) {
    return <ModeloApp rota={rota}>{rota.nome === 'guia' ? <Guia id={rota.id} /> : <Guias />}</ModeloApp>;
  }

  if (!perfil || !municipio || rota.nome === 'perfil') {
    return (
      <ModeloApp rota={rota} perfil={perfil} fundoOnda>
        <BoasVindas key={rota.nome} perfilAtual={perfil} />
      </ModeloApp>
    );
  }

  const ctx: Contexto = { estado, perfil, municipio };
  const paginas = {
    preparo: () => <Passos {...ctx} />,
    kit: () => <Mochila {...ctx} />,
    plano: () => <PlanoFamiliar {...ctx} />,
    guias: () => <Guias municipio={municipio} uf={perfil.endereco.uf} />,
    guia: () => (rota.nome === 'guia' ? <Guia id={rota.id} endereco={perfil.endereco} /> : null),
    ajustes: () => <Ajustes {...ctx} />,
    avisos: () => <Avisos perfil={perfil} />,
    pronto: () => <PlanoPronto {...ctx} />,
  } as const;
  const pagina = rota.nome in paginas ? paginas[rota.nome as keyof typeof paginas]() : <Inicio {...ctx} />;

  return (
    <ModeloApp rota={rota} local={local} perfil={perfil}>
      {pagina}
    </ModeloApp>
  );
}
