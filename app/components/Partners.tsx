const partners = [
  {
    nameLines: ["Animal", "Wellness", "Group"],
    iconSrc: "/icons/icon.png",
  },
  {
    nameLines: ["Home Pet", "Health"],
    iconSrc: "/icons/icon2.png",
  },
  {
    nameLines: ["Vet", "Alliance"],
    iconSrc: "/icons/icons4.png",
  },
  {
    nameLines: ["Trusted", "Paws"],
    iconSrc: "/icons/icon2.png",
  },
  {
    nameLines: ["Elite Care", "Partners"],
    iconSrc: "/icons/icons4.png",
  },
];

export function Partners() {
  return (
    <section className="bg-white">
      <div className="mx-auto flex flex-wrap container items-center justify-center md:justify-between gap-6 md:gap-12 px-6 md:px-16 py-6 md:py-8">
        {partners.map(({ nameLines, iconSrc }) => (
          <div
            key={nameLines.join("-")}
            className="flex items-center gap-3 text-sm md:text-md font-semibold tracking-widest text-gray-500 uppercase"
          >
            <img
              src={iconSrc}
              alt={nameLines.join(" ")}
              className="h-10 md:h-14 w-auto object-contain"
            />
            <span className="flex flex-col leading-tight">
              {nameLines.map((line) => (
                <span key={line}>{line}</span>
              ))}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}

