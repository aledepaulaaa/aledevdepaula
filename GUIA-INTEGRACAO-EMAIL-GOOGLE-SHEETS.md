# Guia: formulário de site → Google Sheets + e-mail (Google Apps Script)

Como fazer um formulário de site gravar cada envio numa planilha do Google e avisar por e-mail, **sem servidor, sem SMTP e sem custo**, e como usar essa mesma planilha como uma base de dados simples para sites de clientes.

Foi o que implantei no meu portfólio em dezembro de 2026. O código de referência está em [integrations/google-apps-script/](integrations/google-apps-script/), e o lado do site está em [src/hooks/useAuditForm.ts](src/hooks/useAuditForm.ts).

## Sumário

1. [Quando oferecer esta solução](#1-quando-oferecer-esta-solução)
2. [Como funciona](#2-como-funciona)
3. [Passo a passo da implantação](#3-passo-a-passo-da-implantação)
4. [O código do script](#4-o-código-do-script)
5. [O código do site](#5-o-código-do-site)
6. [Segurança](#6-segurança)
7. [Limites do Google](#7-limites-do-google)
8. [A planilha como base de dados](#8-a-planilha-como-base-de-dados)
9. [Quando migrar para um banco de dados de verdade](#9-quando-migrar-para-um-banco-de-dados-de-verdade)
10. [Problemas comuns e soluções](#10-problemas-comuns-e-soluções)
11. [Como vender para clientes](#11-como-vender-para-clientes)
12. [Checklist de entrega](#12-checklist-de-entrega)

---

## 1. Quando oferecer esta solução

**Encaixa bem quando o cliente:**

- tem um site estático ou uma landing page (React, Vite, Next.js estático, HTML puro, Firebase Hosting, Vercel, Netlify, GitHub Pages);
- precisa receber contatos, orçamentos, reservas ou inscrições por e-mail;
- quer um histórico desses pedidos sem pagar CRM;
- não tem, ou não quer pagar, servidor, plano pago de nuvem ou serviço de formulário;
- já usa Gmail ou Google Workspace.

**Não encaixa quando:**

- o volume passa de centenas de envios por dia (veja os [limites](#7-limites-do-google));
- é preciso confirmar algo em tempo real com regra complexa, como pagamento ou reserva com bloqueio de estoque;
- os dados são sensíveis (saúde, documentos, cartão) e exigem controle de acesso e auditoria que uma planilha não oferece;
- o cliente precisa de login de usuários no site.

### Comparação com as alternativas

| Opção | Custo | Precisa de cartão | Onde ficam os dados | Histórico |
|---|---|---|---|---|
| **Apps Script + Sheets** (este guia) | Grátis | Não | Na conta Google do cliente | Planilha do cliente |
| Web3Forms, Formspree, EmailJS | Grátis com limite mensal, depois pago | Não no plano grátis | No serviço de terceiros | Painel do serviço |
| Firebase + extensão Trigger Email | Baixo, mas exige plano Blaze | Sim | Firestore do cliente | Firestore |
| Backend próprio com SMTP | Servidor mensal | Normalmente sim | Servidor do cliente | Banco do cliente |

---

## 2. Como funciona

```
Visitante preenche o formulário
        │
        ▼
Site faz POST (JSON como text/plain) para o link /exec do Apps Script
        │
        ▼
doPost() no Apps Script
  ├─ descarta robôs (campo armadilha)
  ├─ valida e limpa os campos
  ├─ aplica limite de envios por hora
  ├─ grava uma linha na aba "Leads" da planilha
  └─ envia e-mail de aviso pelo Gmail da própria conta
        │
        ▼
Responde {"ok": true} → o site mostra "Pedido recebido"
Responde erro ou falha → o site oferece o WhatsApp como reserva
```

**As peças:**

- **Google Sheets:** guarda os dados. Cada envio vira uma linha.
- **Google Apps Script:** JavaScript que roda nos servidores do Google, preso à planilha. Ele tem acesso pronto à planilha (`SpreadsheetApp`), ao Gmail (`MailApp`), a cache (`CacheService`) e a trava contra concorrência (`LockService`).
- **App da Web:** o Apps Script publicado ganha um link público terminado em `/exec`. Um POST nesse link executa a função `doPost(e)`, e um GET executa `doGet(e)`.
- **"Executar como: Eu":** o script roda com as permissões do dono da planilha. É por isso que ele consegue gravar na planilha e mandar e-mail sem o visitante ter conta Google.

---

## 3. Passo a passo da implantação

Faça tudo **logado na conta Google que vai receber os e-mails e ser dona dos dados**. Para cliente, é a conta do cliente (veja a [seção 11](#11-como-vender-para-clientes)).

> **Atenção com várias contas Google no mesmo navegador.** Se houver mais de uma conta logada, o Apps Script costuma abrir com a conta errada e mostrar "Não foi possível abrir o arquivo". Use um perfil do Chrome só para essa conta, ou uma janela anônima.

### 3.1 Criar a planilha e o script

1. Acesse [sheets.new](https://sheets.new) e dê um nome à planilha, por exemplo "Leads do site".
2. Menu **Extensões → Apps Script**. É um menu da própria planilha, não uma extensão do Chrome. Não instale nada na Chrome Web Store.
3. Apague o conteúdo do `Código.gs` e cole o script (veja a [seção 4](#4-o-código-do-script)).
4. Ajuste as constantes do topo: e-mail que recebe os avisos, nome da aba, campos e limites.
5. Salve (Ctrl+S) e dê um nome ao projeto, por exemplo "Formulário do site".

### 3.2 Autorizar e testar

1. No seletor de funções da barra de cima, escolha **`testarEnvio`**. Não escolha `doPost`: executada pelo editor, ela roda sem dados, para na validação e não envia nada, sem mostrar erro.
2. Clique em **Executar**.
3. O Google pede autorização. Escolha a conta. Se aparecer "O Google não verificou este app", clique em **Avançado → Acessar (não seguro)**. É normal, porque o app é do próprio dono.
4. O registro de execução deve mostrar `{"ok":true}`.
5. Confira se o e-mail chegou (olhe também "Todos os e-mails" e o Spam) e se a aba de leads foi criada com uma linha. Apague a linha de teste.

A conta recebe um e-mail "Alerta de segurança" avisando que um app ganhou acesso. É esperado.

### 3.3 Publicar como app da Web

1. **Implantar → Nova implantação**.
2. Na engrenagem ao lado de "Selecionar tipo", escolha **App da Web**.
3. **Executar como:** Eu.
4. **Quem pode acessar:** **Qualquer pessoa**. Sem isso, o navegador do visitante recebe uma página de login em vez da resposta.
5. **Implantar** e copie o **URL do app da Web** (termina em `/exec`).
6. Abra o link no navegador. Deve aparecer `{"ok":true,"service":"leads"}`.

### 3.4 Ligar o site

1. Coloque o link na configuração do site. Em Vite, um arquivo `.env.production` na raiz:

   ```
   VITE_LEADS_ENDPOINT=https://script.google.com/macros/s/SEU_ID/exec
   ```

   Esse link não é segredo: ele vai parar no JavaScript público do site de qualquer forma. Pode ser versionado no Git.

2. Gere o build e publique.
3. Faça um envio real pelo site publicado e confira o e-mail e a planilha.

### 3.5 Atualizar o script depois

Depois de editar o código: **Implantar → Gerenciar implantações → lápis (editar) → Versão: Nova versão → Implantar**.

- **Assim o link continua o mesmo** e o site não precisa mudar.
- **Se criar uma "Nova implantação",** o Google gera um link novo, e o site precisa ser atualizado com ele.
- **Salvar o código sem reimplantar não muda nada** no link público. O link sempre roda a versão implantada.

---

## 4. O código do script

O script completo e comentado está em [integrations/google-apps-script/Code.gs](integrations/google-apps-script/Code.gs). Estes são os pontos que importam para adaptar a outro cliente.

### 4.1 Configuração

```js
const RECIPIENT = 'email-do-cliente@gmail.com';   // quem recebe os avisos
const SHEET_NAME = 'Leads';                        // aba criada automaticamente
const MAX_LEADS_PER_HOUR = 30;                     // trava contra abuso

const FIELD_LIMITS = { name: 120, company: 120, contact: 120, message: 2000 };
const REQUIRED_FIELDS = ['name', 'contact'];
const HEADERS = ['Data', 'Nome', 'Empresa', 'Contato', 'Mensagem'];
```

Para um formulário diferente, mude estes objetos e a ordem das colunas em `saveLead`.

### 4.2 Recebendo o envio

```js
function doPost(e) {
  try {
    const data = JSON.parse((e && e.postData && e.postData.contents) || '{}');
    if (data.hp) return jsonResponse({ ok: true });          // robô: finge sucesso, não grava

    const lead = sanitize(data);                              // corta tamanho, garante texto
    const missing = REQUIRED_FIELDS.filter((f) => !lead[f]);
    if (missing.length) return jsonResponse({ ok: false, error: 'missing_fields', fields: missing });
    if (!withinRateLimit()) return jsonResponse({ ok: false, error: 'rate_limited' });

    saveLead(lead);                                           // grava a linha
    sendNotification(lead);                                   // manda o e-mail
    return jsonResponse({ ok: true });
  } catch (err) {
    console.error(err);                                       // aparece em "Execuções"
    return jsonResponse({ ok: false, error: 'server_error' });
  }
}

function jsonResponse(payload) {
  return ContentService.createTextOutput(JSON.stringify(payload))
    .setMimeType(ContentService.MimeType.JSON);
}
```

### 4.3 Gravando na planilha sem abrir brecha

```js
/** Texto começando com = + - @ viraria fórmula. O apóstrofo força texto e fica invisível na célula. */
function safeCell(value) {
  return /^[=+\-@]/.test(value) ? "'" + value : value;
}
```

Sem isso, alguém pode mandar `=IMPORTXML(...)` ou `=HYPERLINK(...)` no formulário e a planilha executa a fórmula quando o dono abre.

### 4.4 Limite por hora

```js
function withinRateLimit() {
  const lock = LockService.getScriptLock();     // evita dois envios lendo o contador ao mesmo tempo
  lock.waitLock(10000);
  try {
    const cache = CacheService.getScriptCache();
    const key = 'leads_' + Utilities.formatDate(new Date(), 'GMT', 'yyyyMMddHH');
    const count = Number(cache.get(key) || 0);
    if (count >= MAX_LEADS_PER_HOUR) return false;
    cache.put(key, String(count + 1), 3600);
    return true;
  } finally {
    lock.releaseLock();
  }
}
```

### 4.5 E-mail com "Responder" direto para o cliente

```js
const options = { name: 'Site do Cliente' };            // nome do remetente
if (isEmail(lead.contact)) options.replyTo = lead.contact;
MailApp.sendEmail(RECIPIENT, 'Novo contato: ' + lead.name, body, options);
```

O e-mail sai da própria conta dona do script. Com `replyTo`, clicar em "Responder" no Gmail já endereça a pessoa que preencheu o formulário.

### 4.6 Função de teste

Mantenha sempre uma função `testarEnvio()` que monta um `e` falso e chama `doPost`. Ela serve para autorizar o script na primeira vez e para testar depois de qualquer mudança, sem depender do site.

---

## 5. O código do site

Referência: [src/hooks/useAuditForm.ts](src/hooks/useAuditForm.ts).

### 5.1 O detalhe que faz funcionar: `text/plain`

```ts
export async function sendLead(values: FormValues): Promise<boolean> {
  const response = await fetch(LEADS_ENDPOINT, {
    method: 'POST',
    headers: { 'Content-Type': 'text/plain;charset=utf-8' },   // NÃO use application/json
    body: JSON.stringify(values),
  });
  if (!response.ok) return false;
  const result = await response.json().catch(() => null);
  return result?.ok === true;
}
```

Com `Content-Type: application/json`, o navegador faz antes uma requisição de verificação de CORS (`OPTIONS`, o "preflight"). O Apps Script não responde a ela, e o envio falha. Com `text/plain`, o navegador manda direto, e o script continua lendo o JSON com `JSON.parse(e.postData.contents)`.

O Apps Script responde com um redirecionamento para `script.googleusercontent.com`. O `fetch` segue sozinho e a resposta pode ser lida normalmente.

### 5.2 Regras de interface que valem para qualquer cliente

- **Só mostrar "Recebido" quando o script confirmar** `ok: true`. Nunca mostrar sucesso só porque o botão foi clicado.
- **Ter um plano B na falha:** WhatsApp, e-mail (`mailto:`) ou telefone, já com os dados preenchidos. A pessoa não pode perder o que digitou.
- **Desabilitar o botão durante o envio** e trocar o texto para "Enviando...". O script leva de 1 a 3 segundos.
- **Campo armadilha:** um input fora da tela, com `tabIndex={-1}`, `autoComplete="off"` e `aria-hidden`. Gente não vê e não preenche; robô preenche.
- **Sem link configurado, o site deve continuar funcionando**, por exemplo só com WhatsApp. Isso permite publicar o site antes do cliente terminar a parte do Google.

### 5.3 Testar sem mexer na planilha do cliente

Durante o desenvolvimento, aponte `VITE_LEADS_ENDPOINT` para um servidor local que imite o script (responde `{"ok":true}` ou `{"ok":false}` com `Access-Control-Allow-Origin: *`). Assim dá para testar sucesso, falha e validação sem encher a planilha real nem a caixa de e-mail.

---

## 6. Segurança

**O link `/exec` é público.** Qualquer pessoa que olhar o código do site pode chamá-lo. Não há como esconder isso num site estático, então a proteção fica no script:

| Ameaça | Proteção |
|---|---|
| Robô enchendo a planilha | Campo armadilha + limite por hora |
| Texto gigante | Limite de tamanho por campo em `sanitize` |
| Fórmula maliciosa na planilha | `safeCell` |
| Esgotar a cota de e-mails | Limite por hora abaixo da cota diária |
| Campo com valor inesperado (ex.: nicho inventado) | Lista de valores aceitos |
| Vazamento dos leads | **Nunca** criar um `doGet` que devolva a aba de leads |

**Se o spam passar das proteções:** dá para exigir um token do reCAPTCHA v3 no envio e validá-lo no script com `UrlFetchApp.fetch('https://www.google.com/recaptcha/api/siteverify', ...)`, usando a chave secreta salva em **Configurações do projeto → Propriedades do script**, nunca no código.

**Dados pessoais (LGPD):**

- **Aviso:** o formulário precisa dizer para que os dados serão usados.
- **Compartilhamento:** a planilha não deve ser compartilhada com "qualquer pessoa com o link". Compartilhe só com quem atende os leads.
- **Prazo de guarda:** combine com o cliente por quanto tempo os leads ficam guardados e apague os antigos.
- **Dados sensíveis:** não colete pela planilha documentos, dados de saúde ou de cartão.

---

## 7. Limites do Google

Os números abaixo são das cotas do Apps Script para contas pessoais e para Google Workspace. **O Google muda essas cotas: confirme na página oficial antes de prometer algo ao cliente:** <https://developers.google.com/apps-script/guides/services/quotas>.

| Recurso | Conta Gmail gratuita | Google Workspace |
|---|---|---|
| Destinatários de e-mail por dia (`MailApp`) | 100 | 1.500 |
| Tempo máximo de uma execução | 6 minutos | 6 minutos |
| Células por planilha | 10 milhões | 10 milhões |

**Na prática:**

- **E-mails:** cada envio do formulário gasta 1 destinatário da cota. Com o limite de 30 por hora, a cota diária de uma conta gratuita é o teto real, e para um site de pequeno negócio isso sobra.
- **Execução:** cada envio roda em 1 a 3 segundos, muito longe dos 6 minutos.
- **Planilha:** uma linha com 9 colunas por lead permite mais de 1 milhão de leads antes do limite de células. Bem antes disso a planilha fica lenta (veja a [seção 9](#9-quando-migrar-para-um-banco-de-dados-de-verdade)).
- **Cota estourada:** se a cota de e-mail acabar, `MailApp.sendEmail` dá erro. Do jeito que o script está, a linha já foi gravada antes do e-mail, então o lead não se perde, mas o site mostra erro e oferece o WhatsApp.

---

## 8. A planilha como base de dados

A mesma técnica funciona nos dois sentidos: o site **escreve** na planilha (formulário) e também pode **ler** dela. Para pequenos negócios, isso transforma a planilha num painel de administração que o próprio cliente já sabe usar.

### 8.1 Ideias de uso com clientes

- **Hotel ou pousada:** aba `Tarifas` com tipo de quarto, diária, o que está incluso e política de cancelamento. O cliente muda o preço na planilha e o site atualiza.
- **Restaurante:** aba `Cardapio` com prato, descrição, preço, se é vegetariano ou sem glúten, e se está disponível. Aba `Horarios` com o horário de cada dia.
- **Agenda e eventos:** aba `Eventos` com data, nome, local e link.
- **Pedidos e reservas:** o formulário grava a solicitação com status "pendente", a equipe muda o status na planilha para "confirmado", e o script manda o e-mail de confirmação (com um gatilho de edição).
- **Sites prontos para agentes de IA:** a planilha vira a **fonte única de verdade** de preço, disponibilidade e cardápio. O mesmo dado alimenta a página do site, o `llms.txt`, os dados estruturados (Schema.org) e as ferramentas de um servidor MCP. O cliente edita num lugar só e tudo fica coerente. Isso conversa diretamente com a oferta de agentes de IA do meu site.

### 8.2 Organização da planilha

- **Uma aba por tipo de dado:** `Leads`, `Tarifas`, `Cardapio`.
- **Primeira linha = nomes das colunas,** curtos e sem acento (`preco`, `disponivel`). Viram as chaves do JSON.
- **Uma linha = um registro.** Nada de células mescladas, totais no meio da tabela ou linhas em branco de "espaçamento".
- **Use validação de dados** (menu Dados → Validação) para colunas como `disponivel` (caixa de seleção) e `categoria` (lista suspensa). Evita o cliente digitar errado.
- **Separe o que é público do que é privado:** as abas que o site pode ler ficam numa lista fixa no script. `Leads` nunca entra nessa lista.

### 8.3 Endpoint de leitura (exemplo)

Um `doGet` que devolve uma aba pública como JSON, com cache de 5 minutos para não ler a planilha a cada visita:

```js
/** Abas que o site pode ler. "Leads" NUNCA entra aqui. */
const PUBLIC_SHEETS = { tarifas: 'Tarifas', cardapio: 'Cardapio' };
const CACHE_SECONDS = 300;

function doGet(e) {
  const resource = String((e && e.parameter && e.parameter.recurso) || '').toLowerCase();
  const sheetName = PUBLIC_SHEETS[resource];
  if (!sheetName) return jsonResponse({ ok: true, service: 'leads' }); // health check / recurso desconhecido

  const cache = CacheService.getScriptCache();
  const cacheKey = 'get_' + sheetName;
  const cached = cache.get(cacheKey);
  if (cached) return ContentService.createTextOutput(cached).setMimeType(ContentService.MimeType.JSON);

  const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(sheetName);
  if (!sheet) return jsonResponse({ ok: false, error: 'not_found' });

  const [headers, ...rows] = sheet.getDataRange().getValues();
  const items = rows
    .filter((row) => row.some((cell) => cell !== ''))                       // ignora linhas vazias
    .map((row) => Object.fromEntries(headers.map((h, i) => [h, row[i]])));

  const json = JSON.stringify({ ok: true, updatedAt: new Date().toISOString(), items });
  if (json.length < 90000) cache.put(cacheKey, json, CACHE_SECONDS);         // cache aceita até ~100 KB por chave
  return ContentService.createTextOutput(json).setMimeType(ContentService.MimeType.JSON);
}
```

No site:

```ts
const response = await fetch(`${LEADS_ENDPOINT}?recurso=cardapio`);   // GET simples, sem preflight
const { ok, items } = await response.json();
```

**Cuidados com a leitura:**

- **Tempo de resposta:** o Apps Script responde em cerca de 1 a 2 segundos, mais na primeira chamada depois de um tempo parado. Para conteúdo que muda pouco, é melhor gerar o JSON no build do site, ou cachear no navegador, do que buscar a cada visita.
- **Atraso nas atualizações:** com o cache de 5 minutos, uma mudança na planilha leva até 5 minutos para aparecer. Explique isso ao cliente.
- **Atualização imediata:** se precisar, crie uma função `limparCache()` que remove as chaves, e rode pelo editor ou por um gatilho de edição da planilha.

### 8.4 Gatilhos úteis

No editor do Apps Script, o ícone de relógio (**Acionadores**) agenda funções sem precisar de servidor:

- **Por tempo:** relatório semanal de leads por e-mail, ou limpeza de leads com mais de X meses.
- **Ao editar:** quando a equipe muda o status de uma reserva para "confirmado", enviar o e-mail de confirmação ao cliente.
- **Ao enviar formulário:** se o cliente usa Google Forms em vez do formulário do site.

---

## 9. Quando migrar para um banco de dados de verdade

A planilha é um ótimo começo, não o destino final. Sinais de que é hora de migrar (Firestore, PostgreSQL, Supabase):

- **Volume:** milhares de envios por dia, ou dezenas de milhares de linhas lidas com frequência. A planilha e o script ficam lentos.
- **Concorrência:** várias escritas no mesmo segundo. O `LockService` serializa, mas vira fila.
- **Relações:** dados relacionados (cliente → reservas → pagamentos) que exigem consultas com filtros e junções.
- **Login e permissões:** usuários com login, permissões por pessoa e auditoria de quem mudou o quê.
- **Tempo real:** tempo de resposta abaixo de 1 segundo, ou atualização em tempo real.
- **Dados sensíveis:** dados sensíveis, ou exigência contratual de onde os dados ficam.

**Como facilitar a migração desde o início:**

- **Colunas com nomes estáveis e sem acento:** viram os campos do banco sem tradução.
- **Formato de resposta fixo:** o site fala só com o formato `{ ok, items }`. Na migração, troca-se o endpoint e o site nem percebe.
- **Exportar:** a planilha exporta para CSV, que qualquer banco importa.

---

## 10. Problemas comuns e soluções

| Sintoma | Causa provável | Solução |
|---|---|---|
| "Não foi possível abrir o arquivo" ao abrir o Apps Script | Várias contas Google logadas; o script abriu com a conta errada | Perfil do Chrome só com a conta dona da planilha, ou janela anônima |
| Rodou o teste, "Execução concluída", mas nada chegou | Executou `doPost` em vez de `testarEnvio` | Escolher `testarEnvio` no seletor e executar de novo |
| E-mail não aparece na caixa de entrada | Mensagem para si mesmo pode ir para outra aba ou Spam | Procurar em "Todos os e-mails" e no Spam |
| Site mostra erro, mas o link no navegador funciona | `Content-Type: application/json` gerando preflight de CORS | Enviar com `text/plain;charset=utf-8` |
| Link devolve página de login do Google | "Quem pode acessar" não está como "Qualquer pessoa" | Editar a implantação e corrigir o acesso |
| Mudei o código e nada mudou no site | Código salvo, mas não reimplantado | Gerenciar implantações → editar → Nova versão |
| Depois de mudar o código, o link mudou | Foi criada uma "Nova implantação" | Atualizar o link no site, ou voltar a usar "Gerenciar implantações" |
| Pede autorização de novo | O código passou a usar um serviço novo (ex.: `UrlFetchApp`) | Rodar `testarEnvio` pelo editor e autorizar |
| `rate_limited` | Passou do limite por hora | Esperar a próxima hora, ou subir `MAX_LEADS_PER_HOUR` se for tráfego legítimo |
| Erro de cota de e-mail | Passou do limite diário do `MailApp` | Os leads continuam gravados na planilha; avaliar uma conta Workspace |

Os erros do script aparecem no editor do Apps Script, no menu da esquerda, em **Execuções**.

---

## 11. Como vender para clientes

### 11.1 Como apresentar

> "O formulário do seu site vai mandar cada pedido direto para o seu e-mail e guardar tudo numa planilha do Google na sua conta. Você não paga servidor nem mensalidade de ferramenta, e os dados ficam com você. Se um dia o volume crescer, a gente migra para um sistema maior sem perder nada."

Os argumentos que mais pesam para pequeno negócio:

- **Custo mensal zero** de infraestrutura.
- **Os dados ficam na conta do cliente**, não na minha nem num serviço de terceiros.
- **A planilha é uma ferramenta que ele já sabe usar:** filtrar, ordenar, marcar quem já foi atendido.
- **Pode virar o "painel" do site:** preço, cardápio e horários editados na planilha.

### 11.2 A conta deve ser do cliente

- **Dono:** crie a planilha e o script **na conta Google do cliente**, ou crie na sua e transfira a propriedade antes da entrega.
- **Seu acesso:** se for dar manutenção, peça para ser adicionado como **editor** da planilha. O script vai junto com a planilha.
- **Quem envia os e-mails:** a conta dona do script. É mais um motivo para ser a do cliente.
- **Revogar acesso:** o cliente consegue revogar tudo a qualquer momento em <https://myaccount.google.com/permissions>.

### 11.3 O que é trabalho do cliente

- Fazer login na conta dele, ou estar junto numa chamada, para autorizar o script. A tela de autorização é da conta dele.
- Dizer qual e-mail recebe os avisos.
- Aprovar o texto de privacidade do formulário.

### 11.4 Precificação

Defina depois de medir o tempo real das primeiras entregas. Para referência do escopo, a implantação inclui:

1. Script.
2. Planilha organizada.
3. Ligação com o site.
4. Testes.
5. Documentação de uso para o cliente.

Leitura de dados (cardápio, tarifas) e gatilhos (confirmação automática, relatório semanal) são itens adicionais.

---

## 12. Checklist de entrega

**No Google:**

- [ ] Planilha e script criados na conta do cliente.
- [ ] `RECIPIENT`, campos obrigatórios, limites e colunas ajustados.
- [ ] `testarEnvio` executado: e-mail recebido e linha gravada (linha de teste apagada).
- [ ] Implantado como App da Web, "Executar como: Eu", "Qualquer pessoa".
- [ ] Link `/exec` aberto no navegador responde `{"ok":true,...}`.
- [ ] Planilha compartilhada só com quem precisa.

**No site:**

- [ ] Link configurado (`.env.production` ou equivalente) e build publicado.
- [ ] Envio feito com `Content-Type: text/plain`.
- [ ] "Recebido" só aparece com `ok: true`; falha oferece plano B com os dados preenchidos.
- [ ] Botão desabilitado durante o envio.
- [ ] Campo armadilha presente e invisível.
- [ ] Texto de privacidade no formulário.

**Teste final:**

- [ ] Envio real pelo site publicado chegou no e-mail e na planilha.
- [ ] Envio com campos vazios foi barrado no site.
- [ ] Cliente sabe onde ver os leads e como responder pelo Gmail.
- [ ] Cliente sabe que precisa avisar antes de mudar a conta Google ou apagar a planilha.
