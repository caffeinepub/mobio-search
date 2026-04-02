import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { AlertTriangle, CheckCircle, Info, Loader2 } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { BrandDropdown } from "../components/BrandDropdown";
import { PhoneStatus, useReportPhone } from "../hooks/useQueries";

interface FormState {
  imei: string;
  brand: string;
  contactName: string;
  contactEmail: string;
  details: string;
  status: PhoneStatus;
}

const INITIAL_FORM: FormState = {
  imei: "",
  brand: "",
  contactName: "",
  contactEmail: "",
  details: "",
  status: PhoneStatus.lost,
};

function validateIMEI(imei: string): string | null {
  if (imei.length === 0) return "IMEI is required";
  if (!/^\d{15}$/.test(imei)) return "IMEI must be exactly 15 numeric digits";
  return null;
}

function validateEmail(email: string): string | null {
  if (email.length === 0) return "Email is required";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
    return "Enter a valid email address";
  return null;
}

export function ReportLost() {
  const [form, setForm] = useState<FormState>(INITIAL_FORM);
  const [errors, setErrors] = useState<
    Partial<Record<keyof FormState, string>>
  >({});
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);
  const [submittedImei, setSubmittedImei] = useState("");

  const { mutateAsync, isPending } = useReportPhone();

  function updateField<K extends keyof FormState>(key: K, value: FormState[K]) {
    setForm((prev) => ({ ...prev, [key]: value }));
    if (errors[key]) setErrors((prev) => ({ ...prev, [key]: undefined }));
    setSubmitError(null);
  }

  function validate(): boolean {
    const newErrors: Partial<Record<keyof FormState, string>> = {};
    const imeiErr = validateIMEI(form.imei);
    if (imeiErr) newErrors.imei = imeiErr;
    if (!form.brand) newErrors.brand = "Please select a phone brand";
    if (!form.contactName.trim())
      newErrors.contactName = "Contact name is required";
    const emailErr = validateEmail(form.contactEmail);
    if (emailErr) newErrors.contactEmail = emailErr;
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!validate()) return;
    setSubmitError(null);
    try {
      await mutateAsync({
        imei: form.imei,
        brand: form.brand,
        contactName: form.contactName,
        contactEmail: form.contactEmail,
        details: form.details,
        status: form.status,
      });
      setSubmittedImei(form.imei);
      setSuccess(true);
      setForm(INITIAL_FORM);
    } catch (err) {
      const msg =
        err instanceof Error ? err.message : "Failed to submit report";
      if (
        msg.toLowerCase().includes("already") ||
        msg.toLowerCase().includes("exist")
      ) {
        setSubmitError(
          "This IMEI has already been reported. Please check our database or contact support.",
        );
      } else {
        setSubmitError(msg);
      }
    }
  }

  if (success) {
    return (
      <main
        className="min-h-screen hero-bg py-12 flex items-center justify-center"
        data-ocid="report.page"
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="card-white p-10 max-w-md w-full mx-4 text-center"
          data-ocid="report.success_state"
        >
          <div
            className="w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4"
            style={{ background: "oklch(0.7 0.22 145 / 0.12)" }}
          >
            <CheckCircle size={30} style={{ color: "oklch(0.7 0.22 145)" }} />
          </div>
          <h2 className="text-2xl font-bold text-[oklch(0.15_0.025_240)] mb-3">
            Report Submitted!
          </h2>
          <p className="text-[oklch(0.55_0.03_240)] text-sm mb-6 leading-relaxed">
            Your phone has been registered in our database. Law enforcement and
            network operators can now use this report to assist in recovery.
          </p>
          <div
            className="p-3 rounded-xl mb-6 text-left"
            style={{ background: "oklch(0.97 0.005 240)" }}
          >
            <div className="text-xs uppercase tracking-wide text-[oklch(0.55_0.03_240)] mb-1">
              Reference IMEI
            </div>
            <div className="font-mono font-semibold text-[oklch(0.2_0.025_240)] text-sm tracking-wider">
              {submittedImei || "Submitted"}
            </div>
          </div>
          <button
            type="button"
            onClick={() => setSuccess(false)}
            data-ocid="report.new.primary_button"
            className="w-full py-3 rounded-xl text-sm font-semibold text-white transition-opacity hover:opacity-90"
            style={{ background: "oklch(0.62 0.13 195)" }}
          >
            Report Another Phone
          </button>
        </motion.div>
      </main>
    );
  }

  return (
    <main className="min-h-screen hero-bg py-12" data-ocid="report.page">
      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8 text-center"
        >
          <div
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-semibold mb-5"
            style={{
              background: "oklch(0.65 0.2 30 / 0.12)",
              color: "oklch(0.75 0.15 30)",
              border: "1px solid oklch(0.65 0.2 30 / 0.3)",
            }}
          >
            <AlertTriangle size={12} />
            Report Lost or Stolen Device
          </div>
          <h1 className="text-3xl sm:text-4xl font-bold text-white mb-3">
            Register Your Lost Phone
          </h1>
          <p className="text-[oklch(0.6_0.03_240)]">
            Submit your device information to help authorities track and recover
            it.
          </p>
        </motion.div>

        <motion.form
          onSubmit={handleSubmit}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="card-white p-6 sm:p-8 space-y-5"
          noValidate
          data-ocid="report.form"
        >
          {/* IMEI */}
          <div>
            <Label
              htmlFor="imei"
              className="text-[oklch(0.25_0.025_240)] text-sm font-semibold mb-1.5 block"
            >
              IMEI Number <span className="text-[oklch(0.58_0.22_25)]">*</span>
            </Label>
            <input
              id="imei"
              type="text"
              value={form.imei}
              onChange={(e) =>
                updateField(
                  "imei",
                  e.target.value.replace(/\D/g, "").slice(0, 15),
                )
              }
              placeholder="Enter 15-digit IMEI number"
              maxLength={15}
              className="w-full px-4 py-3 rounded-xl border text-sm text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[oklch(0.62_0.13_195_/_0.4)] transition-shadow"
              style={{
                borderColor: errors.imei
                  ? "oklch(0.58 0.22 25)"
                  : "oklch(0.88 0.02 240)",
              }}
              data-ocid="report.imei.input"
            />
            <AnimatePresence>
              {errors.imei && (
                <motion.p
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  className="mt-1 text-xs text-[oklch(0.58_0.22_25)]"
                  data-ocid="report.imei.error_state"
                >
                  {errors.imei}
                </motion.p>
              )}
            </AnimatePresence>
            <p className="mt-1 text-xs text-[oklch(0.6_0.03_240)]">
              Dial <span className="font-mono">*#06#</span> to find your IMEI.{" "}
              {form.imei.length}/15
            </p>
          </div>

          {/* Brand */}
          <div>
            <Label className="text-[oklch(0.25_0.025_240)] text-sm font-semibold mb-1.5 block">
              Phone Brand <span className="text-[oklch(0.58_0.22_25)]">*</span>
            </Label>
            <BrandDropdown
              value={form.brand}
              onChange={(v) => updateField("brand", v)}
              data-ocid="report.brand.select"
            />
            <AnimatePresence>
              {errors.brand && (
                <motion.p
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  className="mt-1 text-xs text-[oklch(0.58_0.22_25)]"
                  data-ocid="report.brand.error_state"
                >
                  {errors.brand}
                </motion.p>
              )}
            </AnimatePresence>
          </div>

          {/* Status */}
          <div>
            <Label
              htmlFor="status"
              className="text-[oklch(0.25_0.025_240)] text-sm font-semibold mb-1.5 block"
            >
              Report Type <span className="text-[oklch(0.58_0.22_25)]">*</span>
            </Label>
            <select
              id="status"
              value={form.status}
              onChange={(e) =>
                updateField("status", e.target.value as PhoneStatus)
              }
              className="w-full px-4 py-3 rounded-xl border border-[oklch(0.88_0.02_240)] text-sm text-gray-800 focus:outline-none focus:ring-2 focus:ring-[oklch(0.62_0.13_195_/_0.4)] transition-shadow bg-white"
              data-ocid="report.status.select"
            >
              <option value={PhoneStatus.lost}>Lost Phone</option>
              <option value={PhoneStatus.stolen}>Stolen Phone</option>
              <option value={PhoneStatus.found}>Found Phone</option>
            </select>
          </div>

          {/* Contact Name */}
          <div>
            <Label
              htmlFor="contactName"
              className="text-[oklch(0.25_0.025_240)] text-sm font-semibold mb-1.5 block"
            >
              Contact Name <span className="text-[oklch(0.58_0.22_25)]">*</span>
            </Label>
            <input
              id="contactName"
              type="text"
              value={form.contactName}
              onChange={(e) => updateField("contactName", e.target.value)}
              placeholder="Your full name"
              className="w-full px-4 py-3 rounded-xl border text-sm text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[oklch(0.62_0.13_195_/_0.4)] transition-shadow"
              style={{
                borderColor: errors.contactName
                  ? "oklch(0.58 0.22 25)"
                  : "oklch(0.88 0.02 240)",
              }}
              data-ocid="report.contact_name.input"
            />
            <AnimatePresence>
              {errors.contactName && (
                <motion.p
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  className="mt-1 text-xs text-[oklch(0.58_0.22_25)]"
                  data-ocid="report.name.error_state"
                >
                  {errors.contactName}
                </motion.p>
              )}
            </AnimatePresence>
          </div>

          {/* Contact Email */}
          <div>
            <Label
              htmlFor="contactEmail"
              className="text-[oklch(0.25_0.025_240)] text-sm font-semibold mb-1.5 block"
            >
              Contact Email{" "}
              <span className="text-[oklch(0.58_0.22_25)]">*</span>
            </Label>
            <input
              id="contactEmail"
              type="email"
              value={form.contactEmail}
              onChange={(e) => updateField("contactEmail", e.target.value)}
              placeholder="your@email.com"
              className="w-full px-4 py-3 rounded-xl border text-sm text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[oklch(0.62_0.13_195_/_0.4)] transition-shadow"
              style={{
                borderColor: errors.contactEmail
                  ? "oklch(0.58 0.22 25)"
                  : "oklch(0.88 0.02 240)",
              }}
              data-ocid="report.contact_email.input"
            />
            <AnimatePresence>
              {errors.contactEmail && (
                <motion.p
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  className="mt-1 text-xs text-[oklch(0.58_0.22_25)]"
                  data-ocid="report.email.error_state"
                >
                  {errors.contactEmail}
                </motion.p>
              )}
            </AnimatePresence>
          </div>

          {/* Details */}
          <div>
            <Label
              htmlFor="details"
              className="text-[oklch(0.25_0.025_240)] text-sm font-semibold mb-1.5 block"
            >
              Report Details
            </Label>
            <Textarea
              id="details"
              value={form.details}
              onChange={(e) => updateField("details", e.target.value)}
              placeholder="Describe how and where the phone was lost or stolen, any identifying features..."
              rows={4}
              className="resize-none rounded-xl border-[oklch(0.88_0.02_240)] text-sm text-gray-800 placeholder-gray-400 focus:ring-[oklch(0.62_0.13_195_/_0.4)]"
              data-ocid="report.details.textarea"
            />
          </div>

          {/* Submit Error */}
          <AnimatePresence>
            {submitError && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                className="flex gap-2 p-3 rounded-xl"
                style={{
                  background: "oklch(0.58 0.22 25 / 0.08)",
                  border: "1px solid oklch(0.58 0.22 25 / 0.3)",
                }}
                data-ocid="report.error_state"
              >
                <AlertTriangle
                  size={15}
                  className="flex-shrink-0 mt-0.5"
                  style={{ color: "oklch(0.58 0.22 25)" }}
                />
                <p className="text-xs text-[oklch(0.45_0.18_25)]">
                  {submitError}
                </p>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={isPending}
            data-ocid="report.submit_button"
            className="w-full py-3.5 rounded-xl text-sm font-semibold text-white transition-all disabled:opacity-60 flex items-center justify-center gap-2"
            style={{ background: "oklch(0.62 0.13 195)" }}
          >
            {isPending ? (
              <>
                <Loader2 size={16} className="animate-spin" />
                Submitting Report...
              </>
            ) : (
              "Submit Report"
            )}
          </button>

          {/* Disclaimer */}
          <div
            className="flex gap-2 p-3 rounded-xl"
            style={{
              background: "oklch(0.62 0.13 195 / 0.06)",
              border: "1px solid oklch(0.62 0.13 195 / 0.15)",
            }}
          >
            <Info
              size={14}
              className="flex-shrink-0 mt-0.5"
              style={{ color: "oklch(0.62 0.13 195)" }}
            />
            <p className="text-xs text-[oklch(0.55_0.03_240)] leading-relaxed">
              By submitting this report, you confirm that the information
              provided is accurate. False reports may be subject to legal
              action.
            </p>
          </div>
        </motion.form>
      </div>
    </main>
  );
}
