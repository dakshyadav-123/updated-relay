import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import { ChatPage } from './ChatPage';
import { Toaster } from 'react-hot-toast';

function Landing() {
    return (
        <div className="min-h-screen bg-background text-foreground flex flex-col items-center justify-center p-10 font-sans">
            <h1 className="text-5xl font-bold mb-4 text-primary">
                Ultimate Distributed Frontend
            </h1>
            <p className="text-muted-foreground mb-8 max-w-lg text-center leading-relaxed">
                A production-grade messaging client demonstrating optimistic UI,
                idempotent state merging, and robust transport orchestration.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8 w-full max-w-2xl">
                <FeatureCard title="Optimistic UI" desc="Immediate feedback, eventual consistency" />
                <FeatureCard title="Offline First" desc="Queuing and persistent state" />
                <FeatureCard title="Type Safe" desc="Domain-driven architecture" />
                <FeatureCard title="Observability" desc="Deep internal visualization" />
            </div>

            <Link to="/chat" className="bg-primary text-primary-foreground hover:bg-primary/90 px-8 py-3 rounded-full font-bold transition-all transform hover:scale-105 shadow-lg shadow-primary/30">
                Enter Chat System
            </Link>
        </div>
    );
}

const FeatureCard = ({ title, desc }) => (
    <div className="p-4 rounded-xl bg-card border border-border shadow-sm">
        <h3 className="font-bold text-primary">{title}</h3>
        <p className="text-sm text-muted-foreground">{desc}</p>
    </div>
);



export default function App() {
    return (
        <BrowserRouter>
            <div className="bg-background text-foreground">
                <Routes>
                    <Route path="/" element={<Landing />} />
                    <Route path="/chat" element={<ChatPage />} />
                </Routes>
            </div>
        </BrowserRouter>
    );
}
