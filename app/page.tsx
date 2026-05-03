import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function Home() {
  return (
    <div className="flex min-h-svh flex-col items-center justify-center gap-4">
      <h1 className="text-3xl font-bold">ApplyWise</h1>
      <p className="text-muted-foreground">AI-powered job application copilot</p>
      <Button asChild>
        <Link href="/profile">Go to Profile Vault</Link>
      </Button>
    </div>
  );
}
