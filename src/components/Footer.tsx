import { Link } from "react-router-dom";
import { Zap, Heart } from "lucide-react";

const Footer = () => {
  return (
    <footer className="border-t border-border bg-card">
      <div className="container mx-auto px-4 py-12">
        <div className="grid gap-8 md:grid-cols-4">
          <div>
            <Link to="/" className="flex items-center gap-2 font-display text-lg font-bold text-foreground">
              <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-gradient-primary">
                <Zap className="h-4 w-4 text-primary-foreground" />
              </div>
              UltraConvert
            </Link>
            <p className="mt-3 text-sm text-muted-foreground">
              Free online file converter with 100+ tools. Convert, compress, and edit files instantly.
            </p>
          </div>

          <div>
            <h4 className="mb-3 font-display text-sm font-semibold text-foreground">Popular Tools</h4>
            <div className="space-y-2">
              {["jpg-to-png", "merge-pdf", "compress-image", "csv-to-json"].map((id) => (
                <Link key={id} to={`/tool/${id}`} className="block text-sm text-muted-foreground hover:text-foreground">
                  {id.split("-").map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(" ")}
                </Link>
              ))}
            </div>
          </div>

          <div>
            <h4 className="mb-3 font-display text-sm font-semibold text-foreground">Categories</h4>
            <div className="space-y-2">
              {["PDF Tools", "Image Tools", "Document Tools", "Developer Tools"].map((cat) => (
                <Link key={cat} to="/tools" className="block text-sm text-muted-foreground hover:text-foreground">
                  {cat}
                </Link>
              ))}
            </div>
          </div>

          <div>
            <h4 className="mb-3 font-display text-sm font-semibold text-foreground">Company</h4>
            <div className="space-y-2">
              <Link to="/about" className="block text-sm text-muted-foreground hover:text-foreground">About</Link>
              <Link to="/contact" className="block text-sm text-muted-foreground hover:text-foreground">Contact</Link>
              <Link to="/privacy" className="block text-sm text-muted-foreground hover:text-foreground">Privacy Policy</Link>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-border pt-6 sm:flex-row">
          <p className="text-xs text-muted-foreground">
            © {new Date().getFullYear()} UltraConvert. All rights reserved.
          </p>
          <p className="flex items-center gap-1 text-xs text-muted-foreground">
            Made with <Heart className="h-3 w-3 text-destructive" /> for the web
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
