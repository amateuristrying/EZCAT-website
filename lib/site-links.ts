// Add official EZCAT destinations here when supplied by the project owner.
// Missing URLs use honest in-page availability states; no guessed destinations.
export const siteLinks = {
  // Hosted web deployment or GitHub releases web package
  webApp: 'https://github.com/amateuristrying/EZCAT/releases',
  // Native Kotlin Android app. The EZCAT release workflow publishes ezcat-android.apk on every
  // release, so this always serves the newest signed build.
  android: 'https://github.com/amateuristrying/EZCAT/releases/latest/download/ezcat-android.apk',
  // iOS is in development; App Store / TestFlight pending
  ios: null as string | null,
  // Internal documentation route
  docs: '/docs',
  // Companion GitHub repository
  github: 'https://github.com/amateuristrying/EZCAT',
  // Issue tracker and support
  issues: 'https://github.com/amateuristrying/EZCAT/issues',
  // Releases distribution page
  releases: 'https://github.com/amateuristrying/EZCAT/releases',
};

