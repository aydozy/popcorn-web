import { GithubIcon, LinkedinIcon, MediumIcon } from "./BrandIcons";
import { content } from "../data/content";

const SOCIALS = [
  { key: "github", Icon: GithubIcon, label: "GitHub" },
  { key: "linkedin", Icon: LinkedinIcon, label: "LinkedIn" },
  { key: "medium", Icon: MediumIcon, label: "Medium" },
];

export default function Footer() {
  const { social, copyright } = content.footer;
  return (
    <footer className="border-t border-surface-elevated bg-surface py-12 px-6">
      <div className="max-w-[1200px] mx-auto flex flex-col items-center text-center">
        <div className="flex items-center gap-3">
          <img
            src={`${import.meta.env.BASE_URL}popcorn-icon.png`}
            alt=""
            className="w-8 h-8 rounded-lg"
            draggable="false"
          />
          <span className="font-display font-bold text-[18px] text-text-primary">
            Popcorn
          </span>
        </div>

        <div className="mt-4 flex items-center gap-6">
          {SOCIALS.map(({ key, Icon, label }) => (
            <a
              key={key}
              href={social[key]}
              target="_blank"
              rel="noreferrer noopener"
              aria-label={label}
              className="text-text-tertiary hover:text-text-primary transition"
            >
              <Icon size={22} />
            </a>
          ))}
        </div>

        <p className="mt-4 text-xs text-text-tertiary">{copyright}</p>
      </div>
    </footer>
  );
}
