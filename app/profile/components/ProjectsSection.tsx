"use client";

import { useState } from "react";
import { useActionState } from "react";
import { createProject, deleteProject, updateProject } from "../actions/projects";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Pencil, Trash2, Plus, X } from "lucide-react";
import type { Project } from "@/lib/generated/prisma/client";

type Props = { items: Project[] };

function formatDate(d: Date | null) {
  if (!d) return "";
  return new Date(d).toISOString().split("T")[0];
}

function ProjectForm({ item, onClose }: { item?: Project; onClose: () => void }) {
  const action = item ? updateProject.bind(null, item.id) : createProject;
  const [, formAction, pending] = useActionState(async (_: null, fd: FormData) => {
    await action(fd);
    onClose();
    return null;
  }, null);

  return (
    <form action={formAction} className="space-y-4 border rounded-lg p-4 bg-muted/30">
      <div className="space-y-1.5">
        <Label>Project name</Label>
        <Input name="name" defaultValue={item?.name ?? ""} required />
      </div>
      <div className="space-y-1.5">
        <Label>Description</Label>
        <Textarea name="description" rows={3} defaultValue={item?.description ?? ""} required />
      </div>
      <div className="space-y-1.5">
        <Label>Tech stack (one per line)</Label>
        <Textarea name="techStack" rows={3} defaultValue={item?.techStack.join("\n") ?? ""} placeholder="Next.js&#10;PostgreSQL&#10;Prisma" />
      </div>
      <div className="space-y-1.5">
        <Label>Key highlights (one per line)</Label>
        <Textarea name="highlights" rows={3} defaultValue={item?.highlights.join("\n") ?? ""} placeholder="Reduced load time by 60%&#10;500+ daily active users" />
      </div>
      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-1.5">
          <Label>Live URL</Label>
          <Input name="url" type="url" defaultValue={item?.url ?? ""} />
        </div>
        <div className="space-y-1.5">
          <Label>Repo URL</Label>
          <Input name="repoUrl" type="url" defaultValue={item?.repoUrl ?? ""} />
        </div>
      </div>
      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-1.5">
          <Label>Start date</Label>
          <Input name="startDate" type="date" defaultValue={formatDate(item?.startDate ?? null)} />
        </div>
        <div className="space-y-1.5">
          <Label>End date</Label>
          <Input name="endDate" type="date" defaultValue={formatDate(item?.endDate ?? null)} />
        </div>
      </div>
      <div className="flex gap-2">
        <Button type="submit" disabled={pending}>{pending ? "Saving…" : "Save"}</Button>
        <Button type="button" variant="outline" onClick={onClose}><X className="h-4 w-4" /></Button>
      </div>
    </form>
  );
}

export function ProjectsSection({ items }: Props) {
  const [adding, setAdding] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);

  return (
    <div className="space-y-4">
      {items.map((item) => (
        <Card key={item.id}>
          {editingId === item.id ? (
            <CardContent className="pt-4">
              <ProjectForm item={item} onClose={() => setEditingId(null)} />
            </CardContent>
          ) : (
            <>
              <CardHeader className="pb-2">
                <div className="flex items-start justify-between">
                  <div>
                    <CardTitle className="text-base">{item.name}</CardTitle>
                    <p className="text-sm text-muted-foreground line-clamp-2">{item.description}</p>
                  </div>
                  <div className="flex gap-1 shrink-0">
                    <Button size="icon" variant="ghost" onClick={() => setEditingId(item.id)}>
                      <Pencil className="h-4 w-4" />
                    </Button>
                    <Button size="icon" variant="ghost" className="text-destructive" onClick={() => deleteProject(item.id)}>
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </CardHeader>
              {item.techStack.length > 0 && (
                <CardContent className="pt-0 flex flex-wrap gap-1">
                  {item.techStack.map((t) => <Badge key={t} variant="secondary">{t}</Badge>)}
                </CardContent>
              )}
            </>
          )}
        </Card>
      ))}

      <Separator />

      {adding ? (
        <ProjectForm onClose={() => setAdding(false)} />
      ) : (
        <Button variant="outline" onClick={() => setAdding(true)}>
          <Plus className="h-4 w-4 mr-2" /> Add project
        </Button>
      )}
    </div>
  );
}
