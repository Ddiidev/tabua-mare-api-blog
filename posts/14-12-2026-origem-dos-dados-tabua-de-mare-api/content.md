Se você procura o horário da próxima maré baixa, o número que aparece na Tábua de Maré API não foi previsto pela API. A previsão vem das tábuas que a Marinha do Brasil publica. O que eu faço no projeto é organizar esses dados para que você possa consultar o porto e a data que precisa, sem procurar a linha certa num PDF.

## Origem dos dados

O [Centro de Hidrografia da Marinha (CHM)](https://www.marinha.mil.br/chm/tabuas-de-mare) publica as tábuas por estação. O [mapa de dados de maré da Marinha](https://www.marinha.mil.br/chm/dados-do-segnav/dados-de-mare-mapa) ajuda a localizar as estações no litoral. São as duas referências que deixo na seção “Origem dos dados” do site.

Uma tábua traz horários e alturas previstos. Ela não diz quanto a água está medindo naquele instante. Se a sua dúvida for de onde saiu uma previsão, ou se você encontrar uma diferença entre a API e a tábua, consulte o documento oficial da estação e do ano em questão.

## O que a API faz com as tábuas

Pense no Porto de Cabedelo. No PDF, você identifica a estação e procura o mês e o dia. Pela API, um aplicativo pode consultar esse mesmo recorte e receber a resposta em JSON, um formato que o código consegue ler direto. Assim, um site pode mostrar a próxima maré alta sem alguém precisar copiar os horários para uma planilha toda semana.

Chamo a API de uma extensão do acesso a esses dados. A Marinha é a fonte das previsões. O projeto é independente e cuida da organização, do formato e da consulta. Um jeito simples de separar os dois: o PDF é a referência; a API é uma forma de levar a previsão do PDF até o seu aplicativo.

## Onde consultar

Se quiser olhar um dia sem escrever código, comece pelo [playground](https://tabuamare.api.br/playground). Se estiver integrando a consulta num site ou app, veja na [documentação](https://tabuamare.api.br/docs) como buscar por porto, mês e dias. O [código da API está aberto](https://github.com/Ddiidev/tabua_mare_api), junto com o banco SQLite que o projeto disponibiliza para consulta local.

Quer entender a etapa anterior, de quem mede a maré no porto até a publicação? Escrevi sobre isso em [Como os dados de maré dos portos chegam à tábua?](https://tabuamare.api.br/blog/post/17-11-2026-entrega-dados-mare-portos).

*Capa: imagem ilustrativa gerada com IA para o artigo introdutório do blog, reaproveitada neste post.*
