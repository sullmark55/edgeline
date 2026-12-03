# Edgeline iOS app (Capacitor)

Native iOS shell around edgeline.pro. Picks change daily, so the app loads the live site
(see `server.url` in `capacitor.config.json`) and shows `www/offline.html` when there is no connection.

## Build on the Mac
1. Install Xcode 26+ from the Mac App Store, open it once, accept the license. Install Node 20+ (nodejs.org).
2. `cd ios-app && npm install && npx cap add ios && npx cap sync ios && npx cap open ios`
3. In Xcode: select the App target > Signing & Capabilities > pick your Developer Program team.
   Bundle ID `pro.edgeline.app` (change in capacitor.config.json first if you want another).
4. Replace the app icon in `App/Assets.xcassets/AppIcon` with a 1024x1024 PNG, no transparency.
5. Run on your iPhone (plug in, trust the Mac) to test.
6. Product > Archive > Distribute App > App Store Connect > Upload.

## App Store Connect
- Create the app (New App, iOS, bundle ID above). Category: Sports. Age rating: answer the gambling questions honestly (expect 18+).
- Privacy policy URL required. Privacy label: declare any analytics/crash data the site collects; "Data Not Collected" if none.
- Export compliance: uses only standard HTTPS, so answer "No" to non-exempt encryption (add `ITSAppUsesNonExemptEncryption` = NO in Info.plist).
- Screenshots: 6.9-inch iPhone set (take on a Pro Max simulator or device).

## Review notes (paste into App Review Information)
Edgeline provides sports analytics and picks for informational and entertainment purposes only.
The app does not accept wagers, deposits or payments, does not facilitate gambling, and contains no
links to sportsbooks or affiliate links. No login is required.

## Guideline 4.2 (minimum functionality)
A pure website wrapper can be rejected. Add native features before submitting: share sheet for a pick
(`@capacitor/share` is already a dependency), push notifications for new slates (needs APNs key + a sender),
saved picks, home-screen widget. Tell me which and I'll build them.
