# Project architecture
- Keep the homepage summary and dedicated Digital Card product page separate, with shared pricing and limits tested beside their configuration; this keeps the homepage concise and commercial rules consistent.
- The public site has only Home, Digital Cards, About and Contact; retired sections are listed once in LEGACY_SECTIONS and redirect to the localized homepage in both the router and vercel.json, so no old page can resurface in one layer only.
- Digital Card pricing calls to action open a plan-specific Isabella enquiry via homepage deep links; reuse the existing CRM contact tool, never payment or card provisioning, so the team retains responsibility for agreements and delivery.
- Resolve Digital Card asset pointers through the shared hostedAssetUrl helper using the public Lovable hosting origin; embedded previews do not always forward CDN paths. Keep the Vite asset proxy for other relative asset references.
- Keep Digital Card enquiry launch configuration and concierge policy in focused modules; card enquiries use the local tool-enabled chat path and await CRM results so external chat settings cannot bypass the intake rules or falsely report submission success.
- Mount a single Isabella dock in the main site layout and launch existing chat via events or URL seeds; one orchestration owner preserves voice, attachments, assessment and enquiry behaviour across navigation.
- Derive the sitemap and static prerender from the single LOCALIZED_PAGES list, which reads page copy from the shared config modules; omit build-time lastmod values so crawlers see the same pages, titles and canonicals as visitors.
- Isabella voice runs through the text-to-speech and speech-to-text edge functions using the Lovable AI Gateway SDK; StreamingService is a voice-only shim kept for API compatibility so callers need no avatar-stream logic.
- Resolve Isabella's dock and chat portraits from one shared hosted-asset configuration so image replacements cannot leave broken or inconsistent avatars.
- A plain open of the floating chat sets the Digital Card enquiry context, and the chat reads launch context without mutating it during render; initializers can run twice, which previously dropped the context.
- Only the prerendered pages and /welcome are served by the host; every other address gets the generated 404.html, and alias or trailing-slash addresses are permanent redirects in vercel.json, so search engines never see copies of the homepage.

- Keep sync-youtube-channel as a side-effect-free 410 tombstone and legacy YouTube fetch scripts disabled; the owner permanently retired library imports, so stale callers must not revive them.
