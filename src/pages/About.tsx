import { Zap, Users, Lock, Globe } from "lucide-react";

const About = () => {
  return (
    <div className="container mx-auto max-w-3xl px-4 py-16">
      <h1 className="font-display text-3xl font-bold text-foreground">About UltraConvert</h1>
      <p className="mt-4 text-muted-foreground leading-relaxed">
        UltraConvert is a free, privacy-focused online file converter with 100+ tools for converting, 
        compressing, and editing files. All processing happens directly in your browser — your files 
        never leave your device.
      </p>

      <div className="mt-12 grid gap-6 sm:grid-cols-2">
        {[
          { icon: Zap, title: "Fast Processing", desc: "Client-side conversion means no upload delays" },
          { icon: Lock, title: "Privacy First", desc: "Files are processed locally, never uploaded to servers" },
          { icon: Users, title: "Free Forever", desc: "No accounts, no limits, no hidden fees" },
          { icon: Globe, title: "Works Offline", desc: "Most tools work without an internet connection" },
        ].map(({ icon: Icon, title, desc }) => (
          <div key={title} className="rounded-xl border border-border bg-card p-6 shadow-card">
            <Icon className="h-6 w-6 text-primary" />
            <h3 className="mt-3 font-display text-base font-semibold text-foreground">{title}</h3>
            <p className="mt-2 text-sm text-muted-foreground">{desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default About;
