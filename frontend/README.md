<<<<<<< HEAD
# Getting Started with Create React App

This project was bootstrapped with [Create React App](https://github.com/facebook/create-react-app).

## Available Scripts

In the project directory, you can run:

### `npm start`

Runs the app in the development mode.\
Open [http://localhost:3000](http://localhost:3000) to view it in your browser.

The page will reload when you make changes.\
You may also see any lint errors in the console.

### `npm test`

Launches the test runner in the interactive watch mode.\
See the section about [running tests](https://facebook.github.io/create-react-app/docs/running-tests) for more information.

### `npm run build`

Builds the app for production to the `build` folder.\
It correctly bundles React in production mode and optimizes the build for the best performance.

The build is minified and the filenames include the hashes.\
Your app is ready to be deployed!

See the section about [deployment](https://facebook.github.io/create-react-app/docs/deployment) for more information.

### `npm run eject`

**Note: this is a one-way operation. Once you `eject`, you can't go back!**

If you aren't satisfied with the build tool and configuration choices, you can `eject` at any time. This command will remove the single build dependency from your project.

Instead, it will copy all the configuration files and the transitive dependencies (webpack, Babel, ESLint, etc) right into your project so you have full control over them. All of the commands except `eject` will still work, but they will point to the copied scripts so you can tweak them. At this point you're on your own.

You don't have to ever use `eject`. The curated feature set is suitable for small and middle deployments, and you shouldn't feel obligated to use this feature. However we understand that this tool wouldn't be useful if you couldn't customize it when you are ready for it.

## Learn More

You can learn more in the [Create React App documentation](https://facebook.github.io/create-react-app/docs/getting-started).

To learn React, check out the [React documentation](https://reactjs.org/).

### Code Splitting

This section has moved here: [https://facebook.github.io/create-react-app/docs/code-splitting](https://facebook.github.io/create-react-app/docs/code-splitting)

### Analyzing the Bundle Size

This section has moved here: [https://facebook.github.io/create-react-app/docs/analyzing-the-bundle-size](https://facebook.github.io/create-react-app/docs/analyzing-the-bundle-size)

### Making a Progressive Web App

This section has moved here: [https://facebook.github.io/create-react-app/docs/making-a-progressive-web-app](https://facebook.github.io/create-react-app/docs/making-a-progressive-web-app)

### Advanced Configuration

This section has moved here: [https://facebook.github.io/create-react-app/docs/advanced-configuration](https://facebook.github.io/create-react-app/docs/advanced-configuration)

### Deployment

This section has moved here: [https://facebook.github.io/create-react-app/docs/deployment](https://facebook.github.io/create-react-app/docs/deployment)

### `npm run build` fails to minify

This section has moved here: [https://facebook.github.io/create-react-app/docs/troubleshooting#npm-run-build-fails-to-minify](https://facebook.github.io/create-react-app/docs/troubleshooting#npm-run-build-fails-to-minify)
=======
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
>>>>>>> 40a9b30e0df12aab1fcca1a17caf29709f252706
