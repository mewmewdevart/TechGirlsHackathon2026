import { useEffect, useRef, useState, type ReactNode } from 'react';
import { CheckCircle2, ChevronDown, Download, FileDown, FileUp, HardDrive, MapPin, Trash2, Type, Users } from 'lucide-react';
import type { Contexto } from '../app/contexto';
import { Cartao } from '../components/atoms/Cartao';
import { Mascote } from '../components/atoms/Mascote';
import { AvisoSaude } from '../components/molecules/AvisoSaude';
import { Interruptor } from '../components/molecules/Interruptor';
import { LinhaAjusteBotao, LinhaAjusteInfo, LinhaAjusteLink } from '../components/molecules/LinhaAjuste';
import { DialogoConfirmar } from '../components/organisms/DialogoConfirmar';
import { ModeloPagina } from '../components/templates/ModeloPagina';
import { familiaExemplo } from '../data/exemplo';
import { REVISADO_EM } from '../data/guias';
import { baixarArquivo } from '../lib/arquivo';
import { useInstalar } from '../lib/hooks';
import { enderecoCurto } from '../lib/local';
import { pessoasNaCasa } from '../lib/plano';
import { href, irPara } from '../lib/router';
import { acoes, apagarTudo, atualizar, exportarCopia, importarCopia, pedirArmazenamentoFixo } from '../lib/store';
import { avisar } from '../lib/toast';

function Grupo({ id, titulo, descricao, children }: { id: string; titulo: string; descricao?: string; children: ReactNode }) {
  return (
    <section aria-labelledby={id} className="flex flex-col gap-3">
      <h2 id={id} className="text-xl">{titulo}</h2>
      {descricao && <p className="text-tinta-2">{descricao}</p>}
      <Cartao as="ul" espaco="nenhum" className="divide-y divide-borda overflow-hidden">
        {children}
      </Cartao>
    </section>
  );
}

export function Ajustes({ estado, perfil }: Contexto) {
  const dialogo = useRef<HTMLDialogElement>(null);
  const dialogoExemplo = useRef<HTMLDialogElement>(null);
  const arquivo = useRef<HTMLInputElement>(null);
  const { podeInstalar, instalado, instalar } = useInstalar();
  const [guardado, setGuardado] = useState<boolean | null>(null);
  const pessoas = pessoasNaCasa(perfil);

  useEffect(() => {
    navigator.storage?.persisted?.().then(setGuardado).catch(() => setGuardado(null));
  }, []);

  const salvarCopia = () => {
    baixarArquivo(`meu-ponto-seguro-${new Date().toISOString().slice(0, 10)}.json`, exportarCopia(estado));
    avisar('Cópia salva. Guarde o arquivo para abrir em outro aparelho.');
  };

  const abrirCopia = async (f: File | undefined) => {
    if (!f) return;
    const ok = importarCopia(await f.text());
    if (arquivo.current) arquivo.current.value = '';
    if (ok) {
      avisar('Plano aberto a partir da cópia.');
      irPara('inicio');
    } else {
      avisar('Esse arquivo não é uma cópia do Ponto Seguro.', { tipo: 'erro' });
    }
  };

  const guardarFixo = async () => {
    const ok = await pedirArmazenamentoFixo();
    setGuardado(ok);
    avisar(ok ? 'Pronto: o celular vai manter o plano guardado.' : 'O celular não deixou. Salve uma cópia de vez em quando.', { tipo: ok ? 'sucesso' : 'info' });
  };

  const usarExemplo = () => {
    atualizar(() => familiaExemplo());
    avisar('Família de exemplo carregada. Todos os dados são fictícios.', { tipo: 'info' });
    irPara('inicio');
  };

  return (
    <ModeloPagina titulo="Ajustes">
      <Grupo id="casa" titulo="Sua casa">
        <li>
          <LinhaAjusteLink href={href('perfil')} icone={MapPin} titulo={enderecoCurto(perfil.endereco)} detalhe={`${pessoas} ${pessoas === 1 ? 'pessoa' : 'pessoas'} · tocar para mudar`} />
        </li>
      </Grupo>

      <Grupo id="guardar" titulo="Guardar o plano" descricao="Não precisa de conta nem senha. O plano fica guardado neste celular. Para passar para outro celular, salve uma cópia.">
        <li>
          <LinhaAjusteBotao onClick={salvarCopia} icone={FileDown} titulo="Salvar uma cópia" detalhe="Baixa um arquivo com o seu plano" />
        </li>
        <li>
          <LinhaAjusteBotao onClick={() => arquivo.current?.click()} icone={FileUp} titulo="Abrir uma cópia" detalhe="Substitui o plano deste aparelho" />
          <input ref={arquivo} type="file" accept="application/json,.json" hidden aria-label="Escolher arquivo de cópia" onChange={(e) => void abrirCopia(e.target.files?.[0])} />
        </li>
        <li>
          {guardado ? (
            <LinhaAjusteInfo ok icone={HardDrive} titulo="O celular vai manter seu plano guardado" />
          ) : (
            <LinhaAjusteBotao onClick={guardarFixo} icone={HardDrive} titulo="Não deixar o celular apagar o plano" detalhe="Mesmo se a memória do celular encher" />
          )}
        </li>
        <li>
          {instalado ? (
            <LinhaAjusteInfo ok icone={CheckCircle2} titulo="App instalado neste aparelho" />
          ) : podeInstalar ? (
            <LinhaAjusteBotao onClick={instalar} icone={Download} titulo="Instalar o app" detalhe="Abre pela tela inicial, mesmo sem internet" />
          ) : (
            <LinhaAjusteInfo
              icone={Download}
              titulo="Instalar o app"
              detalhe="No menu do navegador, toque em “Adicionar à tela inicial”. No iPhone, use o botão Compartilhar do Safari."
            />
          )}
        </li>
      </Grupo>

      <Grupo id="leitura" titulo="Leitura">
        <li className="px-5 py-2">
          <Interruptor marcado={estado.preferencias.textoGrande} onChange={acoes.alternarTextoGrande}>
            <span className="flex items-center gap-3.5">
              <Type aria-hidden size={20} className="flex-none text-mar-forte" />
              <span className="flex flex-col">
                <strong>Texto maior</strong>
                <span className="text-sm text-tinta-2">Letras grandes em todo o app</span>
              </span>
            </span>
          </Interruptor>
        </li>
      </Grupo>

      <Grupo id="outros" titulo="Outros">
        <li>
          <LinhaAjusteBotao onClick={() => dialogoExemplo.current?.showModal()} icone={Users} titulo="Ver com a família de exemplo" detalhe="Para demonstração. Substitui os dados atuais." />
        </li>
        <li>
          <LinhaAjusteBotao perigo onClick={() => dialogo.current?.showModal()} icone={Trash2} titulo="Apagar meus dados deste aparelho" />
        </li>
      </Grupo>

      <details className="group rounded-cartao border border-borda/80 bg-white shadow-cartao">
        <summary className="flex min-h-12 items-center justify-between px-5 py-3 font-bold">
          Sobre o Ponto Seguro
          <ChevronDown aria-hidden size={18} className="text-tinta-3 transition-transform group-open:rotate-180" />
        </summary>
        <div className="flex flex-col gap-3 px-5 pb-5 text-tinta-2">
          <div className="flex flex-col items-center gap-2 rounded-md bg-mar-suave p-3 text-center sm:flex-row sm:gap-3 sm:text-left">
            <Mascote pose="mapa" tamanho={72} />
            <p>
              <strong className="text-tinta">Quem é a Capi?</strong> Uma capivara, bicho bem brasileiro que vive perto de rios e lagoas e sabe lidar com a
              água que sobe. Por isso ela usa capa de chuva e segura o pino do Ponto Seguro: o lugar seguro da sua família. E é calma, como a gente
              precisa ficar numa emergência.
            </p>
          </div>
          <p>
            Os alertas oficiais avisam quando o perigo chega. O Ponto Seguro prepara a família antes, do jeito da casa dela, e funciona sem internet. Serve para enchentes, ventanias, calor, frio, seca e queimadas. Sem cadastro: tudo fica neste aparelho. O CEP é
            consultado no ViaCEP e na BrasilAPI só para achar a cidade. Para o tempo e os alertas, o app envia ao Open-Meteo
            só uma posição aproximada (cerca de 1 km) e baixa a lista pública de avisos do INMET. Nenhum nome, telefone ou dado da família sai do aparelho.
          </p>
          <p>
            Os riscos de cada região são uma referência geral, inspirada no histórico de desastres do Brasil. Guias baseados em orientações da Defesa Civil
            Nacional e do Ministério da Saúde, revisados em {REVISADO_EM}. A família, a cidade e os postos do exemplo são fictícios.
          </p>
          <p>Projeto criado para o 1º Hackathon Tech Girls (tema Saúde Pública), dezembro de 2026.</p>
          <p>
            <a href={href('privacidade')} className="font-bold text-mar-forte underline">Ler a Política de Privacidade completa</a>
          </p>
        </div>
      </details>

      <AvisoSaude compacto />

      <DialogoConfirmar
        dialogo={dialogoExemplo}
        id="exemplo"
        perigo={false}
        titulo="Trocar pelo exemplo?"
        texto="A família de exemplo vai substituir o seu plano neste aparelho: endereço, passos, mochila e plano familiar. Se quiser manter o seu, toque em Cancelar e use “Salvar uma cópia” antes."
        confirmar="Usar o exemplo"
        onConfirmar={usarExemplo}
      />

      <DialogoConfirmar
        dialogo={dialogo}
        titulo="Apagar todos os dados?"
        texto="O endereço, os passos, a mochila, o plano familiar e o tempo e os alertas guardados serão removidos deste aparelho. Não dá para desfazer."
        confirmar="Apagar tudo"
        onConfirmar={() => {
          apagarTudo();
          irPara('inicio');
        }}
      />
    </ModeloPagina>
  );
}
