"use client";

import { useState } from 'react';
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Send } from "lucide-react";
import { mockMessages } from '@/lib/placeholder-data';
import type { Message } from '@/lib/types';
import { cn } from '@/lib/utils';

export default function ChatPanel() {
  const [messages, setMessages] = useState<Message[]>(mockMessages);
  const [newMessage, setNewMessage] = useState('');
  const currentUserId = 'user-1'; // Assume current user is the client

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (newMessage.trim() === '') return;
    const msg: Message = {
        id: `msg-${Date.now()}`,
        text: newMessage,
        senderId: currentUserId,
        timestamp: Date.now(),
        avatarUrl: 'https://placehold.co/100x100.png',
    };
    setMessages([...messages, msg]);
    setNewMessage('');
  };

  return (
    <Card className="h-full flex flex-col">
      <CardHeader>
        <CardTitle>Чат с мастером</CardTitle>
      </CardHeader>
      <CardContent className="flex-grow flex flex-col p-0">
        <ScrollArea className="flex-grow h-[400px] p-4">
          <div className="space-y-4">
            {messages.map((message) => (
              <div
                key={message.id}
                className={cn(
                  "flex items-start gap-3",
                  message.senderId === currentUserId ? "justify-end" : "justify-start"
                )}
              >
                {message.senderId !== currentUserId && (
                  <Avatar className="h-8 w-8">
                    <AvatarImage src={message.avatarUrl} />
                    <AvatarFallback>{message.senderId.charAt(0)}</AvatarFallback>
                  </Avatar>
                )}
                <div
                  className={cn(
                    "rounded-lg px-3 py-2 max-w-xs",
                    message.senderId === currentUserId
                      ? "bg-primary text-primary-foreground"
                      : "bg-muted"
                  )}
                >
                  <p className="text-sm">{message.text}</p>
                </div>
                {message.senderId === currentUserId && (
                  <Avatar className="h-8 w-8">
                    <AvatarImage src={message.avatarUrl} />
                    <AvatarFallback>{message.senderId.charAt(0)}</AvatarFallback>
                  </Avatar>
                )}
              </div>
            ))}
          </div>
        </ScrollArea>
        <div className="p-4 border-t">
          <form onSubmit={handleSendMessage} className="flex items-center gap-2">
            <Input
              value={newMessage}
              onChange={(e) => setNewMessage(e.target.value)}
              placeholder="Введите ваше сообщение..."
              autoComplete="off"
            />
            <Button type="submit" size="icon">
              <Send className="h-4 w-4" />
            </Button>
          </form>
        </div>
      </CardContent>
    </Card>
  );
}
