export type Platform = "youtube" | "instagram" | "facebook" | "tiktok" | "unknown";

export const detectPlatform = (url: string): Platform => {
  const lowerUrl = url.toLowerCase();
  
  if (lowerUrl.includes("youtube.com") || lowerUrl.includes("youtu.be")) {
    return "youtube";
  }
  if (lowerUrl.includes("instagram.com")) {
    return "instagram";
  }
  if (lowerUrl.includes("facebook.com") || lowerUrl.includes("fb.com") || lowerUrl.includes("fb.watch")) {
    return "facebook";
  }
  if (lowerUrl.includes("tiktok.com")) {
    return "tiktok";
  }
  
  return "unknown";
};

export const isValidUrl = (url: string): boolean => {
  try {
    new URL(url);
    return true;
  } catch {
    return false;
  }
};

export const getPlatformName = (platform: Platform): string => {
  const names: Record<Platform, string> = {
    youtube: "YouTube",
    instagram: "Instagram",
    facebook: "Facebook",
    tiktok: "TikTok",
    unknown: "غير معروف",
  };
  return names[platform];
};

export const formatFileSize = (bytes: number): string => {
  if (bytes === 0) return "0 MB";
  const k = 1024;
  const sizes = ["Bytes", "KB", "MB", "GB"];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + " " + sizes[i];
};

export const formatDuration = (seconds: number): string => {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${mins}:${secs.toString().padStart(2, "0")}`;
};

export const estimateFileSize = (quality: string, duration: number, format: "mp4" | "mp3"): number => {
  const bitrates: Record<string, number> = {
    "144p": 150,
    "360p": 500,
    "720p": 2500,
    "1080p": 5000,
  };
  
  if (format === "mp3") {
    return Math.round((duration * 128) / 8 / 1024);
  }
  
  const bitrate = bitrates[quality] || 2500;
  return Math.round((duration * bitrate) / 8 / 1024);
};

export const getQualityOptions = (platform: Platform): string[] => {
  if (platform === "youtube") {
    return ["144p", "360p", "720p", "1080p"];
  }
  return ["360p", "720p"];
};

export const generateId = (): string => {
  return `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
};
