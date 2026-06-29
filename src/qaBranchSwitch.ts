import Constants from 'expo-constants';
import * as Updates from 'expo-updates';

const updateUrl = Constants.expoConfig?.updates?.url as string | undefined;

export const normalizeChannelName = (name: string) => name.trim().replace(/\//g, '-');

const assertReady = () => {
  if (!Updates.isEnabled) {
    throw new Error('Updates are disabled — run this in an EAS build, not Expo Go / dev');
  }
  if (!updateUrl) {
    throw new Error('No updates.url found — run `eas update:configure` first');
  }
};

export const switchToBranch = async (rawName: string): Promise<void> => {
  assertReady();

  const channel = normalizeChannelName(rawName);
  if (!channel) {
    throw new Error('Branch name is required');
  }

  Updates.setUpdateURLAndRequestHeadersOverride({
    updateUrl: updateUrl!,
    requestHeaders: { 'expo-channel-name': channel },
  });

  const result = await Updates.checkForUpdateAsync();
  if (!result.isAvailable) {
    Updates.setUpdateURLAndRequestHeadersOverride(null);
    throw new Error(`No update found for "${channel}" on this runtime version`);
  }

  await Updates.fetchUpdateAsync();
  await Updates.reloadAsync();
};

export const resetBranchOverride = async (): Promise<void> => {
  assertReady();

  Updates.setUpdateURLAndRequestHeadersOverride(null);
  await Updates.reloadAsync();
};
