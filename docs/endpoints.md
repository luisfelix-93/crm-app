# Documentação dos Endpoints

Esta API organiza seus recursos em módulos distintos. Abaixo estão listados os endpoints disponíveis, agrupados por funcionalidade.

## Autenticação (`/api/auth`)

Gerencia o registro e login de usuários.

### Login
Autentica um usuário e retorna um token JWT.

- **Método:** `POST`
- **Rota:** `/api/auth/login`
- **Corpo da Requisição (JSON):**
  ```json
  {
    "pEmail": "usuario@email.com",
    "pPassword": "senha_secreta"
  }
  ```
- **Resposta (200 OK):**
  ```json
  {
    "token": "eyJhbGciOiJIUzI1NiIsInR...",
    "user": {
      "id": "3fa85f64-5717-4562-b3fc-2c963f66afa6",
      "name": "Nome do Usuário",
      "email": "usuario@email.com",
      "role": "admin"
    }
  }
  ```

### Registrar
Cadastra um novo usuário no sistema.

- **Método:** `POST`
- **Rota:** `/api/auth/register`
- **Corpo da Requisição (JSON):**
  ```json
  {
    "pName": "Nome do Usuário",
    "pEmail": "usuario@email.com",
    "pPassword": "senha_secreta",
    "pRole": "admin"
  }
  ```
- **Resposta (201 Created):**
  ```json
  {
    "user": {
      "id": "3fa85f64-5717-4562-b3fc-2c963f66afa6",
      "name": "Nome do Usuário",
      "email": "usuario@email.com",
      "role": "admin"
    }
  }
  ```

---

## Clientes (`/api/customers`)

Gerencia clientes e histórico de mensagens. **Nota:** Requer autenticação.

### Listar Clientes
Retorna a lista de clientes com o resumo da última interação.

- **Método:** `GET`
- **Rota:** `/api/customers?page=1&pageSize=10`
- **Parâmetros de Query:**
  - `page`: Número da página (padrão 1).
  - `pageSize`: Itens por página (padrão 10).
- **Resposta (200 OK):**
  ```json
  [
    {
      "id": "3fa85f64-5717-4562-b3fc-2c963f66afa6",
      "name": "Carlos Silva",
      "avatarUrl": "https://...",
      "source": "Ifood",
      "lastMessage": "Onde está meu pedido?",
      "time": "14:30",
      "unreadMessagesCount": 2,
      "status": "offline"
    }
  ]
  ```



## Pedidos (`/api/orders`)

Gerencia o ciclo de vida dos pedidos. **Nota:** Requer autenticação.

### Listar Pedidos (Kanban)
Retorna todos os pedidos ativos para exibição no Kanban.

- **Método:** `GET`
- **Rota:** `/api/orders`
- **Resposta (200 OK):** Lista de objetos `Order` completos.

### Criar Pedido
Cria um novo pedido com itens.

- **Método:** `POST`
- **Rota:** `/api/orders`
- **Corpo da Requisição (JSON):**
  ```json
  {
    "customerName": "João Souza",
    "platform": "iFood",
    "items": [
      {
        "name": "Hambúrguer",
        "quantity": 2,
        "price": 25.50
      }
    ]
  }
  ```
- **Resposta (201 Created):** Retorna o objeto `Order` criado.

### Atualizar Status do Pedido
Altera o status de um pedido existente.

- **Método:** `PATCH`
- **Rota:** `/api/orders/{id}/status`
- **Corpo da Requisição (JSON):**
  ```json
  {
    "status": 1 // Enum: 0 (New), 1 (Preparing), 2 (Ready), 3 (Delivery), 4 (Completed), 5 (Cancelled)
  }
  ```
- **Resposta (200 OK):** Retorna o objeto `Order` atualizado.

---

## Integrações (`/api/integrations`)

Gerencia configurações de integrações externas. **Nota:** Requer autenticação.

### Salvar Integração
Salva ou atualiza a configuração de uma integração.

- **Método:** `POST`
- **Rota:** `/api/integrations`
- **Corpo da Requisição (JSON):**
  ```json
  {
    "pProvider": "IFood",
    "pConfigurationJson": {
      "merchantId": "string",
      "clientId": "string",
      "clientSecret": "string",
      "username": "string",
      "password": "string"
    }
  }
  ```
- **Resposta (200 OK):**
  ```json
  {
    "message": "Integração salva com sucesso!"
  }
  ```

---

## Itens do Cardápio (`/api/items`)

Gerencia os itens do cardápio do restaurante. **Nota:** Requer autenticação.

### Listar Itens
Retorna todos os itens cadastrados para o restaurante logado.

- **Método:** `GET`
- **Rota:** `/api/items`
- **Resposta (200 OK):**
  ```json
  [
    {
      "id": "3fa85f64-5717-4562-b3fc-2c963f66afa6",
      "name": "X-Bacon",
      "description": "Hambúrguer com bacon e queijo",
      "price": 30.00,
      "imageUrl": "https://...",
      "isAvailable": true,
      "createdAt": "2023-10-01T12:00:00Z"
    }
  ]
  ```

### Criar Item
Cadastra um novo item no cardápio.

- **Método:** `POST`
- **Rota:** `/api/items`
- **Corpo da Requisição (JSON):**
  ```json
  {
    "name": "X-Salada",
    "description": "Hambúrguer com salada",
    "price": 25.00,
    "imageUrl": "https://...",
    "isAvailable": true
  }
  ```
- **Resposta (201 Created):** Retorna o objeto criado.

### Atualizar Item
Atualiza os dados de um item existente.

- **Método:** `PUT`
- **Rota:** `/api/items/{id}`
- **Corpo da Requisição (JSON):**
  ```json
  {
    "name": "X-Salada Especial",
    "description": "Agora com molho especial",
    "price": 28.00,
    "imageUrl": "https://...",
    "isAvailable": true
  }
  ```
- **Resposta (200 OK):** Retorna o objeto atualizado.

### Remover Item
Remove um item do cardápio.

- **Método:** `DELETE`
- **Rota:** `/api/items/{id}`
- **Resposta (204 No Content):** Sucesso processado.

---

## Estoque (`/api/inventory`)

Gerencia produtos, estoque e ajustes. **Nota:** Requer autenticação.

### Listar Produtos
Retorna todos os produtos do estoque.

- **Método:** `GET`
- **Rota:** `/api/inventory/products`
- **Resposta (200 OK):**
  ```json
  [
    {
      "id": "guid...",
      "name": "Pão de Hambúrguer",
      "currentStock": 100,
      "costPrice": 1.50,
      "unit": "un"
    }
  ]
  ```

### Ajustar Estoque
Realiza entrada ou saída manual de estoque.

- **Método:** `POST`
- **Rota:** `/api/inventory/stock-adjustment`
- **Corpo da Requisição (JSON):**
  ```json
  {
    "productId": "guid...",
    "quantity": 10,  // Positivo (compra) ou Negativo (perda/ajuste)
    "reason": "Compra Fornecedor X"
  }
  ```
- **Resposta (200 OK):** Confirmação do ajuste.

---

## Financeiro (`/api/finances`)

Gerencia transações e relatórios. **Nota:** Requer autenticação.

### Extrato
Lista transações financeiras com filtro de data.

- **Método:** `GET`
- **Rota:** `/api/finances/transactions?startDate=2024-01-01&endDate=2024-01-31`
- **Resposta (200 OK):** Lista de transações (Entradas e Saídas).

### Relatório Dashboard
Resumo de receitas e despesas.

- **Método:** `GET`
- **Rota:** `/api/finances/reports/dashboard`
- **Resposta (200 OK):**
  ```json
  {
    "totalIncome": 1500.00,
    "totalExpense": 500.00,
    "balance": 1000.00
  }
  ```

### Faturamento por Canal
Agrupa vendas por origem (ex: iFood, Balcão).

- **Método:** `GET`
- **Rota:** `/api/finances/reports/billing-by-channel`
- **Resposta (200 OK):**
  ```json
  [
    {
      "channel": "iFood",
      "totalAmount": 1200.00,
      "transactionCount": 15
    }
  ]
  ```
