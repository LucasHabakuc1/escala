# Escala

Escala mensal de turnos em forma de calendário de parede. Cada pessoa escreve o nome uma vez e toca nas vagas livres, e pode repetir o mesmo turno toda semana.

- Calendário que vai enchendo de azul conforme as vagas são ocupadas, com domingos e feriados nacionais em vermelho
- Filtros por dias com vaga, "meus dias" ou nome, e total de turnos por pessoa
- Quem não pode gravar monta um pedido e manda para o responsável pelo WhatsApp
- O responsável cola as mensagens do WhatsApp, confere e aplica os pedidos de uma vez, completando à mão o que não foi entendido
- Observação no dia, dia sem escala, fechar e reabrir o mês
- Começa com um turno "Dia todo" de 2 vagas por dia, de segunda a sábado (domingo é folga); turnos, vagas e dias da semana são configuráveis
- Copia a semana ou o mês para o WhatsApp e baixa a planilha em Excel (quadro para imprimir, listas e totais)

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
4. **Publique as regras:** no `firestore.rules`, troque `responsavel@exemplo.com` pelo e-mail Google de quem vai editar. Cole o conteúdo na aba **Rules** do Firestore e publique.
5. **Preencha o `config.js`:** nas configurações do projeto, registre um app da Web, copie o bloco `firebaseConfig` e ponha no lugar do `null`.
6. Abra o site e toque em **Fazer login** com a conta do responsável. O botão **Ferramentas** aparece, e nele você configura turnos, vagas, dias e o WhatsApp.

Os dados do `config.js` não são senha e podem ficar públicos. Quem protege a escala são as regras: não publique regras abertas "de teste".

### Quem pode o quê

| | Vê a escala | Edita |
|---|---|---|
| Responsável, com login | sim | sim |
| Os outros | sim, com o link | não: monta um pedido e manda pelo WhatsApp |

**Atenção:** por padrão, qualquer pessoa que tenha o link vê os nomes e o WhatsApp do responsável, se ele for preenchido. Para limitar a uma lista de e-mails, mude a função `podeVer` no `firestore.rules`; a página passa a pedir login.

### Se algo não funcionar

- **Aparece "Modo local":** o `config.js` ainda está com `null` ou tem um erro de digitação.
- **O login funciona, mas "Ferramentas" não aparece:** o e-mail da conta não é o que está nas regras publicadas.
- **"Falta autorizar o endereço":** faça o passo 3 para o domínio do seu site.
- **"A escala não carregou":** confira se o banco Firestore foi criado e se o `projectId` está certo.

## Arquivos

- `index.html`: o sistema inteiro
- `config.js`: qual Firebase usar
- `firestore.rules`: quem vê e quem edita

## Licença

[MIT](LICENSE). Pode usar, mudar e distribuir, mantendo o aviso de autoria.
