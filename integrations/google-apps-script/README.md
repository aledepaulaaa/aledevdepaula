# Formulário de auditoria → Google Sheets + e-mail

O formulário do site envia cada pedido para um Google Apps Script. O script grava o pedido na aba **Leads** de uma planilha e manda um e-mail de aviso para `contatoaledev@gmail.com`, usando a sua própria conta Google. Não tem custo e não precisa de cartão.

Enquanto o link do script não estiver configurado no site, o formulário continua abrindo o WhatsApp, como antes.

## Instalação (uns 5 minutos)

1. Acesse [sheets.new](https://sheets.new) com a conta `contatoaledev@gmail.com` e dê um nome à planilha, por exemplo **Leads do site**.
2. Na planilha, abra **Extensões → Apps Script**.
3. Apague o conteúdo do arquivo `Code.gs` que aparece e cole todo o conteúdo do [Code.gs](Code.gs) desta pasta. Salve (Ctrl+S).
4. **Autorize e teste:** na barra de cima, escolha a função `testarEnvio` e clique em **Executar**.
   - O Google vai pedir autorização. Escolha a sua conta.
   - Se aparecer "O Google não verificou este app", clique em **Avançado → Acessar (não seguro)**. É normal: o app é seu e só você usa.
   - Confira se chegou um e-mail "Novo pedido de auditoria: Empresa Teste" e se a aba **Leads** foi criada com uma linha. Depois, pode apagar essa linha de teste.
5. **Publique:** clique em **Implantar → Nova implantação**.
   - Em "Tipo", escolha **App da Web**.
   - **Executar como:** Eu (`contatoaledev@gmail.com`).
   - **Quem pode acessar:** Qualquer pessoa.
   - Clique em **Implantar** e copie o **URL do app da Web** (termina em `/exec`).
6. Abra esse URL no navegador. Ele deve mostrar `{"ok":true,"service":"leads"}`.
7. Coloque o URL no arquivo `.env.production` na raiz do projeto, depois rode `npm run build` e `firebase deploy --only hosting`:

   ```
   VITE_LEADS_ENDPOINT=https://script.google.com/macros/s/SEU_ID/exec
   ```

## Se alterar o script depois

Depois de editar o `Code.gs`, vá em **Implantar → Gerenciar implantações → editar (lápis) → Versão: Nova versão → Implantar**. Assim o URL continua o mesmo e o site não precisa mudar.

## Proteções que já estão no script

- **Campo armadilha:** um campo invisível que só robôs preenchem. Pedidos com ele preenchido são descartados.
- **Validação:** campos obrigatórios e tamanho máximo de cada campo.
- **Limite por hora:** no máximo 30 pedidos por hora, para proteger a cota diária de e-mails do Gmail.
- **Planilha protegida:** textos que começam com `=`, `+`, `-` ou `@` não viram fórmula.
- **Responder ao cliente:** se o contato informado for um e-mail, "Responder" no Gmail já vai para o cliente.
