/* Banco de dados da escala.

   null = modo local: os nomes ficam salvos só no navegador de quem usa.

   Para compartilhar a escala com a equipe, crie um projeto no Firebase (passo a passo no README)
   e troque o null pelo bloco firebaseConfig do seu projeto, assim:

   window.ESCALA_FIREBASE = {
     apiKey: "...",
     authDomain: "seu-projeto.firebaseapp.com",
     projectId: "seu-projeto",
     appId: "..."
   };

   Estes dados não são senha. Quem protege a escala são as regras do arquivo firestore.rules. */
window.ESCALA_FIREBASE = null;
