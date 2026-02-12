import { useState } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { queryClient, apiRequest } from "@/lib/queryClient";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import { Link } from "wouter";
import { Plus, Bug, Trash2, ArrowLeft } from "lucide-react";
import type { Bug as BugType } from "@shared/schema";

export default function BugsPage() {
  const [newBugTitle, setNewBugTitle] = useState("");

  const { data: bugsList = [], isLoading } = useQuery<BugType[]>({
    queryKey: ["/api/bugs"],
  });

  const addBug = useMutation({
    mutationFn: async (title: string) => {
      const res = await apiRequest("POST", "/api/bugs", { title });
      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/bugs"] });
      setNewBugTitle("");
    },
  });

  const toggleBug = useMutation({
    mutationFn: async ({ id, completed }: { id: number; completed: boolean }) => {
      const res = await apiRequest("PATCH", `/api/bugs/${id}`, { completed });
      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/bugs"] });
    },
  });

  const deleteBug = useMutation({
    mutationFn: async (id: number) => {
      const res = await apiRequest("DELETE", `/api/bugs/${id}`);
      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/bugs"] });
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (newBugTitle.trim()) {
      addBug.mutate(newBugTitle.trim());
    }
  };

  const openCount = bugsList.filter((b) => !b.completed).length;
  const completedCount = bugsList.filter((b) => b.completed).length;

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-2xl mx-auto p-4 space-y-6">
        <div className="flex items-center gap-3">
          <Link href="/">
            <Button variant="ghost" size="icon" data-testid="button-back-home">
              <ArrowLeft className="h-5 w-5" />
            </Button>
          </Link>
          <div className="flex items-center gap-2">
            <Bug className="h-6 w-6 text-destructive" />
            <h1 className="text-2xl font-bold" data-testid="text-bugs-title">Bug Tracker</h1>
          </div>
        </div>

        <div className="flex gap-4 text-sm text-muted-foreground" data-testid="text-bug-counts">
          <span>{openCount} open</span>
          <span>{completedCount} completed</span>
        </div>

        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Report a Bug</CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="flex gap-2">
              <Input
                placeholder="Describe the bug..."
                value={newBugTitle}
                onChange={(e) => setNewBugTitle(e.target.value)}
                data-testid="input-bug-title"
              />
              <Button
                type="submit"
                disabled={!newBugTitle.trim() || addBug.isPending}
                data-testid="button-add-bug"
              >
                <Plus className="h-4 w-4 mr-1" />
                Add
              </Button>
            </form>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Bug List</CardTitle>
          </CardHeader>
          <CardContent>
            {isLoading ? (
              <p className="text-muted-foreground text-sm">Loading bugs...</p>
            ) : bugsList.length === 0 ? (
              <p className="text-muted-foreground text-sm">No bugs reported yet.</p>
            ) : (
              <div className="space-y-3">
                {bugsList.map((bug) => (
                  <div
                    key={bug.id}
                    className="flex items-center gap-3 p-3 rounded-md border"
                    data-testid={`row-bug-${bug.id}`}
                  >
                    <Checkbox
                      checked={bug.completed}
                      onCheckedChange={(checked) =>
                        toggleBug.mutate({ id: bug.id, completed: !!checked })
                      }
                      data-testid={`checkbox-bug-${bug.id}`}
                    />
                    <span
                      className={`flex-1 ${bug.completed ? "line-through text-muted-foreground" : ""}`}
                      data-testid={`text-bug-title-${bug.id}`}
                    >
                      {bug.title}
                    </span>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => deleteBug.mutate(bug.id)}
                      data-testid={`button-delete-bug-${bug.id}`}
                    >
                      <Trash2 className="h-4 w-4 text-muted-foreground" />
                    </Button>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}