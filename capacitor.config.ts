import type { CapacitorConfig } from '@capacitor/cli'

/**
 * Capacitor configuration.
 *
 * The web layer is intentionally kept framework-agnostic: Vite builds to
 * `dist` with a relative base, and the router uses hashes, so the same bundle
 * runs in a browser and inside the native WebView.
 *
 * Enable a platform with:
 *   npm install @capacitor/android && npm run cap:add:android
 *   npm run cap:sync
 *   npm run cap:open:android
 */
const config: CapacitorConfig = {
  appId: 'com.reloadgo.app',
  appName: 'ReloadGo',
  webDir: 'dist',
  backgroundColor: '#F5F7FA',
  server: {
    androidScheme: 'https',
  },
  android: {
    backgroundColor: '#F5F7FA',
  },
  ios: {
    backgroundColor: '#F5F7FA',
    contentInset: 'always',
  },
}

export default config
