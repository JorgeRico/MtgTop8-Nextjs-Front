export type SharePlatform = 'facebook' | 'twitter' | 'whatsapp';

export interface ShareProps {
    url: string;
    title: string;
}

export type Feedback = 'copied' | 'failed' | null;

export const platforms = [
  { id: 'facebook', label: 'Facebook', icon: 'f', badge: 'bg-[#1877F2] text-white' },
  { id: 'twitter', label: 'Twitter / X', icon: '𝕏', badge: 'bg-on-surface text-surface' },
  { id: 'whatsapp', label: 'WhatsApp', icon: '💬', badge: 'bg-[#25D366] text-white' },
] as const;


interface ShareData {
  url: string;
  title: string;
}

/**
 * Generate Facebook share URL with pre-filled post text
 */
export const getFacebookShareUrl = ({ url, title }: ShareData): string => {
  return `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`;
};

/**
 * Generate Twitter/X share URL with pre-filled tweet text
 */
export const getTwitterShareUrl = ({ url, title }: ShareData): string => {
  return `https://twitter.com/intent/tweet?url=${encodeURIComponent(url)}&text=${encodeURIComponent(title)}`;
};

/**
 * Generate WhatsApp share URL for text message
 */
export const getWhatsAppShareUrl = ({ url, title }: ShareData): string => {
  const message = `*${title}*\n\n${url}`;
  return `https://api.whatsapp.com/send?text=${encodeURIComponent(message)}`;
};

/**
 * Get share URL based on platform
 */
export const getShareUrl = (platform: SharePlatform, data: ShareData): string => {
  switch (platform) {
    case 'facebook':
      return getFacebookShareUrl(data);
    case 'twitter':
      return getTwitterShareUrl(data);
    case 'whatsapp':
      return getWhatsAppShareUrl(data);
    default:
      throw new Error(`Unknown share platform: ${platform}`);
  }
};
