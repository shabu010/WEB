import { useState } from "react";
import { Mail, MessageSquare, Send } from "lucide-react";

const Contact = () => {
  const [sent, setSent] = useState(false);

  return (
    <div className="container mx-auto max-w-2xl px-4 py-16">
      <h1 className="font-display text-3xl font-bold text-foreground">Contact Us</h1>
      <p className="mt-3 text-muted-foreground">Have questions or feedback? We'd love to hear from you.</p>

      <div className="mt-8 flex gap-4">
        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
          <Mail className="h-5 w-5 text-primary" />
        </div>
        <div>
          <h3 className="font-display text-sm font-semibold text-foreground">Email</h3>
          <p className="text-sm text-muted-foreground">support@ultraconvert.tools</p>
        </div>
      </div>

      {!sent ? (
        <form
          onSubmit={(e) => { e.preventDefault(); setSent(true); }}
          className="mt-8 space-y-4"
        >
          <div>
            <label className="mb-1 block text-sm font-medium text-foreground">Name</label>
            <input required className="w-full rounded-xl border border-border bg-card px-4 py-2.5 text-sm focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20" />
          </div>
          <div>
            <label className="mb-1 block text-sm font-medium text-foreground">Email</label>
            <input type="email" required className="w-full rounded-xl border border-border bg-card px-4 py-2.5 text-sm focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20" />
          </div>
          <div>
            <label className="mb-1 block text-sm font-medium text-foreground">Message</label>
            <textarea required rows={5} className="w-full rounded-xl border border-border bg-card px-4 py-2.5 text-sm focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20" />
          </div>
          <button type="submit" className="inline-flex items-center gap-2 rounded-xl bg-gradient-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-all hover:scale-105">
            <Send className="h-4 w-4" />
            Send Message
          </button>
        </form>
      ) : (
        <div className="mt-8 flex items-center gap-3 rounded-xl border border-accent/30 bg-accent/5 p-6">
          <MessageSquare className="h-6 w-6 text-accent" />
          <div>
            <h3 className="font-display font-semibold text-foreground">Message Sent!</h3>
            <p className="text-sm text-muted-foreground">Thank you for reaching out. We'll get back to you soon.</p>
          </div>
        </div>
      )}
    </div>
  );
};

export default Contact;
