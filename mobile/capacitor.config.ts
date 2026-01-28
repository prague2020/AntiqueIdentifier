import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.mettigroup.mettiart',
  appName: 'Antique Identifier Store',
  webDir: 'www',
  server: {
    url: 'https://mettiart.live/identify',
    cleartext: false
  },
  plugins: {
    Camera: {
      // Camera permissions
    },
    SplashScreen: {
      launchShowDuration: 2000,
      backgroundColor: '#1a365d',
      showSpinner: false
    },
    StatusBar: {
      style: 'dark'
    }
  },
  ios: {
    contentInset: 'automatic',
    allowsLinkPreview: false
  },
  android: {
    allowMixedContent: false
  }
};

export default config;
