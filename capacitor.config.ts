// Capacitor configuration for future Android APK packaging (com.noorehidayat.app)
// Run: npx cap add android && npm run build && npx cap sync android

export interface CapacitorConfig {
  appId: string;
  appName: string;
  webDir: string;
  bundledWebRuntime?: boolean;
  android?: {
    allowMixedContent?: boolean;
    backgroundColor?: string;
  };
  plugins?: {
    LocalNotifications?: {
      smallIcon?: string;
      iconColor?: string;
      sound?: string;
    };
    SplashScreen?: {
      launchShowDuration?: number;
      backgroundColor?: string;
    };
  };
}

const config: CapacitorConfig = {
  appId: 'com.noorehidayat.app',
  appName: 'Noor-e-Hidayat',
  webDir: 'dist',
  bundledWebRuntime: false,
  android: {
    backgroundColor: '#07111F',
  },
  plugins: {
    LocalNotifications: {
      smallIcon: 'ic_stat_noor',
      iconColor: '#C9A65B',
      sound: 'hijaz_dawn.wav',
    },
    SplashScreen: {
      launchShowDuration: 1200,
      backgroundColor: '#07111F',
    },
  },
};

export default config;
