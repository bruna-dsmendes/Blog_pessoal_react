# Layout do feed

Reorganização inspirada no dev.to, adaptada ao volume real da plataforma.

## O que foi adaptado, e o que não

O dev.to usa três colunas: navegação à esquerda, feed no centro, destaques à
direita. Isso funciona lá porque as colunas laterais estão cheias de eventos,
desafios e conteúdo patrocinado.

Com poucos artigos e uma autora, duas dessas colunas ficariam vazias, o que
seria pior que o layout anterior. Então: **duas colunas**, com a lateral
esquerda concentrando navegação e tags.

## Mudanças

**Card horizontal no lugar da grade.** A grade de três colunas obrigava títulos
a caberem em espaço estreito. Em lista, o título respira, a capa vira miniatura
lateral, e a leitura fica mais rápida.

**Barra lateral com tags.** Preenche naturalmente porque as tags já existem, e
resolve algo que faltava: descobrir sobre o que a plataforma fala sem rolar o
feed inteiro. Some abaixo de `lg`, onde roubaria largura do conteúdo, e as tags
aparecem como chips acima da lista.

**Busca ligada.** O endpoint `/postagens/buscar` existia desde a Fase 2 e nunca
tinha interface. O termo vive na URL como `?busca=`, então a busca sobrevive ao
recarregamento e o resultado é linkável.

**O destaque saiu.** Com card horizontal, o primeiro artigo já tem presença
suficiente. Manter os dois criava hierarquia demais para pouco conteúdo.

## O que ficou de fora

As abas de ordenação do dev.to, "Relevantes" e "Top", precisam de um critério de
relevância que não existe. Ordenar por reações seria possível, mas com volume
baixo o resultado seria arbitrário.
