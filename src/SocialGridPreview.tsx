import React, { useState, useMemo } from 'react';
import { SocialGridPreviewProps, Account, Post, Platform } from './types';
import { cn } from './utils';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { 
  DropdownMenu, 
  DropdownMenuContent, 
  DropdownMenuItem, 
  DropdownMenuTrigger 
} from '@/components/ui/dropdown-menu';
import { AspectRatio } from '@/components/ui/aspect-ratio';
import { ChevronDown, Play, CheckCircle } from 'lucide-react';

// Phone mockup components
const PhoneMockup: React.FC<{ 
  children: React.ReactNode; 
  phoneType: 'iphone' | 'android';
  showOutline: boolean;
}> = ({ children, phoneType, showOutline }) => {
  if (!showOutline) {
    return <div className="w-full max-w-sm mx-auto">{children}</div>;
  }

  return (
    <div className={cn(
      "relative mx-auto bg-foreground rounded-[3rem] p-2 shadow-xl",
      phoneType === 'iphone' ? 'w-[375px] h-[812px]' : 'w-[360px] h-[800px]'
    )}>
      <div className="bg-background rounded-[2.5rem] overflow-hidden h-full relative">
        {/* iPhone Live Activity Pill */}
        {phoneType === 'iphone' && (
          <div className="absolute top-2 left-1/2 transform -translate-x-1/2 w-32 h-6 bg-foreground rounded-full z-20 shadow-lg" />
        )}
        
        {/* Content with proper padding for iPhone pill */}
        <div className={cn(
          "h-full flex flex-col",
          phoneType === 'iphone' ? 'pt-10' : 'pt-0'
        )}>
          {children}
        </div>
      </div>
    </div>
  );
};

// Account switcher dropdown
const AccountSwitcher: React.FC<{
  accounts: Account[];
  selectedAccount: Account;
  onAccountChange: (accountId: string) => void;
}> = ({ accounts, selectedAccount, onAccountChange }) => {
  return (
    <div className="mb-4 flex justify-center">
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="outline" className="flex items-center space-x-2 px-4 py-2">
            <Avatar className="w-8 h-8">
              <AvatarImage src={selectedAccount.profileImage} alt={selectedAccount.displayName} />
              <AvatarFallback>{selectedAccount.displayName.charAt(0)}</AvatarFallback>
            </Avatar>
            <span className="font-medium">{selectedAccount.displayName}</span>
            <span className="text-muted-foreground">@{selectedAccount.username}</span>
            <ChevronDown className="w-4 h-4" />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent className="w-80">
          {accounts.map((account) => (
            <DropdownMenuItem
              key={account.id}
              onClick={() => onAccountChange(account.id)}
              className="flex items-center space-x-2 p-4"
            >
              <Avatar className="w-8 h-8">
                <AvatarImage src={account.profileImage} alt={account.displayName} />
                <AvatarFallback>{account.displayName.charAt(0)}</AvatarFallback>
              </Avatar>
              <div>
                <div className="font-medium">{account.displayName}</div>
                <div className="text-sm text-muted-foreground">@{account.username}</div>
              </div>
              <div className="ml-auto text-xs text-muted-foreground capitalize">
                {account.platform}
              </div>
            </DropdownMenuItem>
          ))}
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  );
};

// Platform-specific header components
const InstagramHeader: React.FC<{ account: Account }> = ({ account }) => (
  <div className="bg-background border-b border-border px-4 py-3 pt-6">
    <div className="flex items-center justify-between mb-4">
      <div className="flex items-center space-x-3">
        <Avatar className="w-20 h-20">
          <AvatarImage src={account.profileImage} alt={account.displayName} />
          <AvatarFallback>{account.displayName.charAt(0)}</AvatarFallback>
        </Avatar>
        <div>
          <div className="flex items-center space-x-2">
            <h1 className="text-xl font-semibold">{account.username}</h1>
            {account.verified && (
              <CheckCircle className="w-5 h-5 text-blue-500" />
            )}
          </div>
          <p className="text-muted-foreground">{account.displayName}</p>
        </div>
      </div>
    </div>
    
    <div className="flex justify-around text-center">
      <div>
        <div className="font-semibold">{account.posts}</div>
        <div className="text-muted-foreground text-sm">posts</div>
      </div>
      <div>
        <div className="font-semibold">{account.followers.toLocaleString()}</div>
        <div className="text-muted-foreground text-sm">followers</div>
      </div>
      <div>
        <div className="font-semibold">{account.following.toLocaleString()}</div>
        <div className="text-muted-foreground text-sm">following</div>
      </div>
    </div>
  </div>
);

const TikTokHeader: React.FC<{ account: Account }> = ({ account }) => (
  <div className="bg-background border-b border-border px-4 py-3 pt-6">
    <div className="text-center">
      <Avatar className="w-24 h-24 mx-auto mb-3">
        <AvatarImage src={account.profileImage} alt={account.displayName} />
        <AvatarFallback>{account.displayName.charAt(0)}</AvatarFallback>
      </Avatar>
      <div className="flex items-center justify-center space-x-2 mb-2">
        <h1 className="text-xl font-semibold">@{account.username}</h1>
        {account.verified && (
          <CheckCircle className="w-5 h-5 text-blue-500" />
        )}
      </div>
      <p className="text-muted-foreground mb-3">{account.displayName}</p>
      
      <div className="flex justify-around text-center">
        <div>
          <div className="font-semibold">{account.following.toLocaleString()}</div>
          <div className="text-muted-foreground text-sm">Following</div>
        </div>
        <div>
          <div className="font-semibold">{account.followers.toLocaleString()}</div>
          <div className="text-muted-foreground text-sm">Followers</div>
        </div>
        <div>
          <div className="font-semibold">{account.posts}</div>
          <div className="text-muted-foreground text-sm">Likes</div>
        </div>
      </div>
    </div>
  </div>
);

const YouTubeHeader: React.FC<{ account: Account }> = ({ account }) => (
  <div className="bg-background border-b border-border px-4 py-3 pt-6">
    <div className="flex items-start space-x-4">
      <Avatar className="w-20 h-20">
        <AvatarImage src={account.profileImage} alt={account.displayName} />
        <AvatarFallback>{account.displayName.charAt(0)}</AvatarFallback>
      </Avatar>
      <div className="flex-1">
        <div className="flex items-center space-x-2 mb-1">
          <h1 className="text-xl font-semibold">{account.displayName}</h1>
          {account.verified && (
            <CheckCircle className="w-5 h-5 text-muted-foreground" />
          )}
        </div>
        <p className="text-muted-foreground text-sm mb-2">@{account.username}</p>
        <div className="text-muted-foreground text-sm">
          {account.followers.toLocaleString()} subscribers • {account.posts} videos
        </div>
      </div>
    </div>
  </div>
);

// Grid component
const PostGrid: React.FC<{ 
  posts: Post[]; 
  platform: Platform; 
}> = ({ posts, platform }) => {
  // Filter posts based on platform requirements
  const filteredPosts = useMemo(() => {
    if (platform === 'tiktok' || platform === 'youtube') {
      // Only show video posts for TikTok and YouTube
      return posts.filter(post => post.content.type === 'video');
    }
    return posts;
  }, [posts, platform]);

  const gridClass = platform === 'instagram' 
    ? "grid grid-cols-3 gap-1 p-0"
    : "grid grid-cols-3 gap-1 p-0"; // TikTok and YouTube now use same grid layout as Instagram

  const getAspectRatio = (platform: Platform) => {
    switch (platform) {
      case 'youtube':
        return 9 / 16; // YouTube videos (vertical/portrait)
      case 'instagram':
        return 4 / 5; // Instagram posts (portrait)
      case 'tiktok':
        return 9 / 16; // TikTok videos (vertical/portrait)
      default:
        return 1;
    }
  };

  return (
    <div className={gridClass}>
      {filteredPosts.map((post) => (
        <div key={post.id} className="relative bg-muted overflow-hidden">
          <AspectRatio ratio={getAspectRatio(platform)}>
            <img 
              src={post.content.url} 
              alt=""
              className="w-full h-full object-cover"
            />
            {post.content.type === 'video' && (
              <div className="absolute inset-0 flex items-center justify-center">
                <Play className="w-8 h-8 text-white drop-shadow-lg" fill="currentColor" />
              </div>
            )}
          </AspectRatio>
        </div>
      ))}
    </div>
  );
};

// Main component
export const SocialGridPreview: React.FC<SocialGridPreviewProps> = ({
  data,
  showAccountSwitcher = false,
  showPhoneOutline = true,
  phoneType = 'iphone',
  forcePlatform,
  selectedAccountId,
  onAccountChange
}) => {
  // Get all accounts
  const allAccounts = useMemo(() => [
    ...data.configuration.instagram,
    ...data.configuration.tiktok,
    ...data.configuration.youtube
  ], [data.configuration]);

  // Determine selected account
  const defaultAccount = allAccounts[0];
  const selectedAccount = selectedAccountId 
    ? allAccounts.find(acc => acc.id === selectedAccountId) || defaultAccount
    : defaultAccount;

  // Handle account change
  const handleAccountChange = (accountId: string) => {
    if (onAccountChange) {
      onAccountChange(accountId);
    }
  };

  // Get platform
  const platform = forcePlatform || selectedAccount?.platform || 'instagram';

  // Filter posts for selected account
  const accountPosts = data.posts.filter(post => 
    post.accounts.includes(selectedAccount?.id || '')
  );

  // Render header based on platform
  const renderHeader = () => {
    if (!selectedAccount) return null;

    switch (platform) {
      case 'instagram':
        return <InstagramHeader account={selectedAccount} />;
      case 'tiktok':
        return <TikTokHeader account={selectedAccount} />;
      case 'youtube':
        return <YouTubeHeader account={selectedAccount} />;
      default:
        return <InstagramHeader account={selectedAccount} />;
    }
  };

  return (
    <div className="w-full max-w-md mx-auto">
      {showAccountSwitcher && allAccounts.length > 1 && selectedAccount && (
        <AccountSwitcher 
          accounts={allAccounts}
          selectedAccount={selectedAccount}
          onAccountChange={handleAccountChange}
        />
      )}
      
      <PhoneMockup phoneType={phoneType} showOutline={showPhoneOutline}>
        {renderHeader()}
        <div className="flex-1 overflow-y-auto">
          <PostGrid posts={accountPosts} platform={platform} />
        </div>
      </PhoneMockup>
    </div>
  );
};

export default SocialGridPreview;
