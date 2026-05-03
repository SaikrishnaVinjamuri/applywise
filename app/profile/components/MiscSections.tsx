"use client";

import { useState } from "react";
import { useActionState } from "react";
import {
  createCertification, deleteCertification,
  upsertSocialLink, deleteSocialLink,
  createCoverLetter, updateCoverLetter, deleteCoverLetter,
} from "../actions/misc";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import { Pencil, Trash2, Plus, X } from "lucide-react";
import type { Certification, SocialLink, CoverLetterVariant } from "@/lib/generated/prisma/client";

function formatDate(d: Date | null) {
  if (!d) return "";
  return new Date(d).toISOString().split("T")[0];
}

// ── Certifications ────────────────────────────────────────────────────────────
export function CertificationsSection({ items }: { items: Certification[] }) {
  const [adding, setAdding] = useState(false);
  const [, formAction, pending] = useActionState(async (_: null, fd: FormData) => {
    await createCertification(fd);
    setAdding(false);
    return null;
  }, null);

  return (
    <div className="space-y-4">
      {items.map((item) => (
        <Card key={item.id}>
          <CardHeader className="pb-2">
            <div className="flex items-start justify-between">
              <div>
                <CardTitle className="text-base">{item.name}</CardTitle>
                <p className="text-sm text-muted-foreground">{item.issuer}</p>
                {item.issueDate && (
                  <p className="text-xs text-muted-foreground">
                    {formatDate(item.issueDate)}
                    {item.expiryDate ? ` — ${formatDate(item.expiryDate)}` : ""}
                  </p>
                )}
              </div>
              <Button size="icon" variant="ghost" className="text-destructive" onClick={() => deleteCertification(item.id)}>
                <Trash2 className="h-4 w-4" />
              </Button>
            </div>
          </CardHeader>
        </Card>
      ))}

      <Separator />

      {adding ? (
        <form action={formAction} className="space-y-4 border rounded-lg p-4 bg-muted/30">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <Label>Certification name</Label>
              <Input name="name" required autoFocus />
            </div>
            <div className="space-y-1.5">
              <Label>Issuer</Label>
              <Input name="issuer" required />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <Label>Issue date</Label>
              <Input name="issueDate" type="date" />
            </div>
            <div className="space-y-1.5">
              <Label>Expiry date</Label>
              <Input name="expiryDate" type="date" />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <Label>Credential ID</Label>
              <Input name="credentialId" />
            </div>
            <div className="space-y-1.5">
              <Label>URL</Label>
              <Input name="url" type="url" />
            </div>
          </div>
          <div className="flex gap-2">
            <Button type="submit" disabled={pending}>{pending ? "Saving…" : "Save"}</Button>
            <Button type="button" variant="outline" onClick={() => setAdding(false)}><X className="h-4 w-4" /></Button>
          </div>
        </form>
      ) : (
        <Button variant="outline" onClick={() => setAdding(true)}>
          <Plus className="h-4 w-4 mr-2" /> Add certification
        </Button>
      )}
    </div>
  );
}

// ── Social Links ──────────────────────────────────────────────────────────────
const PLATFORMS = ["linkedin", "github", "twitter", "portfolio", "stackoverflow", "other"];

export function SocialLinksSection({ items }: { items: SocialLink[] }) {
  const [adding, setAdding] = useState(false);
  const [, formAction, pending] = useActionState(async (_: null, fd: FormData) => {
    await upsertSocialLink(fd);
    setAdding(false);
    return null;
  }, null);

  return (
    <div className="space-y-4">
      {items.map((item) => (
        <div key={item.id} className="flex items-center justify-between rounded-lg border px-4 py-2">
          <div>
            <span className="text-sm font-medium capitalize">{item.platform}</span>
            <span className="text-sm text-muted-foreground ml-3">{item.url}</span>
          </div>
          <Button size="icon" variant="ghost" className="text-destructive" onClick={() => deleteSocialLink(item.id)}>
            <Trash2 className="h-4 w-4" />
          </Button>
        </div>
      ))}

      <Separator />

      {adding ? (
        <form action={formAction} className="flex flex-wrap gap-3 items-end border rounded-lg p-4 bg-muted/30">
          <div className="space-y-1.5 w-36">
            <Label>Platform</Label>
            <Select name="platform" defaultValue="linkedin">
              <SelectTrigger><SelectValue /></SelectTrigger>
              <SelectContent>
                {PLATFORMS.map((p) => <SelectItem key={p} value={p}>{p}</SelectItem>)}
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-1.5 flex-1 min-w-48">
            <Label>URL</Label>
            <Input name="url" type="url" placeholder="https://linkedin.com/in/you" required />
          </div>
          <Button type="submit" disabled={pending}>{pending ? "Saving…" : "Save"}</Button>
          <Button type="button" variant="outline" onClick={() => setAdding(false)}><X className="h-4 w-4" /></Button>
        </form>
      ) : (
        <Button variant="outline" onClick={() => setAdding(true)}>
          <Plus className="h-4 w-4 mr-2" /> Add link
        </Button>
      )}
    </div>
  );
}

// ── Cover Letters ─────────────────────────────────────────────────────────────
export function CoverLettersSection({ items }: { items: CoverLetterVariant[] }) {
  const [adding, setAdding] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);

  const [, addAction, addPending] = useActionState(async (_: null, fd: FormData) => {
    await createCoverLetter(fd);
    setAdding(false);
    return null;
  }, null);

  function EditForm({ item }: { item: CoverLetterVariant }) {
    const [, editAction, editPending] = useActionState(async (_: null, fd: FormData) => {
      await updateCoverLetter(item.id, fd);
      setEditingId(null);
      return null;
    }, null);

    return (
      <form action={editAction} className="space-y-3 border rounded-lg p-4 bg-muted/30">
        <div className="space-y-1.5">
          <Label>Label</Label>
          <Input name="label" defaultValue={item.label} required />
        </div>
        <div className="space-y-1.5">
          <Label>Content</Label>
          <Textarea name="content" rows={8} defaultValue={item.content} required />
        </div>
        <div className="flex gap-2">
          <Button type="submit" disabled={editPending}>{editPending ? "Saving…" : "Save"}</Button>
          <Button type="button" variant="outline" onClick={() => setEditingId(null)}><X className="h-4 w-4" /></Button>
        </div>
      </form>
    );
  }

  return (
    <div className="space-y-4">
      {items.map((item) => (
        <Card key={item.id}>
          {editingId === item.id ? (
            <CardContent className="pt-4"><EditForm item={item} /></CardContent>
          ) : (
            <>
              <CardHeader className="pb-2">
                <div className="flex items-center justify-between">
                  <CardTitle className="text-base">{item.label}</CardTitle>
                  <div className="flex gap-1">
                    <Button size="icon" variant="ghost" onClick={() => setEditingId(item.id)}>
                      <Pencil className="h-4 w-4" />
                    </Button>
                    <Button size="icon" variant="ghost" className="text-destructive" onClick={() => deleteCoverLetter(item.id)}>
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="pt-0">
                <p className="text-sm text-muted-foreground line-clamp-3">{item.content}</p>
              </CardContent>
            </>
          )}
        </Card>
      ))}

      <Separator />

      {adding ? (
        <form action={addAction} className="space-y-4 border rounded-lg p-4 bg-muted/30">
          <div className="space-y-1.5">
            <Label>Label</Label>
            <Input name="label" placeholder="backend-focused" required autoFocus />
          </div>
          <div className="space-y-1.5">
            <Label>Content</Label>
            <Textarea name="content" rows={8} required placeholder="Dear Hiring Manager,&#10;&#10;I'm excited to apply for..." />
          </div>
          <div className="flex gap-2">
            <Button type="submit" disabled={addPending}>{addPending ? "Saving…" : "Save"}</Button>
            <Button type="button" variant="outline" onClick={() => setAdding(false)}><X className="h-4 w-4" /></Button>
          </div>
        </form>
      ) : (
        <Button variant="outline" onClick={() => setAdding(true)}>
          <Plus className="h-4 w-4 mr-2" /> Add cover letter variant
        </Button>
      )}
    </div>
  );
}
