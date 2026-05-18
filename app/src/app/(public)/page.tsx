"use client";

import { useState } from "react";

const partners = [
  { name: "Acme Corp", logo: "/logos/acme.png" },
  { name: "GlobalLink", logo: "/logos/globallink.png" },
  { name: "TechBridge", logo: "/logos/techbridge.png" },
  { name: "ConnectHub", logo: "/logos/connecthub.png" },
  { name: "NetForce", logo: "/logos/netforce.png" },
  { name: "SwiftNet", logo: "/logos/swiftnet.png" },
];

const testimonials = [
  {
    name: "Chidi Okonkwo",
    role: "Student, University of Lagos",
    quote:
      "FroNet has completely changed how I study. No more buffering during online lectures or hitting data caps mid-assignment. The fixed rate means I always know what I'm paying.",
  },
  {
    name: "Amaka Eze",
    role: "Owner, Eze Boutique Hotel",
    quote:
      "Our guests constantly complained about slow wifi. Since switching to FroNet, the complaints have stopped entirely. Installation was done in under an hour and the team was professional.",
  },
  {
    name: "Tunde Fashola",
    role: "Co-founder, BridgeWork SME",
    quote:
      "We run a small team of 12 and reliable internet is non-negotiable. FroNet's SME plan gives us the speed we need at a price that makes sense. Highly recommend.",
  },
  {
    name: "Ngozi Adeyemi",
    role: "Hostel Manager, Ibadan",
    quote:
      "I was skeptical at first but the setup was seamless. My residents are happy, the connection is stable, and I haven't had a single complaint since we got FroNet installed.",
  },
];

const plans = [
  {
    name: "Student Froplan",
    tagline: "Best for students",
    comingSoon: false,
    tiers: [
      { label: "FroWeek", price: "2,000", period: "WK" },
      { label: "FroMonth", price: "7,500", period: "MO" },
    ],
  },
  {
    name: "SME Froplan",
    tagline: "Best for small and medium enterprises",
    comingSoon: false,
    tiers: [
      { label: "FroWeek", price: "3,500", period: "WK" },
      { label: "FroMonth", price: "14,000", period: "MO" },
    ],
  },
  {
    name: "FroNet for Hotels",
    tagline: "Best for hotels",
    comingSoon: true,
    features: ["Guest Wifi", "Smart TV"],
  },
];


export default function LandingPage() {
  
  const [active, setActive] = useState(0);

  function prev() {
    setActive((i) => (i === 0 ? testimonials.length - 1 : i - 1));
  }

  function next() {
    setActive((i) => (i === testimonials.length - 1 ? 0 : i + 1));
  }


  return (
    <>

      {/* HERO */}
      <section className="flex flex-col items-left justify-center px-6 py-24 gap-6">
        <h1 className="text-5xl font-bold tracking-tight max-w-2xl">
          Unlimited, high-speed internet wherever you are.
        </h1>
        <p className="text-lg text-foreground/60 italic max-w-xl">
          Reliable WiFi for offices, hostels and residences.
        </p>
        <div className="flex gap-4 mt-4">
          <a
            href="/signup"
            className="bg-brand text-white px-6 py-3 rounded-md font-medium hover:opacity-90"
          >
            Get Connected
          </a>
        </div>
      </section>

      {/* SPONSORS */}
      <section className="py-20 px-6 border-t">
        <div className="max-w-5xl mx-auto flex flex-col items-center gap-10">
          <p
            style={{ fontFamily: "var(--font-manrope)" }}
            className="text-xs tracking-widest uppercase text-foreground/40 text-center"
          >
            — Our Partners &amp; Sponsors —
          </p>
          <div className="flex flex-wrap justify-center items-center gap-10">
            {partners.map((partner) => (
              <div key={partner.name} className="w-24 h-12 relative grayscale opacity-50 hover:opacity-100 hover:grayscale-0 transition-all">
                <img
                  src={partner.logo}
                  alt={partner.name}
                  className="w-full h-full object-contain"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* WHY US */}
      <section>
        <h2>
          Why FroNet?
        </h2>
        <p>Here are some reasons why our internet service is just what you need:</p>
        {/* LIST */}
        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4 w-full list-none">
          <li className="border rounded-lg px-6 py-8 flex flex-col gap-3 bg-background">
            <h3 style={{ fontFamily: "var(--font-manrope)" }} className="font-bold uppercase tracking-wide">
              Limitless Data
            </h3>
            <p className="text-foreground/60 text-sm leading-relaxed">
              With FroNet, you can use limitless data without worrying about exceeding your data cap or facing unexpected charges.
            </p>
          </li>
          <li className="border rounded-lg px-6 py-8 flex flex-col gap-3 bg-background">
            <h3 style={{ fontFamily: "var(--font-manrope)" }} className="font-bold uppercase tracking-wide">
              Faster Speeds
            </h3>
            <p className="text-foreground/60 text-sm leading-relaxed">
              With your dedicated bandwidth, you get to enjoy fast download and upload speeds for a great browsing experience.
            </p>
          </li>
          <li className="border rounded-lg px-6 py-8 flex flex-col gap-3 bg-background">
            <h3 style={{ fontFamily: "var(--font-manrope)" }} className="font-bold uppercase tracking-wide">
              Reliable Connections
            </h3>
            <p className="text-foreground/60 text-sm leading-relaxed">
              FroNet offers stable and consistent connections, void of constant hassles of finding a right spot.
            </p>
          </li>
          <li className="border rounded-lg px-6 py-8 flex flex-col gap-3 bg-background">
            <h3 style={{ fontFamily: "var(--font-manrope)" }} className="font-bold uppercase tracking-wide">
              Fixed Rate
            </h3>
            <p className="text-foreground/60 text-sm leading-relaxed">
              Enjoy peace of mind with our fixed-rate plans, designed to fit your budget without hidden fees.
            </p>
          </li>
        </ul>
      </section>

      {/* HOW IT WORKS */}
      <section>
        <div>
          <h2>
            How It Works
          </h2>
          <p>Frequently Asked Questions</p>
          </div>
        <div>
          <ul className="grid grid-cols-1 sm:grid-cols-3 gap-4 w-full list-none">
            <li className="border rounded-lg px-6 py-8 flex flex-col gap-3 bg-background">
              <span style={{ fontFamily: "var(--font-manrope)" }} className="text-brand font-bold text-sm uppercase tracking-widest">
                Step 01
              </span>
              <h3 style={{ fontFamily: "var(--font-manrope)" }} className="font-bold uppercase tracking-wide">
                Select a Plan
              </h3>
              <p className="text-foreground/60 text-sm leading-relaxed">
                Pick the plan that works for you. If it&apos;s not available where you are
                yet, you can{" "}
                <a href="/request-location" className="text-brand hover:underline">
                  request FroNet at your location
                </a>{" "}
                and our team will get to you within 2 business days.
              </p>
            </li>

            <li className="border rounded-lg px-6 py-8 flex flex-col gap-3 bg-background">
              <span style={{ fontFamily: "var(--font-manrope)" }} className="text-brand font-bold text-sm uppercase tracking-widest">
                Step 02
              </span>
              <h3 style={{ fontFamily: "var(--font-manrope)" }} className="font-bold uppercase tracking-wide">
                We Handle the Setup
              </h3>
              <p className="text-foreground/60 text-sm leading-relaxed">
                Get connected instantly after payment. If you&apos;ve booked an
                installation, our technicians will visit your location to set up your
                connection. Most installations are completed in under an hour and are
                completely free.
              </p>
            </li>

            <li className="border rounded-lg px-6 py-8 flex flex-col gap-3 bg-background">
              <span style={{ fontFamily: "var(--font-manrope)" }} className="text-brand font-bold text-sm uppercase tracking-widest">
                Step 03
              </span>
              <h3 style={{ fontFamily: "var(--font-manrope)" }} className="font-bold uppercase tracking-wide">
                Stay Connected
              </h3>
              <p className="text-foreground/60 text-sm leading-relaxed">
                Browse without limits. Enjoy uninterrupted work and play. If you have any
                suggestions for improvements, our support team is one call away.
              </p>
            </li>
          </ul>
        </div>
      </section>
      
      <section className="py-24 px-6 border-t">
        <div className="max-w-5xl mx-auto flex flex-col items-center gap-12">

          {/* HEADING */}
          <div className="text-center flex flex-col gap-3">
            <h2
              style={{ fontFamily: "var(--font-manrope)" }}
              className="text-4xl sm:text-5xl font-extrabold uppercase tracking-tight"
            >
              Bundle Plans
            </h2>
            <p className="text-foreground/60">
              Choose from our range of flexible plans designed for you
            </p>
          </div>

          {/* CARDS */}
          <ul className="grid grid-cols-1 sm:grid-cols-3 gap-4 w-full list-none">
            {plans.map((plan) => (
              <li
                key={plan.name}
                className="border rounded-lg px-6 py-8 flex flex-col gap-6 bg-background"
              >
                {/* PLAN NAME */}
                <div className="text-center flex flex-col gap-1">
                  <h3
                    style={{ fontFamily: "var(--font-manrope)" }}
                    className="font-bold text-lg"
                  >
                    {plan.name}
                  </h3>
                  <p className="text-foreground/50 text-sm">{plan.tagline}</p>
                </div>

                {/* TIERS OR FEATURES */}
                <div className="flex flex-col gap-3 flex-1">
                  {plan.comingSoon && plan.features ? (
                    <>
                      {plan.features.map((feature) => (
                        <div
                          key={feature}
                          className="flex items-center justify-center border-b border-foreground/10 py-3 text-sm"
                        >
                          {feature}
                        </div>
                      ))}
                    </>
                  ) : (
                    plan.tiers?.map((tier) => (
                      <div
                        key={tier.label}
                        className="flex items-center justify-between border-b border-foreground/10 py-3"
                      >
                        <span className="text-sm">{tier.label}</span>
                        <span style={{ fontFamily: "var(--font-manrope)" }} className="font-bold text-sm">
                          NGN {tier.price}{" "}
                          <span className="text-foreground/40 font-normal">
                            /{tier.period}
                          </span>
                        </span>
                      </div>
                    ))
                  )}
                </div>

                {/* CTA */}
                {plan.comingSoon ? (
                  <p className="text-center text-sm text-foreground/30 py-2">
                    Coming Soon
                  </p>
                ) : (
                  <a
                    href="/signup"
                    className="bg-brand text-white text-sm font-medium text-center py-3 rounded-md hover:opacity-90"
                  >
                    Get Started
                  </a>
                )}
              </li>
            ))}
          </ul>

        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="py-24 px-6 border-t">
        <div className="max-w-3xl mx-auto flex flex-col items-center gap-12">
          <div className="text-center flex flex-col gap-3">
            <p
              style={{ fontFamily: "var(--font-manrope)" }}
              className="text-xs tracking-widest uppercase text-brand"
            >
              — Testimonials —
            </p>
            <h2
              style={{ fontFamily: "var(--font-manrope)" }}
              className="text-4xl sm:text-5xl font-extrabold uppercase tracking-tight"
            >
              Reviews from our customers
            </h2>
          </div>

          {/* CAROUSEL */}
          <div className="w-full border rounded-lg px-8 py-10 flex flex-col gap-6 bg-background text-center">
            <p className="text-foreground/70 text-base leading-relaxed italic">
              &ldquo;{testimonials[active].quote}&rdquo;
            </p>
            <div>
              <p
                style={{ fontFamily: "var(--font-manrope)" }}
                className="font-bold"
              >
                {testimonials[active].name}
              </p>
              <p className="text-sm text-foreground/50">
                {testimonials[active].role}
              </p>
            </div>
          </div>

          {/* CONTROLS */}
          <div className="flex items-center gap-6">
            <button
              onClick={prev}
              className="border rounded-full w-10 h-10 flex items-center justify-center hover:bg-foreground/5 text-foreground/60"
            >
              ←
            </button>
            <div className="flex gap-2">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setActive(i)}
                  className={`w-2 h-2 rounded-full transition-all ${
                    i === active ? "bg-brand w-4" : "bg-foreground/20"
                  }`}
                />
              ))}
            </div>
            <button
              onClick={next}
              className="border rounded-full w-10 h-10 flex items-center justify-center hover:bg-foreground/5 text-foreground/60"
            >
              →
            </button>
          </div>

        </div>
      </section>

      {/* FINAL CTA */}
      <section className="py-24 px-6 border-t bg-foreground/3">
        <div className="max-w-2xl mx-auto flex flex-col items-center text-center gap-6">
          <h2
            style={{ fontFamily: "var(--font-manrope)" }}
            className="text-4xl sm:text-5xl font-extrabold uppercase tracking-tight"
          >
            Ready to Get Connected?
          </h2>
          <p className="text-foreground/60 max-w-lg">
            Join hundreds of homes, hostels, and businesses already enjoying
            unlimited, fixed-rate broadband with FroNet.
          </p>
          <a
            href="/signup"
            className="bg-brand text-white px-8 py-4 rounded-md font-semibold text-lg hover:opacity-90 uppercase tracking-wide"
          >
            Get Connected
          </a>
        </div>
      </section>

    </>
  );
}