export interface AuthResult {
  access_token: string;
  user: { id: string; username: string; points?: number; rank?: string };
}

export interface Profile {
  username: string; avatarUrl?: string | null; bio?: string | null;
  xp: number; level: number; rank: string;
  guildId?: string | null;
  guildRole?: 'owner' | 'officer' | 'member' | null;
  unlockedPOIs: string[];
  lore: { id: string; name: string; type: string; lore: string; imageUrl: string }[];
}

export interface CheckInResult {
  success: true; pointsEarned: number; newTotalXp: number;
  level: number; rank: string; rankChanged: boolean; levelChanged: boolean;
  isFirstVisit: boolean; lore: string;
  poi: { id: string; name: string; type: string; imageUrl: string };
  awardedBadgeCodes?: string[];
}

export interface POI {
  id: string; name: string; type: string; description: string; lore: string;
  baseKarma: number; radiusMeters: number; latitude: number; longitude: number;
  imageUrl: string; region?: string; rarity?: string; hidden?: boolean;
}
