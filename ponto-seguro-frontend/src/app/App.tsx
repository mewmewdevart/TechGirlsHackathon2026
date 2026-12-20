import { useEffect } from 'react';
import { ModeloApp } from '../components/templates/ModeloApp';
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

  useEffect(() => {
    document.documentElement.classList.toggle('texto-grande', estado.preferencias.textoGrande);
  }, [estado.preferencias.textoGrande]);

  if (rota.nome === 'emergencia') {
    return (
      <ModeloApp rota={rota} local={local} perfil={perfil}>
        <Emergencia municipio={municipio} perfil={perfil ?? undefined} />
      </ModeloApp>
    );
  }

  if (rota.nome === 'privacidade' || rota.nome === 'pesquisar') {
    return (
      <ModeloApp rota={rota} local={local} perfil={perfil}>
        {rota.nome === 'privacidade' ? <Privacidade /> : <Pesquisar />}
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
    guias: () => <Guias municipio={municipio} />,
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
