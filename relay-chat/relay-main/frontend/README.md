# Ultimate Distributed Frontend
### High-Performance Real-Time Messaging Architecture

> **Role**: Senior Distributed Systems Frontend Engineer  
> **Stack**: React, Vite, Redux Toolkit, Native WebSocket, Tailwind CSS (No UI Libraries)

---

## 🏗 Architecture Overview

This project is not a UI toy. It is a **correctness-critical distributed system participant**. The frontend architecture is strictly layered to decouple business truth from UI representation, ensuring resilience against network partitions, packet loss, and race conditions.

### Layers
1. **Domain Layer (`src/domain/`)**: Pure JavaScript business logic. Defines the "truth" (States, Transitions, Invariants). Zero dependencies on React or network.
2. **Transport Layer (`src/transport/`)**: Abstraction over Native WebSocket and HTTP. Handles connection lifecycles, backoff strategies, and protocol normalization.
3. **State Layer (`src/state/`)**: Redux Toolkit slices that enforce domain rules. Mutations happen here.
4. **features Layer (`src/features/`)**: Orchestration layer (Thunks/Hooks). Connects Transport events to State updates.
5. **UI Layer (`src/ui/`)**: "Pure/Dumb" components. Renders state. No logic.

---

## 🔄 Message Lifecycle & Guarantees

We do not assume success. The UI reflects the **Server Truth**, with Optimistic Updates serving only as a temporary "Pending" state.

1. **PENDING**: Local creation. Optimistically added to Store.
2. **SENT**: Server ACK received via WebSocket. Persisted in DB.
3. **DELIVERED**: Recipient client ACK received.
4. **READ**: Recipient viewed the message.

### Replay Safety & Idempotency
The frontend is designed to handle **at-least-once delivery**.
- **Idempotent Merge**: `src/domain/message.js:mergeMessage()` allows merging incoming messages multiple times without corruption.
- **Forward-Only Transitions**: Status can only progress (Pending -> Sent -> Delivered). Old packets arriving late are ignored if visual state is already advanced.

### Why "Server Truth"?
In distributed systems, the client is just one observer. Relying on local state for confirmation leads to "Split Brain" scenarios where the user sees "Sent" but the server triggered a rollback. We treat local actions as **proposals** until ratified by the backend.

---

## 🛠 Observability
A custom **Debug Panel** (`src/observability/`) is built-in to visualize:
- Connection State Machine
- Real-time Metrics (Sent, Acked, Dropped)
- Message State Timeline

---

## 🚀 Running Locally

```bash
# Install dependencies
npm install

# Start Dev Server
npm run dev
```

## 🧪 Testing Strategy
- **Domain**: Pure JS unit tests (Jest/Vitest) on `src/domain`.
- **Integration**: Redux State tests simulating WebSocket events.
- **E2E**: Full flow verification.

---

**"This frontend understands distributed systems."**
