import type { TechIconKey } from "@/data/stack";

interface TechLogoProps {
  icon: TechIconKey;
  size?: "sm" | "md";
}

/** Consistent brand SVG renderer for every Stack technology entry. */
export function TechLogo({ icon, size = "md" }: TechLogoProps) {
  const boxSize = size === "sm" ? "w-7 h-7 rounded-lg" : "w-9 h-9 rounded-xl";
  const svgSize = size === "sm" ? "w-4 h-4" : "w-5 h-5";

  return (
    <span
      aria-hidden="true"
      className={`inline-flex items-center justify-center shrink-0 bg-[#FFFFFF] border border-[#DCDFEC] ${boxSize}`}
    >
      <BrandSvg icon={icon} className={svgSize} />
    </span>
  );
}

function BrandSvg({ icon, className }: { icon: TechIconKey; className: string }) {
  switch (icon) {
    case "html":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="#E34F26">
          <path d="M1.5 0h21l-1.91 21.563L11.977 24l-8.564-2.438L1.5 0zm7.031 9.75l-.232-2.718 10.059.003.23-2.622L5.412 4.41l.698 8.01h9.126l-.326 3.426-2.91.804-2.955-.81-.188-2.11H6.248l.33 4.171L12 19.351l5.379-1.443.744-8.157H8.531z" />
        </svg>
      );
    case "css":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="#1572B6">
          <path d="M1.5 0h21l-1.91 21.563L11.977 24l-8.565-2.438L1.5 0zm17.09 4.413L5.41 4.41l.213 2.622 10.125.002-.255 2.716h-6.64l.24 2.573h6.182l-.366 3.523-2.91.804-2.956-.81-.188-2.11h-2.61l.29 3.855L12 19.288l5.373-1.53L18.59 4.414z" />
        </svg>
      );
    case "javascript":
      return (
        <svg viewBox="0 0 24 24" className={className}>
          <rect width="24" height="24" rx="3" fill="#F7DF1E" />
          <path
            fill="#0E1330"
            d="M16.2 17.7c.4.7.9 1.2 1.8 1.2.8 0 1.3-.4 1.3-.9 0-.6-.5-.9-1.4-1.3l-.5-.2c-1.4-.6-2.3-1.3-2.3-2.9 0-1.4 1.1-2.5 2.8-2.5 1.2 0 2.1.4 2.7 1.6l-1.5 1c-.3-.6-.7-.8-1.2-.8-.6 0-.9.4-.9.8 0 .6.4.8 1.2 1.2l.5.2c1.7.7 2.6 1.4 2.6 3.1 0 1.8-1.4 2.7-3.2 2.7-1.8 0-3-.9-3.6-2l1.7-1.2zm-6.7.2c.3.5.6.9 1.2.9.6 0 1-.2 1-1.2V11h2v6.6c0 2-.1 3.3-2.8 3.3-1.4 0-2.3-.7-2.8-1.6l1.4-1.4z"
          />
        </svg>
      );
    case "typescript":
      return (
        <svg viewBox="0 0 24 24" className={className}>
          <rect width="24" height="24" rx="3" fill="#3178C6" />
          <path
            fill="#FFFFFF"
            d="M13.5 12.6H11v7.9H8.8v-7.9H6.3V10.8h7.2v1.8zm6.7 5.7c0 1.4-1.1 2.4-2.9 2.4-1.1 0-2.1-.3-2.8-.9v-2c.7.6 1.6 1 2.5 1 .7 0 1.1-.3 1.1-.7 0-.5-.4-.7-1.4-1.1-1.4-.5-2.3-1.2-2.3-2.6 0-1.5 1.2-2.5 3-2.5 1 0 1.8.2 2.5.6v1.9c-.6-.4-1.4-.7-2.2-.7-.7 0-1 .3-1 .7 0 .5.4.7 1.3 1 1.5.5 2.2 1.2 2.2 2.9z"
          />
        </svg>
      );
    case "react":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none">
          <circle cx="12" cy="12" r="2.2" fill="#087EA4" />
          <ellipse cx="12" cy="12" rx="10" ry="3.8" stroke="#087EA4" strokeWidth="1.4" />
          <ellipse
            cx="12"
            cy="12"
            rx="10"
            ry="3.8"
            stroke="#087EA4"
            strokeWidth="1.4"
            transform="rotate(60 12 12)"
          />
          <ellipse
            cx="12"
            cy="12"
            rx="10"
            ry="3.8"
            stroke="#087EA4"
            strokeWidth="1.4"
            transform="rotate(120 12 12)"
          />
        </svg>
      );
    case "nextjs":
      return (
        <svg viewBox="0 0 24 24" className={className}>
          <circle cx="12" cy="12" r="10.5" fill="#0E1330" />
          <path
            d="M8.5 16.5V7.8l7.9 10.2M15.5 7.8v5.8"
            stroke="#FFFFFF"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "tailwindcss":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="#06B6D4">
          <path d="M12.001 4.8c-3.2 0-5.2 1.6-6 4.8 1.2-1.6 2.6-2.2 4.2-1.8.913.228 1.565.89 2.288 1.624C13.666 10.618 15.027 12 18.001 12c3.2 0 5.2-1.6 6-4.8-1.2 1.6-2.6 2.2-4.2 1.8-.913-.228-1.565-.89-2.288-1.624C16.337 6.182 14.976 4.8 12.001 4.8zm-6 7.2c-3.2 0-5.2 1.6-6 4.8 1.2-1.6 2.6-2.2 4.2-1.8.913.228 1.565.89 2.288 1.624 1.177 1.194 2.538 2.576 5.512 2.576 3.2 0 5.2-1.6 6-4.8-1.2 1.6-2.6 2.2-4.2 1.8-.913-.228-1.565-.89-2.288-1.624C10.337 13.382 8.976 12 6.001 12z" />
        </svg>
      );
    case "shadcn":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none">
          <rect width="24" height="24" rx="5" fill="#0E1330" />
          <path
            d="M17.5 11.5L11.5 17.5M16.5 6.5L6.5 16.5"
            stroke="#FFFFFF"
            strokeWidth="2.1"
            strokeLinecap="round"
          />
        </svg>
      );
    case "nodejs":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="#5FA04E">
          <path d="M12 1.85c-.27 0-.55.07-.78.2l-7.44 4.3c-.48.28-.78.8-.78 1.36v8.58c0 .56.3 1.08.78 1.36l1.95 1.12c.95.47 1.27.47 1.7.47 1.4 0 2.2-.85 2.2-2.33v-8.4c0-.12-.1-.22-.22-.22h-.96c-.12 0-.22.1-.22.22v8.4c0 .66-.68 1.31-1.78.76l-2.02-1.16c-.07-.04-.12-.12-.12-.2V7.71c0-.08.05-.16.12-.2l7.44-4.3a.24.24 0 01.24 0l7.44 4.3c.07.04.12.12.12.2v8.58c0 .08-.05.16-.12.2l-7.44 4.3a.24.24 0 01-.24 0l-1.9-1.13c-.06-.03-.13-.04-.19 0-.52.3-.62.34-1.1.51-.12.04-.3.11.07.33l2.49 1.47c.24.14.51.21.78.21s.55-.07.79-.21l7.44-4.3c.48-.28.78-.8.78-1.36V7.71c0-.56-.3-1.08-.78-1.36l-7.44-4.3c-.23-.13-.5-.2-.78-.2z" />
        </svg>
      );
    case "express":
      return (
        <svg viewBox="0 0 24 24" className={className}>
          <rect width="24" height="24" rx="5" fill="#0E1330" />
          <text
            x="12"
            y="16"
            textAnchor="middle"
            fill="#FFFFFF"
            fontSize="11"
            fontWeight="700"
            fontFamily="monospace"
          >
            ex
          </text>
        </svg>
      );
    case "springboot":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="#6DB33F">
          <path d="M21.9 10.6L17.4 2.8a1.4 1.4 0 00-1.2-.7H7.8c-.5 0-1 .3-1.2.7L2.1 10.6a1.4 1.4 0 000 1.4l4.5 7.8c.2.4.7.7 1.2.7h8.4c.5 0 1-.3 1.2-.7l4.5-7.8c.2-.4.2-1 0-1.4zm-9.9 5.6a4.2 4.2 0 110-8.4 4.2 4.2 0 010 8.4z" />
          <circle cx="12" cy="12" r="2.1" fill="#FFFFFF" />
        </svg>
      );
    case "fastapi":
      return (
        <svg viewBox="0 0 24 24" className={className}>
          <circle cx="12" cy="12" r="10.5" fill="#009688" />
          <path
            d="M12.7 5.5L8 13h3.6l-.8 5.5L16 11h-3.6l.3-5.5z"
            fill="#FFFFFF"
          />
        </svg>
      );
    case "mysql":
      return (
        <svg viewBox="0 0 24 24" className={className}>
          <rect width="24" height="24" rx="5" fill="#00618A" />
          <path
            d="M5.5 16.2c2-3.8 5.3-7.7 9.6-8.4 1.5-.2 2.9.4 3.4 1.5-.9-.2-1.9.1-2.3.9 1 .6 1.6 1.5 1.8 2.6-.9-.6-2-.8-3-.4-1.6.7-2.6 2.1-3.3 3.8H9.8c.5-1.3.4-2.5-.5-3.1-1 .9-1.7 2-2.1 3.1H5.5z"
            fill="#FFFFFF"
          />
        </svg>
      );
    case "postgresql":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none">
          <circle cx="12" cy="12" r="10.5" fill="#336791" />
          <path
            d="M8.5 9.5c0-2 1.6-3.2 3.5-3.2s3.5 1.2 3.5 3.2c0 1.4-.5 2.9-1.2 3.8v3.1c0 .9-.7 1.6-1.5 1.6-.6 0-1.1-.4-1.2-1m-3.1-7.5c-1.4.2-2.2 1.4-2 2.9.2 1.3 1.1 2.2 2.2 2.2"
            stroke="#FFFFFF"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        </svg>
      );
    case "supabase":
      return (
        <svg viewBox="0 0 24 24" className={className}>
          <path
            d="M13.6 21.8c-.5.7-1.6.3-1.6-.5v-7.8h8.1c1 0 1.5 1.2.9 2l-7.4 6.3z"
            fill="#3ECF8E"
          />
          <path
            d="M10.4 2.2c.5-.7 1.6-.3 1.6.5v7.8H3.9c-1 0-1.5-1.2-.9-2l7.4-6.3z"
            fill="#3ECF8E"
            fillOpacity="0.72"
          />
        </svg>
      );
    case "dynamodb":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none">
          <rect width="24" height="24" rx="5" fill="#4053D6" />
          <ellipse cx="12" cy="7.5" rx="5.5" ry="2.1" stroke="#FFFFFF" strokeWidth="1.4" />
          <path
            d="M6.5 7.5v9c0 1.2 2.5 2.1 5.5 2.1s5.5-.9 5.5-2.1v-9M6.5 12c0 1.2 2.5 2.1 5.5 2.1s5.5-.9 5.5-2.1"
            stroke="#FFFFFF"
            strokeWidth="1.4"
          />
        </svg>
      );
    case "s3":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none">
          <rect width="24" height="24" rx="5" fill="#E25444" />
          <path
            d="M7 7.5h10l-1.3 9.2c-.1.7-.7 1.3-1.5 1.3H9.8c-.8 0-1.4-.6-1.5-1.3L7 7.5z"
            stroke="#FFFFFF"
            strokeWidth="1.5"
          />
          <ellipse cx="12" cy="7.5" rx="5" ry="1.6" stroke="#FFFFFF" strokeWidth="1.5" />
        </svg>
      );
    case "aws":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none">
          <path
            d="M6.2 12.8l1.6-5.6h1.3l1.6 5.6m-3.8-1.7h3.1m2.5-3.9l1 5.6 1.2-4.2 1.2 4.2 1-5.6"
            stroke="#232F3E"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M4.5 16.5c4.5 2.6 10.4 2.6 14.8 0"
            stroke="#FF9900"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <path d="M18.2 15.6l1.7.6-.6 1.7" stroke="#FF9900" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );
    case "azure":
      return (
        <svg viewBox="0 0 24 24" className={className}>
          <path fill="#0078D4" d="M13.05 4.2L6.8 19.8H2.2L9.4 4.2h3.65z" />
          <path fill="#005BA1" d="M14.2 8.6l-3.1 6.7 5.9 4.5H21.8L14.2 8.6z" />
        </svg>
      );
    case "docker":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="#2496ED">
          <path d="M13.98 11.08h2.12v-2.1h-2.12v2.1zm-2.9 0h2.12v-2.1h-2.12v2.1zm-2.92 0h2.12v-2.1H8.16v2.1zm-2.92 0h2.12v-2.1H5.24v2.1zm5.84-2.85h2.12v-2.1h-2.12v2.1zm-2.92 0h2.12v-2.1H8.16v2.1zm5.82 0h2.12v-2.1h-2.12v2.1zm7.7 3.74c-.4-.27-1.31-.36-2.01-.23-.15-1-.71-1.87-1.43-2.46l-.48-.39-.33.52c-.43.68-.56 1.66-.48 2.47.05.51.22 1.03.5 1.44-.36.2-.8.35-1.32.42-.38.05-12.56.03-13.95.03l-.49.01-.06.48c-.17 1.42.06 2.84.66 4.08 1.07 2.2 3.17 3.32 6.23 3.32 5.42 0 9.6-2.48 11.48-6.83.82.04 2.57.02 3.47-1.69l.15-.29-.94-.88z" />
        </svg>
      );
    case "linux":
      return (
        <svg viewBox="0 0 24 24" className={className}>
          <circle cx="12" cy="12" r="10.5" fill="#0E1330" />
          <ellipse cx="12" cy="14" rx="4.5" ry="5" fill="#FFFFFF" />
          <circle cx="10.2" cy="8.7" r="1.1" fill="#FFFFFF" />
          <circle cx="13.8" cy="8.7" r="1.1" fill="#FFFFFF" />
          <path d="M10.2 10.6L12 12l1.8-1.4H10.2z" fill="#FCC624" />
        </svg>
      );
    case "vps":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none">
          <rect x="3" y="4" width="18" height="6.5" rx="1.5" stroke="#0E1330" strokeWidth="1.6" />
          <rect x="3" y="13.5" width="18" height="6.5" rx="1.5" stroke="#3B3BFF" strokeWidth="1.6" />
          <circle cx="6.5" cy="7.25" r="1" fill="#12A064" />
          <circle cx="6.5" cy="16.75" r="1" fill="#12A064" />
          <path d="M10 7.25h7M10 16.75h7" stroke="#55597A" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );
    case "vercel":
      return (
        <svg viewBox="0 0 24 24" className={className}>
          <path d="M12 3.5L21.5 20H2.5L12 3.5z" fill="#0E1330" />
        </svg>
      );
    case "render":
      return (
        <svg viewBox="0 0 24 24" className={className}>
          <rect width="24" height="24" rx="5" fill="#0E1330" />
          <path
            d="M12.2 6.5a5.5 5.5 0 00-5.5 5.5v5.5h3.1v-5.5a2.4 2.4 0 114.8 0h3.1a5.5 5.5 0 00-5.5-5.5z"
            fill="#46E3B7"
          />
        </svg>
      );
    case "openai":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="#0E1330">
          <path d="M22.28 9.82a5.98 5.98 0 00-.52-4.91 6.05 6.05 0 00-6.51-2.9A6.07 6.07 0 004.98 4.18a5.98 5.98 0 00-4 2.9 6.05 6.05 0 00.74 7.1 5.98 5.98 0 00.51 4.91 6.05 6.05 0 006.51 2.9 5.98 5.98 0 004.52 2.01 6.06 6.06 0 005.78-4.21 5.99 5.99 0 004-2.9 6.06 6.06 0 00-.76-7.07zM13.26 22.43a4.48 4.48 0 01-2.88-1.04l.14-.08 4.78-2.76a.79.79 0 00.4-.68v-6.74l2.02 1.17a.07.07 0 01.04.06v5.58a4.5 4.5 0 01-4.5 4.49zM3.6 18.3a4.47 4.47 0 01-.53-3.01l.14.09 4.78 2.75c.24.14.55.14.79 0l5.84-3.37v2.33a.08.08 0 01-.03.06L9.75 19.95a4.5 4.5 0 01-6.15-1.65zM2.34 7.9a4.49 4.49 0 012.37-1.97V11.6a.77.77 0 00.39.68l5.82 3.36-2.02 1.17a.08.08 0 01-.07 0l-4.83-2.79A4.5 4.5 0 012.34 7.9zm16.6 3.86L13.1 8.36l2.02-1.16a.08.08 0 01.07 0l4.83 2.79a4.49 4.49 0 01-.68 8.1v-5.67a.79.79 0 00-.4-.66zm2-3.02l-.14-.09-4.77-2.78a.78.78 0 00-.79 0L9.41 9.23V6.9a.07.07 0 01.03-.06l4.83-2.79a4.5 4.5 0 016.68 4.66zM8.31 12.86l-2.02-1.16a.08.08 0 01-.04-.06V6.07a4.5 4.5 0 017.38-3.45l-.14.08-4.78 2.76a.79.79 0 00-.4.68v6.72zm1.1-2.36l2.6-1.5 2.6 1.5v3l-2.6 1.5-2.6-1.5v-3z" />
        </svg>
      );
    case "nvidianim":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="#76B900">
          <path d="M8.95 8.75V6.68c.14-.01.28-.02.42-.02 3.88-.12 6.43 3.33 6.43 3.33s-2.75 3.82-5.7 3.82c-.42 0-.8-.07-1.15-.2v-4.27c1.51.18 1.81.85 2.72 2.37l2.02-1.7s-1.47-1.93-3.95-1.93c-.27 0-.53.02-.79.05zm0-4.96v1.84l.42-.03c5.39-.18 8.9 4.42 8.9 4.42s-4.04 4.88-8.24 4.88c-.38 0-.73-.04-1.08-.1v1.13c.29.04.6.06.92.06 3.91 0 6.74-2 9.48-4.36.45.36 2.31 1.25 2.69 1.64-2.6 2.17-8.65 3.93-12.09 3.93-.34 0-.67-.02-.99-.06v1.63h15V3.79H8.95zm0 11.01v-1.2c-2.65-.47-3.39-3.22-3.39-3.22s1.27-1.41 3.39-1.64V7.4c-3.03.24-5.64 2.71-5.64 2.71s1.48 4.29 5.64 4.69zM2.2 3.79v16.42h6.75V18.8C4.09 18.2 2.2 10.1 2.2 10.1s2.62-3.38 6.75-3.65V3.79H2.2z" />
        </svg>
      );
    case "langgraph":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none">
          <circle cx="6" cy="12" r="2.5" stroke="#1C3C3C" strokeWidth="1.7" />
          <circle cx="17" cy="6.5" r="2.5" stroke="#3B3BFF" strokeWidth="1.7" />
          <circle cx="17" cy="17.5" r="2.5" stroke="#12A064" strokeWidth="1.7" />
          <path
            d="M8.2 10.8l6.5-3.2M8.2 13.2l6.5 3.2M17 9v6"
            stroke="#0E1330"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        </svg>
      );
    case "n8n":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none">
          <circle cx="5.5" cy="12" r="2.3" stroke="#EA4B71" strokeWidth="1.8" />
          <circle cx="12" cy="12" r="2.3" stroke="#EA4B71" strokeWidth="1.8" />
          <circle cx="18.5" cy="7.5" r="2.3" stroke="#EA4B71" strokeWidth="1.8" />
          <circle cx="18.5" cy="16.5" r="2.3" stroke="#EA4B71" strokeWidth="1.8" />
          <path
            d="M7.8 12h1.9M14.1 11l2.4-2.2M14.1 13l2.4 2.2"
            stroke="#EA4B71"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
        </svg>
      );
    case "openbot":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none">
          <rect width="24" height="24" rx="5" fill="#0E1330" />
          <circle cx="12" cy="12" r="4.5" stroke="#D6F25B" strokeWidth="1.7" />
          <circle cx="12" cy="12" r="1.6" fill="#3B3BFF" />
          <path
            d="M12 4.5v3M12 16.5v3M4.5 12h3M16.5 12h3"
            stroke="#FFFFFF"
            strokeWidth="1.4"
            strokeLinecap="round"
          />
        </svg>
      );
    case "hermes":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none">
          <rect width="24" height="24" rx="5" fill="#3B3BFF" />
          <path
            d="M7 7v10M17 7v10M7 12h10"
            stroke="#FFFFFF"
            strokeWidth="2.1"
            strokeLinecap="round"
          />
          <circle cx="17" cy="7" r="1.7" fill="#D6F25B" />
        </svg>
      );
    case "git":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="#F05032">
          <path d="M23.546 10.93L13.067.452a1.55 1.55 0 00-2.188 0L8.708 2.627l2.76 2.76a1.838 1.838 0 012.327 2.341l2.658 2.66a1.838 1.838 0 011.9 3.039 1.837 1.837 0 01-2.6 0 1.846 1.846 0 01-.4-1.999l-2.48-2.48v6.53a1.838 1.838 0 01.486 3.012 1.838 1.838 0 01-2.6-2.6c.18-.18.4-.316.64-.397V8.89a1.838 1.838 0 01-.998-2.411L7.674 3.713.454 10.93a1.55 1.55 0 000 2.189l10.48 10.477a1.55 1.55 0 002.186 0l10.426-10.478a1.55 1.55 0 000-2.188z" />
        </svg>
      );
    case "github":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="#181717">
          <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
        </svg>
      );
    case "vscode":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="#007ACC">
          <path d="M23.15 2.587L18.21.21a1.494 1.494 0 00-1.705.29l-9.46 8.63-4.12-3.128a.999.999 0 00-1.276.057L.327 7.261A1 1 0 00.326 8.74L3.899 12 .326 15.26a1 1 0 00.001 1.479L1.65 17.94a.999.999 0 001.276.057l4.12-3.128 9.46 8.63a1.492 1.492 0 001.704.29l4.942-2.377A1.5 1.5 0 0024 20.06V3.939a1.5 1.5 0 00-.85-1.352zm-5.146 14.861L10.826 12l7.178-5.448v10.896z" />
        </svg>
      );
    case "claudecode":
      return (
        <svg viewBox="0 0 24 24" className={className}>
          <rect width="24" height="24" rx="5" fill="#D97757" />
          <path d="M12 5v14M5 12h14M7.05 7.05l9.9 9.9M16.95 7.05l-9.9 9.9" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
    case "clerk":
      return (
        <svg viewBox="0 0 24 24" className={className}>
          <rect width="24" height="24" rx="5" fill="#6C47FF" />
          <text x="12" y="16.2" textAnchor="middle" fontSize="13" fontWeight="700" fontFamily="ui-sans-serif, system-ui, sans-serif" fill="#FFFFFF">C</text>
        </svg>
      );
    case "zorcha":
      return (
        <svg viewBox="0 0 24 24" className={className}>
          <rect width="24" height="24" rx="5" fill="#0E1330" />
          <text x="12" y="16.2" textAnchor="middle" fontSize="13" fontWeight="700" fontFamily="ui-sans-serif, system-ui, sans-serif" fill="#D6F25B">Z</text>
        </svg>
      );
    case "composio":
      return (
        <svg viewBox="0 0 24 24" className={className}>
          <rect width="24" height="24" rx="5" fill="#111111" />
          <text x="12" y="16.2" textAnchor="middle" fontSize="9" fontWeight="700" fontFamily="ui-sans-serif, system-ui, sans-serif" fill="#FFFFFF">Co</text>
        </svg>
      );
    case "mcp":
      return (
        <svg viewBox="0 0 24 24" className={className}>
          <rect width="24" height="24" rx="5" fill="#0E1330" />
          <text x="12" y="16.2" textAnchor="middle" fontSize="9" fontWeight="700" fontFamily="ui-sans-serif, system-ui, sans-serif" fill="#FFFFFF">MCP</text>
        </svg>
      );
    case "antigravity":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none">
          <rect width="24" height="24" rx="5" fill="#0E1330" />
          <path
            d="M12 4.8L18.2 18.2h-2.8l-3.4-7.5-3.4 7.5H5.8L12 4.8z"
            fill="#FFFFFF"
          />
          <circle cx="12" cy="16.2" r="2" fill="#D6F25B" />
        </svg>
      );
  }
}
