import { useParams, useLocation, Link } from "wouter";
import { useQuery, useMutation } from "@tanstack/react-query";
import { queryClient, apiRequest } from "@/lib/queryClient";
import { useAuth } from "@/hooks/useAuth";
import { useToast } from "@/hooks/use-toast";
import { formatDistanceToNow } from "date-fns";
import { useState, useEffect, useRef } from "react";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Skeleton } from "@/components/ui/skeleton";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { AppHeader } from "@/components/app-header";
import { ArrowLeft, Send, MessageSquare } from "lucide-react";
import type { MessageWithDetails } from "@shared/schema";

export default function ConversationPage() {
  const { partnerId } = useParams();
  const [, setLocation] = useLocation();
  const { user, isAuthenticated } = useAuth();
  const { toast } = useToast();
  const [messageContent, setMessageContent] = useState("");
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const { data: messages = [], isLoading } = useQuery<MessageWithDetails[]>({
    queryKey: ['/api/messages/conversation', partnerId],
    enabled: !!partnerId && isAuthenticated,
  });

  const sendMessageMutation = useMutation({
    mutationFn: async (data: { recipientId: string; content: string; listingId?: number }) => {
      return await apiRequest('POST', '/api/messages', data);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/messages/conversation', partnerId] });
      queryClient.invalidateQueries({ queryKey: ['/api/messages/conversations'] });
      queryClient.invalidateQueries({ queryKey: ['/api/messages/unread-count'] });
      setMessageContent("");
      toast({
        title: "Message sent",
        description: "Your message has been sent successfully",
      });
    },
    onError: (error: any) => {
      toast({
        title: "Failed to send message",
        description: error.message || "Something went wrong",
        variant: "destructive",
      });
    },
  });

  // Auto-scroll to bottom when messages change
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  // Auto-scroll on mount
  useEffect(() => {
    setTimeout(() => {
      messagesEndRef.current?.scrollIntoView({ behavior: "auto" });
    }, 100);
  }, []);

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!messageContent.trim()) {
      return;
    }

    if (!partnerId) {
      return;
    }

    // Extract listing ID from first message if available
    const listingId = messages.length > 0 && messages[0].listingId 
      ? messages[0].listingId 
      : undefined;

    sendMessageMutation.mutate({
      recipientId: partnerId,
      content: messageContent.trim(),
      listingId,
    });
  };

  if (!isAuthenticated) {
    return (
      <>
        <AppHeader />
        <div className="min-h-screen bg-background flex items-center justify-center p-6">
          <Card className="max-w-md w-full">
            <CardContent className="pt-6 text-center">
              <MessageSquare className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
              <h2 className="text-2xl font-bold mb-2">Messages</h2>
              <p className="text-muted-foreground">
                Please sign in to view messages
              </p>
            </CardContent>
          </Card>
        </div>
      </>
    );
  }

  // Get partner info from messages
  const partnerInfo = messages.length > 0
    ? messages[0].senderId === user?.id
      ? messages[0].recipient
      : messages[0].sender
    : null;

  // Get listing info if available
  const listingInfo = messages.length > 0 && messages[0].listing
    ? messages[0].listing
    : null;

  return (
    <>
      <AppHeader />
      <div className="min-h-screen bg-background flex flex-col">
        {/* Header */}
        <div className="border-b border-border bg-background sticky top-0 z-10">
          <div className="max-w-4xl mx-auto px-4 py-4 lg:px-8">
            <div className="flex items-center gap-4">
              {/* Back Button */}
              <Link href="/messages">
                <Button variant="ghost" size="icon">
                  <ArrowLeft className="h-5 w-5" />
                </Button>
              </Link>

              {/* Partner Info */}
              {isLoading ? (
                <div className="flex items-center gap-3">
                  <Skeleton className="h-10 w-10 rounded-full" />
                  <Skeleton className="h-5 w-32" />
                </div>
              ) : (
                <div className="flex items-center gap-3">
                  <Avatar className="h-10 w-10">
                    <AvatarImage src={partnerInfo?.profileImageUrl || undefined} />
                    <AvatarFallback>
                      {partnerInfo?.firstName?.charAt(0).toUpperCase() || 'U'}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <h2 className="font-semibold">
                      {partnerInfo?.firstName || 'User'}
                    </h2>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Listing Context */}
        {listingInfo && (
          <div className="border-b border-border bg-muted/30">
            <div className="max-w-4xl mx-auto px-4 py-3 lg:px-8">
              <Link href={`/marketplace/${listingInfo.id}`}>
                <div className="flex items-center gap-3 hover-elevate rounded-md p-2 cursor-pointer">
                  {listingInfo.imageUrl && (
                    <img
                      src={listingInfo.imageUrl}
                      alt={listingInfo.itemName}
                      className="h-12 w-12 object-cover rounded"
                    />
                  )}
                  <div className="min-w-0">
                    <p className="text-xs text-muted-foreground">About</p>
                    <p className="font-medium truncate">{listingInfo.itemName}</p>
                  </div>
                </div>
              </Link>
            </div>
          </div>
        )}

        {/* Messages Area */}
        <div className="flex-1 overflow-y-auto">
          <div className="max-w-4xl mx-auto px-4 py-6 lg:px-8">
            {isLoading && (
              <div className="space-y-4">
                {[1, 2, 3].map((i) => (
                  <div key={i} className={i % 2 === 0 ? "flex justify-end" : "flex justify-start"}>
                    <Skeleton className="h-16 w-64 rounded-lg" />
                  </div>
                ))}
              </div>
            )}

            {!isLoading && messages.length === 0 && (
              <div className="text-center py-12">
                <MessageSquare className="h-16 w-16 mx-auto mb-4 text-muted-foreground opacity-50" />
                <h3 className="text-lg font-semibold mb-2">Start the conversation</h3>
                <p className="text-muted-foreground">
                  Send a message to begin chatting
                </p>
              </div>
            )}

            {!isLoading && messages.length > 0 && (
              <div className="space-y-4">
                {messages.map((message) => {
                  const isSent = message.senderId === user?.id;
                  
                  return (
                    <div
                      key={message.id}
                      className={`flex ${isSent ? 'justify-end' : 'justify-start'}`}
                      data-testid={`message-${message.id}`}
                    >
                      <div className={`max-w-[70%] ${isSent ? 'items-end' : 'items-start'} flex flex-col gap-1`}>
                        <div
                          className={`rounded-lg px-4 py-3 ${
                            isSent
                              ? 'bg-primary text-primary-foreground'
                              : 'bg-muted'
                          }`}
                        >
                          <p className="whitespace-pre-wrap break-words">{message.content}</p>
                        </div>
                        <div className="flex items-center gap-2 px-1">
                          <p className="text-xs text-muted-foreground">
                            {message.sender?.firstName || 'User'}
                          </p>
                          <span className="text-xs text-muted-foreground">•</span>
                          <p className="text-xs text-muted-foreground">
                            {message.createdAt
                              ? formatDistanceToNow(new Date(message.createdAt), { addSuffix: true })
                              : 'Just now'}
                          </p>
                        </div>
                      </div>
                    </div>
                  );
                })}
                <div ref={messagesEndRef} />
              </div>
            )}
          </div>
        </div>

        {/* Message Input */}
        <div className="border-t border-border bg-background sticky bottom-0">
          <div className="max-w-4xl mx-auto px-4 py-4 lg:px-8">
            <form onSubmit={handleSendMessage} className="flex items-end gap-2">
              <Textarea
                placeholder="Type a message..."
                value={messageContent}
                onChange={(e) => setMessageContent(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && !e.shiftKey) {
                    e.preventDefault();
                    handleSendMessage(e);
                  }
                }}
                className="resize-none min-h-[80px] max-h-[200px]"
                data-testid="input-message-content"
              />
              <Button
                type="submit"
                size="icon"
                disabled={!messageContent.trim() || sendMessageMutation.isPending}
                data-testid="button-send-message"
              >
                <Send className="h-4 w-4" />
              </Button>
            </form>
          </div>
        </div>
      </div>
    </>
  );
}
