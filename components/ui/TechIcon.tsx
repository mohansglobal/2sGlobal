interface TechIconProps {
  name: string;
  className?: string;
}

const KEY_ALIASES: Record<string, string> = {
  javascript: "javascript",
  "kotlin-android": "kotlin",
  kotlin: "kotlin",
  "react-native": "react",
  react: "react",
  flutter: "flutter",
  nextjs: "nextjs",
  "next.js": "nextjs",
  typescript: "typescript",
  "tailwind css": "tailwind",
  tailwind: "tailwind",
  php: "php",
  "php & laravel": "php",
  express: "express",
  "express.js": "express",
  nodejs: "nodejs",
  "node.js": "nodejs",
  python: "python",
  ".net core": "dotnet",
  java: "java",
  "java spring": "spring",
  swift: "swift",
  mongodb: "mongodb",
  "sql-database": "sql",
  mysql: "mysql",
  postgresql: "postgresql",
  redis: "redis",
  aws: "aws",
  docker: "docker",
  kubernetes: "kubernetes",
  "github actions": "github",
  pytorch: "pytorch",
  tensorflow: "tensorflow",
  "openai & agents": "openai",
  langchain: "langchain",
  salesforce: "salesforce",
};

function resolveTechKey(name: string): string {
  const normalized = name.trim().toLowerCase();
  return KEY_ALIASES[normalized] ?? "default";
}

/**
 * Crisp inline vector technology icon supporting all stacks on /hire-us and the home TechStackSection.
 */
export function TechIcon({ name, className = "w-[22px] h-[22px]" }: TechIconProps) {
  const key = resolveTechKey(name);

  switch (key) {
    case "javascript":
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <rect x="2" y="2" width="20" height="20" rx="3" fill="#F7DF1E" />
          <path
            d="M11.6 17.6c0 1.4-.8 2.2-2.1 2.2-.9 0-1.6-.4-2-1.1l1.1-.7c.2.4.5.6.9.6.4 0 .6-.2.6-.9v-5.2h1.5v5.1Zm2.3.4c.5.4 1.1.7 1.8.7.7 0 1.1-.3 1.1-.7 0-.5-.4-.7-1.2-1-1.1-.4-1.9-.9-1.9-2 0-1.2.9-2 2.3-2 .8 0 1.5.2 2 .6l-.7 1.1c-.4-.3-.9-.4-1.3-.4-.6 0-.9.3-.9.6 0 .4.4.6 1.2.9 1.2.4 1.9 1 1.9 2.1 0 1.3-1 2.1-2.5 2.1-1 0-1.9-.3-2.5-.9l.7-1.1Z"
            fill="#1E1B17"
          />
        </svg>
      );

    case "kotlin":
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M3 3h18L12 12l9 9H3V3Z" fill="#7F52FF" />
          <path d="M3 3h9l-9 9.4V3Z" fill="#C711E1" />
        </svg>
      );

    case "react":
      return (
        <svg
          className={className}
          viewBox="0 0 24 24"
          fill="none"
          stroke="#0891B2"
          strokeWidth="1.6"
          aria-hidden="true"
        >
          <circle cx="12" cy="12" r="2.1" fill="#0891B2" stroke="none" />
          <ellipse cx="12" cy="12" rx="9.5" ry="3.9" />
          <ellipse cx="12" cy="12" rx="9.5" ry="3.9" transform="rotate(60 12 12)" />
          <ellipse cx="12" cy="12" rx="9.5" ry="3.9" transform="rotate(120 12 12)" />
        </svg>
      );

    case "flutter":
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M13.6 2.5 4.2 11.9l2.9 2.9 12.3-12.3h-5.8Z" fill="#47C5FB" />
          <path d="M13.6 11.2 8.6 16.2l2.9 2.9 7.9-7.9h-5.8Z" fill="#47C5FB" />
          <path d="m11.5 19.1 2.1 2.4h5.8l-5-5-2.9 2.6Z" fill="#00569E" />
          <path d="m8.6 16.2 2.9-2.9 2.9 2.9-2.9 2.9-2.9-2.9Z" fill="#00B5F8" />
        </svg>
      );

    case "nextjs":
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <circle cx="12" cy="12" r="10" fill="#1E1B17" />
          <path
            d="M8.6 16.5V7.8h1.5l5.9 7.6V7.8h1.3v8.7h-1.4L9.9 9v7.5H8.6Z"
            fill="#FFFFFF"
          />
        </svg>
      );

    case "typescript":
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <rect x="2.5" y="2.5" width="19" height="19" rx="3" fill="#2563EB" />
          <path
            d="M7 11.2h4.4v1.3H9.9v4.9H8.5v-4.9H7v-1.3Zm5.4 4.7c.4.3 1 .5 1.6.5.7 0 1.1-.3 1.1-.7 0-.5-.4-.7-1.2-1-1.1-.4-1.7-.9-1.7-1.9 0-1.1.9-1.8 2.2-1.8.7 0 1.4.2 1.8.4l-.4 1.2c-.3-.2-.8-.4-1.4-.4-.6 0-1 .3-1 .6 0 .4.4.6 1.2.9 1.1.4 1.7 1 1.7 2 0 1.1-.9 1.9-2.4 1.9-.8 0-1.6-.2-2-.5l.5-1.2Z"
            fill="#FFFFFF"
          />
        </svg>
      );

    case "tailwind":
      return (
        <svg className={className} viewBox="0 0 24 24" fill="#06B6D4" aria-hidden="true">
          <path d="M12 6c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.31.74 1.91 1.35C13.39 10.83 14.52 12 17 12c2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.31-.74-1.91-1.35C15.61 7.17 14.48 6 12 6ZM7 12c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.31.74 1.91 1.35C8.39 16.83 9.52 18 12 18c2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.31-.74-1.91-1.35C10.61 13.17 9.48 12 7 12Z" />
        </svg>
      );

    case "php":
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <ellipse cx="12" cy="12" rx="10.5" ry="6.2" fill="#4F5B93" />
          <path
            d="M5.4 14.5 6.4 9.6h2c1.1 0 1.7.6 1.5 1.6-.2 1.1-1 1.7-2.1 1.7H6.9l-.3 1.6H5.4Zm1.7-2.6h.7c.5 0 .9-.2 1-.7.1-.4-.1-.6-.6-.6h-.7l-.4 1.3Zm3.6 2.6 1.3-6.2h1.2l-.3 1.3h1c1 0 1.5.5 1.3 1.4l-.7 3.5h-1.2l.6-3.1c.1-.4 0-.6-.5-.6h-.8l-.8 3.7h-1.1Zm4.9 0 1-4.9h2c1.1 0 1.7.6 1.5 1.6-.2 1.1-1 1.7-2.1 1.7h-.9l-.3 1.6h-1.2Zm1.7-2.6h.7c.5 0 .9-.2 1-.7.1-.4-.1-.6-.6-.6h-.7l-.4 1.3Z"
            fill="#FFFFFF"
          />
        </svg>
      );

    case "express":
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <rect
            x="2"
            y="4"
            width="20"
            height="16"
            rx="3.5"
            fill="#1E1B17"
          />
          <path
            d="M11.1 13.7c-.4.9-1.3 1.5-2.5 1.5-1.6 0-2.7-1.1-2.7-2.9 0-1.8 1.1-3 2.6-3 1.6 0 2.6 1.1 2.6 2.8v.4H7.2c.1 1 .7 1.6 1.5 1.6.6 0 1.1-.3 1.3-.8l1.1.4Zm-1.3-2c-.1-.8-.6-1.3-1.3-1.3-.7 0-1.2.5-1.3 1.3h2.6Zm2.5 3.4 2-2.9-1.9-2.7h1.4l1.2 1.8 1.2-1.8h1.4l-1.9 2.7 2 2.9h-1.4l-1.3-2-1.3 2h-1.4Z"
            fill="#FFFFFF"
          />
        </svg>
      );

    case "nodejs":
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path
            d="M12 2.2 20.5 7v10L12 21.8 3.5 17V7L12 2.2Z"
            fill="#15803D"
          />
          <path
            d="M9.6 15.1V8.9h1.2l2.6 4.1V8.9h1.1v6.2h-1.2l-2.6-4.1v4.1H9.6Z"
            fill="#FFFFFF"
          />
        </svg>
      );

    case "python":
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path
            d="M11.9 2.5c-2.6 0-2.5 1.1-2.5 1.1v1.2h2.6v.4H7.5S5.3 4.9 5.3 8.4s1.9 3.4 1.9 3.4h1.1V10s-.1-1.9 1.9-1.9h3.3s1.8 0 1.8-1.8V4.1s.3-1.6-3.4-1.6Zm-1.5.9c.3 0 .6.3.6.6s-.3.6-.6.6-.6-.3-.6-.6.3-.6.6-.6Z"
            fill="#3776AB"
          />
          <path
            d="M12.1 21.5c2.6 0 2.5-1.1 2.5-1.1v-1.2H12v-.4h4.5s2.2.3 2.2-3.2-1.9-3.4-1.9-3.4h-1.1V14s.1 1.9-1.9 1.9h-3.3s-1.8 0-1.8 1.8v2.2s-.3 1.6 3.4 1.6Zm1.5-.9c-.3 0-.6-.3-.6-.6s.3-.6.6-.6.6.3.6.6-.3.6-.6.6Z"
            fill="#FFD43B"
          />
        </svg>
      );

    case "dotnet":
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <rect x="2" y="3" width="20" height="18" rx="3" fill="#512BD4" />
          <path
            d="M5.7 15.3c-.4 0-.7-.3-.7-.7s.3-.7.7-.7.7.3.7.7-.3.7-.7.7Zm2.4 0v-5h1.1l2.1 3.3v-3.3h1v5h-1.1l-2.1-3.3v3.3H8.1Zm5.5 0v-5h3v1h-1.9v1h1.7v.9h-1.7v1.1h2v1h-3.1Zm4.9 0v-4h-1.3v-1h3.7v1h-1.3v4h-1.1Z"
            fill="#FFFFFF"
          />
        </svg>
      );

    case "java":
      return (
        <svg
          className={className}
          viewBox="0 0 24 24"
          fill="none"
          stroke="#B45309"
          strokeWidth="1.7"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M10 3.5c1 .9 1 1.9 0 2.8M13.5 3c1.1 1 1.1 2.2 0 3.2" />
          <path d="M6 10h9v4.5a4.5 4.5 0 0 1-9 0V10Z" fill="#FDE68A" />
          <path d="M15 11h1.8a2.2 2.2 0 0 1 0 4.4H15" />
          <path d="M5 19.5h12" stroke="#1D4ED8" />
        </svg>
      );

    case "spring":
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path
            d="M19.8 4.4c-6.8-.5-13.2 2.6-15.2 8.7-.9 2.7-.2 5.4 1.6 7.1 2.8 1.5 6.8 1.4 9.9-.7 3.6-2.5 4.9-8 3.7-15.1Z"
            fill="#6DB33F"
          />
          <path
            d="M7.5 17.5c2.2-3.4 5.9-6.2 10.2-8.2"
            stroke="#FFFFFF"
            strokeWidth="1.7"
            strokeLinecap="round"
          />
        </svg>
      );

    case "swift":
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <rect x="2.5" y="2.5" width="19" height="19" rx="4.5" fill="#F05138" />
          <path
            d="M17.3 15.6c.4.8.6 1.5.6 1.5-1-.7-2-.4-2.8-.1-1.9.8-4.7.5-7.4-1.4-2.3-1.6-3.7-3.7-3.7-3.7 2.2 1.4 4.6 1.7 6.3 1.3-2.4-2-4.6-4.9-4.6-4.9 2.5 1.9 5.5 3.6 5.5 3.6-1.4-2-2.7-4.5-2.7-4.5 3.5 3 6.8 6.4 6.8 6.4.8-1.9.2-4.4.2-4.4 2.4 2.2 2.7 5.5 1.8 7.2Z"
            fill="#FFFFFF"
          />
        </svg>
      );

    case "mongodb":
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path
            d="M12.2 2.3s4.8 4.4 4.8 10.2c0 4.4-3.1 7.2-4.5 8.1l-.3 1.3h-.7l-.2-1.3c-1.5-.9-4.5-3.7-4.5-8.1 0-5.8 5.4-10.2 5.4-10.2Z"
            fill="#15803D"
          />
          <path d="M12 5.5v14.8" stroke="#D1FAE5" strokeWidth="1.2" strokeLinecap="round" />
        </svg>
      );

    case "sql":
    case "mysql":
    case "postgresql":
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <ellipse
            cx="12"
            cy="6"
            rx="7.5"
            ry="2.8"
            fill={key === "mysql" ? "#0284C7" : "#1D4ED8"}
          />
          <path
            d="M4.5 6v12c0 1.5 3.4 2.8 7.5 2.8s7.5-1.3 7.5-2.8V6"
            stroke={key === "mysql" ? "#0284C7" : "#1D4ED8"}
            strokeWidth="1.7"
            fill="#EFF6FF"
          />
          <ellipse
            cx="12"
            cy="6"
            rx="7.5"
            ry="2.8"
            fill={key === "mysql" ? "#0284C7" : "#1D4ED8"}
          />
          <path
            d="M4.5 10.2c0 1.5 3.4 2.8 7.5 2.8s7.5-1.3 7.5-2.8M4.5 14.3c0 1.5 3.4 2.8 7.5 2.8s7.5-1.3 7.5-2.8"
            stroke={key === "mysql" ? "#0284C7" : "#1D4ED8"}
            strokeWidth="1.5"
          />
        </svg>
      );

    case "redis":
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="m12 14.2 8.5-3.4L12 7.4 3.5 10.8 12 14.2Z" fill="#DC2626" />
          <path
            d="m3.5 13.7 8.5 3.4 8.5-3.4"
            stroke="#DC2626"
            strokeWidth="1.7"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="m3.5 16.6 8.5 3.4 8.5-3.4"
            stroke="#991B1B"
            strokeWidth="1.7"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="12" cy="10.7" r="1.2" fill="#FFFFFF" />
        </svg>
      );

    case "aws":
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path
            d="M6.8 14.2h10.8a3.4 3.4 0 0 0 .5-6.7A5.2 5.2 0 0 0 7.7 6.8a4 4 0 0 0-.9 7.4Z"
            fill="#F3F4F6"
            stroke="#1E1B17"
            strokeWidth="1.5"
          />
          <path
            d="M5 17.5c4.2 2.4 9.8 2.4 14 0"
            stroke="#EA580C"
            strokeWidth="1.9"
            strokeLinecap="round"
          />
          <path
            d="m17.3 16.2 2.1 1.1-.7 2.2"
            stroke="#EA580C"
            strokeWidth="1.7"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );

    case "docker":
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path
            d="M7 9h2.2v2.2H7V9Zm2.8 0H12v2.2H9.8V9Zm2.8 0h2.2v2.2h-2.2V9Zm-2.8-2.8H12v2.2H9.8V6.2Zm2.8 0h2.2v2.2h-2.2V6.2Z"
            fill="#0284C7"
          />
          <path
            d="M3.2 12.6h15.2c1.2 0 2-.5 2.6-1.4.4.8.4 2.1-.3 3.2-1.2 2.1-3.6 3.8-7.7 3.8-5.2 0-9.1-2.4-9.8-5.6Z"
            fill="#0284C7"
          />
        </svg>
      );

    case "kubernetes":
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path
            d="M12 2.5 19.6 6.2 21.5 14.3 16.2 20.8H7.8L2.5 14.3 4.4 6.2 12 2.5Z"
            fill="#2563EB"
          />
          <circle cx="12" cy="12" r="3.4" stroke="#FFFFFF" strokeWidth="1.5" />
          <path
            d="M12 5.4v3.2M12 15.4v3.2M6.2 8.9l2.7 1.6M15.1 13.5l2.7 1.6M6.2 15.1l2.7-1.6M15.1 10.5l2.7-1.6"
            stroke="#FFFFFF"
            strokeWidth="1.4"
            strokeLinecap="round"
          />
        </svg>
      );

    case "github":
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <circle cx="7" cy="6.5" r="2.2" stroke="#1E1B17" strokeWidth="1.7" />
          <circle cx="7" cy="17.5" r="2.2" stroke="#1E1B17" strokeWidth="1.7" />
          <circle cx="17" cy="12" r="2.4" fill="#00513B" />
          <path
            d="M7 8.7v6.6M9.2 6.5h3.3c1.3 0 2.3 1 2.3 2.3v1.1"
            stroke="#1E1B17"
            strokeWidth="1.7"
            strokeLinecap="round"
          />
        </svg>
      );

    case "pytorch":
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path
            d="M16.2 7.8a6 6 0 1 1-8.4 0l3.1-3.1 1.4 1.4-3.1 3.1a4 4 0 1 0 5.6 5.6 4 4 0 0 0 0-5.6l1.4-1.4Z"
            fill="#EE4C2C"
          />
          <circle cx="14.5" cy="5.6" r="1.2" fill="#EE4C2C" />
        </svg>
      );

    case "tensorflow":
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M12 2.6 4 7.2v4.1l4.8-2.8V20l3.2 1.8V2.6Z" fill="#FF6F00" />
          <path
            d="m12 2.6 8 4.6v4.1l-4.8-2.8v3.1l2.8 1.6v3.3l-2.8-1.6v5.1L12 21.8V2.6Z"
            fill="#FFA000"
          />
        </svg>
      );

    case "openai":
      return (
        <svg
          className={className}
          viewBox="0 0 24 24"
          fill="none"
          stroke="#00513B"
          strokeWidth="1.6"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M12 3.2 16 5.5v4.6l-4 2.3-4-2.3V5.5L12 3.2Z" />
          <path d="M16 10.1 20 12.4v4.6l-4 2.3-4-2.3v-4.6l4-2.3Z" />
          <path d="M8 10.1 12 12.4V17l-4 2.3L4 17v-4.6l4-2.3Z" />
        </svg>
      );

    case "langchain":
      return (
        <svg
          className={className}
          viewBox="0 0 24 24"
          fill="none"
          stroke="#00513B"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M10 13a4.5 4.5 0 0 0 6.4.4l2.1-2.1a4.5 4.5 0 0 0-6.4-6.4L10.8 6.2" />
          <path d="M14 11a4.5 4.5 0 0 0-6.4-.4l-2.1 2.1a4.5 4.5 0 0 0 6.4 6.4l1.3-1.3" />
        </svg>
      );

    case "salesforce":
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path
            d="M10.1 5.6a4.4 4.4 0 0 1 7.6 1.8 3.6 3.6 0 0 1 3.7 3.6 3.7 3.7 0 0 1-3.6 3.7h-.4a3.3 3.3 0 0 1-5.8 1.4 3.4 3.4 0 0 1-5.3-1.2 3.2 3.2 0 0 1-3.7-3.1 3.3 3.3 0 0 1 2.7-3.2 4.1 4.1 0 0 1 4.8-3Z"
            fill="#00A1E0"
          />
          <path
            d="M9.7 13.6c.4.3.9.4 1.4.4.6 0 .9-.2.9-.6 0-.4-.3-.6-1-.8-.9-.3-1.4-.7-1.4-1.5 0-.9.7-1.5 1.8-1.5.6 0 1.2.1 1.6.4l-.4.9c-.3-.2-.7-.3-1.1-.3-.5 0-.8.2-.8.5 0 .3.3.5 1 .7.9.3 1.5.8 1.5 1.6 0 1-.8 1.6-2 1.6-.7 0-1.4-.2-1.8-.5l.3-.9Z"
            fill="#FFFFFF"
          />
        </svg>
      );

    default:
      return (
        <svg
          className={className}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          aria-hidden="true"
        >
          <path d="m8 8-4 4 4 4M16 8l4 4-4 4M13.5 6l-3 12" />
        </svg>
      );
  }
}
