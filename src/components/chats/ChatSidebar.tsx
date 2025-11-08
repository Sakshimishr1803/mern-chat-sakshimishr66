import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import { cn } from "@/lib/utils";

interface Profile {
  id: string;
  username: string;
  avatar_url: string;
  status: string;
  last_seen: string;
}

interface Conversation {
  id: string;
  user1_id: string;
  user2_id: string;
  otherUser?: Profile;
}

interface ChatSidebarProps {
  conversations: Conversation[];
  selectedConversation: Conversation | null;
  onSelectConversation: (conversation: Conversation) => void;
}

export const ChatSidebar = ({
  conversations,
  selectedConversation,
  onSelectConversation,
}: ChatSidebarProps) => {
  return (
    <ScrollArea className="flex-1">
      <div className="p-2 space-y-1">
        {conversations.length === 0 ? (
          <div className="text-center py-8 text-muted-foreground text-sm">
            No conversations yet. Search for users to start chatting!
          </div>
        ) : (
          conversations.map((conversation) => {
            const otherUser = conversation.otherUser;
            if (!otherUser) return null;

            const isSelected = selectedConversation?.id === conversation.id;

            return (
              <button
                key={conversation.id}
                onClick={() => onSelectConversation(conversation)}
                className={cn(
                  "w-full p-3 rounded-lg text-left transition-colors hover:bg-muted/50",
                  isSelected && "bg-muted"
                )}
              >
                <div className="flex items-center gap-3">
                  <div className="relative">
                    <Avatar className="h-12 w-12">
                      <AvatarImage src={otherUser.avatar_url} />
                      <AvatarFallback>
                        {otherUser.username.slice(0, 2).toUpperCase()}
                      </AvatarFallback>
                    </Avatar>
                    <div
                      className={cn(
                        "absolute bottom-0 right-0 w-3 h-3 rounded-full border-2 border-background",
                        otherUser.status === "online" ? "bg-online" : "bg-offline"
                      )}
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between">
                      <p className="font-semibold truncate">{otherUser.username}</p>
                      {otherUser.status === "online" && (
                        <Badge variant="secondary" className="text-xs">
                          Online
                        </Badge>
                      )}
                    </div>
                    <p className="text-sm text-muted-foreground truncate">
                      {otherUser.status === "online"
                        ? "Active now"
                        : `Last seen ${new Date(otherUser.last_seen).toLocaleString()}`}
                    </p>
                  </div>
                </div>
              </button>
            );
          })
        )}
      </div>
    </ScrollArea>
  );
};
