import {
  RiVipCrown2Fill,
  RiMotorbikeFill,
  RiCoupon3Fill,
  RiStarFill,
} from "@remixicon/react";
import coin from "../assets/images/coin.avif"

export default function GoldBanner() {
  return (
    <section className="relative w-full h-[140vh] overflow-hidden bg-black rounded-[60px]">

      {/* Top Curve */}
      <div className="absolute -top-24 left-1/2 h-48 w-[120%] -translate-x-1/2 rounded-[100%] bg-white"></div>

      {/* Bottom Curve */}
      <div className="absolute -bottom-24 left-1/2 h-48 w-[120%] -translate-x-1/2 rounded-[100%] bg-white"></div>

      {/* Coins */}
      <img
        src={coin}
        className="absolute top-5 left-5 w-24 h-50"
      />

      <img
        src={coin}
        className="absolute top-5 right-5 w-24 rotate-190 h-70"
      />

      <img
        src={coin}
        className="absolute bottom-20 right-72 w-20 h-40"
      />

      {/* Content */}
      <div className="relative z-10 flex h-full flex-col items-center justify-center">

        <h2 className="text-6xl font-bold italic text-white">
          zomato
        </h2>

        <h1 className="mt-2 bg-gradient-to-r from-[#9e6d16] via-[#ffe9b2] to-[#bb8a28] bg-clip-text text-9xl font-black text-transparent">
          GOLD
        </h1>

        <p className="mt-5 text-center text-3xl text-[#c79a47]">
          India's Top Savings
          <br />
          Program for Food Lovers
        </p>

        <div className="mt-10 flex items-center gap-4">
          <RiStarFill className="text-[#d6ab4b]" />
          <h3 className="text-4xl font-bold tracking-[8px] text-white">
            GOLD BENEFITS
          </h3>
          <RiStarFill className="text-[#d6ab4b]" />
        </div>

        {/* Benefits */}
        <div className="mt-20 flex gap-32">

          {/* Left */}
          <div className="flex items-center gap-6">

            <div className="flex h-20 w-20 items-center justify-center rounded-full border border-[#7f6323] bg-[#121212]">
              <RiCoupon3Fill className="text-5xl text-[#d6ab4b]" />
            </div>

            <div>
              <h4 className="text-4xl font-semibold text-white">
                Free Delivery
              </h4>

              <p className="text-2xl text-[#c79a47]">
                At all restaurants within 7 km
              </p>
            </div>

          </div>

          {/* Right */}
          <div className="flex items-center gap-6">

            <div className="flex h-20 w-20 items-center justify-center rounded-full border border-[#7f6323] bg-[#121212]">
              <RiMotorbikeFill className="text-5xl text-[#d6ab4b]" />
            </div>

            <div>
              <h4 className="text-4xl font-semibold text-white">
                Up to 30% extra off
              </h4>

              <p className="text-2xl text-[#c79a47]">
                At 20,000+ partner restaurants
              </p>
            </div>

          </div>

        </div>

      </div>

      {/* Bottom Decorations */}
      <div className="absolute bottom-0 left-0 h-44 w-44 border-t border-r border-[#4a3912] opacity-40 rotate-45"></div>

      <div className="absolute bottom-0 right-0 h-44 w-44 border-t border-l border-[#4a3912] opacity-40 -rotate-45"></div>

    </section>
  );
}