import Button from "@/components/Button";
import img from "@/assets/hero.png";

import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { useRef } from "react";

gsap.registerPlugin(useGSAP);

function Hero() {
  const titleRef = useRef(null);
  const textRef = useRef(null);
  const btnsRef = useRef(null);
  const lightRef = useRef(null);
  const imgRef = useRef(null);

  useGSAP(() => {
    const tl = gsap.timeline();

    tl.from(titleRef.current, {
      y: 50,
      opacity: 0,
      duration: 1,
      ease: "power3.out",
    }).from(textRef.current, {
      y: 50,
      opacity: 0,
      duration: 1,
      ease: "power3.out",
    }, "-=0.5");

    gsap.from(btnsRef.current, {
      y: 50,
      opacity: 0,
      duration: 1,
      ease: "power3.out",
      delay: 0.6,
    });
    gsap.from(lightRef.current, {
      scale: 0.5,
      opacity: 0,
      duration: 1,
      ease: "power3.out",
      delay: 0.9,
    });
    gsap.from(imgRef.current, {
      y: 50,
      opacity: 0,
      duration: 1,
      ease: "power3.out",
      delay: 1.2,
    });
  }, []);

  return (
    <section className="w-full min-h-screen flex items-center bg-gradient-to-b from-gray-900 to-black text-white">
      <div className="container mx-auto px-6 py-16 flex flex-col-reverse lg:flex-row items-center gap-12">
        {/* Text content */}
        <div className="w-full lg:w-1/2 text-center lg:text-left">
          <h1
            ref={titleRef}
            className="text-4xl sm:text-5xl xl:text-6xl font-bold leading-tight"
          >
            <span className="text-yellow-400">Animating the Web </span>
            <br />
            with React + GSAP
          </h1>

          <p
            ref={textRef}
            className="mt-6 text-gray-300 max-w-xl mx-auto lg:mx-0"
          >
            Learn how to create fast, interactive, and animated interfaces using
            React, Tailwind CSS, GSAP and modern frontend tools.
          </p>

          <div
            ref={btnsRef}
            className="mt-8 flex flex-col sm:flex-row gap-4 justify-center lg:justify-start"
          >
            <Button variant="primary">Get Started</Button>
            <Button variant="secondary">Learn More</Button>
          </div>
        </div>

        {/* Image / visual */}
        <div className="w-full lg:w-1/2 flex justify-center">
          <div className="relative w-72 h-72 sm:w-96 sm:h-96">
            <div
              ref={lightRef}
              className="absolute inset-0 bg-yellow-400 rounded-full blur-3xl opacity-20"
            ></div>
            <img
              ref={imgRef}
              src={img}
              alt="Hero visual"
              className="relative w-full h-full object-contain"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
