export type Platform = 'instagram' | 'tiktok' | 'youtube';

export type PostType = 'image' | 'video';

export type PhoneType = 'iphone' | 'android';

export interface Account {
  id: string;
  platform: Platform;
  username: string;
  displayName: string;
  profileImage: string;
  followers: number;
  following: number;
  posts: number;
  verified?: boolean;
}

export interface PostContent {
  id: string;
  type: PostType;
  url: string; // Image URL or video thumbnail
  videoUrl?: string; // For video posts
  caption?: string;
  hashtags?: string[];
  scheduledDate?: Date;
}

export interface Post {
  id: string;
  content: PostContent;
  accounts: Account['id'][]; // Array of account IDs this post will be published to
}

export interface Configuration {
  instagram: Account[];
  tiktok: Account[];
  youtube: Account[];
}

export interface SocialGridData {
  configuration: Configuration;
  posts: Post[];
}

export interface SocialGridPreviewProps {
  data: SocialGridData;
  showAccountSwitcher?: boolean;
  showPhoneOutline?: boolean;
  phoneType?: PhoneType;
  forcePlatform?: Platform;
  selectedAccountId?: string;
  onAccountChange?: (accountId: string) => void;
}
