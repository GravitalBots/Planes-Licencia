import type { ReactNode } from "react";

const DISCORD_INVITE_LINK = "https://discord.gg/PG2BFBCVqR";

function VipStar() {
  return <span className="text-[34px] leading-none text-[#f2df00]">☆</span>;
}

function PremiumIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 48 48" className="h-9 w-9 shrink-0" fill="none">
      <path
        d="M10 19 16 11h16l6 8-14 18L10 19Z"
        fill="#77d8e7"
        fillOpacity="0.14"
        stroke="#77d8e7"
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      <path
        d="M16 11 24 37 32 11"
        stroke="#77d8e7"
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      <path d="M10 19h28" stroke="#77d8e7" strokeWidth="2.4" />
    </svg>
  );
}

function StandardIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 32 32" className="h-8 w-8 shrink-0" fill="none">
      <path
        d="M16 3 29 16 16 29 3 16 16 3Z"
        fill="#ff9a1f"
        opacity="0.18"
        stroke="#ff9a1f"
        strokeWidth="1.5"
      />
      <path d="M9 21 21 9" stroke="#ff9a1f" strokeWidth="3" />
      <path d="M6.5 18.5 18.5 6.5" stroke="#ff9a1f" strokeWidth="3" />
      <path d="M13 25 25 13" stroke="#ff9a1f" strokeWidth="3" />
    </svg>
  );
}

function LiteIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 34 34" className="h-8 w-8 shrink-0" fill="none">
      <path
        d="M17 3 31 17 17 31 3 17 17 3Z"
        fill="#4456ff"
        opacity="0.12"
        stroke="#4456ff"
        strokeWidth="1.5"
      />
      <path d="M8 12h18M6 17h22M8 22h18" stroke="#4456ff" strokeWidth="2.6" />
    </svg>
  );
}

function PlanTitle({
  name,
  leftIcon,
  rightIcon,
  colorClass,
  titleClass = "text-[40px] sm:text-[48px]",
}: {
  name: string;
  leftIcon?: ReactNode;
  rightIcon?: ReactNode;
  colorClass: string;
  titleClass?: string;
}) {
  return (
    <div className="mb-4 flex min-h-[54px] items-center justify-center gap-2 text-center">
      {leftIcon}
      <span className={`${titleClass} font-light leading-none tracking-tight ${colorClass}`}>
        {name}
      </span>
      {rightIcon}
    </div>
  );
}

type Plan = {
  name: string;
  price: string;
  leftIcon?: ReactNode;
  rightIcon?: ReactNode;
  colorClass: string;
  titleClass?: string;
  cardClass: string;
  hoverClass: string;
  buttonHoverClass: string;
  priceClass: string;
  features: string[];
  highlight: boolean;
  offsetClass: string;
};

export default function PricingPlansPage() {
  const plans: Plan[] = [
    {
      name: "VIP",
      price: "$299",
      leftIcon: <VipStar />,
      rightIcon: <VipStar />,
      colorClass: "text-[#f2df00]",
      titleClass: "text-[38px] sm:text-[44px]",
      cardClass:
        "border-[#27d3f6] shadow-[0_0_0_1px_rgba(39,211,246,0.25),0_0_24px_rgba(39,211,246,0.18)]",
      hoverClass:
        "hover:border-[#f2df00] hover:shadow-[0_0_0_1px_rgba(242,223,0,0.45),0_0_34px_rgba(242,223,0,0.22)]",
      buttonHoverClass:
        "hover:border-[#f2df00] hover:bg-[rgba(242,223,0,0.10)] hover:text-[#fff8b3] hover:shadow-[0_0_18px_rgba(242,223,0,0.18)]",
      priceClass: "text-white",
      features: [
        "Acceso permanente al bot",
        "Te Habilita el rol VIP con beneficios exclusivos",
        "Sin límites de tiempo ni necesidad de renovación.",
      ],
      highlight: false,
      offsetClass: "xl:mt-0",
    },
    {
      name: "Premium",
      price: "$179",
      leftIcon: <PremiumIcon />,
      colorClass: "text-[#77d8e7]",
      titleClass: "text-[40px] sm:text-[48px]",
      cardClass: "border-[#1b2f55]",
      hoverClass:
        "hover:border-[#77d8e7] hover:shadow-[0_0_0_1px_rgba(119,216,231,0.35),0_0_30px_rgba(119,216,231,0.16)]",
      buttonHoverClass:
        "hover:border-[#77d8e7] hover:bg-[rgba(119,216,231,0.10)] hover:text-[#d8fbff] hover:shadow-[0_0_18px_rgba(119,216,231,0.16)]",
      priceClass: "text-white",
      features: [
        "180 días",
        "Te Habilita el rol Premium",
        "Máximo ahorro. Perfecto para uso continuo.",
      ],
      highlight: false,
      offsetClass: "xl:mt-6",
    },
    {
      name: "STANDARD",
      price: "$109",
      leftIcon: <StandardIcon />,
      colorClass: "text-[#ff9a1f]",
      titleClass: "text-[31px] sm:text-[37px]",
      cardClass: "border-[#1b2f55]",
      hoverClass:
        "hover:border-[#ff9a1f] hover:shadow-[0_0_0_1px_rgba(255,154,31,0.38),0_0_30px_rgba(255,154,31,0.18)]",
      buttonHoverClass:
        "hover:border-[#ff9a1f] hover:bg-[rgba(255,154,31,0.10)] hover:text-[#ffd7ad] hover:shadow-[0_0_18px_rgba(255,154,31,0.18)]",
      priceClass: "text-white",
      features: [
        "90 días",
        "Te Habilita el rol Standard",
        "Equilibrio ideal entre inversión y duración. La alternativa más elegida por los usuarios.",
      ],
      highlight: true,
      offsetClass: "xl:mt-12",
    },
    {
      name: "LITE",
      price: "$45",
      leftIcon: <LiteIcon />,
      colorClass: "text-[#4b63ff]",
      titleClass: "text-[40px] sm:text-[48px]",
      cardClass: "border-[#1b2f55]",
      hoverClass:
        "hover:border-[#4b63ff] hover:shadow-[0_0_0_1px_rgba(75,99,255,0.35),0_0_30px_rgba(75,99,255,0.16)]",
      buttonHoverClass:
        "hover:border-[#4b63ff] hover:bg-[rgba(75,99,255,0.10)] hover:text-[#d9ddff] hover:shadow-[0_0_18px_rgba(75,99,255,0.16)]",
      priceClass: "text-white",
      features: [
        "30 Días",
        "Te habilita el rol LITE",
        "Una opción práctica para comenzar y probar el bot en real durante un período corto.",
      ],
      highlight: false,
      offsetClass: "xl:mt-[4.5rem]",
    },
  ];

  return (
    <main className="min-h-screen bg-[#020a1d] text-white">
      <div className="mx-auto max-w-[1280px] px-4 pb-14 pt-3 sm:px-6 lg:px-8">
        <div className="mb-8 h-px w-full bg-[#112344] opacity-80" />

        <header className="mb-12 pt-4 text-center sm:mb-16">
          <h1 className="text-[44px] font-light tracking-wide text-white sm:text-[58px] lg:text-[64px]">
            elige tu licencia
          </h1>
        </header>

        <section className="group/plans grid grid-cols-1 items-start gap-6 sm:grid-cols-2 xl:grid-cols-4 xl:gap-7">
          {plans.map((plan) => (
            <article
              key={plan.name}
              className={`relative flex min-h-[430px] flex-col rounded-[20px] border bg-[#06132d] px-5 pb-6 pt-6 transition-all duration-300 ease-out group-hover/plans:opacity-55 hover:z-10 hover:-translate-y-2 hover:scale-[1.02] hover:opacity-100 sm:px-6 ${plan.cardClass} ${plan.hoverClass} ${plan.offsetClass}`}
            >
              {plan.highlight && (
                <div className="absolute -top-[1px] right-4 rounded-b-md rounded-t-none bg-[#31c3df] px-3 py-1 text-[11px] font-bold uppercase tracking-wide text-[#031525] shadow-sm">
                  Más popular
                </div>
              )}

              <PlanTitle
                name={plan.name}
                leftIcon={plan.leftIcon}
                rightIcon={plan.rightIcon}
                colorClass={plan.colorClass}
                titleClass={plan.titleClass}
              />

              <div className="mb-5 flex min-h-[52px] items-center justify-center text-center">
                <p className={`text-[38px] font-semibold leading-none sm:text-[42px] ${plan.priceClass}`}>
                  {plan.price}
                </p>
              </div>

              <ul className="mb-7 space-y-4 text-[19px] leading-8 text-white/98 sm:text-[18px] sm:leading-9">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-2.5">
                    <span className="mt-[6px] text-[18px] leading-none text-[#00f27b]">✓</span>
                    <span className="text-[18px] leading-[1.35] text-white">{feature}</span>
                  </li>
                ))}
              </ul>

              <a
                href={DISCORD_INVITE_LINK}
                target="_blank"
                rel="noreferrer"
                className={`mt-auto block w-full rounded-[9px] border border-[#1cd9ff] bg-transparent px-5 py-3 text-center text-[24px] font-medium leading-none text-white transition-all duration-300 ${plan.buttonHoverClass}`}
              >
                Comprar
              </a>
            </article>
          ))}
        </section>

        <p className="mt-8 text-center text-[12px] text-[#7384a6] sm:text-left">
          es por acceso a la tecnología. No cobramos porcentaje de ganancias.
        </p>
      </div>
    </main>
  );
}
