import type { IconName } from "@/data/site-content";

interface ServiceIconProps {
  name: IconName;
  className?: string;
}

/**
 * Rich, multi-tone vector icons for the service cards on the Home page and /services catalog.
 */
export function ServiceIcon({ name, className = "w-[24px] h-[24px]" }: ServiceIconProps) {
  switch (name) {
    case "terminal":
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <rect
            x="2.5"
            y="4"
            width="19"
            height="16"
            rx="3"
            fill="#F3EFEA"
            stroke="#1E1B17"
            strokeWidth="1.5"
          />
          <path d="M2.5 8.5h19" stroke="#1E1B17" strokeWidth="1.4" />
          <circle cx="5.5" cy="6.2" r="0.8" fill="#9B4500" />
          <circle cx="8" cy="6.2" r="0.8" fill="#00513B" />
          <path
            d="m7.5 12.2 2.4 2-2.4 2M11.8 16.2h4.7"
            stroke="#00513B"
            strokeWidth="1.7"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );

    case "shopping_bag":
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path
            d="M8.5 8V6.5a3.5 3.5 0 0 1 7 0V8"
            stroke="#1E1B17"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
          <path
            d="M5 8.5h14l1 11.5a1.5 1.5 0 0 1-1.5 1.6h-13A1.5 1.5 0 0 1 4 20L5 8.5Z"
            fill="#FAF8F5"
            stroke="#1E1B17"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <circle cx="15.5" cy="14.5" r="3" fill="#00513B" />
          <path
            d="m14.3 14.5.9.9 1.6-1.7"
            stroke="#FFFFFF"
            strokeWidth="1.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path d="M7.5 12.5h3.5" stroke="#9B4500" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );

    case "smartphone":
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <rect
            x="6"
            y="2.5"
            width="12"
            height="19"
            rx="2.8"
            fill="#FAF8F5"
            stroke="#1E1B17"
            strokeWidth="1.6"
          />
          <rect x="8.5" y="6.5" width="7" height="4.2" rx="1" fill="#00513B" />
          <rect x="8.5" y="12.2" width="3.1" height="3.1" rx="0.8" fill="#9B4500" />
          <rect x="12.4" y="12.2" width="3.1" height="3.1" rx="0.8" fill="#1B6B51" />
          <path d="M10.5 18.4h3" stroke="#1E1B17" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );

    case "hub":
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path
            d="M12 12 6.5 6.5M12 12l5.5-5.5M12 12l-5.5 5.5M12 12l5.5 5.5"
            stroke="#1E1B17"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
          <circle cx="6" cy="6" r="2.2" fill="#F3EFEA" stroke="#1E1B17" strokeWidth="1.4" />
          <circle cx="18" cy="6" r="2.2" fill="#F3EFEA" stroke="#9B4500" strokeWidth="1.4" />
          <circle cx="6" cy="18" r="2.2" fill="#F3EFEA" stroke="#9B4500" strokeWidth="1.4" />
          <circle cx="18" cy="18" r="2.2" fill="#F3EFEA" stroke="#1E1B17" strokeWidth="1.4" />
          <circle cx="12" cy="12" r="3.4" fill="#00513B" />
          <circle cx="12" cy="12" r="1.2" fill="#FFFFFF" />
        </svg>
      );

    case "neurology":
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path
            d="M9.5 4.5a3.2 3.2 0 0 0-3.2 3.2c0 .4.1.7.2 1a3 3 0 0 0-2 2.8c0 1 .5 1.9 1.3 2.5a3 3 0 0 0 2.7 4.3h1.5V4.5h-.5Zm5 0a3.2 3.2 0 0 1 3.2 3.2c0 .4-.1.7-.2 1a3 3 0 0 1 2 2.8c0 1-.5 1.9-1.3 2.5a3 3 0 0 1-2.7 4.3H14V4.5h.5Z"
            fill="#FAF8F5"
            stroke="#1E1B17"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <circle cx="9.2" cy="9.5" r="1.3" fill="#00513B" />
          <circle cx="14.8" cy="9.5" r="1.3" fill="#9B4500" />
          <circle cx="9.2" cy="14.2" r="1.3" fill="#9B4500" />
          <circle cx="14.8" cy="14.2" r="1.3" fill="#00513B" />
          <path d="M10.5 9.5h3M10.5 14.2h3" stroke="#1E1B17" strokeWidth="1.2" />
        </svg>
      );

    case "campaign":
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path
            d="M4 17.5 9.5 12l3.5 3.5L19.5 8"
            stroke="#00513B"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M15.5 8h4v4"
            stroke="#00513B"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <rect x="4" y="18.5" width="3" height="2.5" rx="0.6" fill="#9B4500" />
          <rect x="9.5" y="15.5" width="3" height="5.5" rx="0.6" fill="#1E1B17" />
          <rect x="15" y="12.5" width="3" height="8.5" rx="0.6" fill="#1B6B51" />
        </svg>
      );

    case "groups":
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <circle cx="9.5" cy="8" r="2.7" fill="#00513B" />
          <path
            d="M4.5 18.5a5 5 0 0 1 10 0"
            fill="#FAF8F5"
            stroke="#00513B"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
          <circle cx="16.2" cy="9.2" r="2.2" fill="#9B4500" />
          <path
            d="M14.5 18.5h5a3.8 3.8 0 0 0-3.8-4.2"
            stroke="#1E1B17"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
        </svg>
      );

    case "architecture":
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <rect
            x="3.5"
            y="12.5"
            width="8"
            height="8"
            rx="1.5"
            fill="#FAF8F5"
            stroke="#1E1B17"
            strokeWidth="1.5"
          />
          <rect
            x="12.5"
            y="12.5"
            width="8"
            height="8"
            rx="1.5"
            fill="#00513B"
          />
          <rect
            x="8"
            y="3.5"
            width="8"
            height="8"
            rx="1.5"
            fill="#F3EFEA"
            stroke="#9B4500"
            strokeWidth="1.5"
          />
        </svg>
      );

    case "person_add":
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <circle cx="9.5" cy="8.5" r="3" fill="#FAF8F5" stroke="#1E1B17" strokeWidth="1.5" />
          <path
            d="M4 19a5.5 5.5 0 0 1 11 0"
            fill="#FAF8F5"
            stroke="#1E1B17"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
          <circle cx="17.5" cy="12" r="3.5" fill="#00513B" />
          <path
            d="M17.5 10.4v3.2M15.9 12h3.2"
            stroke="#FFFFFF"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        </svg>
      );

    case "tune":
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path
            d="M4 7h16M4 12h16M4 17h16"
            stroke="#1E1B17"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
          <circle cx="9" cy="7" r="2.3" fill="#00513B" />
          <circle cx="15.5" cy="12" r="2.3" fill="#9B4500" />
          <circle cx="10.5" cy="17" r="2.3" fill="#00513B" />
        </svg>
      );

    default:
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <rect x="4" y="4" width="16" height="16" rx="3" stroke="#00513B" strokeWidth="1.7" />
        </svg>
      );
  }
}
