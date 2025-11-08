import { useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Search } from "lucide-react";
import { ScrollArea } from "@/components/ui/scroll-area";
import { cn } from "@/lib/utils";

interface Profile {
  id: string;
  username: string;
  avatar_url: string;
  status: string;
  last_seen: string;
}

interface UserSearchProps {
  onSelectUser: (user: Profile) => void;
}

export const UserSearch = ({ onSelectUser }: UserSearchProps) => {
  const [searchQuery, setSearchQuery] = useState("");
  const [searchResults, setSearchResults] = useState<Profile[]>([]);
  const [isSearching, setIsSearching] = useState(false);

  const handleSearch = async (query: string) => {
    setSearchQuery(query);
    if (!query.trim()) {
      setSearchResults([]);
      setIsSearching(false);
      return;
    }

    setIsSearching(true);
    const { data, error } = await supabase
      .from("profiles")
      .select("*")
      .ilike("username", `%${query}%`)
      .limit(10);

    if (error) {
      console.error("Error searching users:", error);
      setSearchResults([]);
    } else {
      setSearchResults(data || []);
    }
  };

  const handleSelectUser = (user: Profile) => {
    onSelectUser(user);
    setSearchQuery("");
    setSearchResults([]);
    setIsSearching(false);
  };

  return (
    <div className="p-4 border-b border-border relative">
      <div className="relative">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
        <Input
          value={searchQuery}
          onChange={(e) => handleSearch(e.target.value)}
          placeholder="Search users..."
          className="pl-9"
        />
      </div>

      {isSearching && searchResults.length > 0 && (
        <div className="absolute top-full left-0 right-0 mt-2 mx-4 bg-popover border border-border rounded-lg shadow-lg z-50">
          <ScrollArea className="max-h-64">
            <div className="p-2">
              {searchResults.map((user) => (
                <button
                  key={user.id}
                  onClick={() => handleSelectUser(user)}
                  className="w-full p-2 rounded-lg hover:bg-muted/50 transition-colors flex items-center gap-3"
                >
                  <div className="relative">
                    <Avatar className="h-10 w-10">
                      <AvatarImage src={user.avatar_url} />
                      <AvatarFallback>
                        {user.username.slice(0, 2).toUpperCase()}
                      </AvatarFallback>
                    </Avatar>
                    <div
                      className={cn(
                        "absolute bottom-0 right-0 w-3 h-3 rounded-full border-2 border-background",
                        user.status === "online" ? "bg-online" : "bg-offline"
                      )}
                    />
                  </div>
                  <div className="flex-1 text-left">
                    <p className="font-medium">{user.username}</p>
                    <p className="text-sm text-muted-foreground">
                      {user.status === "online" ? "Online" : "Offline"}
                    </p>
                  </div>
                </button>
              ))}
            </div>
          </ScrollArea>
        </div>
      )}

      {isSearching && searchResults.length === 0 && searchQuery && (
        <div className="absolute top-full left-0 right-0 mt-2 mx-4 bg-popover border border-border rounded-lg shadow-lg z-50 p-4 text-center text-muted-foreground text-sm">
          No users found
        </div>
      )}
    </div>
  );
};
