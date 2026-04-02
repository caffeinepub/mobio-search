import { useNavigate } from "@tanstack/react-router";
import {
  AlertTriangle,
  Bell,
  CheckCircle,
  Globe,
  Lock,
  MapPin,
  Search,
  Shield,
  Zap,
} from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { BrandDropdown } from "../components/BrandDropdown";

const HOW_IT_WORKS = [
  {
    icon: <Search size={22} />,
    title: "Enter IMEI",
    desc: "Input your phone's 15-digit IMEI number into the search field.",
  },
  {
    icon: <Globe size={22} />,
    title: "Search Database",
    desc: "We check our global database of reported and tracked phones.",
  },
  {
    icon: <MapPin size={22} />,
    title: "Get Results",
    desc: "Receive status information and report details instantly.",
  },
];

const FEATURES = [
  {
    icon: <Shield size={20} />,
    title: "Secure & Private",
    desc: "Your data is encrypted and protected at all times.",
  },
  {
    icon: <Zap size={20} />,
    title: "Instant Results",
    desc: "Get phone status in seconds with our fast database.",
  },
  {
    icon: <Bell size={20} />,
    title: "Lost Phone Alerts",
    desc: "Register and monitor lost or stolen devices.",
  },
  {
    icon: <Lock size={20} />,
    title: "Decentralized",
    desc: "Powered by Internet Computer for tamper-proof records.",
  },
];

export function Home() {
  const [imei, setImei] = useState("");
  const [brand, setBrand] = useState("");
  const navigate = useNavigate();

  function handleTrack(e: React.FormEvent) {
    e.preventDefault();
    if (imei.length === 15) {
      navigate({ to: "/track", search: { imei, brand } });
    }
  }

  const imeiValid = imei.length === 15 && /^\d{15}$/.test(imei);

  return (
    <main className="min-h-screen hero-bg" data-ocid="home.page">
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
            {/* Left Column */}
            <div>
              <motion.div
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
              >
                <div
                  className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-semibold mb-6"
                  style={{
                    background: "oklch(0.62 0.13 195 / 0.15)",
                    color: "oklch(0.75 0.1 195)",
                    border: "1px solid oklch(0.62 0.13 195 / 0.3)",
                  }}
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-[oklch(0.7_0.22_145)] animate-pulse" />
                  Global IMEI Tracking System
                </div>

                <h1 className="text-4xl sm:text-5xl lg:text-[52px] font-bold text-white leading-tight mb-4">
                  Track Your{" "}
                  <span style={{ color: "oklch(0.62 0.13 195)" }}>
                    Switched Off
                  </span>
                  <br />
                  Phone Instantly
                </h1>

                <p className="text-[oklch(0.65_0.03_240)] text-lg leading-relaxed mb-8 max-w-lg">
                  Enter your phone's IMEI number to check its status, report it
                  lost or stolen, and access our global database of registered
                  devices.
                </p>
              </motion.div>

              {/* Search Form */}
              <motion.form
                onSubmit={handleTrack}
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.15 }}
                className="space-y-3"
                data-ocid="home.search.panel"
              >
                <div className="flex flex-col sm:flex-row gap-3">
                  <div className="flex-1 relative">
                    <Search
                      size={16}
                      className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400"
                    />
                    <input
                      type="text"
                      value={imei}
                      onChange={(e) =>
                        setImei(e.target.value.replace(/\D/g, "").slice(0, 15))
                      }
                      placeholder="Enter 15-Digit IMEI Number"
                      maxLength={15}
                      className="w-full pl-10 pr-4 py-3 rounded-xl border bg-white text-sm text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 transition-shadow"
                      style={{
                        borderColor:
                          imei.length > 0 && !imeiValid
                            ? "oklch(0.58 0.22 25)"
                            : "oklch(0.88 0.02 240)",
                      }}
                      data-ocid="home.search_input"
                    />
                    {imei.length > 0 && (
                      <span className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-gray-400">
                        {imei.length}/15
                      </span>
                    )}
                  </div>
                  <BrandDropdown
                    value={brand}
                    onChange={setBrand}
                    className="sm:w-52"
                    data-ocid="home.brand.select"
                  />
                </div>
                <button
                  type="submit"
                  disabled={!imeiValid}
                  data-ocid="home.search.primary_button"
                  className="w-full sm:w-auto px-8 py-3 rounded-xl text-sm font-semibold text-white transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                  style={{ background: "oklch(0.62 0.13 195)" }}
                >
                  TRACK NOW
                </button>
                {imei.length > 0 && !imeiValid && (
                  <p
                    className="text-xs text-[oklch(0.65_0.2_30)]"
                    data-ocid="home.imei.error_state"
                  >
                    IMEI must be exactly 15 digits
                  </p>
                )}
              </motion.form>

              {/* Quick stats */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.4 }}
                className="flex flex-wrap gap-6 mt-8"
              >
                {[
                  { label: "Devices Tracked", value: "2.4M+" },
                  { label: "Reports Filed", value: "180K+" },
                  { label: "Countries Covered", value: "50+" },
                ].map((stat) => (
                  <div key={stat.label}>
                    <div className="text-2xl font-bold text-white">
                      {stat.value}
                    </div>
                    <div className="text-xs text-[oklch(0.55_0.03_240)]">
                      {stat.label}
                    </div>
                  </div>
                ))}
              </motion.div>
            </div>

            {/* Right Column */}
            <div className="space-y-6">
              {/* Sample Tracking Result Card */}
              <motion.div
                initial={{ opacity: 0, x: 24 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="card-white p-6"
              >
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-sm font-bold text-[oklch(0.15_0.025_240)] uppercase tracking-wide">
                    Tracking Results
                  </h3>
                  <span className="status-pill-offline px-2.5 py-0.5 rounded-full text-xs font-semibold">
                    SWITCHED OFF
                  </span>
                </div>

                <div
                  className="flex items-center gap-3 p-3 rounded-lg mb-4"
                  style={{ background: "oklch(0.96 0.01 240)" }}
                >
                  <div
                    className="w-9 h-9 rounded-lg flex items-center justify-center"
                    style={{ background: "oklch(0.62 0.13 195 / 0.1)" }}
                  >
                    <Search
                      size={16}
                      style={{ color: "oklch(0.62 0.13 195)" }}
                    />
                  </div>
                  <div>
                    <div className="text-xs text-[oklch(0.55_0.03_240)]">
                      IMEI Number
                    </div>
                    <div className="text-sm font-semibold text-[oklch(0.15_0.025_240)]">
                      358 432 104 821 654
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3 text-sm">
                  {[
                    { label: "Brand", value: "Samsung Galaxy" },
                    { label: "Status", value: "Lost", highlight: true },
                    { label: "Last Seen", value: "Unknown" },
                    { label: "Network", value: "No Signal" },
                  ].map((row) => (
                    <div
                      key={row.label}
                      className="p-2.5 rounded-lg"
                      style={{ background: "oklch(0.97 0.005 240)" }}
                    >
                      <div className="text-[10px] uppercase tracking-wide text-[oklch(0.55_0.03_240)] mb-0.5">
                        {row.label}
                      </div>
                      <div
                        className={`text-xs font-semibold ${
                          row.highlight
                            ? "text-[oklch(0.58_0.22_25)]"
                            : "text-[oklch(0.2_0.025_240)]"
                        }`}
                      >
                        {row.value}
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>

              {/* How it works */}
              <motion.div
                initial={{ opacity: 0, x: 24 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
              >
                <h3 className="text-white font-semibold text-base mb-4">
                  How It Works
                </h3>
                <div className="grid grid-cols-3 gap-3">
                  {HOW_IT_WORKS.map((step, i) => (
                    <div
                      key={step.title}
                      className="p-3 rounded-xl text-center"
                      style={{ background: "oklch(0.17 0.045 240)" }}
                    >
                      <div
                        className="w-9 h-9 rounded-lg mx-auto mb-2 flex items-center justify-center"
                        style={{
                          background: "oklch(0.62 0.13 195 / 0.2)",
                          color: "oklch(0.75 0.1 195)",
                        }}
                      >
                        {step.icon}
                      </div>
                      <div className="text-white text-xs font-semibold mb-1">
                        <span className="text-[oklch(0.62_0.13_195)] mr-1">
                          {i + 1}.
                        </span>
                        {step.title}
                      </div>
                      <div className="text-[oklch(0.55_0.03_240)] text-[10px] leading-tight">
                        {step.desc}
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16" style={{ background: "oklch(0.13 0.04 240)" }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-bold text-white mb-3">
              Why Choose Mobio Search?
            </h2>
            <p className="text-[oklch(0.6_0.03_240)] max-w-xl mx-auto">
              The most reliable IMEI tracking platform powered by decentralized
              technology.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {FEATURES.map((feature, i) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="p-5 rounded-2xl"
                style={{ background: "oklch(0.16 0.045 240)" }}
              >
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center mb-3"
                  style={{
                    background: "oklch(0.62 0.13 195 / 0.15)",
                    color: "oklch(0.72 0.12 195)",
                  }}
                >
                  {feature.icon}
                </div>
                <h3 className="text-white font-semibold text-sm mb-2">
                  {feature.title}
                </h3>
                <p className="text-[oklch(0.55_0.03_240)] text-xs leading-relaxed">
                  {feature.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div
            className="rounded-2xl p-8 md:p-12 flex flex-col md:flex-row items-center justify-between gap-6"
            style={{
              background:
                "linear-gradient(135deg, oklch(0.45 0.14 195) 0%, oklch(0.3 0.12 220) 100%)",
            }}
          >
            <div>
              <h2 className="text-2xl md:text-3xl font-bold text-white mb-2">
                Lost your phone? Act now.
              </h2>
              <p className="text-white/80 text-sm">
                Register your IMEI immediately to increase recovery chances.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => navigate({ to: "/report" })}
                data-ocid="home.report.primary_button"
                className="px-6 py-3 rounded-xl bg-white font-semibold text-sm transition-opacity hover:opacity-90"
                style={{ color: "oklch(0.3 0.12 220)" }}
              >
                Report Lost Phone
              </button>
              <button
                type="button"
                onClick={() =>
                  navigate({ to: "/track", search: { imei: "", brand: "" } })
                }
                data-ocid="home.track.secondary_button"
                className="px-6 py-3 rounded-xl border border-white/60 text-white font-semibold text-sm hover:bg-white/10 transition-colors"
              >
                Track IMEI
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Verified status row */}
      <section
        className="py-10 border-t"
        style={{
          borderColor: "oklch(0.2 0.04 240)",
          background: "oklch(0.11 0.04 240)",
        }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap justify-center gap-8 text-center">
            {[
              {
                icon: <CheckCircle size={18} />,
                label: "Verified Reports",
                color: "oklch(0.7 0.22 145)",
              },
              {
                icon: <Shield size={18} />,
                label: "Secure Platform",
                color: "oklch(0.62 0.13 195)",
              },
              {
                icon: <AlertTriangle size={18} />,
                label: "Stolen Detection",
                color: "oklch(0.65 0.2 30)",
              },
              {
                icon: <Globe size={18} />,
                label: "Global Coverage",
                color: "oklch(0.62 0.13 195)",
              },
            ].map((item) => (
              <div
                key={item.label}
                className="flex items-center gap-2"
                style={{ color: item.color }}
              >
                {item.icon}
                <span className="text-sm font-medium text-[oklch(0.75_0.03_240)]">
                  {item.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
