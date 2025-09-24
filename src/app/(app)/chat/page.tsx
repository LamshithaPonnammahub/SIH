
import { AppLayout } from "@/components/app-layout";
import { ChatInterface } from "@/components/chat/chat-interface";

export default function ChatPage() {
  return (
    <AppLayout showBackButton>
      <div className="flex h-[calc(100vh-10rem)] flex-col">
        <div className="mb-4 text-center">
          <h1 className="text-3xl font-bold font-headline tracking-tight">
            Wellwisher AI
          </h1>
          <p className="text-muted-foreground">
            Your 24/7 empathetic companion. How are you feeling today?
          </p>
        </div>
        <ChatInterface />
      </div>
    </AppLayout>
  );
}
