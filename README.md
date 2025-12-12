# RestoMarket CRM

RestoMarket CRM is a modern web application designed for restaurants to manage marketplace orders, customer interactions, and business analytics in one unified platform.

## Features

### 📊 Analytics & Dashboard
-   **KPI Overview**: Real-time metrics for Revenue, Orders, and Average Ticket.
-   **Visual Charts**: Interactive charts powered by `Recharts` for Revenue trends, Marketplace share, and Peak hours.

### 🍽️ Order Management (KDS)
-   **Kanban Workflow**: Visual board to track orders through stages:
    -   🔴 **Novos** (Pending)
    -   🟡 **Em Preparo** (Preparing)
    -   🟢 **Pronto** (Ready)
    -   ⚪ **Em Entrega** (Delivery)
-   **New Order Entry**: "Novo Pedido" modal for manually entering Local or Delivery orders.
-   **Details**: View items, customer info, and order platform (iFood, Uber Eats, Rappi).

### 💬 Customer Relationship
-   **Chat Interface**: WhatsApp-style conversational UI.
-   **Quick Actions**: Create new orders directly from the chat window with contexts pre-filled.
-   **History**: View past conversations and customer status.

### ⚙️ Integrations & Settings
-   **Marketplace Config**: Manage API credentials for iFood, Uber Eats, and Rappi.
-   **Automation**: Placeholder configuration for AI Chatbots.

## Tech Stack

This project is built with a modern frontend stack ensuring performance and developer experience.

-   **Framework**: [React](https://react.dev/) with [Vite](https://vitejs.dev/)
-   **Language**: [TypeScript](https://www.typescriptlang.org/)
-   **Styling**: [Tailwind CSS](https://tailwindcss.com/)
-   **Routing**: [React Router](https://reactrouter.com/)
-   **Charts**: [Recharts](https://recharts.org/)
-   **Icons**: [Lucide React](https://lucide.dev/)

## Getting Started

### Prerequisites

-   Node.js (v18 or higher recommended)
-   npm or yarn

### Installation

1.  Clone the repository:
    ```bash
    git clone https://github.com/luisfelix-93/crm-app.git
    cd crm-app
    ```

2.  Install dependencies:
    ```bash
    npm install
    ```

3.  Run the development server:
    ```bash
    npm run dev
    ```

4.  Open [http://localhost:5173](http://localhost:5173) in your browser.

## Project Structure

```
src/
├── components/     # Reusable UI components (Sidebar, Layouts, Modals)
├── pages/          # Page views (Dashboard, Orders, Analytics, etc.)
├── App.tsx         # Main routing configuration
└── main.tsx        # Application entry point
```

## Future Roadmap

-   [ ] Backend integration for real-time data persistence.
-   [ ] WebSocket integration for live order updates.
-   [ ] AI Chatbot implementation using OpenAI/Gemini APIs.
