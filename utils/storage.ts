import AsyncStorage from "@react-native-async-storage/async-storage";

export interface Download {
  id: string;
  url: string;
  title: string;
  platform: "youtube" | "instagram" | "facebook" | "tiktok";
  quality: string;
  format: "mp4" | "mp3";
  fileSize: number;
  filePath: string;
  thumbnailUrl?: string;
  duration?: string;
  downloadedAt: number;
}

export interface UserSettings {
  displayName: string;
  defaultQuality: string;
  defaultFormat: "mp4" | "mp3";
  language: "ar" | "en";
}

const DOWNLOADS_KEY = "@downloads";
const SETTINGS_KEY = "@settings";

export const getDownloads = async (): Promise<Download[]> => {
  try {
    const data = await AsyncStorage.getItem(DOWNLOADS_KEY);
    return data ? JSON.parse(data) : [];
  } catch (error) {
    console.error("Error loading downloads:", error);
    return [];
  }
};

export const saveDownload = async (download: Download): Promise<void> => {
  try {
    const downloads = await getDownloads();
    downloads.unshift(download);
    await AsyncStorage.setItem(DOWNLOADS_KEY, JSON.stringify(downloads));
  } catch (error) {
    console.error("Error saving download:", error);
    throw error;
  }
};

export const deleteDownload = async (id: string): Promise<void> => {
  try {
    const downloads = await getDownloads();
    const filtered = downloads.filter((d) => d.id !== id);
    await AsyncStorage.setItem(DOWNLOADS_KEY, JSON.stringify(filtered));
  } catch (error) {
    console.error("Error deleting download:", error);
    throw error;
  }
};

export const getSettings = async (): Promise<UserSettings> => {
  try {
    const data = await AsyncStorage.getItem(SETTINGS_KEY);
    return data
      ? JSON.parse(data)
      : {
          displayName: "مستخدم",
          defaultQuality: "720p",
          defaultFormat: "mp4",
          language: "ar",
        };
  } catch (error) {
    console.error("Error loading settings:", error);
    return {
      displayName: "مستخدم",
      defaultQuality: "720p",
      defaultFormat: "mp4",
      language: "ar",
    };
  }
};

export const saveSettings = async (settings: UserSettings): Promise<void> => {
  try {
    await AsyncStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
  } catch (error) {
    console.error("Error saving settings:", error);
    throw error;
  }
};

export const clearAllDownloads = async (): Promise<void> => {
  try {
    await AsyncStorage.setItem(DOWNLOADS_KEY, JSON.stringify([]));
  } catch (error) {
    console.error("Error clearing downloads:", error);
    throw error;
  }
};
