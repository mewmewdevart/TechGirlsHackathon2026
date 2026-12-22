import { useLayoutEffect } from 'react';
import { ModeloApp } from '../components/templates/ModeloApp';
import { aplicarLeitura } from '../lib/leitura';
import { enderecoCurto, localDoPerfil } from '../lib/local';
import { useRota } from '../lib/router';
import { useEstado } from '../lib/store';
import { Ajustes } from '../pages/Ajustes';
import { BoasVindas } from '../pages/BoasVindas';
import { Emergencia } from '../pages/Emergencia';
import { ForaDeCasa } from '../pages/ForaDeCasa';
import { Privacidade } from '../pages/Privacidade';
import { Pesquisar } from '../pages/Pesquisar';
import { Avisos } from '../pages/Avisos';
import { Guia } from '../pages/Guia';
import { Guias } from '../pages/Guias';
import { Inicio } from '../pages/Inicio';
import { Leitura } from '../pages/Leitura';
import { ModoAcs } from '../pages/ModoAcs';
import { QuandoProcurarUbs } from '../pages/QuandoProcurarUbs';
import { ReceberPlano } from '../pages/ReceberPlano';
import { Mochila } from '../pages/Mochila';
import { Passos } from '../pages/Passos';
import { PlanoFamiliar } from '../pages/PlanoFamiliar';
import { PlanoPronto } from '../pages/PlanoPronto';
import type { Contexto } from './contexto';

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
