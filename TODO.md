# Lista de Tarefas do Projeto CRM

Baseada em `docs/project.specs.md` e status atual (`docs/requirements.specs.md`).

- [x] **1. Fundação & Configuração**
    - [x] Configuração de Rotas (React Router)
    - [x] Layout Principal (Sidebar, Navigation)
    - [x] Configuração de Cliente HTTP e Auth Context
    - [x] Integração SignalR Básica

- [x] **2. Autenticação**
    - [x] Telas de Login e Registro
    - [x] Integração API (`/api/auth`)
    - [x] Proteção de Rotas (Guard)

- [/] **3. Gestão de Pedidos (Kanban)**
    - [x] Visualização em Colunas e Cards
    - [x] Integração de Listagem (`GET /api/orders`)
    - [ ] **Implementar Drag & Drop** para mudança de status (Prioridade: Alta)
    - [ ] Implementar Modal de Detalhes do Pedido
    - [ ] Adicionar Filtros e Busca de pedidos

- [/] **4. Atendimento (Messaging)**
    - [x] Sidebar de Clientes e Área de Chat
    - [ ] **Melhorar Real-time:** Implementar `JoinOrderChat` e indicadores de leitura (Prioridade: Média)
    - [ ] Implementar Upload de arquivos e Emojis

- [x] **5. Cardápio (Menu)**
    - [x] CRUD Completo de Itens

- [x] **6. Configurações**
    - [x] Interface de integrações e API Keys

- [ ] **7. UI/UX & Qualidade (Prioritário)**
    - [ ] **Implementar Sistema de Toasts** (Substituir alerts) (Prioridade: Alta)
    - [ ] **Adicionar Validação de Formulários** (React Hook Form/Zod) (Prioridade: Alta)
    - [ ] Implementar Skeleton Loaders e Estados de Loading (Prioridade: Média)
    - [ ] Melhorar Responsividade Mobile (Kanban Vertical) (Prioridade: Média)
    - [ ] Corrigir Typo no endpoint `customerService` (`/api/cutomers` -> `/api/customers`)

- [ ] **8. Performance e Otimização**
    - [ ] **Implementar React Query (TanStack Query)**
        - *Atuará como cache local no browser, reduzindo chamadas repetidas e complementando o Redis do backend.*
    - [ ] Configurar Lazy Loading de rotas
