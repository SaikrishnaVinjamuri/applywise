"use client";

import { useActionState } from "react";
import { upsertProfile } from "../actions/profile";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import type { Profile } from "@/lib/generated/prisma/client";

type Props = { profile: Profile | null };

export function ProfileForm({ profile }: Props) {
  const [, action, pending] = useActionState(
    async (_: null, formData: FormData) => { await upsertProfile(formData); return null; },
    null
  );

  return (
    <form action={action} className="space-y-5">
      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-1.5">
          <Label htmlFor="firstName">First name</Label>
          <Input id="firstName" name="firstName" defaultValue={profile?.firstName ?? ""} required />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="lastName">Last name</Label>
          <Input id="lastName" name="lastName" defaultValue={profile?.lastName ?? ""} required />
        </div>
      </div>

      <div className="space-y-1.5">
        <Label htmlFor="headline">Headline</Label>
        <Input id="headline" name="headline" placeholder="Backend Engineer | Node.js | Next.js" defaultValue={profile?.headline ?? ""} required />
      </div>

      <div className="space-y-1.5">
        <Label htmlFor="summary">Professional summary</Label>
        <Textarea id="summary" name="summary" rows={5} defaultValue={profile?.summary ?? ""} required />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-1.5">
          <Label htmlFor="location">Location</Label>
          <Input id="location" name="location" placeholder="San Francisco, CA" defaultValue={profile?.location ?? ""} required />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="phone">Phone</Label>
          <Input id="phone" name="phone" type="tel" defaultValue={profile?.phone ?? ""} />
        </div>
      </div>

      <div className="space-y-1.5">
        <Label htmlFor="website">Website / Portfolio</Label>
        <Input id="website" name="website" type="url" placeholder="https://yoursite.com" defaultValue={profile?.website ?? ""} />
      </div>

      <div className="grid grid-cols-3 gap-4">
        <div className="space-y-1.5">
          <Label htmlFor="preferredWorkType">Work type</Label>
          <Select name="preferredWorkType" defaultValue={profile?.preferredWorkType ?? "hybrid"}>
            <SelectTrigger id="preferredWorkType">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="remote">Remote</SelectItem>
              <SelectItem value="hybrid">Hybrid</SelectItem>
              <SelectItem value="onsite">On-site</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="salaryMin">Salary min (USD)</Label>
          <Input id="salaryMin" name="salaryMin" type="number" placeholder="80000" defaultValue={profile?.salaryMin ?? ""} />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="salaryMax">Salary max (USD)</Label>
          <Input id="salaryMax" name="salaryMax" type="number" placeholder="120000" defaultValue={profile?.salaryMax ?? ""} />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-1.5">
          <Label htmlFor="yearsOfExperience">Years of experience</Label>
          <Input id="yearsOfExperience" name="yearsOfExperience" type="number" defaultValue={profile?.yearsOfExperience ?? ""} />
        </div>
        <div className="space-y-1.5 flex flex-col justify-end">
          <div className="flex items-center gap-2 h-10">
            <input
              id="willingToRelocate"
              name="willingToRelocate"
              type="checkbox"
              value="true"
              defaultChecked={profile?.willingToRelocate ?? false}
              className="h-4 w-4 rounded border-input"
            />
            <Label htmlFor="willingToRelocate">Willing to relocate</Label>
          </div>
        </div>
      </div>

      <Button type="submit" disabled={pending}>
        {pending ? "Saving…" : "Save profile"}
      </Button>
    </form>
  );
}
