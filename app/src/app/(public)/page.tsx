"use client";

import { useState } from "react";

const partners = [
  { name: "Acme Corp", logo: "/logos/placeholder.png" },
  { name: "GlobalLink", logo: "/logos/placeholder.png" },
  { name: "TechBridge", logo: "/logos/placeholder.png" },
  { name: "ConnectHub", logo: "/logos/placeholder.png" },
  { name: "NetForce", logo: "/logos/placeholder.png" },
  { name: "SwiftNet", logo: "/logos/placeholder.png" },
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

const whyUs = [
  {
    title: "Limitless Data",
    description:
      "With FroNet, you can use limitless data without worrying about exceeding your data cap or facing unexpected charges.",
  },
  {
    title: "Faster Speeds",
    description:
      "With your dedicated bandwidth, you get to enjoy fast download and upload speeds for a great browsing experience.",
  },
  {
    title: "Reliable Connections",
    description:
      "FroNet offers stable and consistent connections, void of constant hassles of finding a right spot.",
  },
  {
    title: "Fixed Rate",
    description:
      "Enjoy peace of mind with our fixed-rate plans, designed to fit your budget without hidden fees.",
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
      <section className="flex flex-col justify-center px-4 sm:px-16 py-24 gap-8 border-b border-foreground/10">
      
        <h1 className="text-4xl sm:text-6xl font-bold uppercase leading-none max-w-6xl">
          Unlimited, High-Speed Internet.<br></br>Wherever You Are.
        </h1>

        <div>
          <a
            href="/signup"
            className="inline-block bg-brand text-foreground px-8 py-4 font-semibold uppercase tracking-widest text-sm hover:ring-2 hover:ring-foreground transition-ring"
          >
            Get Connected
          </a>
        </div>

      </section>

      {/* PARTNERS & SPONSORS */}
      <section className="py-16 px-8 sm:px-16 border-b border-foreground/10">

        <p className="text-s text-center tracking-widest uppercase text-brand mb-10">
          Our Partners &amp; Sponsors
        </p>

        <div className="flex items-center gap-10">
          {partners.map((partner) => (
            <div
              key={partner.name}
              className="w-24 h-12 grayscale opacity-40 hover:opacity-100 hover:grayscale-0 transition-all"
            >
              <img
                src={partner.logo}
                alt={partner.name}
                className="w-full h-full object-contain"
              />
            </div>
          ))}
        </div>

      </section>

      {/* WHY US */}
      <section className="py-12 sm:py-24 px-4 sm:px-16 border-b border-foreground/10">
          
          <div className="flex flex-col gap-3">
            <p className="text-brand text-base tracking-widest uppercase">
              The Fronet Experience
            </p>
            <h2 className="text-3xl sm:text-4xl font-semibold uppercase leading-tight mb-10">
              Features
            </h2>
          </div>

        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4 list-none">
          {whyUs.map((item) => (
            <li
              key={item.title}
              className="bg-foreground/5 px-8 py-10 flex flex-col gap-3"
            >
              <h3 className="uppercase tracking-widest text-lg text-brand">
                {item.title}
              </h3>
              <p className="text-foreground/70 text-base leading-relaxed">
                {item.description}
              </p>
            </li>
          ))}
        </ul>

      </section>

      {/* PRICING */}
      <section className="py-12 sm:py-24 px-4 sm:px-16 border-b border-foreground/10">
        <div className="flex flex-col gap-12">
          <div className="flex flex-col gap-3 max-w-xl">
            <p className="text-brand text-base tracking-widest uppercase">
              Packages
            </p>
            <h2 className="text-3xl sm:text-4xl font-semibold uppercase leading-tight">
              Available Plans
            </h2>
          </div>
          <ul className="grid grid-cols-1 sm:grid-cols-3 gap-4 list-none">
            {plans.map((plan) => (
              <li
                key={plan.name}
                className="border border-foreground/20 p-4 sm:px-8 sm:py-10 flex flex-col gap-6 hover:border-brand/40 transition-colors"
              >
                <div className="flex flex-col gap-1">
                  <h3 className="font-bold text-lg">
                    {plan.name}
                  </h3>
                  <p className="text-foreground/70 text-sm">{plan.tagline}</p>
                </div>
                <div className="flex flex-col gap-3 flex-1">
                  {plan.comingSoon && plan.features ? (
                    plan.features.map((feature) => (
                      <div
                        key={feature}
                        className="flex items-center border-b border-foreground/10 py-3 text-sm text-foreground/70"
                      >
                        {feature}
                      </div>
                    ))
                  ) : (
                    plan.tiers?.map((tier) => (
                      <div
                        key={tier.label}
                        className="flex items-center justify-between border-b border-foreground/20 py-3"
                      >
                        <span className="text-sm text-foreground/70">
                          {tier.label}
                        </span>
                        <span
                          className="font-bold text-sm"
                        >
                          ₦{tier.price}{" "}
                          <span className="text-foreground/70 font-normal">
                            /{tier.period}
                          </span>
                        </span>
                      </div>
                    ))
                  )}
                </div>
                {plan.comingSoon ? (
                  <p className="text-sm text-foreground/40 uppercase tracking-widest">
                    Coming Soon
                  </p>
                ) : (
                <a
                href="/signup"
                className="inline-block bg-brand text-foreground text-center px-2 py-2 sm:px-8 sm:py-4 font-semibold uppercase tracking-widest text-sm hover:ring-1 hover:ring-foreground transition-ring"
              >
                Get Connected
              </a>
                )}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="py-12 sm:py-24 px-4 sm:px-16 border-b border-foreground/10">
        <div className="flex flex-col gap-12">
          <div className="flex flex-col gap-3 max-w-xl">
            <p className="text-brand text-base tracking-widest uppercase">
              Testimonials
            </p>
            <h2 className="text-3xl sm:text-4xl font-semibold uppercase leading-tight">
              Reviews From Our Customers
            </h2>
          </div>

          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-px bg-foreground/10 border border-foreground/20 list-none">
            {testimonials.map((t) => (
              <li
                key={t.name}
                className="bg-background p-6 sm:px-8 sm:py-10 flex flex-col gap-6 hover:bg-foreground/3 transition-colors"
              >
                <p className="text-foreground/80 text-md leading-relaxed italic flex-1">
                  &ldquo;{t.quote}&rdquo;
                </p>
                <div className="flex flex-col gap-0.5">
                  <p className="font-bold text-sm">{t.name}</p>
                  <p className="text-xs text-foreground/70">{t.role}</p>
                </div>
              </li>
            ))}
          </ul>

        </div>
      </section>

{/* FINAL CTA */}
<section className="py-12 sm:py-24 px-4 sm:px-16">
  <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-8">
    <h2 className="text-3xl sm:text-5xl font-bold uppercase leading-none italic">
      Ready to<br></br>Get Connected?
    </h2>
    <div className="flex flex-col gap-4 sm:items-end">
      <p className="text-foreground/70 max-w-md sm:text-right text-base leading-relaxed mb-2">
        Join hundreds of homes, hostels, and businesses already enjoying
        unlimited, fixed-rate broadband with FroNet.
      </p>
      <a
        href="/signup"
        className="text-xs uppercase tracking-widest bg-brand text-foreground px-8 py-4 font-semibold hover:ring-1 hover:ring-foreground text-center"
      >
        Get Connected
      </a>
    </div>
  </div>
</section>
    </>
  );
}
