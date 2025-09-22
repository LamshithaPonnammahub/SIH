
"use client";

import { useState, useTransition, useRef, useEffect } from "react";
import { useAuth } from "@/hooks/use-auth";
import { aiConversationSupport } from "@/ai/flows/ai-conversation-support";
import { generateAffirmation } from "@/ai/flows/generate-affirmations";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { cn } from "@/lib/utils";
import { Loader2, Send, Sparkles } from "lucide-react";
import { CrisisAlertDialog } from "../crisis-alert-dialog";
import { clearChatHistory } from "@/services/chat-history-service";

interface Message {
  id: number;
  text: string;
  sender: "user" | "ai" | "affirmation";
}

export function ChatInterface() {
  const { user } = useAuth();
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 1,
      text: "Hello! I'm Wellwisher AI. I'm here to listen and support you. What's on your mind?",
      sender: "ai",
    },
  ]);
  const [input, setInput] = useState("");
  const [isCrisisAlertOpen, setIsCrisisAlertOpen] = useState(false);
  const [isPending, startTransition] = useTransition();
  const scrollAreaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Clear chat history when the component mounts for a fresh start
    if (user?.email) {
      clearChatHistory(user.email);
    }
  }, [user?.email]);

  useEffect(() => {
    if (scrollAreaRef.current) {
      scrollAreaRef.current.scrollTo({
        top: scrollAreaRef.current.scrollHeight,
        behavior: 'smooth',
      });
    }
  }, [messages]);
  
  const getInitials = (name: string) => {
    return name
      .split(' ')
      .map((n) => n[0])
      .join('');
  };

  const handleSend = () => {
    if (input.trim() === "" || !user) return;

    const userMessage: Message = {
      id: Date.now(),
      text: input,
      sender: "user",
    };
    setMessages((prev) => [...prev, userMessage]);
    const currentInput = input;
    setInput("");

    startTransition(async () => {
      // Get AI response
      const aiResult = await aiConversationSupport({ message: currentInput, userId: user.email });
      const aiMessage: Message = {
        id: Date.now() + 1,
        text: aiResult.response,
        sender: "ai",
      };
      setMessages((prev) => [...prev, aiMessage]);

      if (aiResult.crisisDetected) {
        setIsCrisisAlertOpen(true);
      }
      
      console.log('Risk Assessment:', {
        level: aiResult.riskLevel,
        followUp: aiResult.followUpInDays
      });

      // Check for affirmation
      const affirmationResult = await generateAffirmation({ userInput: currentInput });
      if (affirmationResult.affirmation) {
        const affirmationMessage: Message = {
          id: Date.now() + 2,
          text: affirmationResult.affirmation,
          sender: "affirmation",
        };
        setMessages((prev) => [...prev, affirmationMessage]);
      }
    });
  };

  return (
    <>
      <CrisisAlertDialog
        open={isCrisisAlertOpen}
        onOpenChange={setIsCrisisAlertOpen}
      />
      <div className="flex flex-1 flex-col rounded-lg border bg-card shadow-lg">
        <ScrollArea className="flex-1 p-4" ref={scrollAreaRef}>
          <div className="space-y-6">
            {messages.map((message) => (
              <div
                key={message.id}
                className={cn(
                  "flex items-start gap-3",
                  message.sender === "user" ? "justify-end" : "justify-start"
                )}
              >
                {message.sender !== "user" && (
                  <Avatar className="h-9 w-9 border">
                    <AvatarImage src="/ai-avatar.png" alt="AI" />
                    <AvatarFallback>AI</AvatarFallback>
                  </Avatar>
                )}
                {message.sender === "affirmation" ? (
                  <div className="flex max-w-xs items-center gap-3 rounded-lg border-2 border-dashed border-primary bg-primary/10 p-3 text-sm">
                    <Sparkles className="h-5 w-5 flex-shrink-0 text-primary" />
                    <p className="font-medium text-primary-darker">{message.text}</p>
                  </div>
                ) : (
                  <div
                    className={cn(
                      "max-w-md rounded-lg p-3 text-sm leading-relaxed",
                      message.sender === "user"
                        ? "bg-primary text-primary-foreground"
                        : "bg-muted"
                    )}
                  >
                    {message.text}
                  </div>
                )}
                {message.sender === "user" && user && (
                  <Avatar className="h-9 w-9">
                    <AvatarImage src={`https://api.dicebear.com/8.x/initials/svg?seed=${user?.name}`} alt={user.name} />
                    <AvatarFallback>{getInitials(user.name)}</AvatarFallback>
                  </Avatar>
                )}
              </div>
            ))}
            {isPending && (
              <div className="flex items-start gap-3 justify-start">
                <Avatar className="h-9 w-9 border">
                    <AvatarImage src="/ai-avatar.png" alt="AI" />
                    <AvatarFallback>AI</AvatarFallback>
                  </Avatar>
                  <div className="max-w-xs rounded-lg p-3 text-sm bg-muted flex items-center">
                      <Loader2 className="h-4 w-4 animate-spin"/>
                  </div>
              </div>
            )}
          </div>
        </ScrollArea>
        <div className="border-t p-4 bg-card rounded-b-lg">
          <div className="relative">
            <Input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyPress={(e) => e.key === "Enter" && !isPending && handleSend()}
              placeholder="Type your message..."
              className="pr-12"
              disabled={isPending}
            />
            <Button
              type="submit"
              size="icon"
              className="absolute right-1.5 top-1/2 -translate-y-1/2"
              onClick={handleSend}
              disabled={isPending || !input.trim()}
            >
              {isPending ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}
            </Button>
          </div>
        </div>
      </div>
    </>
  );
}
