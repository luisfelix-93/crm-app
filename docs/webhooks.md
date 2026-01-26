# Documentação de Webhooks (SignalR)

A API utiliza **SignalR** para comunicação em tempo real, permitindo que o front-end receba atualizações instantâneas sobre novas mensagens e mudanças nos pedidos.

Os clientes devem se conectar aos Hubs específicos para receber esses eventos.

---

## Hub de Pedidos

Responsável por notificar sobre criação e atualização de pedidos (para o Kanban, por exemplo).

- **Endpoint do Hub:** `/hubs/orders`
- **Eventos Emitidos (Server -> Client):**

### `NewOrderReceived`
Disparado quando um novo pedido é criado.

- **Assinatura:** `NewOrderReceived(Order order)`
- **Dados:** Objeto `Order` completo.
  ```json
  {
    "id": "guid...",
    "displayId": 123,
    "customerName": "Nome",
    "platform": "iFood",
    "status": 0, // (New)
    "total": 50.00,
    "items": [...]
  }
  ```

### `OrderUpdated`
Disparado quando o status de um pedido é alterado.

- **Assinatura:** `OrderUpdated(OrderStatus status)`
- **Dados:** Enum do novo status.
  - `0`: New
  - `1`: Preparation
  - `2`: Ready
  - `3`: Delivery
  - `4`: Completed
  - `5`: Cancelled

---

## Webhook de Mensagens

Responsável por receber mensagens de provedores externos (ex: iFood, WhatsApp) e encaminhá-las para o sistema.

- **Endpoint (Webhook):** `POST /api/messaging/webhook`
- **Segurança:** Requer header `X-Webhook-Secret` com o token configurado no backend.
- **Payload esperada:**

  ```json
  {
    "text": "Conteúdo da mensagem",
    "provider": "iFood",
    "externalId": "id-do-cliente-no-provedor",
    "externalOrderId": "id-do-pedido-no-provedor"
  }
  ```
