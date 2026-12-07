import React from "react";

const HeroSection = () => {
  return (
    <div>
      <section className="mt-3 grid grid-cols-2 overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm md:grid-cols-4">
        {features.map((feature, index) => {
          const Icon = feature.icon;

          return (
            <div
              key={feature.title}
              className={`flex min-h-[78px] items-center justify-center gap-3 px-3 py-4 md:gap-4 ${
                index !== 3 ? "md:border-r md:border-gray-200" : ""
              } ${index < 2 ? "border-b border-gray-100 md:border-b-0" : ""}`}
            >
              <Icon size={30} strokeWidth={2} className="shrink-0" />

              <div>
                <h3 className="text-xs font-bold md:text-[15px]">
                  {feature.title}
                </h3>
                <p className="text-[11px] font-medium text-gray-700 md:text-sm">
                  {feature.subtitle}
                </p>
              </div>
            </div>
          );
        })}
      </section>
    </div>
  );
};

export default HeroSection;
