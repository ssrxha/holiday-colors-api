# Holiday Colors API

## Sobre o projeto

API que cataloga looks de Natal e Ano Novo (roupas, maquiagens e acessórios), organizados pela cor e pelo que ela simboliza, como branco para paz e amarelo para prosperidade.

Escolhi esse tema porque queria algo diferente, que fugisse do básico, ligado às cores que usamos nas festas de fim de ano.

## Como rodar

**Pré-requisitos:** Node.js e MySQL 8.

1. Instale as dependências:
   ```bash
   npm install
   ```
2. Crie o banco executando, nesta ordem, no MySQL Workbench:
   - `database/schema.sql`
   - `database/seed.sql`
3. Copie o arquivo `.env.example` para `.env` e preencha `DB_USER` e `DB_PASSWORD`.
4. Inicie o servidor:
   ```bash
   node src/server.js
   ```
5. Acesse `http://localhost:3000/looks`.

## Banco de dados

### DER

![DER](docs/der.png)

**Relacionamentos:** uma cor (`colors`) pode estar em vários looks (`looks`), e cada look tem uma única cor (1:N), pela chave estrangeira `looks.color_id`. A tabela `users` não se relaciona com as outras.

## Arquitetura

src/
  server.js          inicia o servidor e trata erros inesperados
  config/db.js       conexão com o banco
  routes/            escolhe a função a partir da URL e do método
  controllers/       valida o pedido e monta a resposta
  models/            única camada que conversa com o banco
  utils/             funções reaproveitadas, como o envio de JSON

**Por que essa separação:** cada arquivo tem uma responsabilidade. Se uma consulta SQL der problema, sei que está no model; se o status da resposta estiver errado, está no controller ou na rota. Isso facilita encontrar erros e adicionar rotas novas sem mexer no que já funciona.

## Endpoints

| Método | Rota | Descrição | Status possíveis |
|---|---|---|---|
| GET | `/looks` | Lista os looks com o nome e o significado da cor (JOIN) | 200, 500 |
| GET | `/looks?color=1` | Lista os looks de uma cor | 200, 400, 500 |

Rotas inexistentes respondem 404, e métodos não suportados em `/looks` respondem 405 com o cabeçalho `Allow`.

**Exemplo de requisição:**

GET /looks?color=1

**Resposta (200):**

```json
[
  {
    "id": 1,
    "title": "Vestido branco de linho",
    "itemType": "clothing",
    "occasion": "new_year",
    "colorId": 1,
    "color": "Branco",
    "meaning": "Paz"
  },
  {
    "id": 2,
    "title": "Brincos de pérola",
    "itemType": "accessory",
    "occasion": "new_year",
    "colorId": 1,
    "color": "Branco",
    "meaning": "Paz"
  }
]
```

## Collection

Ainda não incluída.

## Referências

MOZILLA. HTTP response status codes. MDN Web Docs. Disponível em: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status. Acesso em: 8 dez. 2026.

MYSQL2. Documentation. Disponível em: c. Acesso em: 8 dez. 2026.

NODE.JS. HTTP. Node.js Documentation. Disponível em: https://nodejs.org/api/http.html. Acesso em: 8 dez. 2026.

## Declaração de uso de IA

ANTHROPIC. Claude (Claude Sonnet 5.5). Ferramenta de inteligência artificial generativa.
Data de uso: 08 dez. 2026.
Finalidade: apoio na modelagem do tema; geração dos scripts SQL, do código da API e do texto deste README; orientação passo a passo no uso do Git e do MySQL Workbench e na correção de erros de conexão.
Arquivos impactados: database/schema.sql, database/seed.sql, package.json, .gitignore, .env.example, test-db.js, src/server.js, src/config/db.js, src/routes/index.js, src/controllers/look-controller.js, src/models/look-model.js, src/utils/http.js, README.md