export type SocialPlatformId =
  | 'instagram'
  | 'youtube'
  | 'facebook'
  | 'whatsapp'
  | 'github'
  | 'linkedin';

interface SocialIconProps {
  platform: SocialPlatformId;
  className?: string;
}

export function SocialIcon({ platform, className = 'h-4 w-4' }: SocialIconProps) {
  switch (platform) {
    case 'instagram':
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.9"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={className}
          aria-hidden="true"
        >
          <rect x="2.5" y="2.5" width="19" height="19" rx="5" />
          <circle cx="12" cy="12" r="4.2" />
          <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
        </svg>
      );

    case 'youtube':
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.9"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={className}
          aria-hidden="true"
        >
          <rect x="2.5" y="5" width="19" height="14" rx="4" />
          <polygon points="10,9 15.5,12 10,15" fill="currentColor" stroke="none" />
        </svg>
      );

    case 'facebook':
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.9"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={className}
          aria-hidden="true"
        >
          <path d="M15 3h-3a4.5 4.5 0 0 0-4.5 4.5V10H5v4h2.5v7h4v-7H14.5l1-4h-4V7.5A1.5 1.5 0 0 1 13 6h2V3z" />
        </svg>
      );

    case 'whatsapp':
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.9"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={className}
          aria-hidden="true"
        >
          <path d="M20.5 11.7a8.5 8.5 0 0 1-12.6 7.4L3.5 20.5l1.4-4.2a8.5 8.5 0 1 1 15.6-4.6Z" />
          <path d="M9.4 8.9c.2-.4.4-.4.7-.4h.5c.2 0 .4.1.5.4l.7 1.7c.1.3.1.5-.1.7l-.5.6c-.1.2-.2.3-.1.5.4.8 1.2 1.6 2 2 .2.1.4 0 .5-.1l.6-.5c.2-.2.4-.2.7-.1l1.7.7c.3.1.4.3.4.5v.5c0 .3 0 .5-.4.7-.6.3-1.4.4-2.4.1-1.9-.5-4.3-2.9-4.8-4.8-.3-1-.2-1.8.1-2.4Z" />
        </svg>
      );

    case 'github':
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.9"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={className}
          aria-hidden="true"
        >
          <path d="M9 19c-4.5 1.4-4.5-2.3-6.3-2.8m12.6 5.6v-3.5a3 3 0 0 0-.8-2.4c2.8-.3 5.8-1.4 5.8-6.2a4.8 4.8 0 0 0-1.3-3.4 4.5 4.5 0 0 0-.1-3.3s-1.1-.3-3.5 1.3a12.1 12.1 0 0 0-6.4 0C6.4 2.7 5.3 3 5.3 3a4.5 4.5 0 0 0-.1 3.3A4.8 4.8 0 0 0 3.9 9.7c0 4.8 3 5.9 5.8 6.2a3 3 0 0 0-.8 2.3v3.6" />
        </svg>
      );

    case 'linkedin':
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.9"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={className}
          aria-hidden="true"
        >
          <rect x="3" y="3" width="18" height="18" rx="3.5" />
          <line x1="8" y1="10.5" x2="8" y2="16.5" />
          <circle cx="8" cy="7.5" r="0.9" fill="currentColor" stroke="none" />
          <path d="M12 16.5v-6m0 2.5a2.5 2.5 0 0 1 5 0v3.5" />
        </svg>
      );
  }
}
