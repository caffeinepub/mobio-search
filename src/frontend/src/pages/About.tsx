import {
  Award,
  CheckCircle,
  Globe,
  Lock,
  Shield,
  Users,
  Zap,
} from "lucide-react";
import { motion } from "motion/react";

const TEAM = [
  { name: "Sarah Chen", role: "CEO & Co-Founder", initials: "SC" },
  { name: "James Okoye", role: "CTO & Co-Founder", initials: "JO" },
  { name: "Priya Sharma", role: "Head of Product", initials: "PS" },
  { name: "Marcus Webb", role: "Lead Engineer", initials: "MW" },
];

const VALUES = [
  {
    icon: <Shield size={22} />,
    title: "Security First",
    desc: "Every piece of data is encrypted and stored on the Internet Computer — tamper-proof by design.",
  },
  {
    icon: <Globe size={22} />,
    title: "Global Reach",
    desc: "Our database covers 50+ countries and integrates with mobile carriers to maximize recovery chances.",
  },
  {
    icon: <Lock size={22} />,
    title: "Privacy Protected",
    desc: "We collect only what's necessary. Your personal data is never sold or shared with third parties.",
  },
  {
    icon: <Zap size={22} />,
    title: "Speed & Reliability",
    desc: "Sub-second query responses powered by Internet Computer's distributed infrastructure.",
  },
];

const STATS = [
  { value: "2.4M+", label: "Devices Tracked" },
  { value: "180K+", label: "Reports Filed" },
  { value: "50+", label: "Countries" },
  { value: "99.9%", label: "Uptime" },
];

export function About() {
  return (
    <main className="min-h-screen hero-bg" data-ocid="about.page">
      {/* Hero */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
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
              <Award size={12} />
              Trusted IMEI Tracking Since 2021
            </div>
            <h1 className="text-4xl sm:text-5xl font-bold text-white mb-5">
              About{" "}
              <span style={{ color: "oklch(0.62 0.13 195)" }}>
                Mobio Search
              </span>
            </h1>
            <p className="text-[oklch(0.65_0.03_240)] text-lg max-w-2xl mx-auto leading-relaxed">
              We're on a mission to make phone tracking and recovery accessible
              to everyone — using the power of decentralized technology to build
              a safer, more connected world.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-12" style={{ background: "oklch(0.13 0.04 240)" }}>
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {STATS.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="text-center p-6 rounded-2xl"
                style={{ background: "oklch(0.16 0.045 240)" }}
              >
                <div className="text-3xl font-bold text-white mb-1">
                  {stat.value}
                </div>
                <div className="text-sm text-[oklch(0.55_0.03_240)]">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission */}
      <section className="py-16">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
            <motion.div
              initial={{ opacity: 0, x: -24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl font-bold text-white mb-4">
                Our Mission
              </h2>
              <p className="text-[oklch(0.62_0.03_240)] leading-relaxed mb-4">
                Losing a phone is more than just losing a device — it means
                losing access to contacts, memories, and sensitive personal
                information. Mobio Search was built to give people a powerful
                tool to report, track, and recover their devices.
              </p>
              <p className="text-[oklch(0.62_0.03_240)] leading-relaxed mb-6">
                We leverage the Internet Computer blockchain to ensure that
                every report is immutable, transparent, and accessible to the
                right parties — including law enforcement, insurance companies,
                and network operators worldwide.
              </p>
              <ul className="space-y-3">
                {[
                  "Decentralized and tamper-proof records",
                  "Real-time database accessible globally",
                  "No single point of failure or censorship",
                  "Open and transparent reporting system",
                ].map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-2.5 text-sm text-[oklch(0.72_0.03_240)]"
                  >
                    <CheckCircle
                      size={15}
                      style={{ color: "oklch(0.62 0.13 195)", flexShrink: 0 }}
                    />
                    {item}
                  </li>
                ))}
              </ul>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="grid grid-cols-2 gap-4"
            >
              {VALUES.map((value) => (
                <div
                  key={value.title}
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
                    {value.icon}
                  </div>
                  <h3 className="text-white font-semibold text-sm mb-2">
                    {value.title}
                  </h3>
                  <p className="text-[oklch(0.55_0.03_240)] text-xs leading-relaxed">
                    {value.desc}
                  </p>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-16" style={{ background: "oklch(0.13 0.04 240)" }}>
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-bold text-white mb-3">
              Meet the Team
            </h2>
            <p className="text-[oklch(0.6_0.03_240)]">
              Passionate engineers and designers building the future of phone
              security.
            </p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
            {TEAM.map((member, i) => (
              <motion.div
                key={member.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="p-5 rounded-2xl text-center"
                style={{ background: "oklch(0.16 0.045 240)" }}
              >
                <div
                  className="w-14 h-14 rounded-2xl flex items-center justify-center mx-auto mb-3 text-lg font-bold text-white"
                  style={{ background: "oklch(0.62 0.13 195 / 0.3)" }}
                >
                  {member.initials}
                </div>
                <div className="text-white text-sm font-semibold mb-1">
                  {member.name}
                </div>
                <div className="text-[oklch(0.55_0.03_240)] text-xs">
                  {member.role}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ICP section */}
      <section className="py-16">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <div
              className="w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-5"
              style={{ background: "oklch(0.62 0.13 195 / 0.15)" }}
            >
              <Users size={28} style={{ color: "oklch(0.72 0.12 195)" }} />
            </div>
            <h2 className="text-3xl font-bold text-white mb-4">
              Powered by Internet Computer
            </h2>
            <p className="text-[oklch(0.62_0.03_240)] leading-relaxed mb-6">
              Mobio Search runs entirely on the Internet Computer Protocol (ICP)
              — a decentralized cloud that hosts our backend smart contracts.
              This means no central server to be taken down, no data breaches
              from traditional databases, and 100% transparent reporting.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <a
                href="https://internetcomputer.org"
                target="_blank"
                rel="noopener noreferrer"
                className="px-5 py-2.5 rounded-xl text-sm font-semibold text-white border transition-colors hover:bg-white/10"
                style={{ borderColor: "oklch(0.62 0.13 195 / 0.4)" }}
                data-ocid="about.icp.link"
              >
                Learn about ICP →
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </main>
  );
}
