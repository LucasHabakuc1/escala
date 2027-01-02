# Escala

Escala mensal de turnos em forma de calendário de parede. Cada pessoa escreve o nome uma vez e toca nas vagas livres, e pode repetir o mesmo turno toda semana ou marcar vários dias de uma vez.

- Três jeitos de ver: **Semana**, com um dia por coluna no computador; **Mês**, com os nomes em cada dia; e **Lista**, com filtros e busca
- Cada vaga é um tracinho: cheio, seu ou livre. Domingos e feriados nacionais aparecem em vermelho, e os seus dias, com ✓
- Filtros por dias com vaga, "meus dias" ou nome, e total de turnos por pessoa
- Quem não pode gravar monta um pedido e manda para o responsável pelo WhatsApp
- O responsável cola as mensagens do WhatsApp, confere e aplica os pedidos de uma vez, completando à mão o que não foi entendido
- Observação no dia, dia sem escala, fechar e reabrir o mês
- Começa com um turno "Dia todo" de 5 vagas por dia, de segunda a sábado (domingo é folga); turnos, vagas e dias da semana são configuráveis
- Tocar num dia do mês abre um painel com quem está nele e o botão Entrar
- O responsável tira vários nomes de uma vez, ou limpa a semana ou o mês, com confirmação e Desfazer
- Modo claro ou escuro: segue o aparelho, e cada pessoa pode trocar no botão do topo
- Copia a semana ou o mês para o WhatsApp
- Baixa a semana ou o mês em PDF, pronto para imprimir, ou em Excel (quadro, listas e totais)

## Abrir online

https://lucashabakuc1.github.io/escala/

É uma demonstração em **modo local**: os nomes que você puser ficam só no seu navegador, e ninguém mais vê.

## Usar no computador, sem banco de dados

1. Baixe em **Code → Download ZIP** e extraia.
2. Abra o `index.html` no navegador.

Também funciona em modo local. Se os dados do navegador forem apagados, os nomes somem.

## Compartilhar a escala com a equipe

Para todos verem a mesma escala, ligue a página a um projeto seu no [Firebase](https://console.firebase.google.com). O plano grátis (Spark) não pede cartão e deve bastar para uma equipe.

1. **Copie o projeto:** faça um fork deste repositório. No fork, em **Settings → Pages**, escolha a branch `main` e salve. O GitHub mostra o endereço do seu site.
2. **Crie o projeto no Firebase** e, dentro dele, um banco **Cloud Firestore** em **modo de produção**. O local não pode ser trocado depois; para o Brasil, `southamerica-east1` fica em São Paulo.
3. **Ligue o login:** em **Authentication → Sign-in method**, ative o **Google**. Em **Settings → Authorized domains**, adicione o domínio do seu site, por exemplo `seu-usuario.github.io`.
4. **Publique as regras:** no `firestore.rules`, troque `responsavel@exemplo.com` pelo seu e-mail Google: é a conta dona da escala. Cole o conteúdo na aba **Rules** do Firestore e publique.
5. **Preencha o `config.js`:** nas configurações do projeto, registre um app da Web, copie o bloco `firebaseConfig` e ponha no lugar do `null`.
6. Abra o site e toque em **Fazer login** com a conta dona. O botão **Ferramentas** aparece, e nele você configura turnos, vagas, dias, o WhatsApp e os outros responsáveis.

Os dados do `config.js` não são senha e podem ficar públicos. Quem protege a escala são as regras: não publique regras abertas "de teste".

### Quem pode o quê

| | Vê a escala | Edita |
|---|---|---|
| Dono (conta que está nas regras), com login | sim | tudo, e escolhe os responsáveis |
| Responsável, com login | sim | tudo |
| Equipe, pelo link com código, sem login | sim | só os nomes que pôs no próprio aparelho |
| Os outros | sim, com o endereço | não: monta um pedido e manda pelo WhatsApp |

### Mais de um responsável

O dono abre **Ferramentas → Responsáveis**, escreve o e-mail da conta Google da pessoa e toca em **Adicionar**. Ela abre a escala e faz login com essa conta. Não precisa mexer no Firebase.

### Link da equipe, sem login (opcional)

1. Em **Authentication → Sign-in method**, ative também o login **Anônimo**. A pessoa não vê nada: ele só identifica o aparelho.
2. No `firestore.rules`, invente um código de 16 a 64 letras e números e ponha na função `codigo`. Para a escala abrir só com esse link, troque o `true` de `podeVer` por `false`. Publique as regras no console, mas não envie o código para um repositório público.
3. Mande para a equipe o endereço do site com o código no fim: `https://seu-usuario.github.io/escala/#k=SEU-CODIGO`

Quem tiver esse link vê os nomes e pode pôr outros, então mande só para a equipe. Se ele vazar, troque o código e publique de novo: o link antigo para na hora, e a escala continua como está. Quem limpar o navegador ou trocar de aparelho não consegue mais tirar o próprio nome; o responsável tira.

Pelo link, só dá para ocupar vaga que existe: turno e vaga da configuração, dia da semana que entra na escala, dia que não foi cancelado e que ainda não passou. Essa conferência vale para até 12 turnos.

**Atenção:** por padrão, qualquer pessoa que tenha o endereço vê os nomes e o WhatsApp do responsável, se ele for preenchido. Para limitar a uma lista de e-mails, mude a função `podeVer` no `firestore.rules`; a página passa a pedir login.

### Se algo não funcionar

- **Aparece "Modo local":** o `config.js` ainda está com `null` ou tem um erro de digitação.
- **O login funciona, mas "Ferramentas" não aparece:** o e-mail da conta não é o que está nas regras publicadas nem na lista de responsáveis.
- **"Responsáveis" não aparece em Ferramentas:** a conta não é a dona, ou as regras publicadas são de uma versão antiga. Publique o `firestore.rules` atual, com o seu e-mail e o seu código.
- **"Falta autorizar o endereço":** faça o passo 3 para o domínio do seu site.
- **"Este link não vale mais":** o código do endereço não é o que está nas regras publicadas.
- **"A escala não carregou":** confira se o banco Firestore foi criado e se o `projectId` está certo.

## Arquivos

- `index.html`: o sistema inteiro
- `config.js`: qual Firebase usar
- `firestore.rules`: quem vê e quem edita
- `DESIGN.md`: cores, letras, espaços e regras do visual, para manter tudo coerente

## Licença

[MIT](LICENSE). Pode usar, mudar e distribuir, mantendo o aviso de autoria.
