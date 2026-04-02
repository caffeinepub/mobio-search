import { Skeleton } from "@/components/ui/skeleton";
import { useSearch } from "@tanstack/react-router";
import {
  AlertCircle,
  Calendar,
  Info,
  MapPin,
  Search,
  Signal,
  Smartphone,
  User,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { BrandDropdown } from "../components/BrandDropdown";
import {
  PhoneStatus,
  formatDate,
  getStatusClass,
  getStatusLabel,
  useSearchByIMEI,
} from "../hooks/useQueries";

export function TrackPhone() {
  const params = useSearch({ from: "/track" }) as {
    imei?: string;
    brand?: string;
  };
  const [imei, setImei] = useState(params.imei ?? "");
  const [brand, setBrand] = useState(params.brand ?? "");
  const [submitted, setSubmitted] = useState(!!params.imei);
  const [queryImei, setQueryImei] = useState(params.imei ?? "");

  const imeiValid = /^\d{15}$/.test(imei);

  const { data: report, isLoading } = useSearchByIMEI(queryImei, submitted);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (imeiValid) {
      setQueryImei(imei);
      setSubmitted(true);
    }
  }

  return (
    <main className="min-h-screen hero-bg py-12" data-ocid="track.page">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8 text-center"
        >
          <h1 className="text-3xl sm:text-4xl font-bold text-white mb-3">
            Track a Phone
          </h1>
          <p className="text-[oklch(0.6_0.03_240)]">
            Enter a 15-digit IMEI number to check its status and history.
          </p>
        </motion.div>

        {/* Search Form */}
        <motion.form
          onSubmit={handleSubmit}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="card-white p-6 mb-8"
          data-ocid="track.search.panel"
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
                className="w-full pl-10 pr-12 py-3 rounded-xl border border-[oklch(0.88_0.02_240)] text-sm text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[oklch(0.62_0.13_195_/_0.4)] transition-shadow"
                data-ocid="track.search_input"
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
              data-ocid="track.brand.select"
            />
            <button
              type="submit"
              disabled={!imeiValid}
              data-ocid="track.search.primary_button"
              className="px-6 py-3 rounded-xl text-sm font-semibold text-white transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
              style={{ background: "oklch(0.62 0.13 195)" }}
            >
              <Search size={15} />
              TRACK NOW
            </button>
          </div>
          {imei.length > 0 && !imeiValid && (
            <p
              className="mt-2 text-xs text-[oklch(0.65_0.2_30)]"
              data-ocid="track.imei.error_state"
            >
              IMEI must be exactly 15 numeric digits
            </p>
          )}
        </motion.form>

        {/* Results */}
        <AnimatePresence mode="wait">
          {isLoading && submitted && (
            <motion.div
              key="loading"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="card-white p-6 space-y-4"
              data-ocid="track.loading_state"
            >
              <Skeleton className="h-5 w-48" />
              <Skeleton className="h-20 w-full" />
              <div className="grid grid-cols-2 gap-3">
                <Skeleton className="h-16" />
                <Skeleton className="h-16" />
                <Skeleton className="h-16" />
                <Skeleton className="h-16" />
              </div>
            </motion.div>
          )}

          {!isLoading && submitted && report && (
            <motion.div
              key="result"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="card-white p-6"
              data-ocid="track.result.card"
            >
              {/* Header */}
              <div className="flex items-center justify-between mb-5">
                <h2 className="text-sm font-bold text-[oklch(0.15_0.025_240)] uppercase tracking-wide">
                  Tracking Results
                </h2>
                <div className="flex items-center gap-2">
                  <span className="px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wide status-pill-offline">
                    SWITCHED OFF
                  </span>
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wide ${getStatusClass(report.status)}`}
                  >
                    {getStatusLabel(report.status)}
                  </span>
                </div>
              </div>

              {/* IMEI Display */}
              <div
                className="flex items-center gap-3 p-4 rounded-xl mb-5"
                style={{ background: "oklch(0.96 0.01 240)" }}
              >
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                  style={{ background: "oklch(0.62 0.13 195 / 0.12)" }}
                >
                  <Smartphone
                    size={18}
                    style={{ color: "oklch(0.62 0.13 195)" }}
                  />
                </div>
                <div>
                  <div className="text-xs text-[oklch(0.55_0.03_240)] mb-0.5">
                    IMEI Number
                  </div>
                  <div className="font-semibold text-[oklch(0.15_0.025_240)] font-mono text-sm tracking-wider">
                    {report.imei}
                  </div>
                </div>
              </div>

              {/* Details Grid */}
              <div className="grid grid-cols-2 md:grid-cols-3 gap-3 mb-5">
                {[
                  {
                    icon: <Smartphone size={15} />,
                    label: "Brand",
                    value: report.brand,
                  },
                  {
                    icon: <Signal size={15} />,
                    label: "Network Status",
                    value: "No Signal",
                    highlight: "offline",
                  },
                  {
                    icon: <MapPin size={15} />,
                    label: "Last Location",
                    value: "Unknown",
                  },
                  {
                    icon: <Calendar size={15} />,
                    label: "Date Reported",
                    value: formatDate(report.dateReported),
                  },
                  {
                    icon: <User size={15} />,
                    label: "Reported By",
                    value: report.contactName,
                  },
                  {
                    icon: <AlertCircle size={15} />,
                    label: "Status",
                    value: getStatusLabel(report.status),
                    highlight: report.status,
                  },
                ].map((item) => (
                  <div
                    key={item.label}
                    className="p-3 rounded-xl"
                    style={{ background: "oklch(0.97 0.005 240)" }}
                  >
                    <div className="flex items-center gap-1.5 mb-1 text-[oklch(0.55_0.03_240)]">
                      {item.icon}
                      <span className="text-[10px] uppercase tracking-wide">
                        {item.label}
                      </span>
                    </div>
                    <div
                      className={`text-sm font-semibold truncate ${
                        item.highlight === "offline"
                          ? "text-[oklch(0.65_0.2_30)]"
                          : item.highlight === PhoneStatus.stolen
                            ? "text-[oklch(0.58_0.22_25)]"
                            : item.highlight === PhoneStatus.lost
                              ? "text-[oklch(0.65_0.2_30)]"
                              : item.highlight === PhoneStatus.found ||
                                  item.highlight === PhoneStatus.recovered
                                ? "text-[oklch(0.55_0.18_145)]"
                                : "text-[oklch(0.2_0.025_240)]"
                      }`}
                    >
                      {item.value}
                    </div>
                  </div>
                ))}
              </div>

              {/* Details */}
              {report.details && (
                <div
                  className="p-4 rounded-xl"
                  style={{ background: "oklch(0.97 0.005 240)" }}
                >
                  <div className="text-xs uppercase tracking-wide text-[oklch(0.55_0.03_240)] mb-2">
                    Additional Details
                  </div>
                  <p className="text-sm text-[oklch(0.25_0.025_240)] leading-relaxed">
                    {report.details}
                  </p>
                </div>
              )}

              {/* Map Placeholder */}
              <div
                className="mt-5 rounded-xl overflow-hidden flex items-center justify-center h-40"
                style={{ background: "oklch(0.18 0.04 240)" }}
              >
                <div className="text-center">
                  <MapPin
                    size={28}
                    style={{ color: "oklch(0.62 0.13 195 / 0.5)" }}
                    className="mx-auto mb-2"
                  />
                  <p className="text-[oklch(0.5_0.03_240)] text-sm">
                    Location data unavailable
                  </p>
                  <p className="text-[oklch(0.4_0.03_240)] text-xs mt-1">
                    Phone is switched off — last signal unknown
                  </p>
                </div>
              </div>
            </motion.div>
          )}

          {!isLoading && submitted && !report && (
            <motion.div
              key="not-found"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="card-white p-8 text-center"
              data-ocid="track.not_found.card"
            >
              <div
                className="w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4"
                style={{ background: "oklch(0.65 0.2 30 / 0.12)" }}
              >
                <Info size={28} style={{ color: "oklch(0.65 0.2 30)" }} />
              </div>
              <h3 className="text-lg font-bold text-[oklch(0.15_0.025_240)] mb-2">
                IMEI Not Found
              </h3>
              <p className="text-[oklch(0.55_0.03_240)] text-sm mb-4">
                This IMEI (
                <span className="font-mono font-semibold">{queryImei}</span>)
                has not been reported in our database.
              </p>
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold status-pill-offline mb-6">
                <span className="w-2 h-2 rounded-full bg-orange-400" />
                Device Status: SWITCHED OFF
              </div>
              <p className="text-xs text-[oklch(0.6_0.03_240)] mb-5">
                If this is your lost phone, please register it in our database
                to help with recovery.
              </p>
              <a
                href="/report"
                className="inline-block px-6 py-3 rounded-xl text-sm font-semibold text-white transition-opacity hover:opacity-90"
                style={{ background: "oklch(0.62 0.13 195)" }}
                data-ocid="track.report.primary_button"
              >
                Report This Phone
              </a>
            </motion.div>
          )}

          {!submitted && (
            <motion.div
              key="empty"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="text-center py-16"
              data-ocid="track.empty_state"
            >
              <div
                className="w-20 h-20 rounded-2xl flex items-center justify-center mx-auto mb-5"
                style={{ background: "oklch(0.62 0.13 195 / 0.1)" }}
              >
                <Search
                  size={36}
                  style={{ color: "oklch(0.62 0.13 195 / 0.5)" }}
                />
              </div>
              <h3 className="text-xl font-semibold text-white mb-2">
                Enter an IMEI to Begin
              </h3>
              <p className="text-[oklch(0.55_0.03_240)] text-sm">
                Type a 15-digit IMEI number above and click TRACK NOW.
              </p>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Help Text */}
        <div
          className="mt-6 p-4 rounded-xl flex gap-3"
          style={{
            background: "oklch(0.62 0.13 195 / 0.1)",
            border: "1px solid oklch(0.62 0.13 195 / 0.2)",
          }}
        >
          <Info
            size={16}
            className="flex-shrink-0 mt-0.5"
            style={{ color: "oklch(0.72 0.1 195)" }}
          />
          <p className="text-xs text-[oklch(0.72_0.1_195)] leading-relaxed">
            <strong>How to find your IMEI:</strong> Dial{" "}
            <span className="font-mono">*#06#</span> on your phone, check the
            back of your device, or find it in Settings &gt; About Phone &gt;
            Status.
          </p>
        </div>
      </div>
    </main>
  );
}
