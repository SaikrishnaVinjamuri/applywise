"use client";

import { useState } from "react";
import { useActionState } from "react";
import { createWorkExperience, deleteWorkExperience, updateWorkExperience } from "../actions/work";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Pencil, Trash2, Plus, X } from "lucide-react";
import type { WorkExperience } from "@/lib/generated/prisma/client";

type Props = { items: WorkExperience[] };

function formatDate(d: Date | null) {
  if (!d) return "";
  return new Date(d).toISOString().split("T")[0];
}

function WorkForm({
  item,
  onClose,
}: {
  item?: WorkExperience;
  onClose: () => void;
}) {
  const action = item
    ? updateWorkExperience.bind(null, item.id)
    : createWorkExperience;
  const [, formAction, pending] = useActionState(async (_: null, fd: FormData) => {
    await action(fd);
    onClose();
    return null;
  }, null);

  return (
    <form action={formAction} className="space-y-4 border rounded-lg p-4 bg-muted/30">
      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-1.5">
          <Label>Company</Label>
          <Input name="company" defaultValue={item?.company ?? ""} required />
        </div>
        <div className="space-y-1.5">
          <Label>Job title</Label>
          <Input name="title" defaultValue={item?.title ?? ""} required />
        </div>
      </div>
      <div className="space-y-1.5">
        <Label>Location</Label>
        <Input name="location" defaultValue={item?.location ?? ""} />
      </div>
      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-1.5">
          <Label>Start date</Label>
          <Input name="startDate" type="date" defaultValue={formatDate(item?.startDate ?? null)} required />
        </div>
        <div className="space-y-1.5">
          <Label>End date</Label>
          <Input name="endDate" type="date" defaultValue={formatDate(item?.endDate ?? null)} />
        </div>
      </div>
      <div className="flex items-center gap-2">
        <input type="checkbox" id="isCurrent" name="isCurrent" value="true" defaultChecked={item?.isCurrent ?? false} className="h-4 w-4" />
        <Label htmlFor="isCurrent">Current role</Label>
      </div>
      <div className="space-y-1.5">
        <Label>Description</Label>
        <Textarea name="description" rows={4} defaultValue={item?.description ?? ""} required />
      </div>
      <div className="space-y-1.5">
        <Label>Highlights (one per line)</Label>
        <Textarea name="highlights" rows={3} defaultValue={item?.highlights.join("\n") ?? ""} placeholder="Reduced latency by 40% by migrating to Redis caching" />
      </div>
      <div className="flex gap-2">
        <Button type="submit" disabled={pending}>{pending ? "Saving…" : "Save"}</Button>
        <Button type="button" variant="outline" onClick={onClose}><X className="h-4 w-4" /></Button>
      </div>
    </form>
  );
}

export function WorkExperienceSection({ items }: Props) {
  const [adding, setAdding] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);

  return (
    <div className="space-y-4">
      {items
        .sort((a, b) => new Date(b.startDate).getTime() - new Date(a.startDate).getTime())
        .map((item) => (
          <Card key={item.id}>
            {editingId === item.id ? (
              <CardContent className="pt-4">
                <WorkForm item={item} onClose={() => setEditingId(null)} />
              </CardContent>
            ) : (
              <>
                <CardHeader className="pb-2">
                  <div className="flex items-start justify-between">
                    <div>
                      <CardTitle className="text-base">{item.title}</CardTitle>
                      <p className="text-sm text-muted-foreground">
                        {item.company}{item.location ? ` · ${item.location}` : ""}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {formatDate(item.startDate)} — {item.isCurrent ? "Present" : formatDate(item.endDate)}
                      </p>
                    </div>
                    <div className="flex gap-1">
                      <Button size="icon" variant="ghost" onClick={() => setEditingId(item.id)}>
                        <Pencil className="h-4 w-4" />
                      </Button>
                      <Button
                        size="icon"
                        variant="ghost"
                        className="text-destructive"
                        onClick={() => deleteWorkExperience(item.id)}
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </CardHeader>
                {item.highlights.length > 0 && (
                  <CardContent className="pt-0">
                    <ul className="text-sm list-disc list-inside space-y-0.5 text-muted-foreground">
                      {item.highlights.map((h, i) => <li key={i}>{h}</li>)}
                    </ul>
                  </CardContent>
                )}
              </>
            )}
          </Card>
        ))}

      <Separator />

      {adding ? (
        <WorkForm onClose={() => setAdding(false)} />
      ) : (
        <Button variant="outline" onClick={() => setAdding(true)}>
          <Plus className="h-4 w-4 mr-2" /> Add experience
        </Button>
      )}
    </div>
  );
}
