import Item from "@/components/Item";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { useRef } from "react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const items = [
  {
    number: "01",
    title: "Creating a React project (Vite)",
    description:
      "Set up a modern React project using Vite and understand the basic project structure.",
  },
  {
    number: "02",
    title: "React fundamentals",
    description:
      "Learn components, JSX, props, state, and essential hooks to build dynamic UIs.",
  },
  {
    number: "03",
    title: "GSAP animation basics",
    description:
      "Learn GSAP core concepts such as from(), to(), stagger, and scroll-triggered animations inside React.",
  },
  {
    number: "04",
    title: "How to install Node.js",
    description:
      "Install Node.js correctly and learn how it powers JavaScript development tools.",
  },
  {
    number: "05",
    title: "Build a real-world demo",
    description:
      "Apply everything by building a small real-world project from scratch.",
  },
];

export default function About() {
  const titleRef = useRef(null);
  const itemsRef = useRef(null);

  useGSAP(() => {
    gsap.from(titleRef.current, {
      y: 50,
      opacity: 0,
      duration: 1,
      ease: "power3.out",
      scrollTrigger: {
        trigger: titleRef.current,
        start: "top 50%",
        // scrub: true,
        // markers: true,
      },
    });
    gsap.from(itemsRef.current.children, {
      y: 50,
      opacity: 0,
      duration: 1,
      ease: "power3.out",
      stagger: 0.5,
      scrollTrigger: {
        trigger: itemsRef.current,
        start: "top 50%",
        // scrub: true,
        // markers: true,
      },
    });
  }, []);

  return (
    <section className="w-full bg-gradient-to-b from-black to-gray-900 text-white py-24 min-h-screen flex flex-col justify-center ">
      <div className="container mx-auto px-6">
        {/* Title */}
        <h2 ref={titleRef} className="text-4xl sm:text-5xl font-bold mb-16">
          What we have
          <span className="text-yellow-400"> learned</span>
        </h2>

        {/* Grid */}
        <div
          ref={itemsRef}
          className="grid grid-cols-1 md:grid-cols-2 gap-x-20 gap-y-14"
        >
          {items.map((item) => (
            <Item
              key={item.number}
              number={item.number}
              title={item.title}
              description={item.description}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
