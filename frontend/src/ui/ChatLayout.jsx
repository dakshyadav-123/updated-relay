export const ChatLayout = ({ sidebar, chat }) => {
    return (
        <div className="relative flex h-screen w-full overflow-hidden bg-background text-foreground font-sans selection:bg-primary/20">
            {/* Sidebar - Rooms / Connections */}
            <aside className="z-20 shadow-md">
                {sidebar}
            </aside>

            {/* Main Chat Area */}
            <main className="flex-1 flex flex-col relative z-0 bg-[#EFEAE2] dark:bg-[#0f172a]">
                {/* Background Pattern */}
                <div className="absolute inset-0 chat-bg-pattern opacity-40 pointer-events-none" />

                {/* Chat Content (Header, Messages, Input) */}
                <div className="relative z-10 flex flex-col h-full">
                    {chat}
                </div>
            </main>
        </div>
    );
};
