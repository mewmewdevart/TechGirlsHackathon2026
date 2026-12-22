import type { ReactNode } from 'react';
import { Ban, Cloud, Eye, HardDrive, LocateFixed, Settings, ShieldCheck, Stethoscope, Volume2, type LucideIcon } from 'lucide-react';
import { Cartao } from '../components/atoms/Cartao';
import { AvisoSaude } from '../components/molecules/AvisoSaude';
import { ModeloPagina } from '../components/templates/ModeloPagina';
import { href } from '../lib/router';
import { Mascote } from '../components/atoms/Mascote';

const PRIVACIDADE_ATUALIZADA_EM = 'dezembro de 2026';

function Secao({ id, titulo, icone: Icone, children }: { id: string; titulo: string; icone: LucideIcon; children: ReactNode }) {
  return (
    <Cartao as="section" aria-labelledby={id} className="flex flex-col gap-3 [&_li]:leading-relaxed [&_p]:leading-relaxed">
      <h2 id={id} className="flex items-center gap-2.5 text-xl">
        <Icone aria-hidden size={22} className="flex-none text-mar" /> {titulo}
      </h2>
      {children}
    </Cartao>
  );
}

const Lista = ({ itens }: { itens: ReactNode[] }) => (
  <ul className="flex list-disc flex-col gap-1.5 pl-5 text-tinta-2 marker:text-mar">
    {itens.map((i, n) => <li key={n}>{i}</li>)}
  </ul>
);

const SERVICOS: { servico: string; recebe: string; quando: string; paraQue: string }[] = [
  { servico: 'ViaCEP', recebe: 'O CEP', quando: 'Quando você digita o CEP', paraQue: 'Descobrir a cidade e o bairro' },
  { servico: 'BrasilAPI', recebe: 'O CEP', quando: 'Uma vez, depois de criar o plano ou mudar o CEP', paraQue: 'Achar o lugar do CEP no mapa. O app guarda só um ponto perto, a cerca de 1 km, e não a sua casa' },
  { servico: 'Open-Meteo', recebe: 'Um ponto perto da sua casa (a cerca de 1 km). Se esse ponto não for achado, só o nome da cidade', quando: 'Com o plano criado, ao abrir o app (o sino de avisos fica em todas as telas), no máximo a cada 30 minutos', paraQue: 'Previsão do tempo e qualidade do ar' },
  { servico: 'INMET', recebe: 'Nada sobre você', quando: 'Com o plano criado, ao abrir o app, no máximo a cada 30 minutos. E em “Estou fora de casa”, depois de mostrar onde você está', paraQue: 'O app baixa a lista de alertas do Brasil inteiro e escolhe, no seu próprio aparelho, os que valem para a sua cidade ou para onde você está' },
  { servico: 'Google Maps', recebe: 'O CEP (sem CEP, o bairro e a cidade) ou a posição do GPS', quando: 'Só se você tocar em um link de mapa, como “Posto de saúde” ou “Ver no mapa”', paraQue: 'Mostrar postos, UPAs, abrigos ou onde você está' },
  { servico: 'Defesa Civil (SMS 40199)', recebe: 'O CEP, por SMS', quando: 'Só se você tocar no botão do SMS e mandar a mensagem', paraQue: 'Cadastrar o seu CEP para receber os alertas da Defesa Civil' },
  { servico: 'WhatsApp ou outro app de mensagem', recebe: 'O link do plano da família: bairro, cidade, estado, CEP (se tiver), quantas pessoas, quem precisa de cuidado e se a casa fica em área de risco', quando: 'Só no Modo Agente de Saúde, se o agente tocar em “Enviar para a família”', paraQue: 'Mandar o plano para o celular da família' },
  { servico: 'WhatsApp', recebe: 'Que você abriu o canal da Defesa Civil', quando: 'Só se você tocar em “Alertas no WhatsApp”', paraQue: 'Seguir o canal oficial de alertas do seu estado' },
];

export function Privacidade() {
  return (
    <ModeloPagina
      titulo="Política de Privacidade"
      subtitulo={`Como o Ponto Seguro trata os seus dados, em palavras simples. Atualizada em ${PRIVACIDADE_ATUALIZADA_EM}.`}
      voltar="inicio"
    >
      <Cartao className="flex flex-col gap-2 border-2 border-mar bg-mar-suave">
        <div className="flex items-center justify-between gap-3">
          <h2 className="flex items-center gap-2.5 text-xl">
            <ShieldCheck aria-hidden size={22} className="flex-none text-mar-forte" /> Resumo
          </h2>
          <Mascote pose="cadeado" tamanho={64} />
        </div>
        <Lista
          itens={[
            <><strong className="text-tinta">Sem cadastro e sem senha.</strong> O Ponto Seguro não guarda os dados de ninguém em outro computador.</>,
            <><strong className="text-tinta">O seu plano fica só neste aparelho.</strong> Ninguém mais vê, nem a equipe do projeto.</>,
            <><strong className="text-tinta">Só sai o mínimo:</strong> o CEP e uma posição aproximada, para achar a cidade e o tempo. Os alertas oficiais são escolhidos no próprio aparelho.</>,
            <><strong className="text-tinta">Sem propaganda</strong> e sem nada que siga o que você faz na internet.</>,
          ]}
        />
      </Cartao>

      <Secao id="fica" titulo="O que fica só no seu aparelho" icone={HardDrive}>
        <p className="text-tinta-2">Tudo isto fica guardado só no seu celular ou computador. Não vai para a internet:</p>
        <Lista
          itens={[
            'O endereço: CEP, cidade, bairro e estado.',
            'Quantas pessoas moram na casa e quem precisa de cuidado especial (por exemplo: criança, pessoa idosa, quem toma remédio todo dia).',
            'Os passos e os itens da mochila que você marcou.',
            'O plano familiar: nomes e telefones dos contatos, pontos de encontro, rota de saída, quem cuida de quem e anotações.',
            'Um ponto perto da casa, a cerca de 1 km, para buscar o tempo sem perguntar o CEP de novo.',
            'Os ajustes de leitura: tamanho do texto, alto contraste, links destacados, menos animação e espaço entre linhas.',
            'Uma cópia da última previsão do tempo e dos últimos alertas, para funcionar sem internet, e quais avisos você já viu, para o número do sino.',
            'Os arquivos do próprio app (telas, letras e desenhos), para ele abrir sem internet. Eles não têm nenhum dado seu.',
          ]}
        />
      </Secao>

      <Secao id="sai" titulo="O que sai do aparelho, e para quem" icone={Cloud}>
        <p className="text-tinta-2">Para buscar o tempo e os alertas, o app pede ajuda a serviços gratuitos na internet. Nenhum deles recebe o seu nome, o seu telefone ou os dados da sua família.</p>
        <div className="-mx-1 overflow-x-auto">
          <table className="w-full min-w-[36rem] border-collapse text-left text-sm">
            <caption className="sr-only">Serviços da internet usados pelo app</caption>
            <thead>
              <tr className="border-b-2 border-borda text-tinta">
                <th scope="col" className="p-2">Serviço</th>
                <th scope="col" className="p-2">O que recebe</th>
                <th scope="col" className="p-2">Quando</th>
                <th scope="col" className="p-2">Para quê</th>
              </tr>
            </thead>
            <tbody className="text-tinta-2">
              {SERVICOS.map((s) => (
                <tr key={s.servico} className="border-b border-borda align-top">
                  <th scope="row" className="p-2 font-bold text-tinta">{s.servico}</th>
                  <td className="p-2">{s.recebe}</td>
                  <td className="p-2">{s.quando}</td>
                  <td className="p-2">{s.paraQue}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <Lista
          itens={[
            'Ligações e SMS (como "Mandar por SMS" ou o 40199 da Defesa Civil) só acontecem quando você toca. Elas saem pelo telefone e pelas mensagens do seu próprio celular.',
            'Os links para sites oficiais (Defesa Civil, INMET, SP Sempre Alerta) só abrem quando você toca. Esses sites veem a visita, como em qualquer site, mas o app não conta de qual página você veio.',
            'Como em qualquer site, a empresa que hospeda o Ponto Seguro (HostGator) anota automaticamente cada visita: o número da sua conexão de internet, o dia e a página aberta. O app não junta essas anotações com nenhuma outra informação.',
          ]}
        />
      </Secao>

      <Secao id="gps" titulo="Localização pelo GPS" icone={LocateFixed}>
        <Lista
          itens={[
            <>Só é usada na tela <a href={href('fora')} className="font-bold text-mar-forte underline">Estou fora de casa</a>, quando você toca em “Mostrar onde estou”. Antes, o navegador pede a sua permissão.</>,
            'O lugar onde você está aparece só na tela. Ele não é salvo e não vai para a internet: até os alertas oficiais desse ponto são escolhidos no próprio aparelho.',
            'Ela só sai do aparelho se você escolher: mandando por SMS, copiando, abrindo no mapa ou tocando em “Ouvir os números” num aparelho em que a voz usa a internet (veja abaixo).',
            'Você pode dizer não, ou mudar de ideia depois, nas configurações do navegador (o programa que abre sites, como o Chrome). O resto do app continua funcionando.',
          ]}
        />
      </Secao>

      <Secao id="voz" titulo="Leitura em voz alta" icone={Volume2}>
        <p className="text-tinta-2">
          O botão “Ouvir” usa a voz do próprio aparelho. Em alguns aparelhos, essa voz é feita pela internet, e a empresa do navegador recebe o texto que vai ser lido:
          por exemplo, os passos de um guia, o resumo do plano (com o nome da cidade e o número de pessoas), a ficha do Modo Agente de Saúde (com o bairro e a prioridade da visita) ou, em “Ouvir os números”, a posição do GPS. O app nunca
          lê em voz alta os nomes e telefones do seu plano familiar.
        </p>
      </Secao>

      <Secao id="acs" titulo="Modo Agente de Saúde" icone={Stethoscope}>
        <Lista
          itens={[
            'O agente comunitário de saúde responde pela família que está visitando. O app não pede nome, telefone nem número da casa.',
            'A ficha não fica salva no aparelho do agente: some ao tocar em “Próxima família” ou fechar a página. O plano do próprio agente não muda.',
            'O QR Code e o link levam só o bairro, a cidade, o estado, o CEP (se tiver), quantas pessoas moram na casa, quem precisa de cuidado e se a casa fica em área de risco. Esses dados ficam depois do “#” do link, parte que o navegador não manda para o servidor do site.',
            'No celular da família, o app mostra o que veio e só salva se a pessoa tocar em “Salvar o plano neste aparelho”.',
          ]}
        />
      </Secao>

      <Secao id="nao-faz" titulo="O que o Ponto Seguro não faz" icone={Ban}>
        <Lista
          itens={[
            'Não pede CPF, documento, e-mail nem senha.',
            'Não vende nem passa os seus dados para ninguém.',
            'Não tem propaganda e não conta nem segue as suas visitas.',
            'Não diz qual doença você tem e não indica remédios.',
            'A família de exemplo usa só dados fictícios: nomes, cidade, postos e telefones inventados.',
          ]}
        />
      </Secao>

      <Secao id="controle" titulo="Você está no controle" icone={Settings}>
        <Lista
          itens={[
            <>Para ver ou mudar as respostas, abra <a href={href('ajustes')} className="font-bold text-mar-forte underline">Ajustes</a>.</>,
            '“Salvar uma cópia” baixa um arquivo com o seu plano, inclusive os contatos. Guarde esse arquivo em lugar seguro e não mande para quem você não conhece.',
            <>Para apagar tudo, toque em <strong className="text-tinta">Ajustes → Apagar meus dados deste aparelho</strong>. Isso remove o plano, os ajustes de leitura e também a cópia do tempo e dos alertas. Você também pode apagar os dados deste site nas configurações do navegador.</>,
          ]}
        />
      </Secao>

      <Secao id="projeto" titulo="Sobre este projeto" icone={Eye}>
        <p className="text-tinta-2">
          O Ponto Seguro é um protótipo criado para o <strong className="text-tinta">1º Hackathon Tech Girls</strong>, com o tema Saúde Pública (dezembro de 2026). Ele foi pensado
          seguindo as ideias da lei brasileira que protege os dados das pessoas (LGPD): usar o mínimo de dados, só para um motivo claro, e deixar você no controle. Os
          guias juntam orientações gerais e precisam ser revisados por profissionais antes de um uso real.
        </p>
      </Secao>

      <AvisoSaude compacto />
    </ModeloPagina>
  );
}
