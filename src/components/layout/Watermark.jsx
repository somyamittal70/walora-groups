// Watermark.jsx
export default function Watermark() {
  const items = Array.from({ length: 80 });

  return (
    <div
      className="fixed inset-0 pointer-events-none overflow-hidden select-none"
      style={{ zIndex: 9999 }}
    >
      <div
        className="
          w-[140%]
          h-[140%]
          -translate-x-[10%]
          -translate-y-[10%]
          rotate-[-25deg]
          grid
          grid-cols-2
          sm:grid-cols-3
          md:grid-cols-4
          lg:grid-cols-5
          gap-8
          sm:gap-12
          md:gap-16
          p-6
          sm:p-10
        "
      >
        {items.map((_, index) => (
          <span
            key={index}
            className="
              whitespace-nowrap
              font-[Jost]
              font-semibold
              text-[14px]
              sm:text-[18px]
              md:text-[24px]
              lg:text-[32px]
              tracking-wider
              text-[#3D1F0D]
              opacity-2.5
            "
          >
            WALORA GROUP
          </span>
        ))}
      </div>
    </div>
  );
}
