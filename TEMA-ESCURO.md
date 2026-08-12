# Tema escuro

Alternância entre claro e escuro, com a escolha guardada no navegador.

## Configuração no Tailwind 4

O Tailwind 4 não usa mais `tailwind.config.js`. A configuração vive no CSS, e a
variante `dark:` precisa ser declarada explicitamente para responder a uma
classe em vez de seguir só a preferência do sistema:

```css
@custom-variant dark (&:where(.dark, .dark *));
```

Sem essa linha, `dark:` segue `prefers-color-scheme` e a pessoa não consegue
escolher. Um `tailwind.config.ts` com `darkMode: 'class'` é ignorado no 4.

## Decisões

**A preferência vai para `localStorage`.** É preferência visual, não credencial.
O token de sessão continua fora do alcance do JavaScript, em cookie `httpOnly`.

**A classe é aplicada antes do React montar.** Um script no `index.html` lê a
preferência e adiciona a classe no `<html>`. Fazer isso dentro de um `useEffect`
aconteceria depois da primeira renderização, e quem escolheu escuro veria um
flash branco a cada carregamento.

**O padrão segue o sistema.** Quem nunca escolheu recebe o tema do sistema
operacional. A escolha explícita, uma vez feita, tem prioridade.

**`color-scheme` acompanha o tema.** Isso faz o navegador desenhar barra de
rolagem, campos de formulário e menus nativos na cor certa. Sem isso, um input
padrão aparece branco no meio de uma tela escura.

## Animações

Duas, declaradas no bloco `@theme`: `animate-surgir` para entrada suave e
`animate-subir` para cards.

O CSS respeita `prefers-reduced-motion`, então quem pediu menos movimento no
sistema recebe as transições praticamente instantâneas. Movimento é gatilho real
para pessoas com distúrbio vestibular.

## Onde já está aplicado

Navbar, rodapé, home, feed, card, página de artigo, botão de reação e lista.

Falta nas telas de autenticação, perfil, editor e painel de postagens. Elas
continuam legíveis no escuro por herdarem o fundo, mas os blocos brancos
internos ainda não têm par escuro.
