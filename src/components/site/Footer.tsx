import { Sparkles, Github, Twitter, Linkedin } from "lucide-react";

export function Footer() {
  return (
    <footer className="mt-24 border-t border-border/60">
      <div className="mx-auto grid max-w-7xl gap-8 px-6 py-12 md:grid-cols-4">
        <div>
          <div className="flex items-center gap-2 font-semibold">
            <div className="grid h-8 w-8 place-items-center rounded-lg bg-gradient-to-br from-primary to-accent text-primary-foreground">
              <Sparkles className="h-4 w-4" />
            </div>
            <span className="text-gradient">PortfolioGenie</span>
          </div>
          <p className="mt-3 text-sm text-muted-foreground">Build a professional portfolio in minutes with AI.</p>
        </div>
        {[
          { title: "Product", items: ["Features", "Templates", "Pricing", "Changelog"] },
          { title: "Resources", items: ["Docs", "Blog", "Showcase", "API"] },
          { title: "Company", items: ["About", "Careers", "Privacy", "Contact"] },
        ].map(col => (
          <div key={col.title}>
            <div className="text-sm font-semibold text-foreground">{col.title}</div>
            <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
              {col.items.map(i => <li key={i} className="hover:text-foreground cursor-pointer transition">{i}</li>)}
            </ul>
          </div>
        ))}
      </div>
      <div className="border-t border-border/60">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-6 py-5 text-xs text-muted-foreground">
          <span>© {new Date().getFullYear()} PortfolioGenie AI. Crafted for developers.</span>
          <div className="flex gap-3">
            <Github className="h-4 w-4 hover:text-foreground cursor-pointer" />
            <Twitter className="h-4 w-4 hover:text-foreground cursor-pointer" />
            <Linkedin className="h-4 w-4 hover:text-foreground cursor-pointer" />
          </div>
        </div>
      </div>
    </footer>
  );
}
