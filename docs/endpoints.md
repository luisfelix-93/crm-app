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

### Histórico de Mensagens
Retorna todas as mensagens trocadas com um cliente específico.

- **Método:** `GET`
- **Rota:** `/api/cutomers/{id}/message`
- **Resposta (200 OK):**
  ```json
  [
    {
      "id": "guid-da-mensagem",
      "text": "Olá, boa tarde",
      "sender": "other", // 'other' (cliente) ou 'me' (atendente)
      "time": "22/12/2025"
    }
  ]
  ```

### Enviar Mensagem (Como Atendente)
Envia uma mensagem para o cliente (registrada como enviada pelo sistema/atendente).

- **Método:** `POST`
- **Rota:** `/api/cutomers/{id}/messages`
- **Corpo da Requisição (JSON):**
  ```json
  {
    "text": "Seu pedido já saiu para entrega."
  }
  ```
- **Resposta (200 OK):** Retorna o objeto `MessageDTO` criado.

### Simular Mensagem (Como Cliente)
Envia uma mensagem como se fosse o cliente (útil para testes ou integração com webhooks externos).

- **Método:** `POST`
- **Rota:** `/api/cutomers/{id}/simulate-client`
- **Corpo da Requisição (JSON):**
  ```json
  {
    "text": "Obrigado!"
  }
  ```
- **Resposta (200 OK):** Retorna o objeto `MessageDTO` criado.

---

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
    "status": 1 // Enum: 0 (New), 1 (Preparation), 2 (Ready), 3 (Delivery), 4 (Completed), 5 (Cancelled)
  }
  ```
- **Resposta (200 OK):** Retorna o objeto `Order` atualizado.
