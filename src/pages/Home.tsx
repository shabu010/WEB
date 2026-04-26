import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, Zap, Shield, Clock, Globe } from "lucide-react";
import ToolCard from "@/components/ToolCard";
import { tools, categories, categoryInfo, getToolsByCategory } from "@/data/tools";

const Home = () => {
  const popularToolIds = [
    "jpg-to-png", "merge-pdf", "compress-image", "csv-to-json",
    "json-formatter", "qr-code-generator", "resize-image", "pdf-to-text",
  ];
  const popularTools = popularToolIds.map(id => tools.find(t => t.id === id)!).filter(Boolean);

  const features = [
    { icon: Zap, title: "Lightning Fast", description: "Client-side processing means instant conversions with no upload wait times" },
    { icon: Shield, title: "100% Private", description: "Files never leave your browser. All processing happens locally on your device" },
    { icon: Clock, title: "Always Free", description: "No limits, no signups, no watermarks. Convert as many files as you need" },
    { icon: Globe, title: "Works Everywhere", description: "Fully responsive design works on desktop, tablet, and mobile browsers" },
  ];

  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-hero px-4 py-24 text-center">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(255,255,255,0.1),transparent_60%)]" />
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="relative z-10 mx-auto max-w-3xl"
        >
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-primary-foreground/20 bg-primary-foreground/10 px-4 py-1.5 text-sm text-primary-foreground">
            <Zap className="h-3.5 w-3.5" />
            100+ Free Online Tools
          </div>
          <h1 className="font-display text-4xl font-bold tracking-tight text-primary-foreground sm:text-5xl lg:text-6xl">
            Convert Any File,{" "}
            <span className="opacity-80">Instantly</span>
          </h1>
          <p className="mx-auto mt-5 max-w-xl text-lg text-primary-foreground/80">
            The ultimate free file converter. PDF, images, documents, videos, and more — all processed securely in your browser.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link
              to="/tools"
              className="inline-flex items-center gap-2 rounded-xl bg-primary-foreground px-6 py-3 text-sm font-semibold text-primary shadow-elevated transition-all hover:scale-105"
            >
              Browse All Tools
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </motion.div>
      </section>

      {/* Features */}
      <section className="container mx-auto px-4 py-20">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((feat, i) => (
            <motion.div
              key={feat.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="rounded-xl border border-border bg-card p-6 shadow-card"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                <feat.icon className="h-5 w-5 text-primary" />
              </div>
              <h3 className="mt-4 font-display text-base font-semibold text-foreground">{feat.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{feat.description}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Popular Tools */}
      <section className="container mx-auto px-4 pb-20">
        <div className="mb-8 text-center">
          <h2 className="font-display text-2xl font-bold text-foreground sm:text-3xl">Popular Tools</h2>
          <p className="mt-2 text-muted-foreground">Most used conversion tools</p>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {popularTools.map((tool) => (
            <ToolCard key={tool.id} tool={tool} />
          ))}
        </div>
      </section>

      {/* Categories */}
      <section className="container mx-auto px-4 pb-20">
        <div className="mb-8 text-center">
          <h2 className="font-display text-2xl font-bold text-foreground sm:text-3xl">All Categories</h2>
          <p className="mt-2 text-muted-foreground">100+ tools organized by type</p>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((cat) => {
            const info = categoryInfo[cat];
            const catTools = getToolsByCategory(cat);
            return (
              <Link
                key={cat}
                to={`/tools?category=${cat}`}
                className="group flex items-center gap-4 rounded-xl border border-border bg-card p-5 shadow-card transition-all hover:shadow-card-hover"
              >
                <div
                  className="flex h-12 w-12 items-center justify-center rounded-xl"
                  style={{ backgroundColor: `hsl(var(${info.colorVar}) / 0.12)` }}
                >
                  <span
                    className="font-display text-lg font-bold"
                    style={{ color: `hsl(var(${info.colorVar}))` }}
                  >
                    {catTools.length}
                  </span>
                </div>
                <div>
                  <h3 className="font-display text-sm font-semibold text-foreground">{info.label}</h3>
                  <p className="text-xs text-muted-foreground">{info.description}</p>
                </div>
                <ArrowRight className="ml-auto h-4 w-4 text-muted-foreground transition-transform group-hover:translate-x-1" />
              </Link>
            );
          })}
        </div>
      </section>
    </div>
  );
};

export default Home;
