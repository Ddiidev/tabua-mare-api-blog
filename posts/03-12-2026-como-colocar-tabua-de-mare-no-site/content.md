Quem entra no site de uma pousada ou de um passeio de barco pode querer saber duas coisas antes de sair de casa. A que horas vem a próxima maré baixa? E a alta? Dá para mostrar as duas no site, com horário e altura, sem pedir que a pessoa procure o porto numa tabela.

Vou montar esse cartão para o Porto de Cabedelo, na Paraíba. O exemplo usa HTML e JavaScript no navegador e um servidor pequeno em Node.js para consultar a API.

*Imagem da capa gerada com IA para este artigo.*

## Como ficou

![Cartão do Porto de Cabedelo com data, hora e altura da próxima maré alta e da próxima maré baixa](https://raw.githubusercontent.com/Ddiidev/tabua-mare-api-blog/refs/heads/main/posts/03-12-2026-como-colocar-tabua-de-mare-no-site/assets/cartao-mare-cabedelo.jpg)

*O quadro azul é o cartão de marés do exemplo. Ele mostra o horário e a altura previstos para a próxima maré alta e a próxima maré baixa no Porto de Cabedelo.*

<form action="https://chatgpt.com/" method="get" target="_blank" rel="noopener noreferrer">
  <div class="inline-actions">
    <button type="submit">Montar meu cartão no ChatGPT</button>
    <button type="button" class="outline" id="copiar-prompt-cartao">Copiar prompt</button>
  </div>
  <textarea name="prompt" id="prompt-cartao" aria-label="Prompt para montar o cartão de marés" rows="8" cols="48" style="max-width:100%" hidden readonly>
Quero implementar um cartão de marés no meu site usando a Tábua de Marés API.
Primeiro, confirme o porto ou a cidade e o estado, a URL ou os arquivos do site, a tecnologia que ele usa e o visual que eu quero. Pergunte apenas o que faltar.
Adapte o cartão à estrutura e ao estilo do meu site. Se eu estiver começando do zero, entregue um exemplo executável em HTML, CSS, JavaScript e Node.js.
Mostre o nome do porto, a data, a hora local e a altura em metros da próxima maré alta e da próxima maré baixa.
Use a documentação https://tabuamare.api.br/docs para identificar o código e o fuso do porto. Consulte GET https://tabuamare.api.br/api/v2/tabua-mare/{porto}/{mes}/{dias} no servidor e exponha o resultado em uma rota do meu site.
Ordene os horários previstos, compare as alturas vizinhas para identificar altas e baixas e mostre o primeiro horário futuro de cada tipo. Consulte o dia seguinte quando necessário, valide o ano da tábua e trate carregamento, falta de previsão e erros da API.
Implemente nos arquivos se eu os fornecer. Inclua instruções para executar e testar o cartão, inclusive quando a próxima maré cai após a meia-noite.
</textarea>
  <output id="status-prompt-cartao" role="status"></output>
</form>

Se o ChatGPT abrir com o campo vazio, use **Copiar prompt** e cole as instruções na conversa.

## Quando a próxima maré fica para amanhã

Na tábua de Cabedelo de 3 de dezembro de 2026, a última baixa-mar do dia estava prevista para 18h31, com 0,60 m. Se alguém abrisse a página às 19h, o cartão teria de buscar os dois próximos horários no dia seguinte.

| Previsão | Dia | Hora em Cabedelo | Altura |
| --- | --- | --- | --- |
| Próxima maré alta | 04/12 | 00h49 | 1,94 m |
| Próxima maré baixa | 04/12 | 07h04 | 0,53 m |

Foi consultando 2, 3 e 4 de dezembro que conferi esse exemplo. O dia anterior ajuda o código a reconhecer se o primeiro horário da madrugada é uma alta ou uma baixa. O dado de origem é a [tábua de 2026 do Centro de Hidrografia da Marinha](https://www.marinha.mil.br/chm/tabuas-de-mare-6).

## Consulte a API

O código de Cabedelo na API é `pb01`. A rota recebe o porto, o mês e os dias. Esta chamada consulta dezembro da edição que a API estiver servindo no momento.

<div data-code-title="Comando curl" hidden></div>

```bash
curl -g "https://tabuamare.api.br/api/v2/tabua-mare/pb01/12/[2,3,4]"
```

O JSON traz o ano em `data[].year`. Dentro de `months[].days[].hours[]`, cada previsão vem com a hora local (`hour`) e a altura em metros (`level`). O código identifica uma alta quando sua altura é maior que a das vizinhas, e uma baixa quando é menor. A próxima de cada tipo é a primeira cujo horário ainda está por vir.

Usei a rota pública sem chave. A chamada sai do servidor porque a API pode recusar a origem de um site externo quando a chamada parte do navegador. O cartão consulta apenas `/mare`, uma rota do próprio site. [Documentação da API](https://tabuamare.api.br/docs) · [Playground](https://tabuamare.api.br/playground)

## Monte o cartão

Crie uma pasta e salve este arquivo como `index.html`. O cartão carrega ao abrir a página. Data e hora aparecem no fuso de Cabedelo, mesmo para quem acessa de outro lugar.

<div data-code-title="index.html" hidden></div>

```html
<!doctype html>
<html lang="pt-BR">
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Marés em Cabedelo</title>
<style>
  body { margin: 1rem; font: 1rem/1.5 system-ui, sans-serif; }
  .mares {
    max-width: 24rem;
    padding: 1rem;
    background: #eef8fa;
    color: #153140;
    border: 1px solid #b8d8df;
    border-radius: .75rem;
  }
  .mares h1 { margin-top: 0; font-size: 1.25rem; }
  .mares dt { font-weight: 700; }
  .mares dd { margin: 0 0 .75rem; }
  .mares p { margin-bottom: 0; }
</style>

<section class="mares" aria-labelledby="porto">
  <h1 id="porto">Porto de Cabedelo, PB</h1>
  <dl aria-live="polite">
    <dt>Próxima maré alta</dt>
    <dd id="alta">Carregando…</dd>
    <dt>Próxima maré baixa</dt>
    <dd id="baixa">Carregando…</dd>
  </dl>
  <p>Previsão no horário local do porto.</p>
</section>

<script>
  const dataHora = new Intl.DateTimeFormat('pt-BR', {
    timeZone: 'America/Fortaleza',
    day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit'
  });
  const metros = new Intl.NumberFormat('pt-BR', {
    minimumFractionDigits: 2, maximumFractionDigits: 2
  });

  function mostrar(tipo, evento) {
    document.getElementById(tipo).textContent = evento
      ? dataHora.format(new Date(evento.instante)) + ' · ' +
        metros.format(evento.altura) + ' m'
      : 'Sem previsão disponível';
  }

  async function carregar() {
    try {
      const resposta = await fetch('/mare');
      if (!resposta.ok) throw new Error('Falha na consulta');
      const { alta, baixa } = await resposta.json();
      mostrar('alta', alta);
      mostrar('baixa', baixa);
    } catch {
      for (const tipo of ['alta', 'baixa']) {
        document.getElementById(tipo).textContent =
          'Consulta indisponível. Recarregue a página para tentar de novo.';
      }
    }
  }
  carregar();
</script>
</html>
```

## Ligue o cartão à API

Na mesma pasta, salve o arquivo `server.mjs`. O servidor parte do dia atual em Cabedelo e agrupa as datas por mês para a consulta. Na virada do ano, ele confere o campo `year` antes de usar os dados. Se a edição servida ainda não tiver o evento seguinte, o cartão mostra “Sem previsão disponível”.

<div data-code-title="server.mjs" hidden></div>

```javascript
import { readFile } from 'node:fs/promises';
import { createServer } from 'node:http';

const html = await readFile(new URL('./index.html', import.meta.url));
const api = 'https://tabuamare.api.br/api/v2/tabua-mare';
const porto = 'pb01';
const hora = 60 * 60 * 1000;
const dia = 24 * hora;
const fusoHoras = -3; // Horário de Cabedelo (UTC−3).

async function consultarMare(agora) {
  const hoje = new Date(agora + fusoHoras * hora);
  hoje.setUTCHours(0, 0, 0, 0);

  const consultas = new Map();
  for (const passo of [-1, 0, 1]) {
    const data = new Date(hoje.getTime() + passo * dia);
    const ano = data.getUTCFullYear();
    const mes = data.getUTCMonth() + 1;
    const chave = ano + '-' + mes;
    if (!consultas.has(chave)) consultas.set(chave, { ano, mes, dias: [] });
    consultas.get(chave).dias.push(data.getUTCDate());
  }

  const eventos = [];
  for (const { ano, mes, dias } of consultas.values()) {
    const url = api + '/' + porto + '/' + mes + '/[' + dias.join(',') + ']';
    const resposta = await fetch(url, { signal: AbortSignal.timeout(5000) });
    if (!resposta.ok) throw new Error('API de maré retornou ' + resposta.status);
    const { data } = await resposta.json();
    const tabua = data.find(item => item.year === ano);
    const mesPrevisto = tabua?.months.find(item => item.month === mes);

    for (const dataPrevista of mesPrevisto?.days ?? []) {
      for (const evento of dataPrevista.hours) {
        const [h, m, s = 0] = evento.hour.split(':').map(Number);
        const instante = new Date(Date.UTC(ano, mes - 1, dataPrevista.day,
          h - fusoHoras, m, s));
        eventos.push({ instante, altura: evento.level });
      }
    }
  }

  eventos.sort((a, b) => a.instante - b.instante);
  const proximas = { alta: null, baixa: null };
  for (const [i, evento] of eventos.entries()) {
    if (evento.instante.getTime() <= agora) continue;
    const vizinhas = [eventos[i - 1], eventos[i + 1]].filter(Boolean);
    if (vizinhas.length === 0) continue;
    if (vizinhas.every(vizinha => evento.altura > vizinha.altura)) {
      proximas.alta ??= evento;
    }
    if (vizinhas.every(vizinha => evento.altura < vizinha.altura)) {
      proximas.baixa ??= evento;
    }
  }
  return proximas;
}

createServer(async (req, res) => {
  if (req.method === 'GET' && req.url === '/') {
    res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' }).end(html);
    return;
  }
  if (req.method !== 'GET' || req.url !== '/mare') {
    res.writeHead(404).end();
    return;
  }
  try {
    const previsao = await consultarMare(Date.now());
    res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
    res.end(JSON.stringify(previsao));
  } catch (erro) {
    console.error(erro.message);
    res.writeHead(502).end();
  }
}).listen(3000, '127.0.0.1');
```

Com Node.js 22 ou superior, rode `node server.mjs` na pasta e abra [o cartão no navegador](http://127.0.0.1:3000). Para levar o exemplo a um site existente, coloque o HTML na página e implemente a rota `GET /mare` no backend que já atende o site.

Se trocar de porto, ajuste o código, o nome no cartão e os fusos no servidor e no navegador. Descubra o código na [lista de portos da API](https://tabuamare.api.br/docs#list-harbors) e consulte o fuso da estação em `GET /api/v2/harbors/[pb01]`, usando o código escolhido. O cartão mostra a previsão para aquele porto. Vento e pressão podem alterar o nível observado. [Informações sobre marés do CHM](https://www.marinha.mil.br/chm/pagina-basica/informacoes-sobre-mares)

## SDKs e dados

O exemplo usa o `fetch` nativo. Se o seu backend já usa uma destas linguagens, há SDKs no [repositório da Tábua de Marés](https://github.com/Ddiidev/sdks-tabua-mare).

| Linguagem | SDK |
| --- | --- |
| <img src="https://cdn.simpleicons.org/javascript/102a37" width="16" height="16" alt="" /> JavaScript e TypeScript | [tabua-mare-sdk](https://www.npmjs.com/package/tabua-mare-sdk) |
| <img src="https://cdn.simpleicons.org/go/102a37" width="16" height="16" alt="" /> Go | [tabua-mare-sdk-go](https://pkg.go.dev/github.com/Ddiidev/sdks-tabua-mare/tabua-mare-sdk-go) |
| <img src="https://cdn.simpleicons.org/dotnet/102a37" width="16" height="16" alt="" /> C# e .NET | [TabuaMare.SDK](https://www.nuget.org/packages/TabuaMare.SDK/) |

O código da API e o SQLite usado no projeto estão no [repositório da API](https://github.com/Ddiidev/tabua_mare_api). Se montar um cartão para outro porto, conte no repositório como ficou.

<div><script>
// O vmarkdown encerra o bloco HTML ao encontrar uma linha vazia.
(() => {
  const artigo = document.currentScript.closest('.post-body');
  const promptCartao = artigo.querySelector('#prompt-cartao');
  const statusPrompt = artigo.querySelector('#status-prompt-cartao');
  artigo.querySelector('#copiar-prompt-cartao').addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(promptCartao.value.trim());
      statusPrompt.textContent = 'Prompt copiado. Cole no ChatGPT.';
    } catch {
      promptCartao.hidden = false;
      promptCartao.focus();
      promptCartao.select();
      statusPrompt.textContent = 'Copie o prompt selecionado.';
    }
  });
})();
</script></div>
