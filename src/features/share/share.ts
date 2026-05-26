import { Linking, Platform } from 'react-native';
import * as Sharing from 'expo-sharing';
import { captureRef } from 'react-native-view-shot';
import { ShareDialog } from 'react-native-fbsdk-next';

export type Rail = 'instagram' | 'facebook' | 'system' | 'none';

export async function shareCheckIn(viewRef: any, caption: string, webUrl: string): Promise<Rail> {
  if (!viewRef) return 'none';
  let uri: string;
  try {
    uri = await captureRef(viewRef, { format: 'png', quality: 1, result: 'tmpfile' });
  } catch {
    return 'none';
  }

  if (await tryInstagramStory(uri)) return 'instagram';
  if (await tryFacebook(webUrl))     return 'facebook';
  if (await Sharing.isAvailableAsync()) {
    await Sharing.shareAsync(uri, { dialogTitle: caption });
    return 'system';
  }
  return 'none';
}

async function tryInstagramStory(localPath: string): Promise<boolean> {
  if (Platform.OS !== 'ios' && Platform.OS !== 'android') return false;
  const url = 'instagram-stories://share?backgroundImage=' + encodeURIComponent(localPath);
  try {
    const can = await Linking.canOpenURL(url);
    if (!can) return false;
    await Linking.openURL(url);
    return true;
  } catch {
    return false;
  }
}

async function tryFacebook(webUrl: string): Promise<boolean> {
  try {
    await (ShareDialog as any).show({ contentType: 'link', contentUrl: webUrl });
    return true;
  } catch {
    return false;
  }
}
