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

## Clientes (`/api/cutomers`)

Gerencia clientes e histórico de mensagens. **Nota:** Requer autenticação.

### Listar Clientes
Retorna a lista de clientes com o resumo da última interação.

- **Método:** `GET`
- **Rota:** `/api/cutomers`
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
