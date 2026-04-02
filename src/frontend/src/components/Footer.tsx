import { Link } from "@tanstack/react-router";
import { Smartphone } from "lucide-react";
import { SiFacebook, SiLinkedin, SiX } from "react-icons/si";

export function Footer() {
  const year = new Date().getFullYear();
  const hostname =
    typeof window !== "undefined" ? window.location.hostname : "";

  return (
    <footer className="w-full" style={{ background: "oklch(0.1 0.04 240)" }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-10">
          {/* Brand */}
          <div className="md:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div
                className="w-8 h-8 rounded-full flex items-center justify-center"
                style={{ background: "oklch(0.62 0.13 195)" }}
              >
                <Smartphone size={16} className="text-white" />
              </div>
              <span className="text-white font-bold text-base">
                Mobio
                <span style={{ color: "oklch(0.62 0.13 195)" }}>Search</span>
              </span>
            </div>
            <p className="text-[oklch(0.55_0.03_240)] text-sm leading-relaxed">
              Helping you track and recover lost or stolen phones using IMEI
              technology.
            </p>
            <div className="flex gap-3 mt-4">
              <a
                href="https://x.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Twitter/X"
                className="text-[oklch(0.55_0.03_240)] hover:text-white transition-colors"
              >
                <SiX size={16} />
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="text-[oklch(0.55_0.03_240)] hover:text-white transition-colors"
              >
                <SiFacebook size={16} />
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="text-[oklch(0.55_0.03_240)] hover:text-white transition-colors"
              >
                <SiLinkedin size={16} />
              </a>
            </div>
          </div>

          {/* Company */}
          <div>
            <h4 className="text-white font-semibold text-sm mb-4">Company</h4>
            <ul className="space-y-2.5">
              {[
                { label: "About Us", to: "/about" },
                { label: "Track Phone", to: "/track" },
                { label: "Report Lost Phone", to: "/report" },
                { label: "Privacy Policy", to: "/about" },
              ].map((item) => (
                <li key={item.label}>
                  <Link
                    to={item.to}
                    className="text-[oklch(0.55_0.03_240)] hover:text-white text-sm transition-colors"
                    data-ocid="footer.link"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="text-white font-semibold text-sm mb-4">Support</h4>
            <ul className="space-y-2.5">
              {["Help Center", "How It Works", "Contact Us", "FAQs"].map(
                (item) => (
                  <li key={item}>
                    <span className="text-[oklch(0.55_0.03_240)] text-sm">
                      {item}
                    </span>
                  </li>
                ),
              )}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-semibold text-sm mb-4">Contact</h4>
            <ul className="space-y-2.5 text-sm text-[oklch(0.55_0.03_240)]">
              <li>support@mobiosearch.com</li>
              <li>+1 (800) 555-IMEI</li>
              <li>Available 24/7</li>
            </ul>
          </div>
        </div>

        <div
          className="border-t pt-6 flex flex-col sm:flex-row items-center justify-between gap-3"
          style={{ borderColor: "oklch(0.2 0.04 240)" }}
        >
          <p className="text-[oklch(0.45_0.02_240)] text-xs">
            © {year} MobioSearch. All rights reserved.
          </p>
          <p className="text-[oklch(0.45_0.02_240)] text-xs">
            Built with ❤️ using{" "}
            <a
              href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(hostname)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition-colors"
            >
              caffeine.ai
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
