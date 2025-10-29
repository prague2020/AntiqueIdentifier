import { useQuery } from "@tanstack/react-query";
import { Link } from "wouter";
import { useAuth } from "@/hooks/useAuth";
import { formatDistanceToNow } from "date-fns";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { AppHeader } from "@/components/app-header";
import { MessageSquare, Inbox } from "lucide-react";
import type { ConversationPreview } from "@shared/schema";

export default function MessagesPage() {
  const { user, isAuthenticated } = useAuth();

  const { data: conversations = [], isLoading } = useQuery<ConversationPreview[]>({
    queryKey: ['/api/messages/conversations'],
    enabled: isAuthenticated,
  });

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
                Please sign in to view your messages
              </p>
            </CardContent>
          </Card>
        </div>
      </>
    );
  }

  return (
    <>
      <AppHeader />
      <div className="min-h-screen bg-background" data-testid="page-messages">
        <div className="max-w-4xl mx-auto px-4 py-8 lg:px-8">
          {/* Header */}
          <div className="flex items-center gap-3 mb-6">
            <MessageSquare className="h-8 w-8 text-primary" />
            <h1 className="text-3xl font-bold">Messages</h1>
            {conversations.length > 0 && (
              <Badge variant="secondary">
                {conversations.length}
              </Badge>
            )}
          </div>

          {/* Loading State */}
          {isLoading && (
            <div className="space-y-4">
              {[1, 2, 3].map((i) => (
                <Card key={i}>
                  <CardContent className="p-4">
                    <div className="flex items-start gap-4">
                      <Skeleton className="h-12 w-12 rounded-full" />
                      <div className="flex-1 space-y-2">
                        <Skeleton className="h-4 w-32" />
                        <Skeleton className="h-3 w-full" />
                        <Skeleton className="h-3 w-24" />
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}

          {/* Empty State */}
          {!isLoading && conversations.length === 0 && (
            <Card>
              <CardContent className="pt-12 pb-12 text-center">
                <Inbox className="h-16 w-16 mx-auto mb-4 text-muted-foreground opacity-50" />
                <h2 className="text-xl font-semibold mb-2">No messages yet</h2>
                <p className="text-muted-foreground">
                  Messages from buyers and sellers will appear here
                </p>
              </CardContent>
            </Card>
          )}

          {/* Conversations List */}
          {!isLoading && conversations.length > 0 && (
            <div className="space-y-3">
              {conversations.map((conversation) => (
                <Link
                  key={conversation.partnerId}
                  href={`/messages/conversation/${conversation.partnerId}`}
                >
                  <Card 
                    className="hover-elevate cursor-pointer transition-all"
                    data-testid={`conversation-${conversation.partnerId}`}
                  >
                    <CardContent className="p-4">
                      <div className="flex items-start gap-4">
                        {/* Avatar */}
                        <Avatar className="h-12 w-12 flex-shrink-0">
                          <AvatarImage src={conversation.partnerImage || undefined} />
                          <AvatarFallback>
                            {conversation.partnerName?.charAt(0).toUpperCase() || 'U'}
                          </AvatarFallback>
                        </Avatar>

                        {/* Content */}
                        <div className="flex-1 min-w-0">
                          {/* Partner Name & Unread Badge */}
                          <div className="flex items-center gap-2 mb-1">
                            <h3 className={`font-semibold truncate ${
                              conversation.unreadCount > 0 ? 'text-foreground' : 'text-foreground'
                            }`}>
                              {conversation.partnerName}
                            </h3>
                            {conversation.unreadCount > 0 && (
                              <Badge 
                                variant="default" 
                                className="h-5 px-2 text-xs"
                                data-testid={`badge-unread-${conversation.partnerId}`}
                              >
                                {conversation.unreadCount}
                              </Badge>
                            )}
                          </div>

                          {/* Listing Context */}
                          {conversation.listingId && conversation.listingName && (
                            <p className="text-xs text-muted-foreground mb-1 truncate">
                              About: {conversation.listingName}
                            </p>
                          )}

                          {/* Last Message */}
                          <p className={`text-sm truncate ${
                            conversation.unreadCount > 0 ? 'font-medium text-foreground' : 'text-muted-foreground'
                          }`}>
                            {conversation.lastMessage}
                          </p>

                          {/* Timestamp */}
                          <p className="text-xs text-muted-foreground mt-1">
                            {formatDistanceToNow(new Date(conversation.lastMessageTime), { 
                              addSuffix: true 
                            })}
                          </p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </Link>
              ))}
            </div>
          )}
        </div>
      </div>
    </>
  );
}
