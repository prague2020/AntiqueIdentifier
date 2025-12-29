import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.mettigroup.mettiart',
  appName: 'Metti Art',
  webDir: 'www',
  server: {
    // Point to your live deployed site
    url: 'https://mettiart.live',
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
