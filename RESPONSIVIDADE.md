# Responsividade

## O que causava a rolagem lateral

A navbar tinha `container mx-8`. O `container` já define largura máxima e centra
o conteúdo; somar margem lateral a isso empurra o bloco para fora da viewport em
telas estreitas, e o navegador cria rolagem horizontal.

A correção é `container mx-auto px-6`: a margem centra, o padding afasta das
bordas por dentro.

Vale como regra: `container` combina com `mx-auto` e `px-*`, nunca com `mx-*`
de valor fixo.

## Menu

Abaixo de `md`, os links viram um menu hambúrguer que abre abaixo da navbar.

Três detalhes que fazem ele se comportar bem:

- **Navegar fecha o menu.** Sem isso ele permanece aberto sobre a tela nova.
- **A rolagem do fundo trava** enquanto ele está aberto.
- **`aria-expanded` acompanha o estado**, e o `aria-label` alterna entre abrir e
  fechar, para quem usa leitor de tela saber o que o botão faz agora.

A navbar também virou `sticky`, o que ajuda mais no celular do que no desktop:
com a tela curta, voltar ao topo para navegar é incômodo.

## Card

No celular a capa vai para cima e ocupa a largura toda, em vez de disputar
espaço lateral com o texto. O `flex-col-reverse` faz isso mantendo a ordem do
HTML, então o leitor de tela continua ouvindo o texto antes da imagem.

A partir de `sm` ele volta ao formato horizontal.

## Escala de espaçamento

O padrão adotado nas telas: `px-4` no celular, `px-6` a partir de `sm`. Títulos
descem um tamanho no celular, e blocos de ação viram coluna em vez de linha.

## Barra lateral

Some abaixo de `lg`, onde roubaria largura do conteúdo. As tags continuam
acessíveis: aparecem como chips acima da lista, e nos próprios cards.

## Pontos de corte usados

| Prefixo | A partir de | Uso |
|---|---|---|
| `sm` | 640px | Card horizontal, padding maior, botões em linha |
| `md` | 768px | Menu completo no lugar do hambúrguer |
| `lg` | 1024px | Barra lateral do feed |
