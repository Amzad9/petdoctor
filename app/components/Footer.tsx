import { Instagram, Facebook, Linkedin, Twitter } from "lucide-react";

const socials = [
  { name: "Instagram", Icon: Instagram, variant: "circleOutline" as const },
  { name: "Facebook", Icon: Facebook, variant: "circleSolid" as const },
  { name: "LinkedIn", Icon: Linkedin, variant: "squareSolid" as const },
  { name: "Twitter", Icon: Twitter, variant: "iconOnly" as const },
];

export function Footer() {
  return (
    <footer className="bg-brand-bg border-t border-brand-green/40 px-6 md:px-16 py-4 text-[13px]">
      <div className="mx-auto flex max-w-3xl flex-col items-center justify-between gap-3 md:gap-4 md:flex-row md:items-center">
        <p className="text-brand-dark text-sm md:text-base font-medium">
          Pet Doctor at Home | petdoctorathome@gmail.com | (954) 372-5536
        </p>
        <div className="flex items-center gap-3 md:gap-4 text-brand-dark">
          {socials.map(({ name, Icon, variant }) => (
            <a
              key={name}
              href="#"
              aria-label={name}
              className={[
                "inline-flex items-center justify-center text-brand-dark",
                variant === "circleOutline" && "h-8 w-8 text-black",
                variant === "circleSolid" && "h-8 w-8 text-black",
                variant === "squareSolid" && "h-8 w-8 text-black",
              ]
                .filter(Boolean)
                .join(" ")}
            >
              <Icon
                className={variant === "iconOnly" ? "h-5 w-5" : "h-4 w-4"}
                strokeWidth={1.8}
              />
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}

