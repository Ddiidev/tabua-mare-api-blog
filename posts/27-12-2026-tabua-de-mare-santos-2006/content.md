Fui procurar uma tábua de maré de 20 anos atrás e descobri que, em Santos, o Cine Arte tinha uma sessão de *Vestido de Noiva* às quatro da tarde.

Encontrei os horários do cinema e do Mercado de Peixes na [página 2 do Diário Oficial de Santos de 27 de dezembro de 2006](https://diariooficial.santos.sp.gov.br/edicoes/inicio/download/2006-12-27#page=2). Logo abaixo, ao lado da lista de praias próprias para banho, estava a tábua das marés.

Uma coisa me chamou a atenção. Havia quatro horários para quarta-feira, quatro para quinta e só três para sexta. A última previsão era de maré baixa às 17h17. E a próxima maré alta?

## Seis minutos depois da meia-noite

A resposta estava na [edição de quinta-feira, dia 28](https://diariooficial.santos.sp.gov.br/edicoes/inicio/download/2006-12-28#page=2). Os horários de sexta apareciam em “Amanhã”. Logo abaixo vinham os de sábado.

![Tábua de marés de Santos com três horários na sexta, o último às 17h17, e o primeiro de sábado às 00h06](https://raw.githubusercontent.com/Ddiidev/tabua-mare-api-blog/refs/heads/main/posts/27-12-2026-tabua-de-mare-santos-2006/assets/tabua-santos-28-12-2006.jpg)

*Tábua das marés na página 2 do Diário Oficial de Santos de 28 de dezembro de 2006. As previsões são do Centro de Hidrografia da Marinha.*

Na sexta, a previsão era de 0,6 m às 17h17. A próxima maré alta chegaria a 1,1 m às **00h06 de sábado**. Por apenas seis minutos, o horário entrou na lista do dia seguinte. Na [edição de sexta, dia 29](https://diariooficial.santos.sp.gov.br/edicoes/inicio/download/2006-12-29#page=2), era a primeira linha de “Amanhã”.

## Por que o horário muda de um dia para o outro?

Enquanto a Terra gira, a Lua também se move em volta dela. Por isso, a Lua leva em média [24 horas e 50 minutos](https://oceanservice.noaa.gov/education/tutorial_tides/tides05_lunarday.html) para voltar ao ponto mais alto do seu caminho no céu. É o que a gente chama de dia lunar. Em muitas praias, a maré sobe e desce duas vezes nesse tempo.

Será que basta somar 50 minutos ao horário de hoje para saber o de amanhã? Fiz a conta com os horários do jornal. A maré alta de quinta à noite estava marcada para 23h08. Somando 50 minutos, cheguei a 23h58 de sexta. Por oito minutos, eu teria errado até o dia.

O horário também depende da [posição do Sol e do formato da costa](https://oceanservice.noaa.gov/facts/high-tide.html). Por isso, consulto a [tábua que a Marinha publica para cada porto](https://www.marinha.mil.br/chm/tabuas-de-mare).

## Vinte anos depois, na Ponta da Praia

É segunda-feira, 28 de dezembro de 2026. Imagine que você está na Ponta da Praia, em Santos, às seis da tarde. Quando será a próxima maré baixa?

Na [Tábua de Maré API](https://tabuamare.api.br/docs#get-tabua-mare), consultei [os horários de segunda e terça no Porto de Santos](https://tabuamare.api.br/api/v2/tabua-mare/sp02/12/%5B28,29%5D?year=2026) de uma só vez. A segunda também tem só três horários. O último já passou. A previsão era de maré alta às 16h46, com 1,15 m.

A próxima maré baixa está prevista para **00h19 de terça**, com 0,31 m. Para mostrar essa resposta às seis da tarde, um aplicativo precisa consultar também o dia seguinte. No jornal de 2006, bastava ler mais uma linha.

*Na capa, a Ponta da Praia, em Santos. [Foto de Genilson França](https://commons.wikimedia.org/wiki/File:Foto_da_Ponta_daPraia.jpg), publicada no Wikimedia Commons em novembro de 2006. A foto é de domínio público.*
