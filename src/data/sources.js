// ─────────────────────────────────────────────────────────────────────────────
// CONTENT SOURCES - the one file a non-technical ASB member edits.
//
// Every URL that points at a Google Sheet / Form / Slides deck / Flickr /
// YouTube lives here. Change the link, save, redeploy. No other code changes.
//
// GOOGLE SHEETS:
//   1. Open the sheet → Share → "Anyone with the link" (Viewer).
//   2. Paste the normal sheet URL below. We convert it to a CSV feed automatically.
//   Leave a sheet as `null` to fall back to the local sample file in /src/data.
// ─────────────────────────────────────────────────────────────────────────────

export const sheets = {
  // Home → Spirit Points Tracker.
  // Sheet is a matrix: first column = class (Freshmen/Sophomores/Juniors/Seniors),
  // each following column = an event (BTS Rally, Homecoming, ...). A class's total
  // is the sum of its row, so adding an event = adding a column. Nothing else to do.
  // Spirit Points now lives as a TAB in the shared Firebird Hub Events sheet (one sheet for everything);
  // read by tab name so it can't break if the tab's gid changes. Old standalone sheet is kept but dormant.
  // The Events sheet is PRIVATE (no link sharing), so this tab is read through /api/sheet (the Apps
  // Script reads it as the owner and only ever returns the public tabs).
  spiritPoints: '/api/sheet?tab=Spirit%20Points',

  // Home → Latest News.  Columns: title | date | blurb   (newest rows first or last, we sort by date)
  news: null,

  // Clubs → Club List.  "Official Clubs List" sheet (first tab).
  // Columns: name | purpose | studentAdvisors | teacherAdvisor | meetingInfo | email | other
  // TODO(26-27): this is the interim 25-26 list. Swap in the 26-27 sheet once it exists.
  clubs: 'https://docs.google.com/spreadsheets/d/1IQo9QG0ubONWAeaZfwPQ2GJH7zpBr_QexsH9o0XTOLg/edit?gid=0#gid=0',

  // Clubs → announcement cards at the top of the page. The "Clubs Announcements" tab of the Events sheet
  // (private, read through /api/sheet like Spirit Points). One row per card:
  //   title | description | button_label | button_url | show_from | hide_after | priority
  // A card shows from show_from through hide_after (Pacific time). Edit the tab; no deploy needed.
  clubAnnouncements: '/api/sheet?tab=Clubs%20Announcements',

  // Homecoming Court.  Columns: name | photoUrl | bio | active | cycle
  //   The page shows while ANY row has active = TRUE (blank counts as TRUE). Set every row to FALSE after voting.
  //   cycle = e.g. "Homecoming 2026" (read from the first row that has one).
  homecomingCourt: null,

  // Elections.  Columns: section | name | photoUrl | bio | active
  //   section must be one of: ASB Cabinet, Freshman Cabinet, Sophomore Cabinet, Junior Cabinet, Senior Cabinet
  //   active blank/TRUE = shown, FALSE = archived. To archive a whole section, set its rows to FALSE.
  elections: null,
}

// ─────────────────────────────────────────────────────────────────────────────
// HOMECOMING COURT NOMINATIONS (peer nomination, seasonal).
//
// ONE Apps Script project (bound to the nominations Google Sheet) is deployed TWICE as a
// Web App. Same code, same "Config" tab (open / mode / cycle / deadline cells) - the two
// deployments differ only in "Who has access". Both are /exec urls, NOT Sheets, so they
// live outside `sheets` and are used as-is (no CSV conversion).
//
//   1. homecomingNominationsApi  - "Who has access: ANYONE".
//      The site calls `<url>?view=config` to read { open, mode, cycle, deadline }. That is
//      the single toggle that shows/hides the nominate card on the Homecoming Court page.
//      Nothing can be submitted through this deployment: anonymous visitors have no
//      Google-verified identity, so the script refuses.
//
//   2. homecomingNominationsPage - "Who has access: ANYONE WITHIN FUHSD".
//      The human nomination page the "Nominate now" button opens. Google makes the student
//      sign in with a FUHSD account before the page loads, and the script reads that
//      verified email itself. No email is typed anywhere, so ballot-stuffing isn't possible.
//      One submission per student; submitting again replaces that student's picks.
//
// Deploy each: Extensions -> Apps Script -> Deploy -> New deployment -> Web app ->
// Execute as: Me -> Who has access (as above) -> paste the /exec url. Full steps in
// docs/homecoming-nominations-runbook.md. Config-cell edits never need a redeploy.
// Leave either as null until deployed: the page falls back to the court / off state.
// ─────────────────────────────────────────────────────────────────────────────
// Public OAuth Web client ID for "Sign in with Google" on the Homecoming Court page (GCP project
// "Fremont ASB Website"). Public by design; the client SECRET is never used anywhere.
export const googleClientId = '276898272987-f2qepltpkfs8um36rh6qpeesfk1u5i57.apps.googleusercontent.com'

// Homecoming Court nominations close at this exact moment (Pacific time, -07:00 = PDT). The page,
// /api/nominate, /api/nominations-config and the Apps Script each compare the current time against it
// on every request, so closing does NOT depend on anyone editing the Config tab or on a scheduled job.
// For the next cycle: change both lines (and CLOSES_AT_ in apps-script/homecoming-nominations.gs), and
// rewrite the past-tense closed-page copy in HomecomingCourt.jsx (NominationsClosed) and its es.js keys.
export const homecomingNominationsClosesAt = '2026-09-29T00:00:00-07:00' // CLOSED EARLY BY HAND (real deadline was 2026-09-30T12:00:00-07:00)
// Nominations were closed by hand just after midnight at the end of Tuesday, September 29 (commit 0183ec3).
export const homecomingNominationsClosesLabel = 'Tuesday, September 29'

// Owned by the ASB Tech Google account since 2026-12-15 (project "ASB website backend"). It reads and writes the
// private Events sheet for events, sports, spirit points, the contact form and nominations.
export const homecomingNominationsApi = 'https://script.google.com/macros/s/AKfycbzsmEwf-2QJmrMuDh47HS4YyfNU1ow6EJlapGgBxY471Nnnxhm42O3Jn_C6MfeJbqTP/exec'

// BACKUP only. Students nominate on the site itself (Sign in with Google -> api/nominate.js -> the
// Apps Script above). This Google Form is the "Trouble signing in?" fallback link: a Google Form owned by a student's
// school account (it can disappear when they graduate, so make a new one if this is ever needed), restricted to "Anyone in Fremont Union High School District", collecting
// VERIFIED emails, limited to 1 response per account, with response editing on (resubmit = edit, so only one
// set counts). FUHSD blocks student accounts from authorizing Apps Script / OAuth apps, so a first-party Google
// Form is the only way to get Google-verified identity; tally from the Form's responses, not the Sheet tabs.
// Set to null to hide the button (the page then says "Nominations will open here soon.").
export const homecomingNominationsPage = 'https://docs.google.com/forms/d/e/1FAIpQLScO27Cbqjq_cR-PHI2EhdRBevPcLoPWeJ9dU6LIlC1QtW5srg/viewform'

export const links = {
  clubAccountabilityTracker:
    'https://docs.google.com/spreadsheets/d/1ZpDVioKRc0TDzUSYpGspEOOEEM9TXBVjk8Tl6wzirJE/edit?gid=0#gid=0',
  clubHandbook:
    'https://docs.google.com/document/d/1fiowHLXAjMT61OVWanui4NadO_apk0Ufc40KnZYiXng/edit',
  // Club Spotlight (Fremont TV segment) application form, linked from the banner on /clubs.
  clubSpotlightForm: 'https://forms.gle/eV9qDDJedxBofCcE8',
  multiculturalFairForm: 'https://forms.gle/9b6vJJPCJVnpsv2G8',
  // Club Info Meeting deck, normal view link for the "Open the slides" button (embed lives in embeds.clubInfoSlides).
  clubInfoSlides:
    'https://docs.google.com/presentation/d/1GV6dM2eOitIWyesUN5ciMVs3Cq9pqc8a-hBYtz1OmIs/edit?usp=sharing',
  // TODO(26-27): interim 25-26 list, swap to the 26-27 sheet when ready (keep in sync with sheets.clubs above).
  clubsListSheet:
    'https://docs.google.com/spreadsheets/d/1IQo9QG0ubONWAeaZfwPQ2GJH7zpBr_QexsH9o0XTOLg/edit?gid=0#gid=0',

  schoolStore: 'https://fremonths.myschoolcentral.com/',
  // Game dates: the athletics department's site, and the Sports tab of the Firebird Hub app.
  athletics: 'https://fremontathletics.org',
  appSports: 'https://firebirdhub.vercel.app/#sports',
  flickr: 'https://flickr.com/photos/fremonthighschoolasb/albums/',
  youtube: 'https://www.youtube.com/@fremonthighschoolasb',
  instagram: 'https://www.instagram.com/firebirdfelipe/',
  tiktok: 'https://www.tiktok.com/@felipethefirebird',

  // Opportunities: a normal link to the same Doc so phones can open it full-screen
  opportunitiesDeck: 'https://docs.google.com/document/d/1Eejgl40HokOrwIrHIZB21hpTecIMvW_AmEOnn9ex7kw/preview',

  // Resources page
  studentWellness: 'https://fhs.fuhsd.org/guidance-student-support/student-wellness-resources',
  fundraiserApproval: 'https://app.informedk12.com/link_campaigns/fundraiser-form-59de5f92-6589-4b27-a103-a684782f1c47?token=1D7o2fJ7jgbtjjbREaZxw2sq',
  reimbursements: 'https://app.informedk12.com/link_campaigns/check-request-electronic-form-638b46dd-9d91-411d-9056-ca54f5cb63f1?token=nLaHtqkbjGdUbqL1AvB7f3Mp',
  incomeEligibility: 'https://app.informedk12.com/link_campaigns/fuhsd-income-eligibility-form?token=8N8nQUcZx2jhd2HM2dwH4QZr',

  // App store links, leave null to show "Coming soon"
  appStore: null,
  playStore: null,
}

export const embeds = {
  // Old Contact page Google Form. NOT used anymore: the Contact page has its own form (src/components/ContactForm.jsx).
  contactForm: 'https://docs.google.com/forms/d/e/1FAIpQLScNFE8IoooVpQER65d2GIse6ru1nLIp03EHcBjeGBVpsOJMZQ/viewform?embedded=true',

  // Opportunities page: the College & Career Center's "Job & Internship Opportunities" Google Doc.
  // Embed uses the /preview view of the Doc (an /edit link will NOT load in an iframe).
  // Contact to update: Ms. Adriana Magallon-Loredo (FUHSD College & Career Center).
  opportunitiesSlides:
    'https://docs.google.com/document/d/1Eejgl40HokOrwIrHIZB21hpTecIMvW_AmEOnn9ex7kw/preview',

  // Clubs page: the Clubs Commission's Club Info Meeting deck (Google Slides), previewed on the page.
  //   /embed is the iframe-friendly Slides URL (works for "anyone with the link"). Swap the id to change decks.
  //   (The Club Accountability Tracker sheet embed is intentionally not shown for now.)
  clubInfoSlides:
    'https://docs.google.com/presentation/d/1GV6dM2eOitIWyesUN5ciMVs3Cq9pqc8a-hBYtz1OmIs/embed?start=false&loop=false&delayms=5000',

  // Home hero video: the 2026-10-16 drone shoot (4K, five straight passes at the camera's own speed, hard cuts),
  // 1080p for desktop and 720p for phones. New files get new names so no browser keeps the old cut.
  heroVideo: '/hero-2026-1080.mp4',
  heroVideoSmall: '/hero-2026-720.mp4',
  heroPoster: '/hero-2026-poster.jpg',   // the video's first frame (no crowd photo flash before/without autoplay)
}

// ─────────────────────────────────────────────────────────────────────────────
// YOUTUBE AUTO-PULL (Media page) - LIVE, via the channel's public RSS feed.
//   The Media page auto-pulls the newest uploads (no API key, no secrets). The
//   feed is fetched server-side by /api/youtube (api/youtube.js on Vercel in
//   production; the dev middleware in vite.config.js on localhost), both reading
//   the channelId below. media.json is the OVERLAY: it supplies "hosts" and
//   "kind" (Fremont TV/Rally/Event) the feed can't provide, and keeps older
//   episodes in the archive after they scroll out of the feed.
//   To point at a different channel, change channelId (the "UC…" id).
// ─────────────────────────────────────────────────────────────────────────────
export const youtubeFeed = {
  channelId: 'UC6n36BKoWwrJhwwGobgJSqw',   // youtube.com/@fremonthighschoolasb
}

// ─────────────────────────────────────────────────────────────────────────────
// FLICKR AUTO-PULL (Photos page) - LIVE albums via the Flickr API.
//   The Photos page auto-pulls every album (photoset) from the ASB Flickr.
//   Needs two things (see .env.example / README):
//     • nsid below, the ASB Flickr account's user id (already filled in).
//     • a free Flickr API key, kept SERVER-SIDE as the FLICKR_API_KEY env var,
//       never in this file or the client bundle. Locally: put it in .env
//       (FLICKR_API_KEY=...). On Vercel: Project → Settings → Environment Variables.
//   Served by /api/flickr (api/flickr.js on Vercel; dev middleware in vite.config.js).
//   Until the key is set, the page falls back to the sample albums in photos.json.
// ─────────────────────────────────────────────────────────────────────────────
export const flickrFeed = {
  nsid: '199104771@N02',   // flickr.com/people/fremonthighschoolasb
  // Cover photo picked for an album on the site, instead of the album's Flickr cover:
  // album id -> photo id (both are the numbers in the Flickr URLs). Remove a line to go back.
  covers: {
    '72177720336410675': '55621323872', // Halloween Costume Contest: group of costumes by the A building
    '72177720336416721': '55621310187', // Field Hockey Senior Night: seniors in front of the poster
    '72177720336440794': '55622746640', // Girls Tennis Senior Night: seniors with their baskets
  },
}

// ─────────────────────────────────────────────────────────────────────────────
// MORNING ANNOUNCEMENTS (Home page) - pulled live from the ASB announcements sheet.
//   The sheet is a weekly Wed/Fri grid holding the whole year. The site pulls it
//   server-side (/api/announcements, no embed, no key) and shows ONLY announcements
//   whose morning has passed (8:30 AM cutoff), so each appears on its Wed/Fri
//   automatically, no scheduler. To point at a different sheet, change the URL
//   (must be shared "anyone with the link - Viewer").
// ─────────────────────────────────────────────────────────────────────────────
export const announcementsSheet =
  'https://docs.google.com/spreadsheets/d/1S4-AYwuZXewRqtRoMeHWgITXbuQH7R8r74RmTMegCqQ/edit'

// -----------------------------------------------------------------------------
// EVENTS + SPORTS -- the SAME sheet the Firebird Hub app reads, so website + app
// never drift. Home -> Latest News surfaces the curated items:
//   * 'Events' tab (read BY NAME): EVERY dated row shows on its date(s) - just add a
//     row and it appears (opt-out: put no/hide in an optional 'hide' column to skip one).
//     Red/featured is emphasis only now, not a visibility gate. Cols: name,date,endDate,
//     time,location,description,tags,featured.
//   * Sports tab: games flagged push = y in column A (type "y" in a game's first
//     cell to pin it). The 3-hour SportsSync rewrite preserves that y.
// Pulled server-side (/api/events, keyless); the client (src/data/useEvents.js)
// windows it for Home -> Upcoming Events with these rules:
//   * Only the NEXT 3 WEEKS show.
//   * Events: all of them in that window (every row shows unless hidden).
//   * push=y games: only the SOONEST upcoming game PER SPORT shows (one football,
//     one volleyball...), so flagging a whole season still shows one row at a time;
//     when that game's day passes it drops out and that sport's next y-game appears
//     automatically -- no editing needed.
// Edit the sheet -- the site updates. The sheet is PRIVATE: /api/events reads the Events and
// Sports tabs through the Apps Script (api/_sheet.js), not a public link.
// -----------------------------------------------------------------------------
export const eventsSheet =
  'https://docs.google.com/spreadsheets/d/11Pm2zUc_O40E0oTZekYvsD_D8FenH9s7PiJ43m7JCH0/edit'

export const school = {
  name: 'Fremont High School ASB',
  year: '2026–27',            // shown on Clubs etc. Update every August.
  address: '575 W Fremont Ave, Sunnyvale, CA 94087',
  mapsUrl: 'https://www.google.com/maps/place/575+W+Fremont+Ave,+Sunnyvale,+CA+94087',
  email: 'fremonthighschoolasb@gmail.com',
  tagline: 'Fremont! You Know!',
  credit: 'Created and maintained by Fremont ASB Tech',
}

// ─────────────────────────────────────────────────────────────────────────────
// CLUB KEY DATES (Clubs page) - the Clubs Commission's 26–27 calendar.
//   Source: the Club Info Meeting deck. Edit here to change what the site shows.
//   iso = YYYY-MM-DD (used to sort and to dim dates that have passed / highlight
//   the next one up). display = how the date reads. type = event | deadline | process.
// ─────────────────────────────────────────────────────────────────────────────
export const clubDates = {
  note: 'New-club applications and renewals for 2026–27 closed August 31. A second application round opens in January.',
  items: [
    { iso: '2026-08-31', display: 'Aug 31',    label: 'Applications & renewals due', detail: 'No late submissions', type: 'deadline' },
    { iso: '2026-09-09', display: 'Sep 2–9',   label: 'New club interviews',        type: 'process' },
    { iso: '2026-09-10', display: 'Sep 9–10',  label: 'Clubs list finalized',       type: 'process' },
    { iso: '2026-09-13', display: 'Sep 9–13',  label: 'Clubs Day sign-ups',         type: 'process' },
    { iso: '2026-09-16', display: 'Sep 16',    label: 'Clubs Day',                  type: 'event' },
    { iso: '2026-09-30', display: 'Sep 30',    label: 'First monthly check-in due', detail: 'Due 11:59 PM, then the last of every month', type: 'deadline' },
    { iso: '2026-10-25', display: 'Oct 25',    label: 'Multicultural Fair sign-ups close', detail: 'Due 11:59 PM, open to all students', type: 'deadline' },
    { iso: '2026-10-28', display: 'Oct 28',    label: 'Multicultural Fair',         detail: 'Lunch, between the A and B buildings', type: 'event' },
    { iso: '2027-01-15', display: 'January',   label: '2nd-semester applications open', type: 'process' },
    { iso: '2027-01-27', display: 'Jan 27',    label: 'Club Trivia Night',          type: 'event' },
    { iso: '2027-04-21', display: 'Apr 21',    label: 'Club Grub Day',              type: 'event' },
    { iso: '2027-05-15', display: 'May',       label: 'Club renewals for next year', type: 'process' },
  ],
}

// ─────────────────────────────────────────────────────────────────────────────
// RESOURCE LINK LISTS (Resources page) - ported from the old fremontasb.org
//   "Community Resources" and "Student Wellness" tabs. Each entry: a name, an
//   optional note, and one or more { label, href } links. Edit here to update.
//   Checked 2026-10-12 against fhs.fuhsd.org's Student Wellness & Resources page:
//   both Google Forms there replaced the old closed ones, Youth Space moved off the
//   Billy DeFrank site, and CHAC stopped patient care on 2024-06-30 (entry removed).
// ─────────────────────────────────────────────────────────────────────────────
export const resourceLinks = {
  community: [
    { name: 'Suicide Prevention', links: [
      { label: 'American Foundation for Suicide Prevention', href: 'https://afsp.org/' },
      { label: 'Crisis Text Line', href: 'https://www.crisistextline.org/' },
      { label: '988 Suicide & Crisis Lifeline', href: 'https://988lifeline.org/' },
    ] },
    { name: 'LGBTQ Resources', links: [
      { label: 'LGBTQ Youth Space', href: 'https://www.youthspace.org/' },
      { label: 'PFLAG San Jose', href: 'http://www.pflagsanjose.org/' },
    ] },
    { name: 'Grief Support', note: 'Center for Living with Dying · (408) 243-0222', links: [
      { label: 'Kara Grief Support', href: 'http://www.kara-grief.org/' },
    ] },
    { name: 'Emergency Youth Housing', links: [
      { label: 'Bill Wilson Center', href: 'http://www.billwilsoncenter.org/services/all/drop.html' },
    ] },
    { name: 'Child Protective Services', links: [
      { label: 'Suspected Child Abuse: form & instructions (PDF)', href: 'https://oag.ca.gov/sites/all/files/agweb/pdfs/childabuse/ss_8572.pdf' },
    ] },
    { name: 'More resources', links: [
      { label: 'Books on Mental Health & Wellness (Gale)', href: 'https://infotrac.gale.com/itweb/sunn62370?db=GVRL-0' },
      { label: 'FUHSD Mental Health Resources', href: 'https://fhs.fuhsd.org/fs/pages/2482' },
    ] },
  ],
  wellness: [
    { name: 'Wellness Check-In Form', note: 'Request to speak with a school-based therapist or psychologist.', links: [
      { label: 'Open the check-in form', href: 'https://docs.google.com/forms/d/e/1FAIpQLSdv_yhrmuaiFSkipVLi-0ORQLYlUdGKP1sjgqsp_-lSnx2Mrg/viewform' },
    ] },
    { name: 'FUHSD School Linked Services Referral', note: 'Staff referral to the district specialist for community resources.', links: [
      { label: 'Referral form', href: 'https://docs.google.com/forms/d/e/1FAIpQLSeCgIMZwMkYNSPGWoXSE0uiwhbD_vX3S2uxYflAB47Qi9p5eQ/viewform' },
    ] },
    { name: 'Family Community Support Referral', links: [
      { label: 'Referral form', href: 'https://docs.google.com/forms/d/e/1FAIpQLSe9J4wMxyCWdanv292_306Y6ZW5TvcSkqCWeK0cB43Ggv1Gcw/viewform' },
    ] },
    { name: 'Wellness Staff', note: 'Deirdre Louie, LMFT, School-Based Therapist · (408) 522-2487 · A-Building (downstairs).', links: [
      { label: 'SV Community Services', href: 'https://svcommunityservices.org/' },
      { label: 'MayView Community Health (now Ravenswood Family Health Network)', href: 'https://ravenswoodfhn.org/' },
      { label: 'YWCA', href: 'https://www.ywca.org/' },
    ] },
  ],
}
