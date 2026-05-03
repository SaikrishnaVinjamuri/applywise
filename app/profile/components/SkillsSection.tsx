"use client";

import { useState } from "react";
import { useActionState } from "react";
import { createSkill, deleteSkill } from "../actions/skills";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import { Plus, X } from "lucide-react";
import type { Skill } from "@/lib/generated/prisma/client";

type Props = { items: Skill[] };

const CATEGORIES = ["backend", "frontend", "database", "devops", "language", "mobile", "ai/ml", "tools", "other"];
const PROFICIENCIES = ["beginner", "intermediate", "advanced", "expert"];

const proficiencyColor: Record<string, string> = {
  beginner: "secondary",
  intermediate: "outline",
  advanced: "default",
  expert: "destructive",
};

function SkillForm({ onClose }: { onClose: () => void }) {
  const [, formAction, pending] = useActionState(async (_: null, fd: FormData) => {
    await createSkill(fd);
    onClose();
    return null;
  }, null);

  return (
    <form action={formAction} className="flex flex-wrap gap-3 items-end border rounded-lg p-4 bg-muted/30">
      <div className="space-y-1.5 w-40">
        <Label>Skill name</Label>
        <Input name="name" placeholder="Node.js" required autoFocus />
      </div>
      <div className="space-y-1.5 w-36">
        <Label>Category</Label>
        <Select name="category" defaultValue="backend">
          <SelectTrigger><SelectValue /></SelectTrigger>
          <SelectContent>
            {CATEGORIES.map((c) => <SelectItem key={c} value={c}>{c}</SelectItem>)}
          </SelectContent>
        </Select>
      </div>
      <div className="space-y-1.5 w-36">
        <Label>Proficiency</Label>
        <Select name="proficiency" defaultValue="intermediate">
          <SelectTrigger><SelectValue /></SelectTrigger>
          <SelectContent>
            {PROFICIENCIES.map((p) => <SelectItem key={p} value={p}>{p}</SelectItem>)}
          </SelectContent>
        </Select>
      </div>
      <div className="space-y-1.5 w-24">
        <Label>Years used</Label>
        <Input name="yearsUsed" type="number" min={0} max={50} placeholder="3" />
      </div>
      <Button type="submit" disabled={pending}>{pending ? "Adding…" : "Add"}</Button>
      <Button type="button" variant="outline" onClick={onClose}><X className="h-4 w-4" /></Button>
    </form>
  );
}

export function SkillsSection({ items }: Props) {
  const [adding, setAdding] = useState(false);

  const grouped = CATEGORIES.reduce<Record<string, Skill[]>>((acc, cat) => {
    acc[cat] = items.filter((s) => s.category === cat);
    return acc;
  }, {});

  return (
    <div className="space-y-4">
      {CATEGORIES.filter((cat) => grouped[cat].length > 0).map((cat) => (
        <div key={cat}>
          <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground mb-2">{cat}</p>
          <div className="flex flex-wrap gap-2">
            {grouped[cat].map((skill) => (
              <div key={skill.id} className="flex items-center gap-1">
                <Badge variant={proficiencyColor[skill.proficiency] as "secondary" | "outline" | "default" | "destructive"}>
                  {skill.name}
                  {skill.yearsUsed ? ` · ${skill.yearsUsed}y` : ""}
                </Badge>
                <button
                  type="button"
                  onClick={() => deleteSkill(skill.id)}
                  className="text-muted-foreground hover:text-destructive"
                >
                  <X className="h-3 w-3" />
                </button>
              </div>
            ))}
          </div>
        </div>
      ))}

      <Separator />

      {adding ? (
        <SkillForm onClose={() => setAdding(false)} />
      ) : (
        <Button variant="outline" onClick={() => setAdding(true)}>
          <Plus className="h-4 w-4 mr-2" /> Add skill
        </Button>
      )}
    </div>
  );
}
