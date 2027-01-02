---
version: alpha
name: Escala
description: Folhinha de parede que se preenche. Faixa azul com o mês, papel branco, domingo e feriado em vermelho.
# Cada cor tem dois valores: claro e escuro. Em CSS, use a variável, nunca o valor.
colors:
  bg:   { light: "#ffffff", dark: "#10151f" }  # papel: fundo da página
  ink:  { light: "#14203a", dark: "#e9edf5" }  # texto principal
  mut:  { light: "#4f5d77", dark: "#a5b1c6" }  # texto secundário
  line: { light: "#d5dce8", dark: "#2d3850" }  # bordas finas e divisórias
  band: { light: "#17408f", dark: "#142f69" }  # faixa do mês, no topo
  acc:  { light: "#1d55b8", dark: "#8db4ff" }  # ação, seleção, "você"
  "on": { light: "#ffffff", dark: "#0d1730" }  # texto sobre acc
  fill: { light: "#d9e6fb", dark: "#22386a" }  # vaga preenchida
  soft: { light: "#f3f6fb", dark: "#182030" }  # recado, semana, dia que passou
  red:  { light: "#b8241c", dark: "#ff968c" }  # domingo, feriado e erro
typography:
  month:   { fontFamily: "Barlow Condensed", fontSize: "clamp(1.75rem, 8.5vw, 3.4rem)", fontWeight: 700, lineHeight: 1.05 }
  day:     { fontFamily: "Barlow Condensed", fontSize: "3.2rem (2.6rem no celular)", fontWeight: 700, lineHeight: 0.9 }
  cell:    { fontFamily: "Barlow Condensed", fontSize: 1.45rem, fontWeight: 700, lineHeight: 1.05 }
  title:   { fontFamily: "Barlow Condensed", fontSize: 1.25rem, fontWeight: 600, lineHeight: 1.05 }
  dialog:  { fontFamily: "Source Sans 3", fontSize: 1.4rem, fontWeight: 700, lineHeight: 1.2 }
  body:    { fontFamily: "Source Sans 3", fontSize: 16px, fontWeight: 400, lineHeight: 1.45 }
  label:   { fontFamily: "Source Sans 3", fontSize: 16px, fontWeight: 600, lineHeight: 1.45 }
  hint:    { fontFamily: "Source Sans 3", fontSize: 0.9rem, fontWeight: 400, lineHeight: 1.45 }
  caption: { fontFamily: "Source Sans 3", fontSize: 0.9rem, fontWeight: 400, lineHeight: 1.45 }
  count:   { fontFamily: "Source Sans 3", fontSize: 0.82rem, fontWeight: 400, lineHeight: 1.45 }
rounded: { xs: 4px, sm: 6px, md: 8px, lg: 12px, sheet: 16px, full: 50% }
spacing: { xs: 4px, sm: 8px, md: 12px, lg: 16px, dialog: 20px, xl: 24px, section: 36px }
components:
  button:         { background: bg, color: ink, border: "1px line", rounded: md, padding: "8px 12px", minHeight: 44px, fontWeight: 600 }
  button-primary: { background: acc, color: on, border: "1px acc", rounded: md, minHeight: 44px }
  button-band:    { background: transparent, color: "#ffffff", border: "1px #ffffff66", rounded: md }
  input:          { background: bg, color: ink, border: "1px mut", rounded: md, padding: "8px 12px", minHeight: 44px }
  slot-free:      { background: transparent, color: acc, border: "1px dashed acc", rounded: md, minHeight: 46px }
  slot-taken:     { background: fill, color: ink, rounded: md, minHeight: 46px }
  slot-mine:      { background: acc, color: on, rounded: md, minHeight: 46px }
  slot-tick:      { height: 8px, rounded: xs, taken: "acc 42% + borda acc", mine: acc, free: "1px dashed mut" }
  avatar:         { background: bg, color: ink, size: "28px (24px nas colunas)", rounded: full }
  tabs:           { background: soft, rounded: md, padding: 4px, selected: "bg com borda line" }
  calendar-cell:  { background: transparent, border: "1px line", rounded: sm, minHeight: "60px (132px com nomes)" }
  day-panel:      { width: 420px, background: bg, altura: "toda, à direita; no celular, sobe de baixo" }
  dialog:         { background: bg, border: "1px line", rounded: lg, padding: 20px }
  toast:          { background: ink, color: bg, rounded: lg }
---

# DESIGN.md da Escala

Siga este arquivo em qualquer tela nova ou mudança visual da Escala. Ele foi extraído do `index.html` em uso. Se os dois discordarem, corrija o que estiver errado e deixe-os iguais.

## 1. Overview

A Escala é uma folhinha de parede que se preenche. O mês aparece grande numa faixa azul, os dias ficam no papel branco e cada vaga é um tracinho, que fica azul quando alguém entra. Quem abre quer responder uma pergunta rápida: "em que dia eu trabalho?" ou "onde falta gente?". O visual existe para responder isso em poucos segundos, no celular.

Três ideias mandam:

- **Azul quer dizer gente.** Claro é vaga preenchida; forte é você ou a ação.
- **Vermelho é calendário ou erro.** Domingo, feriado e mensagem de erro. Nunca enfeite.
- **O papel fica quieto.** Sem gradiente decorativo, sem cartão dentro de cartão, sem foto.

## 2. Colors

### Ação e presença
- `acc`: botão principal, vaga livre, dia selecionado, nome da própria pessoa, foco do teclado.
- `fill`: vaga com nome e o dia de hoje no calendário. O tracinho ocupado é `acc` a 42% sobre `bg`, com borda `acc`.
- `band`: só a faixa do topo.

### Superfícies e texto
- `bg` é a página e as janelas. `soft` separa sem virar cartão: recado do dia, título da semana, resumo da pessoa.
- `ink` para o que se lê primeiro, `mut` para apoio. `line` só divide; não use em texto.

### Semânticas
- `red` marca domingo, feriado e erro. Erro sempre vem com texto.
- Não existe verde de sucesso: o resultado aparece no aviso e na própria escala.

### Contraste medido (mínimo 4,5 para texto)

| Texto sobre fundo | Claro | Escuro |
|---|---|---|
| ink / bg | 16,2 | 15,6 |
| mut / bg | 6,6 | 8,5 |
| mut / soft | 6,1 | 7,5 |
| mut / fill | 5,3 | 5,3 |
| acc / bg | 6,9 | 8,8 |
| acc / fill | 5,5 | 5,5 |
| on / acc | 6,9 | 8,6 |
| red / bg | 6,4 | 8,7 |
| branco / band | 9,7 | 12,8 |

Cor nova só entra com os dois valores, claro e escuro, e com o contraste medido.

## 3. Typography

- **Barlow Condensed** (600 e 700) é a voz da folhinha: nome da escala, mês e números dos dias. Reserva: Arial Narrow.
- **Source Sans 3** (400, 600 e 700) é todo o resto. Reserva: fonte do sistema.
- As duas são livres, do Google Fonts. Não acrescente uma terceira.
- Texto de leitura e campos: 16 px. Abaixo disso, só apoio (`hint`, `caption`) e a contagem do calendário (`count`), que é o menor tamanho permitido.
- Contagens usam números tabulares (`font-variant-numeric: tabular-nums`).
- Só a primeira letra maiúscula. Nada de texto todo em caixa alta.

## 4. Layout

- Largura máxima de 1180 px, com 16 px de margem lateral.
- Espaços: 4, 8, 12, 16, 24 e 36 px; dentro das janelas, 20 px.
- Ordem da página: mês, nome, barra de visões e a visão escolhida. Uma visão por vez, na largura toda.
- **Semana:** a partir de 1100 px, um dia por coluna; abaixo disso, um dia embaixo do outro, com a data em cima das vagas. A semana é cortada na virada do mês, e os dias do outro mês levam até ele.
- **Mês:** a partir de 760 px, cada dia mostra até 3 nomes e os tracinhos; no celular, a contagem. Tocar abre o painel do dia.
- **Lista:** o mês corrido, com filtros e busca. A data fica à esquerda e as vagas à direita, separadas por uma linha fina.
- Com um turno só, o nome do turno aparece uma vez no alto da lista e as vagas ficam lado a lado quando cabem.

## 5. Elevation & Depth

- A página é plana. Só o aviso flutuante tem sombra: `0 8px 24px #0004`.
- Janelas se separam pelo fundo escurecido (`#0a122199`), não por sombra.
- Ordem das camadas: barra do nome (só na Lista) 2, barra de ação 4, aviso 5, atalho de teclado 6.

## 6. Shapes

- `xs` 4 px: barras de progresso e tracinhos. `sm` 6 px: dia do calendário, selo "Hoje", título da semana. `md` 8 px: botões, campos e vagas. `lg` 12 px: janelas e aviso. `sheet` 16 px: topo da janela no celular. `full`: selo de ✓.
- Borda tracejada quer dizer **vaga livre**. Não use tracejado para outra coisa.
- Ícones: traço de 2 px, cantos redondos, 20 px, na cor do texto, do conjunto `#i-…` do próprio arquivo. Nunca emoji.

## 7. Components

- **Botões:** um principal (`button-primary`) por tela ou janela; os outros são `button`. Ícone só com texto ao lado. Exceções: ‹ › do mês, × da vaga e sol ou lua do modo de cor, que têm nome para leitor de tela.
- **Vaga:** três estados que não se confundem: livre (tracejada, "+ Entrar"), ocupada (`fill`) e sua (`acc`).
- **Tracinhos:** um por vaga, na ordem das vagas: ocupada, sua (forte) ou livre (tracejada). São enfeite para leitor de tela: a contagem vem sempre escrita ao lado.
- **Visões:** Semana, Mês e Lista ficam no mesmo lugar, e a escolha fica guardada no aparelho.
- **Dia do calendário:** número e nomes com tracinhos, ou contagem "1/2" no celular. Seu dia ganha borda e selo ✓. Hoje ganha fundo `fill`. Dia que passou usa `mut`.
- **Painel do dia:** só as vagas daquele dia. Continua aberto depois de entrar ou sair.
- **Barra de ação:** presa embaixo, só enquanto há algo marcado. Mostra a quantidade no botão: "Entrar em 3 dias".
- **Campos:** rótulo sempre visível; erro logo abaixo, dizendo o que fazer.
- **Janelas:** centralizadas no PC, presas embaixo no celular. Sempre com botão Fechar ou Cancelar.
- **Aviso:** some sozinho quando deu certo; quando é erro, fica até a pessoa fechar.
- **Carregando:** blocos no lugar dos dias, nunca tela vazia.

## 8. Do's and Don'ts

**Sempre**
- Ofereça Desfazer no que dá para voltar atrás; peça confirmação só para o resto.
- Escreva a informação além de mostrar a cor: "1/2", ✓, "Hoje".
- Diga no botão o que vai acontecer: "Entrar toda segunda".
- Escreva como quem fala com a equipe: curto, em português, sem termo técnico.

**Nunca**
- Não use `acc` para enfeitar: se é azul forte, é ação ou é você.
- Não use vermelho em botão comum nem em destaque. A única exceção é confirmar que vários nomes vão sair (`button.perigo`).
- Não esconda uma ação atrás de gesto ou de passar o mouse.
- Não escreva cor solta no CSS dos componentes: use a variável.
- Não use transparência para apagar dia que a pessoa ainda precisa ler.

## 9. Responsive Behavior

| Largura | O que muda |
|---|---|
| até 480 px | data menor na lista, botões do topo mais justos |
| até 600 px | janelas sobem de baixo, na largura toda |
| até 759 px | na Lista, o campo do nome fica preso no alto; na Semana, dia que já passou nesta semana mostra só o resumo |
| 760 px ou mais | nome e "Repetir" na mesma linha, ações à direita do topo, nomes dentro do calendário |
| 1000 px ou mais | "Próximo dia" ao lado do nome |
| 1100 px ou mais | semana em colunas |
| altura até 480 px | nada fica preso no alto (celular deitado) |

- Alvo de toque: 44 px de altura. No calendário, a célula pode ter menos de 44 px de largura em telas de 320 px.
- Nunca há rolagem para os lados. Confira em 320, 360, 768, 1024 e 1440 px.
- Efeitos de passar o mouse só valem em aparelho com mouse.
- Movimento: 150 a 300 ms, só opacidade, posição e escala. Com "reduzir movimento" ligado, nenhum.

## 10. Iteration Guide

1. Veja se um componente que já existe resolve. Três estados de vaga e dois tipos de botão cobrem quase tudo.
2. Precisa de algo novo? Use as cores, os raios e os espaços deste arquivo.
3. Confira claro e escuro, celular e PC, e teclado, olhando a tela de verdade.
4. Mudou um valor no `index.html`? Mude aqui na mesma entrega.

Quem usa a Escala em outra empresa pode trocar `band`, `acc` e `fill` juntos, mantendo o contraste da tabela. O vermelho do calendário fica.

## 11. Known Gaps

- **Borda fina é discreta:** `line` tem contraste de 1,4 no claro e 1,6 no escuro. Serve para dividir, não para identificar um campo; por isso os campos usam `mut`.
- **Compensações:** recuos de 1, 2, 3, 10 e 11 px existem só para descontar a espessura da borda e não fazem parte da escala.

Não cobertos: impressão direto do navegador (a impressão usa o PDF ou o quadro da planilha) e logotipo.
