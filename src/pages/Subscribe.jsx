import React, { useMemo, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { CheckCircle2, CreditCard, ShieldCheck } from "lucide-react";
import { getHomeSection } from "../utils/homeContent.js";
import { useAuth } from "../context/AuthContext.jsx";
import { getActiveSubscription, saveSubscription } from "../utils/subscription.js";

const Subscribe = () => {
  const { currentUser } = useAuth();
  const [searchParams] = useSearchParams();
  const planParam = searchParams.get("plan");
  const priceParam = searchParams.get("price");

  const pricing = useMemo(() => getHomeSection("pricing"), []);
  const selectedPlan = useMemo(() => {
    if (planParam) {
      const match = pricing.find(
        (p) => p.plan?.toLowerCase() === planParam.toLowerCase()
      );
      if (match) return match;
    }
    if (priceParam) {
      const match = pricing.find((p) => String(p.price) === String(priceParam));
      if (match) return match;
    }
    return pricing[0];
  }, [planParam, priceParam, pricing]);

  const [form, setForm] = useState({
    name: currentUser?.name || "",
    email: currentUser?.email || "",
    method: "paypal",
    cardNumber: "",
    expiry: "",
    cvc: "",
    agree: false,
  });
  const [status, setStatus] = useState("idle");
  const [error, setError] = useState("");

  const activeSubscription = getActiveSubscription(currentUser?.id, form.email);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm((prev) => ({ ...prev, [name]: type === "checkbox" ? checked : value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");
    if (!selectedPlan) {
      setError("Plan not found. Please select a plan from the pricing section.");
      return;
    }
    if (!form.name || !form.email) {
      setError("Please enter your name and email.");
      return;
    }
    if (form.method === "mastercard") {
      if (!form.cardNumber || !form.expiry || !form.cvc) {
        setError("Please enter full card details.");
        return;
      }
    }
    if (!form.agree) {
      setError("Please accept the terms before continuing.");
      return;
    }

    saveSubscription({
      id: Date.now(),
      plan: selectedPlan.plan,
      price: selectedPlan.price,
      period: selectedPlan.ptext || "per month",
      method: form.method,
      name: form.name,
      email: form.email,
      userId: currentUser?.id || null,
      status: "active",
      createdAt: new Date().toISOString(),
    });
    setStatus("success");
  };

  if (!selectedPlan) {
    return (
      <div className="min-h-screen bg-slate-50 dark:bg-slate-950 flex items-center justify-center p-6">
        <div className="max-w-lg w-full bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-3xl p-8 text-center">
          <h1 className="text-2xl font-black text-slate-900 dark:text-slate-100">Plan not found</h1>
          <p className="text-sm text-slate-500 mt-2">Please go back and select a plan.</p>
          <Link
            to="/"
            className="inline-flex items-center justify-center mt-6 px-5 py-3 rounded-xl bg-green-500 text-white font-semibold"
          >
            Go Home
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950">
      <div className="max-w-6xl mx-auto px-6 py-12 grid grid-cols-1 lg:grid-cols-[1.1fr_0.9fr] gap-8">
        <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-3xl p-8">
          <div className="flex items-start justify-between gap-4">
            <div>
              <h1 className="text-3xl font-black text-slate-900 dark:text-slate-100">Subscribe</h1>
              <p className="text-sm text-slate-500 mt-2">
                Complete your mock payment to activate the plan.
              </p>
            </div>
            <Link to="/" className="text-sm font-semibold text-green-600 hover:underline">
              Back to Home
            </Link>
          </div>

          {activeSubscription && status !== "success" && (
            <div className="mt-6 rounded-2xl bg-green-50 text-green-700 px-4 py-3 text-sm">
              You already have an active subscription: {activeSubscription.plan} (${activeSubscription.price})
            </div>
          )}

          {status === "success" ? (
            <div className="mt-10 text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-green-100 text-green-600">
                <CheckCircle2 size={28} />
              </div>
              <h2 className="text-2xl font-black text-slate-900 dark:text-slate-100 mt-4">
                Payment complete
              </h2>
              <p className="text-sm text-slate-500 mt-2">
                You are now subscribed to the {selectedPlan.plan} plan.
              </p>
              <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                <Link
                  to="/"
                  className="px-5 py-3 rounded-xl bg-green-500 text-white font-semibold"
                >
                  Go Home
                </Link>
                <Link
                  to="/profile"
                  className="px-5 py-3 rounded-xl bg-slate-100 text-slate-700 font-semibold"
                >
                  View Profile
                </Link>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="mt-8 space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <input
                  type="text"
                  name="name"
                  placeholder="Full name"
                  value={form.name}
                  onChange={handleChange}
                  className="p-3 rounded-xl border border-slate-200 dark:border-slate-800 dark:bg-slate-950"
                />
                <input
                  type="email"
                  name="email"
                  placeholder="Email address"
                  value={form.email}
                  onChange={handleChange}
                  className="p-3 rounded-xl border border-slate-200 dark:border-slate-800 dark:bg-slate-950"
                />
              </div>

              <div>
                <div className="text-xs uppercase tracking-widest text-slate-400 mb-2">Payment method</div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  <label className={`border rounded-2xl px-4 py-3 cursor-pointer flex items-center gap-3 ${form.method === "paypal" ? "border-green-500 bg-green-50" : "border-slate-200 dark:border-slate-800"}`}>
                    <input
                      type="radio"
                      name="method"
                      value="paypal"
                      checked={form.method === "paypal"}
                      onChange={handleChange}
                    />
                    <span className="font-semibold text-slate-700 dark:text-slate-100">PayPal (Mock)</span>
                  </label>
                  <label className={`border rounded-2xl px-4 py-3 cursor-pointer flex items-center gap-3 ${form.method === "mastercard" ? "border-green-500 bg-green-50" : "border-slate-200 dark:border-slate-800"}`}>
                    <input
                      type="radio"
                      name="method"
                      value="mastercard"
                      checked={form.method === "mastercard"}
                      onChange={handleChange}
                    />
                    <span className="font-semibold text-slate-700 dark:text-slate-100">Mastercard (Mock)</span>
                  </label>
                </div>
              </div>

              {form.method === "mastercard" && (
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <input
                    type="text"
                    name="cardNumber"
                    placeholder="Card number"
                    value={form.cardNumber}
                    onChange={handleChange}
                    className="p-3 rounded-xl border border-slate-200 dark:border-slate-800 dark:bg-slate-950"
                  />
                  <input
                    type="text"
                    name="expiry"
                    placeholder="MM/YY"
                    value={form.expiry}
                    onChange={handleChange}
                    className="p-3 rounded-xl border border-slate-200 dark:border-slate-800 dark:bg-slate-950"
                  />
                  <input
                    type="text"
                    name="cvc"
                    placeholder="CVC"
                    value={form.cvc}
                    onChange={handleChange}
                    className="p-3 rounded-xl border border-slate-200 dark:border-slate-800 dark:bg-slate-950"
                  />
                </div>
              )}

              <label className="flex items-center gap-3 text-sm text-slate-600 dark:text-slate-300">
                <input type="checkbox" name="agree" checked={form.agree} onChange={handleChange} />
                I agree to the mock payment terms.
              </label>

              {error && <div className="text-sm text-red-600 bg-red-50 px-4 py-2 rounded-xl">{error}</div>}

              <button
                type="submit"
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-4 rounded-xl bg-green-500 text-white font-semibold"
              >
                <CreditCard size={18} />
                Pay ${selectedPlan.price} / month
              </button>
            </form>
          )}
        </div>

        <div className="space-y-6">
          <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-3xl p-8">
            <div className="text-xs uppercase tracking-widest text-slate-400">Plan summary</div>
            <h2 className="text-2xl font-black text-slate-900 dark:text-slate-100 mt-2">
              {selectedPlan.plan}
            </h2>
            <div className="mt-3 text-3xl font-black text-slate-900 dark:text-slate-100">
              ${selectedPlan.price}
              <span className="text-sm font-semibold text-slate-400 ml-2">/ month</span>
            </div>
            <p className="text-sm text-slate-500 mt-3">{selectedPlan.ptext}</p>
            <div className="mt-6 space-y-3">
              {(selectedPlan.list || []).map((item, index) => (
                <div key={index} className="flex items-start gap-3 text-sm">
                  <ShieldCheck size={16} className="text-green-600 mt-0.5" />
                  <span className="text-slate-600 dark:text-slate-300">{item.text}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="bg-slate-900 text-white rounded-3xl p-6">
            <div className="text-xs uppercase tracking-widest text-slate-300">Mock payment</div>
            <p className="text-sm text-slate-200 mt-2">
              This is a demo checkout. No real payment is processed. Your selection is saved in
              localStorage only.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Subscribe;
