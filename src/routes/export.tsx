import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { Download, FileText, Share2, Globe, Copy, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Section, GlassCard } from "@/components/site/Shared";

export const Route = createFileRoute("/export")({
  head: () => ({ meta: [{ title: "Export Center — PortfolioGenie" }, { name: "description", content: "Download, deploy, and share your portfolio." }] }),
  component: Export,
});

function Export() {
  const [copied, setCopied] = useState(false);
  const url = typeof window !== "undefined" ? `${window.location.origin}/preview` : "/preview";

  return (
    <Section>
      <div className="mb-6">
        <h1 className="text-3xl font-bold tracking-tight">Export center</h1>
        <p className="text-muted-foreground">Ship your portfolio anywhere.</p>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <GlassCard>
          <div className="grid h-12 w-12 place-items-center rounded-xl bg-gradient-to-br from-primary to-accent text-primary-foreground"><FileText className="h-5 w-5" /></div>
          <h3 className="mt-4 font-semibold">Download resume</h3>
          <p className="mt-1 text-sm text-muted-foreground">Generate a print-ready PDF.</p>
          <Link to="/resume"><Button className="mt-4 w-full rounded-xl">Open resume</Button></Link>
        </GlassCard>

        <GlassCard>
          <div className="grid h-12 w-12 place-items-center rounded-xl bg-gradient-to-br from-cyan-500 to-sky-500 text-white"><Download className="h-5 w-5" /></div>
          <h3 className="mt-4 font-semibold">Export portfolio</h3>
          <p className="mt-1 text-sm text-muted-foreground">Download static HTML + assets.</p>
          <Button className="mt-4 w-full rounded-xl" variant="outline">Download .zip</Button>
        </GlassCard>

        <GlassCard>
          <div className="grid h-12 w-12 place-items-center rounded-xl bg-gradient-to-br from-emerald-500 to-teal-500 text-white"><Share2 className="h-5 w-5" /></div>
          <h3 className="mt-4 font-semibold">Share link</h3>
          <p className="mt-1 text-sm text-muted-foreground">Send a live URL to recruiters.</p>
          <div className="mt-4 flex gap-2">
            <div className="min-w-0 flex-1 truncate rounded-xl border border-border bg-muted/40 px-3 py-2 text-xs text-muted-foreground">{url}</div>
            <Button size="icon" variant="outline" className="shrink-0 rounded-xl"
              onClick={() => { navigator.clipboard.writeText(url); setCopied(true); setTimeout(() => setCopied(false), 1500); }}>
              {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
            </Button>
          </div>
        </GlassCard>
      </div>

      <GlassCard className="mt-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <Globe className="h-5 w-5 text-accent" />
            <div>
              <div className="font-semibold">Publish to custom domain</div>
              <div className="text-sm text-muted-foreground">Connect your own domain in one click.</div>
            </div>
          </div>
          <Button className="rounded-xl bg-gradient-to-r from-primary to-accent text-primary-foreground">Connect domain</Button>
        </div>
      </GlassCard>
    </Section>
  );
}
