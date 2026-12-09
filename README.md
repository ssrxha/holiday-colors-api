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

### MER

![MER](docs/mer.png)

### DER

![DER](docs/der.png)

**Relacionamentos:** uma cor (`colors`) pode estar em vários looks (`looks`), e cada look tem uma única cor (1:N), pela chave estrangeira `looks.color_id`. A tabela `users` não se relaciona com as outras e está reservada para a autenticação.

## Arquitetura

Padrão MVC adaptado para API, sem a camada de view, porque a resposta é JSON.

```
src/
  server.js          inicia o servidor e trata erros inesperados
  config/db.js       conexão com o banco
  routes/            escolhe a função a partir da URL e do método
  controllers/       valida o pedido e monta a resposta
  models/            única camada que conversa com o banco
  utils/             funções reaproveitadas, como o envio de JSON
```

**Por que essa separação:** cada arquivo tem uma responsabilidade. Se uma consulta SQL der problema, sei que está no model; se o status da resposta estiver errado, está no controller ou na rota. Isso facilita encontrar erros e adicionar rotas novas sem mexer no que já funciona.

## Endpoints

| Método | Rota | Descrição | Status possíveis |
|---|---|---|---|
| GET | `/looks` | Lista os looks com nome e significado da cor (JOIN) | 200, 500 |
| GET | `/looks?color=1` | Lista os looks de uma cor | 200, 400, 500 |
| GET | `/looks/:id` | Busca um look | 200, 404, 500 |
| POST | `/looks` | Cria um look | 201, 400, 500 |
| PUT | `/looks/:id` | Atualiza um look | 200, 400, 404, 500 |
| DELETE | `/looks/:id` | Apaga um look | 204, 404, 500 |

Rotas inexistentes respondem 404, e métodos não suportados respondem 405 com o cabeçalho `Allow`. Erros seguem o formato `{ "error": "Look not found" }`.

Valores aceitos: `itemType` é `clothing`, `makeup` ou `accessory`; `occasion` é `christmas` ou `new_year`.

### Listar e buscar

`GET /looks/1` responde 200 (em `GET /looks`, a resposta é uma lista com objetos neste formato):

```json
{ "id": 1, "title": "Vestido branco de linho", "itemType": "clothing", "occasion": "new_year", "colorId": 1, "color": "Branco", "meaning": "Paz" }
```

### Criar

```
POST /looks
Content-Type: application/json

{ "title": "Tiara dourada", "itemType": "accessory", "occasion": "new_year", "colorId": 5 }
```

Resposta 201:

```json
{ "id": 8, "title": "Tiara dourada", "itemType": "accessory", "occasion": "new_year", "colorId": 5, "color": "Dourado", "meaning": "Riqueza" }
```

### Atualizar

```
PUT /looks/8
Content-Type: application/json

{ "title": "Tiara prateada", "itemType": "accessory", "occasion": "new_year", "colorId": 1 }
```

Resposta 200:

```json
{ "id": 8, "title": "Tiara prateada", "itemType": "accessory", "occasion": "new_year", "colorId": 1, "color": "Branco", "meaning": "Paz" }
```

### Apagar

`DELETE /looks/8` responde 204, sem corpo.

## Autenticação

Cadastro, login e logout ainda não foram implementados.

## Collection

Está em `docs/collection/holiday-colors-api.postman_collection.json`, no formato Postman v2.1. Para usar, importe o arquivo no Postman e rode o servidor. A URL base fica na variável `{{baseUrl}}`. Execute "Create look" antes de "Update look" e "Delete look" e, se o id criado não for 8, ajuste a variável `lookId`.

## Referências

MOZILLA. HTTP response status codes. MDN Web Docs. Disponível em: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status. Acesso em: 8 dez. 2026.

MYSQL2. Documentation. Disponível em: https://sidorares.github.io/node-mysql2/docs. Acesso em: 8 dez. 2026.

## Declaração de uso de IA

ANTHROPIC. Claude (Claude Sonnet 5.5). Ferramenta de inteligência artificial generativa.
Data de uso: 08 dez. 2026.
Finalidade: apoio na modelagem do tema; geração dos scripts SQL, do código da API, da imagem do MER, da collection e do texto deste README; orientação passo a passo no uso do Git e do MySQL Workbench e na correção de erros de conexão.
Arquivos impactados: database/schema.sql, database/seed.sql, package.json, .gitignore, .env.example, test-db.js, src/server.js, src/config/db.js, src/routes/index.js, src/controllers/look-controller.js, src/models/look-model.js, src/utils/http.js, src/validators/look-validator.js, docs/mer.png, docs/collection/holiday-colors-api.postman_collection.json, README.md