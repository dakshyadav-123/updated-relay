import React, { useState, useEffect } from "react";
import {
    X, CheckCircle2, Circle, ArrowUpRight, ArrowDownLeft, Wifi, User,
    Hash, Clock, Activity, RefreshCcw, Skull, Unplug, Menu
} from "lucide-react";
import { cn } from "../lib/utils";

export const RightSidebar = ({ isOpen, onClose }) => {
    const [activeTab, setActiveTab] = useState("Messages");
    const [time, setTime] = useState(new Date().toLocaleTimeString());

    // Real-time clock
    useEffect(() => {
        const timer = setInterval(() => {
            setTime(new Date().toLocaleTimeString());
        }, 1000);
        return () => clearInterval(timer);
    }, []);

    return (
        <aside
            className={cn(
                "absolute right-0 top-0 z-30 flex h-full min-h-0 flex-col border-l border-border bg-background shadow-2xl transition-all duration-300 ease-in-out font-sans",
                isOpen ? "w-full sm:w-[420px] translate-x-0" : "w-[420px] translate-x-full"
            )}
        >
            <div className="flex h-full min-h-0 flex-col">
                {/* Header */}
                <div className="flex items-center justify-between gap-4 border-b border-border bg-muted/30 px-6 py-4">
                    <div className="min-w-0">
                        <div className="text-[10px] font-bold uppercase tracking-[0.2em] text-primary">
                            System Console
                        </div>
                        <div className="mt-1 flex items-center gap-3 text-[11px] font-medium text-muted-foreground">
                            <span className="flex items-center gap-1.5">
                                <div className="h-1.5 w-1.5 rounded-full bg-emerald-500" /> {time}
                            </span>
                            <span className="flex items-center gap-1.5">
                                <Hash className="h-3 w-3" /> SESS_2A17
                            </span>
                        </div>
                    </div>
                    <div className="flex gap-2 items-center">
                        <div className="flex h-8 items-center rounded-md bg-primary/10 px-2 text-[10px] font-bold text-primary">
                            v2.4.0
                        </div>
                        <button
                            onClick={onClose}
                            className="h-8 w-8 flex items-center justify-center rounded-full hover:bg-muted transition-colors"
                            aria-label="Close"
                        >
                            <X className="h-4 w-4 text-muted-foreground" />
                        </button>
                    </div>
                </div>

                {/* Tabs */}
                <div className="flex items-center gap-1 overflow-x-auto border-b border-border p-2 no-scrollbar">
                    {["Messages", "Network", "State", "Replay", "Metrics"].map((tab) => (
                        <button
                            key={tab}
                            type="button"
                            onClick={() => setActiveTab(tab)}
                            className={cn(
                                "shrink-0 rounded-lg px-4 py-2 text-xs font-semibold transition-all duration-200",
                                activeTab === tab
                                    ? "bg-foreground text-background shadow-md dark:bg-primary dark:text-primary-foreground"
                                    : "text-muted-foreground hover:bg-muted"
                            )}
                        >
                            {tab}
                        </button>
                    ))}
                </div>

                {/* Content Area */}
                <div className="min-h-0 flex-1 overflow-y-auto bg-muted/10 p-5">
                    {activeTab === "Messages" && (
                        <div className="grid gap-6">
                            <section>
                                <div className="mb-3 flex items-center justify-between">
                                    <h3 className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground">Inbound Queue</h3>
                                    <span className="rounded bg-muted px-1.5 py-0.5 text-[10px] font-bold">5 TOTAL</span>
                                </div>
                                <div className="space-y-2">
                                    {[
                                        { id: "msg_91c8", preview: "Client: 'Can you replay last 20?'", status: "ACK" },
                                        { id: "msg_91c9", preview: "Server: ack + persist", status: "SYNC" },
                                        { id: "msg_91ca", preview: "Client: 'Ship to prod'", status: "SENT" },
                                    ].map((m) => (
                                        <div
                                            key={m.id}
                                            className="group flex flex-col gap-1 rounded-xl border border-border bg-card p-3 transition-colors hover:border-primary/50"
                                        >
                                            <div className="flex items-center justify-between">
                                                <span className="font-mono text-[10px] font-bold text-primary">{m.id}</span>
                                                <span className="rounded bg-primary/10 px-1.5 py-0.5 text-[9px] font-bold text-primary">{m.status}</span>
                                            </div>
                                            <div className="truncate text-[11px] font-medium text-muted-foreground group-hover:text-foreground">{m.preview}</div>
                                        </div>
                                    ))}
                                </div>
                            </section>

                            <section className="rounded-2xl border border-border bg-card p-5 shadow-sm">
                                <h3 className="mb-4 text-[11px] font-bold uppercase tracking-wider text-muted-foreground">Inspector</h3>
                                <div className="grid gap-4">
                                    <div className="grid grid-cols-2 gap-4">
                                        <div>
                                            <label className="text-[10px] font-bold text-muted-foreground">SENDER</label>
                                            <div className="mt-1 flex items-center gap-2 text-xs font-semibold">
                                                <div className="h-5 w-5 rounded bg-amber-100 flex items-center justify-center text-amber-700 text-[10px] dark:bg-amber-900/30 dark:text-amber-400">C</div>
                                                client_app
                                            </div>
                                        </div>
                                        <div>
                                            <label className="text-[10px] font-bold text-muted-foreground">REGION</label>
                                            <div className="mt-1 flex items-center gap-2 text-xs font-semibold">
                                                <Wifi className="h-3 w-3 text-emerald-500" /> us-east-1
                                            </div>
                                        </div>
                                    </div>
                                    <div className="rounded-xl bg-muted/50 p-3">
                                        <label className="text-[10px] font-bold text-muted-foreground">PAYLOAD HASH</label>
                                        <div className="mt-1 font-mono text-[10px] text-muted-foreground">sha256:7f2a17...91c8</div>
                                    </div>
                                </div>
                            </section>
                        </div>
                    )}

                    {activeTab === "Network" && (
                        <div className="space-y-4">
                            <div className="rounded-2xl border border-border bg-card p-4">
                                <h3 className="mb-4 text-[11px] font-bold uppercase tracking-wider text-muted-foreground">Live Traffic</h3>
                                <div className="space-y-3 font-mono text-[10px]">
                                    {[
                                        { type: "SEND", cmd: "message:push", lat: "12ms", color: "text-primary" },
                                        { type: "RECV", cmd: "message:ack", lat: "2ms", color: "text-emerald-500" },
                                        { type: "RECV", cmd: "heartbeat", lat: "0ms", color: "text-muted-foreground" },
                                    ].map((f, i) => (
                                        <div key={i} className="flex items-center justify-between border-b border-border pb-2 last:border-0">
                                            <span className={`font-bold ${f.color}`}>{f.type}</span>
                                            <span className="font-medium text-muted-foreground">{f.cmd}</span>
                                            <span className="text-muted-foreground">{f.lat}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    )}

                    {activeTab === "State" && (
                        <div className="grid gap-4">
                            <div className="rounded-2xl border border-border bg-card p-5">
                                <div className="flex items-center gap-3 mb-4">
                                    <div className="h-8 w-8 rounded-lg bg-emerald-500/10 text-emerald-600 flex items-center justify-center dark:text-emerald-400">
                                        <Wifi className="h-4 w-4" />
                                    </div>
                                    <div>
                                        <div className="text-xs font-bold">WebSocket Connected</div>
                                        <div className="text-[10px] text-muted-foreground font-medium">Uptime: 02:45:12</div>
                                    </div>
                                </div>
                                <div className="grid grid-cols-2 gap-3">
                                    <div className="rounded-xl bg-muted/50 p-3 text-center">
                                        <div className="text-[9px] font-bold text-muted-foreground uppercase">Latency</div>
                                        <div className="text-sm font-bold text-emerald-500">14ms</div>
                                    </div>
                                    <div className="rounded-xl bg-muted/50 p-3 text-center">
                                        <div className="text-[9px] font-bold text-muted-foreground uppercase">Jitter</div>
                                        <div className="text-sm font-bold text-amber-500">2ms</div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}

                    {activeTab === "Replay" && (
                        <div className="space-y-4 text-center p-4">
                            <div className="mx-auto h-16 w-16 rounded-full bg-primary/10 flex items-center justify-center text-primary mb-4">
                                <RefreshCcw className="h-8 w-8" />
                            </div>
                            <h3 className="text-sm font-bold">Recovery Mode</h3>
                            <p className="text-xs text-muted-foreground leading-relaxed">Execute manual socket recovery or force message reconciliation.</p>
                            <div className="grid gap-2 pt-4">
                                <button className="flex items-center justify-center gap-2 rounded-xl border border-border bg-card py-3 text-xs font-bold shadow-sm transition-all hover:bg-muted">
                                    <Unplug className="h-4 w-4" /> RECONNECT SOCKET
                                </button>
                                <button className="flex items-center justify-center gap-2 rounded-xl bg-destructive py-3 text-xs font-bold text-destructive-foreground shadow-lg shadow-destructive/20 transition-all hover:bg-destructive/90">
                                    <Skull className="h-4 w-4" /> HARD RESET
                                </button>
                            </div>
                        </div>
                    )}

                    {activeTab === "Metrics" && (
                        <div className="grid grid-cols-2 gap-4">
                            {[
                                { label: "Throughput", val: "128", unit: "msg/s", color: "text-primary" },
                                { label: "Errors", val: "0.02", unit: "%", color: "text-destructive" },
                                { label: "Memory", val: "42.8", unit: "MB", color: "text-amber-500" },
                                { label: "Active Users", val: "1,204", unit: "", color: "text-emerald-500" },
                            ].map((m, i) => (
                                <div key={i} className="rounded-2xl border border-border bg-card p-4">
                                    <div className="text-[10px] font-bold text-muted-foreground uppercase">{m.label}</div>
                                    <div className={`mt-1 text-xl font-bold ${m.color}`}>{m.val} <span className="text-[10px] text-muted-foreground">{m.unit}</span></div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>

                {/* Footer */}
                <div className="border-t border-border bg-muted/30 px-6 py-4">
                    <div className="flex items-center justify-between">
                        <span className="text-[10px] font-bold text-muted-foreground tracking-wider">SYSTEM_HEALTH</span>
                        <div className="flex gap-1">
                            {[1, 2, 3, 4, 5].map(i => (
                                <div key={i} className="h-1.5 w-3 rounded-full bg-emerald-500" />
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </aside>
    );
};
