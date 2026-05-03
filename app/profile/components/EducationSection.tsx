"use client";

import { useState } from "react";
import { useActionState } from "react";
import { createEducation, deleteEducation, updateEducation } from "../actions/education";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Pencil, Trash2, Plus, X } from "lucide-react";
import type { Education } from "@/lib/generated/prisma/client";

type Props = { items: Education[] };

function formatDate(d: Date | null) {
  if (!d) return "";
  return new Date(d).toISOString().split("T")[0];
}

function EduForm({ item, onClose }: { item?: Education; onClose: () => void }) {
  const action = item ? updateEducation.bind(null, item.id) : createEducation;
  const [, formAction, pending] = useActionState(async (_: null, fd: FormData) => {
    await action(fd);
    onClose();
    return null;
  }, null);

  return (
    <form action={formAction} className="space-y-4 border rounded-lg p-4 bg-muted/30">
      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-1.5">
          <Label>Institution</Label>
          <Input name="institution" defaultValue={item?.institution ?? ""} required />
        </div>
        <div className="space-y-1.5">
          <Label>Degree</Label>
          <Input name="degree" placeholder="Bachelor of Science" defaultValue={item?.degree ?? ""} required />
        </div>
      </div>
      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-1.5">
          <Label>Field of study</Label>
          <Input name="field" placeholder="Computer Science" defaultValue={item?.field ?? ""} required />
        </div>
        <div className="space-y-1.5">
          <Label>GPA</Label>
          <Input name="gpa" placeholder="3.8" defaultValue={item?.gpa ?? ""} />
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
      <div className="space-y-1.5">
        <Label>Highlights (one per line)</Label>
        <Textarea name="highlights" rows={3} defaultValue={item?.highlights.join("\n") ?? ""} placeholder="Dean's List, Relevant coursework: Algorithms, ML" />
      </div>
      <div className="flex gap-2">
        <Button type="submit" disabled={pending}>{pending ? "Saving…" : "Save"}</Button>
        <Button type="button" variant="outline" onClick={onClose}><X className="h-4 w-4" /></Button>
      </div>
    </form>
  );
}

export function EducationSection({ items }: Props) {
  const [adding, setAdding] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);

  return (
    <div className="space-y-4">
      {items.map((item) => (
        <Card key={item.id}>
          {editingId === item.id ? (
            <CardContent className="pt-4">
              <EduForm item={item} onClose={() => setEditingId(null)} />
            </CardContent>
          ) : (
            <CardHeader className="pb-2">
              <div className="flex items-start justify-between">
                <div>
                  <CardTitle className="text-base">{item.degree} in {item.field}</CardTitle>
                  <p className="text-sm text-muted-foreground">{item.institution}</p>
                  <p className="text-xs text-muted-foreground">
                    {formatDate(item.startDate)} — {formatDate(item.endDate)}
                    {item.gpa ? ` · GPA: ${item.gpa}` : ""}
                  </p>
                </div>
                <div className="flex gap-1">
                  <Button size="icon" variant="ghost" onClick={() => setEditingId(item.id)}>
                    <Pencil className="h-4 w-4" />
                  </Button>
                  <Button size="icon" variant="ghost" className="text-destructive" onClick={() => deleteEducation(item.id)}>
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </CardHeader>
          )}
        </Card>
      ))}

      <Separator />

      {adding ? (
        <EduForm onClose={() => setAdding(false)} />
      ) : (
        <Button variant="outline" onClick={() => setAdding(true)}>
          <Plus className="h-4 w-4 mr-2" /> Add education
        </Button>
      )}
    </div>
  );
}
