const voices = [
  { id: "3AMU7jXQuQa3oRvRqUmb", type: "voice", name: "Kavya Soft", artistId: "artist-kavya", artist: "Kavya Sharma", penName: "Kavya S.", avatar: "mint", language: "Hindi · English", accent: "Neutral Indian", status: "Needs opinion", signal: "Usage +31%", readiness: 94, plays: 2810400, comments: 4, royalty: "10%", updated: "18m", useCases: ["Narration", "Wellness", "Explainer"], tags: ["Warm", "Grounded", "Conversational"], opinion: "Warm, grounded delivery with a reassuring low-mid register. Strong for wellness, explainers and modern brand narration.", confidence: 84 },
  { id: "v_arjun_raw_02", type: "voice", name: "Arjun Raw", artistId: "artist-arjun", artist: "Arjun Mehta", penName: "A. Mehta", avatar: "blue", language: "English · Hindi", accent: "Urban Indian", status: "New", signal: "First synced sample", readiness: 81, plays: 1912000, comments: 2, royalty: "10%", updated: "42m", useCases: ["Commercial", "Trailer", "Character"], tags: ["Textured", "Youthful", "Energetic"], opinion: "Textured and energetic with a close-mic character. Useful for youth campaigns, trailers and distinctive branded reads.", confidence: 78 },
  { id: "v_meera_04", type: "voice", name: "Meera", artistId: "artist-meera", artist: "Meera Rao", penName: "Meera R.", avatar: "violet", language: "Marathi · Hindi", accent: "Maharashtrian", status: "Review needed", signal: "Artist consent changed", readiness: 88, plays: 1404000, comments: 7, royalty: "12%", updated: "1h", useCases: ["Commercial", "Finance", "Narration"], tags: ["Clear", "Premium", "Poised"], opinion: "Clear, poised delivery with precise diction and gentle authority. Suitable for premium commercial and institutional narration.", confidence: 91 },
  { id: "v_tanya_bright_01", type: "voice", name: "Tanya Bright", artistId: "artist-tanya", artist: "Tanya Singh", penName: "Tanya", avatar: "rose", language: "English", accent: "Neutral", status: "Needs opinion", signal: "2 Grow matches", readiness: 90, plays: 982300, comments: 3, royalty: "10%", updated: "2h", useCases: ["Product", "Retail", "Social"], tags: ["Bright", "Friendly", "Fast"], opinion: "Bright, nimble delivery with immediate clarity and friendly momentum. Works well for product and short-form digital campaigns.", confidence: 82 },
  { id: "v_dev_calm_01", type: "voice", name: "Dev Calm", artistId: "artist-dev", artist: "Dev Anand", penName: "Dev A.", avatar: "aqua", language: "Hindi", accent: "Neutral Indian", status: "QA follow-up", signal: "Pacing flag", readiness: 76, plays: 742100, comments: 5, royalty: "8%", updated: "4h", useCases: ["Learning", "Meditation", "Instructional"], tags: ["Calm", "Measured", "Trustworthy"], opinion: "Measured and calm with dependable pacing. Best suited to long-form learning, meditation and instructional narration.", confidence: 88 },
  { id: "v_rhea_grain_03", type: "voice", name: "Rhea Grain", artistId: "artist-rhea", artist: "Rhea Kapoor", penName: "Rhea K.", avatar: "gold", language: "English · Bengali", accent: "Neutral", status: "Public ready", signal: "Usage +22%", readiness: 98, plays: 612800, comments: 1, royalty: "10%", updated: "1d", useCases: ["Beauty", "Editorial", "Storytelling"], tags: ["Intimate", "Detailed", "Premium"], opinion: "Intimate, detailed delivery with a fine natural grain. Strong for beauty, premium editorial and emotionally close storytelling.", confidence: 93 },
  { id: "v_sana_clear_02", type: "voice", name: "Sana Clear", artistId: "artist-sana", artist: "Sana Khan", penName: "SK Voice", avatar: "lime", language: "Urdu · Hindi", accent: "North Indian", status: "Public ready", signal: "Stable", readiness: 96, plays: 488200, comments: 2, royalty: "10%", updated: "2d", useCases: ["Education", "Documentary", "Poetry"], tags: ["Clear", "Lyrical", "Patient"], opinion: "Clean diction and patient phrasing with an elegant lyrical edge. Reliable for documentary, poetry and structured learning.", confidence: 90 },
  { id: "v_ishaan_grit_01", type: "voice", name: "Ishaan Grit", artistId: "artist-ishaan", artist: "Ishaan Bose", penName: "IB", avatar: "ember", language: "English · Bengali", accent: "Eastern Indian", status: "Metadata gap", signal: "Tags incomplete", readiness: 68, plays: 346900, comments: 6, royalty: "8%", updated: "3d", useCases: ["Gaming", "Sports", "Trailer"], tags: ["Gritty", "Kinetic"], opinion: "A kinetic, gritty read with quick attack. Promising for sports and gaming, though the profile needs a broader human classification.", confidence: 71 },
];

const artists = [
  { id: "artist-kavya", type: "artist", name: "Kavya Sharma", avatar: "mint", voiceIds: ["3AMU7jXQuQa3oRvRqUmb"], voices: 3, penNames: ["Kavya S.", "KS Narrates"], languages: ["Hindi", "English"], partner: "Aditi", payout: 42880, status: "Current", completeness: 96, next: "Review UIC opinion", updated: "18m", consentStatus: "Current" },
  { id: "artist-arjun", type: "artist", name: "Arjun Mehta", avatar: "blue", voiceIds: ["v_arjun_raw_02"], voices: 2, penNames: ["A. Mehta"], languages: ["English", "Hindi"], partner: "Prashant", payout: 31240, status: "Current", completeness: 88, next: "Approve new voice", updated: "42m", consentStatus: "Current" },
  { id: "artist-meera", type: "artist", name: "Meera Rao", avatar: "violet", voiceIds: ["v_meera_04"], voices: 4, penNames: ["Meera R.", "MR Studio"], languages: ["Marathi", "Hindi"], partner: "Aditi", payout: 28610, status: "Consent review", completeness: 92, next: "Check consent scope", updated: "1h", consentStatus: "Review" },
  { id: "artist-tanya", type: "artist", name: "Tanya Singh", avatar: "rose", voiceIds: ["v_tanya_bright_01"], voices: 2, penNames: ["Tanya"], languages: ["English"], partner: "Neel", payout: 18940, status: "Current", completeness: 94, next: "Confirm Grow matches", updated: "2h", consentStatus: "Current" },
  { id: "artist-dev", type: "artist", name: "Dev Anand", avatar: "aqua", voiceIds: ["v_dev_calm_01"], voices: 1, penNames: ["Dev A."], languages: ["Hindi"], partner: "Prashant", payout: 12480, status: "QA follow-up", completeness: 79, next: "Resolve pacing flag", updated: "4h", consentStatus: "Current" },
  { id: "artist-rhea", type: "artist", name: "Rhea Kapoor", avatar: "gold", voiceIds: ["v_rhea_grain_03"], voices: 3, penNames: ["Rhea K.", "Rhea Grain"], languages: ["English", "Bengali"], partner: "Neel", payout: 21360, status: "Current", completeness: 98, next: "No action needed", updated: "1d", consentStatus: "Current" },
  { id: "artist-sana", type: "artist", name: "Sana Khan", avatar: "lime", voiceIds: ["v_sana_clear_02"], voices: 2, penNames: ["SK Voice"], languages: ["Urdu", "Hindi"], partner: "Aditi", payout: 16320, status: "Current", completeness: 91, next: "Review new documentary sample", updated: "2d", consentStatus: "Current" },
  { id: "artist-ishaan", type: "artist", name: "Ishaan Bose", avatar: "ember", voiceIds: ["v_ishaan_grit_01"], voices: 1, penNames: ["IB"], languages: ["English", "Bengali"], partner: "Neel", payout: 9840, status: "Profile gap", completeness: 68, next: "Complete profile metadata", updated: "3d", consentStatus: "Current" },
];

const partnerLadders = {
  "artist-kavya": [["L0", "Prashant Narula", "Account owner"], ["L1", "Aditi Rao", "Roster partner"], ["L2", "Ananya Studio", "Talent partner"]],
  "artist-arjun": [["L0", "Prashant Narula", "Account owner"], ["L1", "Prashant Narula", "Roster partner"], ["L2", "Northstar Voices", "Talent partner"]],
  "artist-meera": [["L0", "Prashant Narula", "Account owner"], ["L1", "Aditi Rao", "Roster partner"], ["L2", "MR Studio", "Talent partner"]],
};
const fallbackPartnerLadder = [["L0", "Prashant Narula", "Account owner"], ["L1", "Neel Shah", "Roster partner"], ["L2", "Direct", "Source relationship"]];
artists.forEach((artist, index) => {
  artist.partners = partnerLadders[artist.id] || fallbackPartnerLadder;
  artist.firstPublished = `${12 + index} Jan 2025`;
  artist.lastPublished = `${18 + index} Jul 2026`;
});
voices.forEach((voice, index) => {
  voice.usageDaily = Math.round(voice.plays / 7);
  voice.usage1y = voice.plays * (32 + index * 2);
  voice.publishedAt = `${22 - index} Jul 2026`;
  voice.provider = index % 3 === 0 ? "ElevenLabs" : index % 3 === 1 ? "Dubskool" : "Direct upload";
  voice.estAllTime = voice.usage1y * 1.4;
});

const voiceOpinionGroups = [
  { id: "texture", label: "Texture", help: "What the voice feels like", options: ["Warm", "Calm", "Husky", "Grainy", "Smooth", "Bright", "Mature", "Youthful", "Grounded", "Cinematic"] },
  { id: "delivery", label: "Delivery", help: "How the voice performs", options: ["Conversational", "Formal", "Instructional", "Sales-safe", "Narrative", "Urgent", "Gentle", "Assured"] },
  { id: "nuance", label: "Nuance", help: "Where the voice is especially useful", options: ["Banking-safe", "Numbers-heavy", "Poetic", "Devotional", "Edtech", "Support", "Premium sales", "Character"] },
];
const voiceOpinionRatings = [
  ["warmth", "Warmth"], ["grain", "Grain"], ["emotionalRange", "Emotional range"],
  ["paceStability", "Pace stability"], ["numberHandling", "Number handling"], ["pronunciation", "Pronunciation"],
];

const pipelineItems = [
  { id: "lead-2048", type: "pipeline", name: "Nisha Verma", company: "Independent", stage: "Onboarding", owner: "Aditi", age: "2h", next: "Verify consent", score: 92, avatar: "rose" },
  { id: "lead-2047", type: "pipeline", name: "Regional documentary voices", company: "Field Notes Studio", stage: "Leads", owner: "Neel", age: "4h", next: "Send voice shortlist", score: 88, avatar: "aqua" },
  { id: "lead-2046", type: "pipeline", name: "Dev Calm — pacing variants", company: "Internal suggestion", stage: "Suggestions", owner: "Prashant", age: "6h", next: "Request two samples", score: 84, avatar: "aqua", voiceId: "v_dev_calm_01" },
  { id: "lead-2045", type: "pipeline", name: "Kabir Malhotra", company: "Independent", stage: "Onboarding", owner: "Aditi", age: "1d", next: "Collect banking details", score: 79, avatar: "blue" },
  { id: "lead-2044", type: "pipeline", name: "Hindi sports catalogue", company: "Velocity Sports", stage: "Leads", owner: "Neel", age: "1d", next: "Qualify language coverage", score: 91, avatar: "ember" },
  { id: "lead-2043", type: "pipeline", name: "Rhea Grain — beauty sample", company: "Internal suggestion", stage: "Suggestions", owner: "Prashant", age: "2d", next: "Approve public sample", score: 95, avatar: "gold", voiceId: "v_rhea_grain_03" },
];

const growItems = [
  { id: "grow-1", type: "grow", name: "Wellness founder films", voiceId: "3AMU7jXQuQa3oRvRqUmb", voice: "Kavya Soft", stage: "Research", score: 92, owner: "Aditi", due: "Today", note: "12 suitable founder-led brands" },
  { id: "grow-2", type: "grow", name: "Youth gaming campaign", voiceId: "v_arjun_raw_02", voice: "Arjun Raw", stage: "Research", score: 88, owner: "Neel", due: "Today", note: "Creative shortlist ready" },
  { id: "grow-3", type: "grow", name: "Premium finance brief", voiceId: "v_meera_04", voice: "Meera", stage: "Draft", score: 95, owner: "Prashant", due: "Tomorrow", note: "Opening message needs approval" },
  { id: "grow-4", type: "grow", name: "Retail product launch", voiceId: "v_tanya_bright_01", voice: "Tanya Bright", stage: "Draft", score: 86, owner: "Aditi", due: "Tomorrow", note: "2 personalised angles" },
  { id: "grow-5", type: "grow", name: "Learning platform outreach", voiceId: "v_dev_calm_01", voice: "Dev Calm", stage: "Ready", score: 90, owner: "Neel", due: "Ready", note: "6 contacts verified" },
  { id: "grow-6", type: "grow", name: "Beauty editorial partners", voiceId: "v_rhea_grain_03", voice: "Rhea Grain", stage: "Ready", score: 93, owner: "Prashant", due: "Ready", note: "Public voice card attached" },
];

const activities = [
  { time: "12:41", actor: "Prashant", action: "approved a public voice card", target: "Rhea Grain", type: "Voice", tone: "green", voiceId: "v_rhea_grain_03" },
  { time: "12:18", actor: "Aditi", action: "saved a human opinion", target: "Kavya Soft", type: "UIC", tone: "aqua", voiceId: "3AMU7jXQuQa3oRvRqUmb" },
  { time: "11:52", actor: "System", action: "completed a Grow research job", target: "Youth gaming campaign", type: "Grow", tone: "violet", voiceId: "v_arjun_raw_02" },
  { time: "11:24", actor: "Neel", action: "flagged a changed consent scope", target: "Meera Rao", type: "Consent", tone: "gold", voiceId: "v_meera_04" },
  { time: "10:48", actor: "Accounts", action: "prepared the July payout cycle", target: "18 artists", type: "Finance", tone: "green" },
  { time: "09:32", actor: "System", action: "synced the voice registry", target: "481 voices", type: "Sync", tone: "aqua" },
];

const pageMeta = {
  overview: ["Overview", "Daily desk"],
  stats: ["Stats", "Market read"],
  voices: ["Voices", "Voice library"],
  artists: ["Artists", "Roster"],
  pipeline: ["Pipeline", "Onboarding · Leads · Suggestions"],
  grow: ["Grow", "Opportunity desk"],
  activity: ["Activity", "Workspace log"],
  finance: ["Finance", "Payout desk"],
};

const metrics = {
  overview: [
    { key: "ready-voices", label: "Ready voices", value: "438", helper: "12 added this week", delta: "+2.8%", tone: "green", definition: "Active voices that pass profile, sample and public-listing checks.", series: [382, 391, 397, 405, 417, 426, 438], breakdown: [["Public", "412"], ["Internal only", "26"], ["Coverage", "91.1%"]], href: "voices" },
    { key: "need-opinion", label: "Need opinion", value: "9", helper: "3 fewer than yesterday", delta: "−25%", tone: "amber", definition: "Voices whose current sample has no approved human opinion.", series: [18, 16, 14, 15, 13, 12, 9], breakdown: [["New samples", "5"], ["Stale opinions", "3"], ["Re-check", "1"]], href: "voices" },
    { key: "grow-actions", label: "Grow actions", value: "16", helper: "7 ready to publish", delta: "+4", tone: "aqua", definition: "Active Grow opportunities with a next human or publish action.", series: [7, 9, 8, 12, 13, 15, 16], breakdown: [["Research", "5"], ["Draft", "4"], ["Ready", "7"]], href: "grow" },
    { key: "consent-follow-up", label: "Consent follow-up", value: "4", helper: "₹18.4k affected", delta: "2 urgent", tone: "coral", definition: "Artists with a changed, incomplete or conflicting consent state.", series: [3, 4, 3, 6, 5, 5, 4], breakdown: [["Usage scope", "2"], ["Consent record", "1"], ["Royalty mapping", "1"]], href: "artists" },
  ],
  stats: [
    { key: "market-index", label: "Market index", value: "118.4", helper: "Voice demand baseline = 100", delta: "+3.1%", tone: "green", definition: "A normalized view of confirmed catalogue demand across active voices.", series: [104, 106, 105, 111, 113, 116, 118.4], breakdown: [["Narration", "124"], ["Commercial", "119"], ["Learning", "108"]], href: "stats" },
    { key: "estimated-day", label: "Estimated day", value: "1.47m", helper: "Characters · cache-backed", delta: "+8.6%", tone: "aqua", definition: "Estimated daily character usage using the latest confirmed provider snapshots.", series: [1.02, 1.08, 1.13, 1.21, 1.27, 1.35, 1.47], breakdown: [["Hindi", "612k"], ["English", "521k"], ["Other", "337k"]], href: "stats" },
    { key: "movement-alerts", label: "Movement alerts", value: "6", helper: "2 require a human read", delta: "−2", tone: "amber", definition: "Material voice movement whose cause is not fully explained by confirmed events.", series: [11, 10, 9, 9, 8, 8, 6], breakdown: [["Explained", "4"], ["Needs read", "2"], ["Blocked", "0"]], href: "stats" },
    { key: "snapshot-coverage", label: "Snapshot coverage", value: "99.8%", helper: "479 of 480 expected rows", delta: "+0.2%", tone: "green", definition: "Expected market rows present in the latest confirmed aggregate snapshot.", series: [98.8, 99, 99.1, 99.3, 99.4, 99.6, 99.8], breakdown: [["Current", "479"], ["Stale", "1"], ["Missing", "0"]], href: "stats" },
  ],
  voices: [
    { key: "public-ready", label: "Public ready", value: "438", helper: "91.1% of active library", delta: "+12", tone: "green", definition: "Voices currently eligible for public discovery and licensed use.", series: [401, 408, 412, 417, 424, 430, 438], breakdown: [["Ready", "438"], ["Active total", "481"], ["Coverage", "91.1%"]], href: "voices" },
    { key: "voice-review", label: "Needs review", value: "17", helper: "Opinion or QA", delta: "−4", tone: "amber", definition: "Active voices waiting for a human opinion or quality review.", series: [25, 24, 23, 20, 19, 21, 17], breakdown: [["Opinion", "9"], ["QA", "5"], ["Profile", "3"]], href: "voices" },
    { key: "weekly-usage", label: "7-day usage", value: "10.3m", helper: "Across visible catalogue", delta: "+14.2%", tone: "aqua", definition: "Confirmed character usage recorded against active voices over seven days.", series: [1.1, 1.3, 1.24, 1.42, 1.5, 1.72, 2.02], breakdown: [["Hindi", "4.2m"], ["English", "3.8m"], ["Other", "2.3m"]], href: "voices" },
    { key: "metadata-gaps", label: "Metadata gaps", value: "11", helper: "6 block matching", delta: "−2", tone: "coral", definition: "Voice profiles missing fields required for reliable search or matching.", series: [21, 18, 17, 14, 15, 13, 11], breakdown: [["Use cases", "6"], ["Accent", "3"], ["Tags", "2"]], href: "voices" },
  ],
  artists: [
    { key: "active-artists", label: "Active artists", value: "126", helper: "6 joined this month", delta: "+5.0%", tone: "green", definition: "Artists with at least one active voice or open onboarding workflow.", series: [108, 112, 115, 117, 120, 123, 126], breakdown: [["Fully active", "111"], ["Onboarding", "9"], ["Review", "6"]], href: "artists" },
    { key: "coverage", label: "Voice coverage", value: "3.8", helper: "Voices per active artist", delta: "+0.2", tone: "aqua", definition: "Average number of active voices per artist.", series: [3.1, 3.2, 3.4, 3.4, 3.6, 3.7, 3.8], breakdown: [["1 voice", "24"], ["2–4 voices", "71"], ["5+ voices", "31"]], href: "artists" },
    { key: "roster-health", label: "Roster health", value: "96%", helper: "Profiles current", delta: "+1.4%", tone: "green", definition: "Artists whose identity, contact, payout and consent records are current.", series: [89, 91, 91, 93, 94, 95, 96], breakdown: [["Current", "121"], ["Partial", "3"], ["Action needed", "2"]], href: "artists" },
    { key: "artist-followup", label: "Human follow-up", value: "7", helper: "Across 6 artists", delta: "3 today", tone: "amber", definition: "Roster actions that need a partner decision rather than automated processing.", series: [12, 10, 11, 9, 8, 9, 7], breakdown: [["Profile", "3"], ["Consent", "2"], ["Samples", "2"]], href: "artists" },
  ],
  pipeline: [
    { key: "open-pipeline", label: "Open pipeline", value: "17", helper: "Across all three stages", delta: "+3", tone: "aqua", definition: "All active onboarding, lead and suggestion records.", series: [9, 11, 12, 12, 14, 16, 17], breakdown: [["Onboarding", "6"], ["Leads", "5"], ["Suggestions", "6"]], href: "pipeline" },
    { key: "pipeline-due", label: "Due today", value: "6", helper: "2 need reassignment", delta: "−1", tone: "amber", definition: "Pipeline records whose next action is due before the end of today.", series: [8, 7, 9, 8, 8, 7, 6], breakdown: [["Aditi", "3"], ["Neel", "2"], ["Unassigned", "1"]], href: "pipeline" },
    { key: "pipeline-conversion", label: "30-day conversion", value: "38%", helper: "Lead to active artist", delta: "+6.2%", tone: "green", definition: "Qualified leads converted to an active artist record within thirty days.", series: [26, 27, 29, 31, 33, 35, 38], breakdown: [["Qualified", "34"], ["Converted", "13"], ["Median days", "11"]], href: "pipeline" },
    { key: "pipeline-stale", label: "Stale records", value: "3", helper: "No change in 7+ days", delta: "−2", tone: "coral", definition: "Open pipeline records with no event or owner update for seven days.", series: [7, 6, 6, 5, 5, 4, 3], breakdown: [["Onboarding", "1"], ["Leads", "2"], ["Suggestions", "0"]], href: "pipeline" },
  ],
  grow: [
    { key: "active-briefs", label: "Active briefs", value: "16", helper: "Across 12 voices", delta: "+4", tone: "aqua", definition: "Grow briefs with current research, drafting or publish work.", series: [8, 9, 10, 12, 12, 14, 16], breakdown: [["Research", "5"], ["Draft", "4"], ["Ready", "7"]], href: "grow" },
    { key: "ready-actions", label: "Ready actions", value: "7", helper: "Human-approved", delta: "+3", tone: "green", definition: "Grow actions that passed human review and can be published.", series: [2, 3, 3, 4, 4, 6, 7], breakdown: [["Outreach", "4"], ["Public cards", "2"], ["Partner brief", "1"]], href: "grow" },
    { key: "median-fit", label: "Median fit", value: "91%", helper: "Current shortlist", delta: "+2.4%", tone: "green", definition: "Median human-reviewed fit score for active voice-to-opportunity matches.", series: [84, 85, 86, 88, 88, 90, 91], breakdown: [["90%+", "8"], ["80–89%", "6"], ["Below 80%", "2"]], href: "grow" },
    { key: "grow-blocked", label: "Blocked", value: "3", helper: "Opinion or consent missing", delta: "−1", tone: "amber", definition: "Grow actions unable to advance because a required human opinion or artist consent field is missing.", series: [6, 5, 5, 5, 4, 4, 3], breakdown: [["Opinion", "2"], ["Consent", "1"], ["Technical", "0"]], href: "grow" },
  ],
  activity: [
    { key: "events-today", label: "Events today", value: "84", helper: "Across 7 workstreams", delta: "+12%", tone: "aqua", definition: "Audited system and human events recorded since midnight.", series: [62, 71, 66, 74, 78, 75, 84], breakdown: [["Human", "51"], ["System", "28"], ["External sync", "5"]], href: "activity" },
    { key: "human-decisions", label: "Human decisions", value: "31", helper: "12 by voice team", delta: "+7", tone: "green", definition: "Events that represent an explicit human approval, edit or classification.", series: [17, 20, 22, 24, 26, 28, 31], breakdown: [["Voice", "12"], ["Grow", "10"], ["Consent", "9"]], href: "activity" },
    { key: "automations", label: "Automations", value: "28", helper: "100% successful", delta: "0 failed", tone: "green", definition: "Completed background jobs and registry synchronization events.", series: [19, 22, 20, 24, 25, 27, 28], breakdown: [["Sync", "14"], ["Research", "8"], ["Summaries", "6"]], href: "activity" },
    { key: "exceptions", label: "Exceptions", value: "4", helper: "All assigned", delta: "−3", tone: "amber", definition: "Events that created a reviewable inconsistency or failed business rule.", series: [9, 8, 8, 7, 6, 5, 4], breakdown: [["Consent", "2"], ["Usage", "1"], ["Profile", "1"]], href: "activity" },
  ],
  finance: [
    { key: "forecast-payout", label: "Forecast payout", value: "₹4.82L", helper: "July 2026 cycle", delta: "+11.8%", tone: "gold", definition: "Estimated artist payout from confirmed usage and current reward rules.", series: [3.42, 3.65, 3.78, 4.01, 4.2, 4.53, 4.82], breakdown: [["Confirmed", "₹4.51L"], ["In review", "₹18.4k"], ["Unmapped", "₹12.6k"]], href: "finance" },
    { key: "reconciled", label: "Reconciled", value: "93.5%", helper: "118 of 126 artists", delta: "+4.1%", tone: "green", definition: "Artists whose cycle usage and reward lines match the current source records.", series: [81, 84, 86, 88, 90, 92, 93.5], breakdown: [["Ready", "118"], ["Review", "6"], ["Missing", "2"]], href: "finance" },
    { key: "finance-review", label: "Needs review", value: "4", helper: "₹18.4k affected", delta: "2 urgent", tone: "coral", definition: "Payout records that need a human decision before cycle close.", series: [8, 7, 6, 6, 5, 5, 4], breakdown: [["License", "2"], ["Usage delta", "1"], ["Reward mapping", "1"]], href: "finance" },
    { key: "cycle-close", label: "Cycle closes", value: "3d", helper: "02 Aug · 18:00 IST", delta: "On track", tone: "aqua", definition: "Time remaining until this payout cycle stops accepting routine changes.", series: [9, 8, 7, 6, 5, 4, 3], breakdown: [["Open actions", "4"], ["Approvals", "2"], ["Hard blockers", "0"]], href: "finance" },
  ],
};

const state = {
  page: (window.location.hash || "#overview").slice(1),
  pageQueries: Object.fromEntries(Object.keys(pageMeta).map((key) => [key, ""])),
  pageTabs: { stats: "Week", voices: "All", artists: "All", pipeline: "All", activity: "All" },
  globalQuery: "",
  playingId: "",
  uic: null,
  uicToken: 0,
  metric: null,
  metricLoaded: false,
  jobValue: 62,
  jobTimer: null,
  toastTimer: null,
  pageToken: 0,
  expandedArtists: new Set(),
  environmentKeys: [
    { id: "key-el-primary", provider: "ElevenLabs", name: "Primary voices", environment: "live", masked: "xi_••••••8F2C", budget: 10000, modules: ["Voices", "Provider test lab"], status: "Healthy", spent: 2840 },
    { id: "key-openai-test", provider: "OpenAI", name: "Research sandbox", environment: "test", masked: "sk_••••••A91D", budget: 2500, modules: ["Grow research"], status: "Healthy", spent: 610 },
  ],
  opinionDrafts: Object.fromEntries(voices.map((voice) => [voice.id, {
    texture: voice.tags.filter((tag) => ["Warm", "Calm", "Husky", "Grainy", "Smooth", "Bright", "Mature", "Youthful", "Grounded", "Cinematic"].includes(tag)).slice(0, 3),
    delivery: voice.tags.filter((tag) => ["Conversational", "Formal", "Instructional", "Sales-safe", "Narrative", "Urgent", "Gentle", "Assured"].includes(tag)).slice(0, 2),
    nuance: [],
    ratings: { warmth: 7, grain: 6, emotionalRange: 7, paceStability: 8, numberHandling: 6, pronunciation: 8 },
    note: voice.opinion,
    saved: voice.status !== "Needs opinion",
  }])),
  opinionSaving: false,
};
if (!pageMeta[state.page]) state.page = "overview";

const $ = (selector) => document.querySelector(selector);
const els = {
  shell: $("#appShell"), dashboard: $("#dashboard"), inspector: $("#inspector"), inspectorBody: $("#inspectorBody"),
  inspectorLabel: $("#inspectorLabel"), metricModal: $("#metricModal"), metricModalBody: $("#metricModalBody"),
  utilityModal: $("#utilityModal"), utilityModalBody: $("#utilityModalBody"),
  scrim: $("#overlayScrim"), globalSearch: $("#globalSearch"), searchDropdown: $("#searchDropdown"),
  breadcrumbTitle: $("#breadcrumbTitle"), breadcrumbDetail: $("#breadcrumbDetail"), jobsPopover: $("#jobsPopover"),
  jobsButton: $("#jobsButton"), profileMenu: $("#profileMenu"), profileButton: $("#profileButton"),
  toast: $("#toast"), toastTitle: $("#toastTitle"), toastMessage: $("#toastMessage"),
};

function esc(value = "") {
  return String(value).replace(/[&<>"']/g, (character) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;" }[character]));
}
function formatNumber(value) {
  return new Intl.NumberFormat("en-IN", { notation: value >= 100000 ? "compact" : "standard", maximumFractionDigits: 1 }).format(value);
}
function formatUsage(value) {
  const number = Number(value || 0);
  if (Math.abs(number) >= 1e9) return `${(number / 1e9).toFixed(number >= 1e10 ? 0 : 1).replace(/\.0$/, "")}b`;
  if (Math.abs(number) >= 1e6) return `${(number / 1e6).toFixed(number >= 1e8 ? 0 : 1).replace(/\.0$/, "")}m`;
  if (Math.abs(number) >= 1e3) return `${(number / 1e3).toFixed(number >= 1e5 ? 0 : 1).replace(/\.0$/, "")}k`;
  return String(Math.round(number));
}
function formatMoney(value) {
  return new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(value);
}
function voiceById(id) { return voices.find((item) => item.id === id); }
function artistById(id) { return artists.find((item) => item.id === id); }
function voiceForArtist(artist) { return voiceById(artist.voiceIds[0]); }
function penEntity(artistId, penName) {
  const artist = artistById(artistId); if (!artist) return null;
  return { id: `${artist.id}::${penName}`, type: "pen_name", name: penName, penName, artistId, artist: artist.name, avatar: artist.avatar, status: "Current", languages: artist.languages, voices: Math.max(1, Math.ceil(artist.voices / artist.penNames.length)) };
}
function partnerEntity(artistId, level) {
  const artist = artistById(artistId); if (!artist) return null;
  const row = artist.partners.find(([candidate]) => candidate === level); if (!row) return null;
  return { id: `${artist.id}::${level}`, type: "partner", level, name: row[1], role: row[2], artistId, artist: artist.name, avatar: artist.avatar, status: "Active" };
}
function levelChip(level) { return `<span class="level-chip ${String(level).toLowerCase()}">${level}</span>`; }

function planet(voiceId, avatar, name, size = "planet-sm") {
  const playing = state.playingId === voiceId;
  return `<button class="avatar-planet ${avatar} ${size} ${playing ? "playing" : ""}" type="button" data-play-id="${voiceId}" aria-pressed="${playing}" aria-label="${playing ? "Pause" : "Play"} sample for ${esc(name)}"><span class="sample-state" aria-hidden="true">${playing ? "Ⅱ" : ""}</span><span class="sample-label">${playing ? "Playing · click to pause" : "Click avatar to play"}</span></button>`;
}
function lineChart(values, tone = "green", large = false) {
  const width = large ? 620 : 260;
  const height = large ? 190 : 70;
  const max = Math.max(...values); const min = Math.min(...values); const spread = max - min || 1;
  const points = values.map((value, index) => `${(index / (values.length - 1)) * width},${height - 12 - ((value - min) / spread) * (height - 28)}`).join(" ");
  const area = `0,${height} ${points} ${width},${height}`;
  return `<svg class="sparkline ${large ? "large" : ""} ${tone}" viewBox="0 0 ${width} ${height}" preserveAspectRatio="none" aria-hidden="true"><defs><linearGradient id="area-${tone}-${large}" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="currentColor" stop-opacity=".22"/><stop offset="100%" stop-color="currentColor" stop-opacity="0"/></linearGradient></defs><polyline class="gridline" points="0,${height * .72} ${width},${height * .72}"/><polygon points="${area}" fill="url(#area-${tone}-${large})"/><polyline class="line" points="${points}"/></svg>`;
}
function metricCard(item) {
  return `<button class="metric-card" type="button" data-metric-key="${item.key}" aria-label="Open details for ${esc(item.label)}">
    <div class="metric-top"><span>${esc(item.label)}</span><span class="metric-delta ${item.tone}">${esc(item.delta)}</span></div>
    <strong class="metric-value">${esc(item.value)}</strong><p>${esc(item.helper)}</p>${lineChart(item.series, item.tone)}
    <span class="metric-open">Open detail <b>↗</b></span>
  </button>`;
}
function metricsGrid(page = state.page) {
  return `<section class="metrics-grid page-enter">${metrics[page].map(metricCard).join("")}</section>`;
}
function pageHeading(eyebrow, title, copy, actions = "") {
  const updated = new Date().toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit", hour12: false });
  return `<section class="page-heading page-enter"><div><div class="heading-meta"><span class="live-label"><i></i>${eyebrow}</span><span>Saved ${updated}</span><span class="cached-pill">autosave on</span></div><h1>${title}</h1><p>${copy}</p></div><div class="heading-actions">${actions}</div></section>`;
}
function pageSearch(placeholder, countLabel, extras = "") {
  const query = state.pageQueries[state.page] || "";
  return `<div class="page-toolbar">
    <label class="page-search"><span>⌕</span><input id="pageSearch" type="search" value="${esc(query)}" placeholder="${esc(placeholder)}" autocomplete="off"><i class="searching-spinner"></i></label>
    <span class="search-scope"><b>THIS PAGE</b><span id="pageCount">${esc(countLabel)}</span></span>${extras}
  </div>`;
}
function statusPill(status) {
  const tone = /ready|current|verified|active/i.test(status) ? "good" : /review|due|follow/i.test(status) ? "warn" : /gap|blocked/i.test(status) ? "danger" : "neutral";
  return `<span class="status-pill ${tone}"><i></i>${esc(status)}</span>`;
}
function pageTabs(page, labels) {
  return `<div class="segmented-tabs">${labels.map((label) => `<button class="${state.pageTabs[page] === label ? "active" : ""}" type="button" data-page-tab="${label}">${label}</button>`).join("")}</div>`;
}

function overviewTemplate() {
  const queue = voices.filter((voice) => voice.status !== "Public ready").slice(0, 5);
  return `${pageHeading("WORKSPACE TODAY", "Today’s operating read.", "Movement, human review, pipeline, money and consent—one desk, ordered by consequence.",
    `<button class="secondary-button" type="button" data-action="simulate-offline">Test offline state</button><button class="primary-button" type="button" data-action="refresh"><span class="refresh-mark">↻</span><span>Refresh workspace</span></button>`)}
    <div class="fallback-banner hidden" id="fallbackBanner"><span>!</span><div><strong>Cloud sync is unavailable</strong><p>Local records remain editable and autosave continues in this browser.</p></div><button type="button" data-action="retry">Check again</button></div>
    ${metricsGrid()}
    <section class="overview-grid page-enter">
      <div class="panel queue-panel">
        <div class="panel-header"><div><span class="eyebrow">DO NOW</span><h2>Human review queue</h2><p>Actions automation cannot decide safely.</p></div><button class="quiet-button" type="button" data-page="voices">Open voice desk ↗</button></div>
        <div class="data-head queue-cols"><span>Voice / artist</span><span>Signal</span><span>Reason</span><span>Age</span><span></span></div>
        ${queue.map((voice) => `<div class="data-row queue-cols"><div class="entity-cell">${planet(voice.id, voice.avatar, voice.name)}<button type="button" data-open-voice="${voice.id}"><strong>${voice.name}</strong><small>${voice.artist} · ${voice.language}</small></button></div><span class="signal-chip">${voice.signal}</span><button class="row-reason" type="button" data-open-voice="${voice.id}">${voice.status}</button><time>${voice.updated}</time><button class="row-chevron" type="button" data-open-voice="${voice.id}">›</button></div>`).join("")}
      </div>
      <aside class="right-rail">
        <section class="panel compact-panel"><div class="panel-header compact"><div><span class="eyebrow">MOVEMENT</span><h2>7-day lift</h2></div><span class="fresh-badge">LOCAL</span></div>
          ${voices.slice(0, 4).map((voice, index) => `<div class="mover-row"><span class="rank">0${index + 1}</span>${planet(voice.id, voice.avatar, voice.name)}<button type="button" data-open-voice="${voice.id}"><strong>${voice.name}</strong><small>${voice.language}</small></button><b>+${31 - index * 5}%</b></div>`).join("")}
        </section>
        <section class="panel compact-panel service-panel"><div class="panel-header compact"><div><span class="eyebrow">SERVICE</span><h2>Data health</h2></div>${statusPill("Healthy")}</div>
          <div class="fact-row"><span>Browser workspace</span><strong>Healthy</strong></div><div class="fact-row"><span>Autosave</span><strong>On</strong></div><div class="fact-row"><span>Loaded records</span><strong>${voices.length + artists.length + pipelineItems.length + growItems.length}</strong></div><div class="data-stamp"><span>Storage mode</span><strong>Local first</strong></div>
        </section>
      </aside>
    </section>`;
}

function filteredStatsVoices() {
  const q = state.pageQueries.stats.toLowerCase().trim();
  return [...voices].sort((a, b) => b.usageDaily - a.usageDaily).filter((voice) => !q || [voice.id, voice.name, voice.artist, voice.penName, voice.language].join(" ").toLowerCase().includes(q));
}
function statsRows() {
  const ranked = filteredStatsVoices();
  if (!ranked.length) return emptyState("No market rows match", "Try a voice, artist, pen name, language or stable ID.", "stats");
  return ranked.map((voice, index) => `<div class="data-row stats-cols"><div class="entity-cell"><b class="rank-number">${String(index + 1).padStart(2, "0")}</b>${planet(voice.id, voice.avatar, voice.name)}<button type="button" data-open-voice="${voice.id}"><strong>${voice.name}</strong><small>${voice.artist} · ${voice.penName}</small></button></div><strong class="number">${formatUsage(voice.usageDaily)}</strong><strong class="number">${formatUsage(voice.plays)}</strong><strong class="number">${formatUsage(voice.usage1y)}</strong><span class="positive">+${Math.max(4, 28 - index * 3)}%</span><span class="cause-copy">${index < 5 ? "Observed demand" : "No material event"}</span><button class="row-chevron" type="button" data-open-voice="${voice.id}">›</button></div>`).join("");
}
function statsTemplate() {
  return `${pageHeading("USAGE BOARD", "Stats.", "A workspace read for movement, demand and record coverage—separate from operational task queues.",
    `<button class="secondary-button" type="button" data-action="stats-range">7 days</button><button class="primary-button" type="button" data-action="refresh"><span class="refresh-mark">↻</span><span>Refresh workspace</span></button>`)}
    ${metricsGrid("stats")}
    <section class="stats-layout page-enter">
      <div class="panel stats-chart-panel">
        <div class="panel-header"><div><span class="eyebrow">VOICE USAGE INDEX</span><h2>Workspace movement</h2><p>Current identity totals load first; detailed views hydrate independently.</p></div>${pageTabs("stats", ["Day", "Week", "Month", "Year"])}</div>
        <div class="stats-index"><strong>${metrics.stats[0].value}</strong><span>${metrics.stats[0].delta}</span><small>${metrics.stats[0].helper}</small></div>
        <div class="stats-chart-wrap">${lineChart([98,103,101,106,109,108,112,114,113,117,118.4], "green", true)}</div>
      </div>
      <aside class="panel stats-health">
        <div class="panel-header compact"><div><span class="eyebrow">DATA HEALTH</span><h2>Snapshot contract</h2></div>${statusPill("Healthy")}</div>
        <div class="fact-row"><span>Workspace voices</span><strong>${voices.length}</strong></div>
        <div class="fact-row"><span>Public ready</span><strong>${voices.filter((voice) => voice.status === "Public ready").length}</strong></div>
        <div class="fact-row"><span>Artists</span><strong>${artists.length}</strong></div>
        <div class="fact-row"><span>Storage</span><strong>Current browser</strong></div>
        <div class="tier-note"><strong>Local-first performance</strong><p>Page reads do not wait for a server; long work stays in the background queue.</p></div>
      </aside>
    </section>
    <section class="panel library-panel page-enter">
      ${pageSearch("Filter usage records by voice, artist, pen name or language", `${filteredStatsVoices().length} visible · ${voices.length} total`, `<button class="toolbar-button" type="button" data-action="toggle-movement-filter">Movement ≥ 5%</button><button class="toolbar-button" type="button" data-action="columns">Columns</button>`)}
      <div class="data-head stats-cols"><span>Rank / voice</span><span>Estimated day</span><span>7-day</span><span>1-year</span><span>Movement</span><span>Cause</span><span></span></div>
      <div id="pageResults">${statsRows()}</div>
    </section>`;
}

function filteredVoices() {
  const q = state.pageQueries.voices.toLowerCase().trim();
  const tab = state.pageTabs.voices;
  return voices.filter((voice) => {
    const tabMatch = tab === "All" || (tab === "Needs review" && voice.status !== "Public ready") || (tab === "Public ready" && voice.status === "Public ready");
    return tabMatch && (!q || [voice.id, voice.name, voice.artist, voice.penName, voice.language, voice.accent, voice.status, voice.tags.join(" "), voice.useCases.join(" ")].join(" ").toLowerCase().includes(q));
  });
}
function voicesRows() {
  const rows = filteredVoices();
  if (!rows.length) return emptyState("No voices match this page search", "Try a voice ID, artist, pen name, language, tag or use case.", "voices");
  return rows.map((voice) => `<div class="data-row voice-live-cols">
    <div class="entity-cell">${planet(voice.id, voice.avatar, voice.name, "planet-md")}<button type="button" data-open-voice="${voice.id}"><strong>${voice.name}</strong><small>${voice.provider}<br><code>${voice.id}</code></small></button></div>
    <button class="artist-link" type="button" data-open-artist="${voice.artistId}"><strong>${voice.artist}</strong><small>${voice.penName}</small></button>
    <div class="fit-cell"><strong>${voice.useCases[0]}</strong><small>${voice.readiness}% ready · ${voice.accent}</small></div>
    <strong class="number">${formatUsage(voice.usageDaily)}</strong>
    <strong class="number">${formatUsage(voice.usage1y)}</strong>
    <strong class="number">${formatUsage(voice.plays)}</strong>
    <time>${voice.publishedAt}</time>
    <button class="row-chevron" type="button" data-open-voice="${voice.id}">›</button>
  </div>`).join("");
}
function voicesTemplate() {
  return `${pageHeading("VOICE OPERATING DESK", "Voices.", "Find, listen, describe and publish voices with human-confirmed Voice OS language.",
    `<button class="secondary-button" type="button" data-action="saved-views">Saved views</button><button class="primary-button" type="button" data-action="new-voice">＋ Add voice</button>`)}
    ${metricsGrid()}
    <section class="panel library-panel page-enter">
      ${pageSearch("Search this library by ID, artist, pen name, language, tag or use case", `${filteredVoices().length} visible · ${voices.length} total`,
        `${pageTabs("voices", ["All", "Needs review", "Public ready"])}<button class="toolbar-button" type="button" data-action="voice-queue">Queue: All</button><button class="toolbar-button" type="button" data-action="platform-filter">Platform</button><button class="toolbar-button active" type="button" data-action="toggle-ids">IDs on</button><button class="toolbar-button" type="button" data-action="columns">Columns</button>`)}
      <div class="data-head voice-live-cols"><span>Voice</span><span>Artist</span><span>Fit</span><span>Daily</span><span>1 year</span><span>7 days</span><span>Published</span><span></span></div>
      <div id="pageResults">${voicesRows()}</div>
      <div class="table-footer"><span>${filteredVoices().length} visible · ${voices.length} workspace voices</span><span>Avatar is the only sample control · changes save in this browser.</span></div>
    </section>`;
}

function filteredArtists() {
  const q = state.pageQueries.artists.toLowerCase().trim();
  const tab = state.pageTabs.artists;
  return artists.filter((artist) => {
    const tabMatch = tab === "All" || (tab === "Follow-up" && artist.next !== "No action needed") || (tab === "Current" && artist.status === "Current");
    return tabMatch && (!q || [artist.id, artist.name, artist.penNames.join(" "), artist.languages.join(" "), artist.partner, artist.status, artist.next].join(" ").toLowerCase().includes(q));
  });
}
function artistsRows() {
  const rows = filteredArtists();
  if (!rows.length) return emptyState("No artists match this roster search", "Try an artist, pen name, language, owner or status.", "artists");
  return rows.map((artist) => {
    const primary = voiceForArtist(artist);
    const expanded = state.expandedArtists.has(artist.id);
    const nested = expanded ? `<div class="artist-tree">${artist.penNames.map((pen, penIndex) => `<section class="pen-group"><div class="pen-row"><span class="tree-elbow">└</span><button type="button" data-open-pen="${artist.id}" data-pen-name="${esc(pen)}"><strong>${pen}</strong><small>PEN NAME · ${penIndex === 0 ? "PRIMARY" : "ALIAS"}</small></button><b>${penIndex === 0 ? artist.voices - artist.penNames.length + 1 : 1} ${(penIndex === 0 ? artist.voices - artist.penNames.length + 1 : 1) === 1 ? "voice" : "voices"}</b></div><div class="nested-voice-row">${planet(primary.id, primary.avatar, primary.name)}<button type="button" data-open-voice="${primary.id}"><strong>${penIndex === 0 ? primary.name : `${pen} Variant`}</strong><small>${primary.id} · ${primary.useCases[0]} · ${formatUsage(primary.plays)} 7d</small></button><span>${statusPill(primary.status)}</span><button class="relationship-open" type="button" data-open-voice="${primary.id}">Inspect ›</button></div></section>`).join("")}</div>` : "";
    return `<article class="artist-record">
      <div class="data-row artist-live-cols">
        <div class="artist-main"><button class="tree-toggle" type="button" data-toggle-artist="${artist.id}" aria-expanded="${expanded}" aria-label="${expanded ? "Collapse" : "Expand"} ${esc(artist.name)}">${expanded ? "⌄" : "›"}</button>${planet(primary.id, artist.avatar, artist.name, "planet-md")}<button type="button" data-open-artist="${artist.id}"><strong>${artist.name}</strong><small>${artist.penNames.join(" · ")}</small><em>${artist.id}</em></button></div>
        <button class="partner-link" type="button" data-open-partner="${artist.id}" data-partner-level="L1">${levelChip("L1")}<strong>${artist.partner}</strong></button>
        <div class="voice-count-cell"><strong>${artist.voices}</strong><small>${artist.penNames.length} pen names</small></div>
        <time>${artist.lastPublished}</time>
        <span class="language-copy">${artist.languages.join(", ")}</span>
        <div class="work-cell"><strong>${artist.next}</strong><small>${artist.completeness}% profile · ${artist.status}</small></div>
        <button class="row-chevron" type="button" data-open-artist="${artist.id}">›</button>
      </div>${nested}
    </article>`;
  }).join("");
}
function artistsTemplate() {
  return `${pageHeading("ARTIST OPERATING DESK", "Artists.", "See the real hierarchy—artist, pen names and voices—without flattening relationships into decorative profiles.",
    `<button class="secondary-button" type="button" data-action="export-roster">Export roster</button><button class="primary-button" type="button" data-action="new-artist">＋ Add artist</button>`)}
    ${metricsGrid()}
    <section class="panel artist-list page-enter">
      ${pageSearch("Search this roster by artist, pen name, language, partner or state", `${filteredArtists().length} visible · ${artists.length} total`,
        `${pageTabs("artists", ["All", "Follow-up", "Current"])}<button class="toolbar-button" type="button" data-action="partner-filter">Partner</button><button class="toolbar-button" type="button" data-action="platform-filter">Platform</button><button class="toolbar-button" type="button" data-action="columns">Columns</button>`)}
      <div class="data-head artist-live-cols"><span>Artist</span><span>Partner</span><span>Voices</span><span>Last published</span><span>Languages</span><span>Work</span><span></span></div>
      <div id="pageResults">${artistsRows()}</div>
      <div class="table-footer"><span>Expand an artist to inspect pen names and voice leaves.</span><span>Detail requests load only when a row opens.</span></div>
    </section>`;
}

function filteredPipeline() {
  const q = state.pageQueries.pipeline.toLowerCase().trim();
  const tab = state.pageTabs.pipeline;
  return pipelineItems.filter((item) => (tab === "All" || item.stage === tab) && (!q || [item.id, item.name, item.company, item.stage, item.owner, item.next].join(" ").toLowerCase().includes(q)));
}
function pipelineRows() {
  const rows = filteredPipeline();
  if (!rows.length) return emptyState("No pipeline records match", "Try a name, company, record ID, stage, owner or next action.", "pipeline");
  return rows.map((item) => `<div class="data-row pipeline-cols">
    <div class="pipeline-identity"><span class="pipeline-mark ${item.avatar}"></span><button type="button" ${item.voiceId ? `data-open-voice="${item.voiceId}"` : `data-pipeline="${item.id}"`}><strong>${item.name}</strong><small>${item.company}<br><code>${item.id}</code></small></button></div>
    ${statusPill(item.stage)}<strong>${item.owner}</strong><span>${item.next}</span><time>${item.age}</time><span class="score">${item.score}%</span><button class="row-chevron" type="button" ${item.voiceId ? `data-open-voice="${item.voiceId}"` : `data-pipeline="${item.id}"`}>›</button>
  </div>`).join("");
}
function pipelineTemplate() {
  return `${pageHeading("TALENT PIPELINE", "Pipeline.", "Onboarding, qualified leads and internal suggestions in one connected operating flow.",
    `<button class="secondary-button" type="button" data-action="import-workspace">Import</button><button class="primary-button" type="button" data-action="new-pipeline">＋ New record</button>`)}
    ${metricsGrid()}
    <section class="pipeline-flow page-enter">
      <div><span>01</span><strong>Onboarding</strong><small>Identity → samples → consent</small><b>6</b></div><i>→</i><div><span>02</span><strong>Leads</strong><small>Qualify → owner → outreach</small><b>5</b></div><i>→</i><div><span>03</span><strong>Suggestions</strong><small>Review → accept → schedule</small><b>6</b></div>
    </section>
    <section class="panel library-panel page-enter">
      ${pageSearch("Search this pipeline by name, company, ID, owner or next action", `${filteredPipeline().length} visible · ${pipelineItems.length} open`,
        `${pageTabs("pipeline", ["All", "Onboarding", "Leads", "Suggestions"])}<button class="toolbar-button" type="button" data-action="owner-filter">Owner</button>`)}
      <div class="data-head pipeline-cols"><span>Record</span><span>Stage</span><span>Owner</span><span>Next action</span><span>Age</span><span>Fit</span><span></span></div>
      <div id="pageResults">${pipelineRows()}</div>
    </section>`;
}

function filteredGrow() {
  const q = state.pageQueries.grow.toLowerCase().trim();
  return growItems.filter((item) => !q || [item.id, item.name, item.voice, item.stage, item.owner, item.note].join(" ").toLowerCase().includes(q));
}
function growBoardHtml() {
  return ["Research", "Draft", "Ready"].map((stage) => `<div class="grow-column"><div class="grow-column-head"><div><span class="eyebrow">${stage.toUpperCase()}</span><h2>${stage}</h2><p>${stage === "Research" ? "Signals and suitable targets" : stage === "Draft" ? "Human message review" : "Approved to action"}</p></div><b>${filteredGrow().filter((item) => item.stage === stage).length}</b></div>
    <div class="grow-card-list">${filteredGrow().filter((item) => item.stage === stage).map((item) => { const voice = voiceById(item.voiceId); return `<article class="grow-card" data-grow-card="${item.id}"><div class="grow-card-top"><span>${item.due}</span><strong>${item.score}% fit</strong></div><h3>${item.name}</h3><p>${item.note}</p><div class="grow-voice">${planet(voice.id, voice.avatar, voice.name)}<button type="button" data-open-voice="${voice.id}"><strong>${voice.name}</strong><small>${item.owner} · ${voice.language}</small></button></div><div class="grow-card-actions"><button class="grow-open" type="button" data-grow-id="${item.id}">Open brief ↗</button><button class="grow-advance" type="button" data-grow-advance="${item.id}">${item.stage === "Ready" ? "Complete" : "Advance"} →</button></div></article>`; }).join("") || `<div class="column-empty">No matching work</div>`}</div>
  </div>`).join("");
}
function growTemplate() {
  return `${pageHeading("OPPORTUNITY DESK", "Grow.", "Research, match, draft and publish without losing the human reason behind the recommendation.",
    `<button class="secondary-button" type="button" data-action="grow-outcomes">View outcomes</button><button class="primary-button" type="button" data-action="new-grow"><span>＋</span> New brief</button><button class="primary-button" type="button" data-action="run-grow"><span>✦</span> Run research</button>`)}
    ${metricsGrid()}
    <section class="page-enter">${pageSearch("Filter Grow work by brief, voice, owner or stage", `${filteredGrow().length} visible actions`, `<button class="toolbar-button" type="button" data-action="toggle-fit-filter">Fit ≥ 80%</button><button class="toolbar-button" type="button" data-action="owner-filter">Owner</button>`)}</section>
    <section class="grow-board page-enter" id="pageResults">${growBoardHtml()}</section>`;
}

function filteredActivity() {
  const q = state.pageQueries.activity.toLowerCase().trim();
  const tab = state.pageTabs.activity;
  return activities.filter((item) => (tab === "All" || item.type === tab) && (!q || [item.actor, item.action, item.target, item.type].join(" ").toLowerCase().includes(q)));
}
function activityRows() {
  const rows = filteredActivity();
  if (!rows.length) return emptyState("No audited events match", "Try an actor, entity, action or event type.", "activity");
  return rows.map((item) => `<div class="activity-row"><time>${item.time}</time><i class="${item.tone}"></i><p><strong>${item.actor}</strong> ${item.action} ${item.voiceId ? `<button type="button" data-open-voice="${item.voiceId}">${item.target}</button>` : `<b>${item.target}</b>`}</p><span>${item.type}</span></div>`).join("");
}
function activityTemplate() {
  return `${pageHeading("AUDIT TRAIL", "Activity.", "A searchable, readable history of human decisions, automation and external synchronization.",
    `<button class="secondary-button" type="button" data-action="export-activity">Export log</button><button class="primary-button" type="button" data-action="create-digest">Create digest</button>`)}
    ${metricsGrid()}
    <section class="activity-layout page-enter">
      <div class="panel activity-feed">${pageSearch("Filter this log by actor, entity, action or type", `${filteredActivity().length} visible events`, pageTabs("activity", ["All", "Voice", "Grow", "Consent"]))}<div class="date-divider"><span>TODAY · 30 JULY</span><i></i></div><div id="pageResults">${activityRows()}</div></div>
      <aside class="right-rail"><section class="panel owner-panel"><div class="panel-header compact"><div><span class="eyebrow">DECISIONS</span><h2>By owner</h2></div></div>${[["Aditi", 12], ["Prashant", 9], ["Neel", 7], ["Accounts", 3]].map(([name, value]) => `<div class="owner-row"><span>${name}</span><strong>${value}</strong></div>`).join("")}</section><section class="panel pulse-panel"><span class="eyebrow">24-HOUR PULSE</span><strong>84</strong><p>Audited events across seven workflows.</p><div class="pulse-bars">${[28, 45, 35, 62, 54, 77, 69, 88, 72, 96].map((value) => `<i style="height:${value}%"></i>`).join("")}</div></section></aside>
    </section>`;
}

function filteredFinanceArtists() {
  const q = state.pageQueries.finance.toLowerCase().trim();
  return artists.filter((artist) => !q || [artist.name, artist.status, artist.partner, artist.penNames.join(" ")].join(" ").toLowerCase().includes(q));
}
function financeRows() {
  const rows = filteredFinanceArtists();
  if (!rows.length) return emptyState("No payout records match", "Try an artist, pen name, owner or payout state.", "finance");
  return rows.map((artist) => { const voice = voiceForArtist(artist); return `<div class="data-row finance-cols"><div class="entity-cell">${planet(voice.id, artist.avatar, artist.name)}<button type="button" data-open-artist="${artist.id}"><strong>${artist.name}</strong><small>${artist.penNames[0]} · ${artist.partner} ${levelChip("L1")}</small></button></div><strong class="number">${formatUsage(voice.plays)}</strong><span class="positive">+${Math.max(6, Math.round(voice.plays / 130000))}%</span><strong class="money">${formatMoney(artist.payout)}</strong>${statusPill(artist.status === "Current" ? "Ready" : "Review")}<button class="row-chevron" type="button" data-open-artist="${artist.id}">›</button></div>`; }).join("");
}
function financeTemplate() {
  return `${pageHeading("PAYOUT DESK", "Finance.", "Confirmed usage, reward rules and human exceptions for the current artist cycle.",
    `<button class="secondary-button" type="button" data-action="export-finance">Download read</button><button class="primary-button" type="button" data-action="reconcile">Reconcile cycle</button>`)}
    ${metricsGrid()}
    <section class="panel library-panel page-enter">
      ${pageSearch("Search this cycle by artist, pen name, partner or state", `${filteredFinanceArtists().length} visible · ${artists.length} total`, `<button class="toolbar-button" type="button" data-action="finance-cycle">July 2026</button><button class="toolbar-button" type="button" data-action="finance-exceptions">Exceptions</button>`)}
      <div class="data-head finance-cols"><span>Artist</span><span>Usage</span><span>Movement</span><span>Amount</span><span>Status</span><span></span></div>
      <div id="pageResults">${financeRows()}</div>
      <div class="table-footer"><span>Amounts use current workspace reward records</span><span>Private production fields are not exposed.</span></div>
    </section>`;
}

function emptyState(title, copy, page) {
  return `<div class="empty-state"><span>⌕</span><strong>${title}</strong><p>${copy}</p><button type="button" data-clear-page="${page}">Clear page search</button></div>`;
}
function pageSkeleton(page) {
  const [title] = pageMeta[page];
  return `<section class="page-heading"><div><div class="skeleton-line tiny"></div><div class="skeleton-line title"></div><div class="skeleton-line copy"></div></div></section><section class="metrics-grid">${[1,2,3,4].map(() => `<div class="metric-card skeleton-card"><i></i><b></b><span></span></div>`).join("")}</section><section class="panel page-skeleton"><div class="spinner"></div><strong>Opening ${title}</strong><small>Loading identity and workspace records</small></section>`;
}
function renderPage() {
  const templates = { overview: overviewTemplate, stats: statsTemplate, voices: voicesTemplate, artists: artistsTemplate, pipeline: pipelineTemplate, grow: growTemplate, activity: activityTemplate, finance: financeTemplate };
  els.dashboard.innerHTML = templates[state.page]();
  const [title, detail] = pageMeta[state.page];
  els.breadcrumbTitle.textContent = title; els.breadcrumbDetail.textContent = detail;
  document.title = `Dubskool — ${title}`;
  document.querySelectorAll("[data-page]").forEach((button) => button.classList.toggle("active", button.dataset.page === state.page));
  refreshPlanets();
}
function setPage(page, options = {}) {
  if (!pageMeta[page]) return;
  state.page = page; window.location.hash = page;
  closeSearch(); closeOverlays(); closeProfile();
  state.pageToken += 1; const token = state.pageToken;
  const [title, detail] = pageMeta[page]; els.breadcrumbTitle.textContent = title; els.breadcrumbDetail.textContent = detail;
  els.dashboard.innerHTML = pageSkeleton(page);
  document.querySelectorAll("[data-page]").forEach((button) => button.classList.toggle("active", button.dataset.page === page));
  window.setTimeout(() => {
    if (token !== state.pageToken) return;
    renderPage();
    if (options.voice) openVoice(options.voice);
    if (options.artist) openArtist(options.artist);
  }, 220);
  els.shell.classList.remove("nav-open"); $("#mobileBackdrop").style.display = "";
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function togglePlayback(id) {
  state.playingId = state.playingId === id ? "" : id;
  refreshPlanets();
  const voice = voiceById(id);
  if (voice) showToast(state.playingId ? "Sample playing" : "Sample paused", `${voice.name} · avatar control`);
}
function refreshPlanets() {
  document.querySelectorAll("[data-play-id]").forEach((button) => {
    const voice = voiceById(button.dataset.playId); const playing = state.playingId === button.dataset.playId;
    button.classList.toggle("playing", playing);
    button.setAttribute("aria-pressed", String(playing));
    button.setAttribute("aria-label", `${playing ? "Pause" : "Play"} sample for ${voice?.name || "voice"}`);
    const label = button.querySelector(".sample-label"); if (label) label.textContent = playing ? "Playing · click to pause" : "Click avatar to play";
    const stateMark = button.querySelector(".sample-state"); if (stateMark) stateMark.textContent = playing ? "Ⅱ" : "";
  });
}

const uicTabs = {
  voice: [
    { id: "opinion", label: "Opinion" }, { id: "spec", label: "Voice Spec" }, { id: "usage", label: "Usage" }, { id: "activity", label: "Activity" },
  ],
  artist: [
    { id: "overview", label: "Overview" }, { id: "voices", label: "Voices" }, { id: "consent", label: "Consent" }, { id: "money", label: "Money" }, { id: "activity", label: "Activity" },
  ],
  pen_name: [
    { id: "overview", label: "Overview" }, { id: "voices", label: "Voices" }, { id: "usage", label: "Usage" }, { id: "work", label: "Work" }, { id: "activity", label: "Activity" },
  ],
  partner: [
    { id: "overview", label: "Overview" }, { id: "roster", label: "Roster" }, { id: "performance", label: "Performance" }, { id: "finance", label: "Finance" }, { id: "activity", label: "Activity" },
  ],
};

function currentUICContext() {
  if (!state.uic) return null;
  if (state.uic.type === "voice") {
    const voice = voiceById(state.uic.id); const artist = artistById(voice.artistId);
    return { type: "voice", entity: voice, artist, voice, pen: penEntity(artist.id, voice.penName), partner: null };
  }
  if (state.uic.type === "artist") {
    const artist = artistById(state.uic.id); const voice = voiceForArtist(artist);
    return { type: "artist", entity: artist, artist, voice, pen: penEntity(artist.id, voice.penName), partner: null };
  }
  if (state.uic.type === "pen_name") {
    const pen = penEntity(state.uic.artistId, state.uic.penName); const artist = artistById(state.uic.artistId); const voice = voiceForArtist(artist);
    return { type: "pen_name", entity: pen, artist, voice, pen, partner: null };
  }
  const partner = partnerEntity(state.uic.artistId, state.uic.level); const artist = artistById(state.uic.artistId); const voice = voiceForArtist(artist);
  return { type: "partner", entity: partner, artist, voice, pen: penEntity(artist.id, voice.penName), partner };
}

function compactConnectionRail(context) {
  const { type, artist, voice, pen } = context;
  return `<div class="connection-rail" aria-label="Connected identity chain">
    <button class="${type === "voice" ? "current" : ""}" type="button" data-open-voice="${voice.id}"><span>VOICE</span><strong>${voice.name}</strong></button><i>→</i>
    <button class="${type === "pen_name" ? "current" : ""}" type="button" data-open-pen="${artist.id}" data-pen-name="${esc(pen.penName)}"><span>PEN NAME</span><strong>${pen.penName}</strong></button><i>→</i>
    <button class="${type === "artist" ? "current" : ""}" type="button" data-open-artist="${artist.id}"><span>ARTIST</span><strong>${artist.name}</strong></button><i>→</i>
    <div class="connection-partner-set"><span>PARTNERS</span><div>${artist.partners.map(([level, name]) => `<button class="${type === "partner" && state.uic.level === level ? "current" : ""}" type="button" data-open-partner="${artist.id}" data-partner-level="${level}" aria-label="Open ${level} partner ${esc(name)}">${levelChip(level)}</button>`).join("")}</div></div>
  </div>`;
}

function openVoice(id) {
  const voice = voiceById(id); if (!voice) return;
  state.uic = { type: "voice", id, tab: "opinion", loaded: new Set() };
  openUIC();
}
function openArtist(id) {
  const artist = artistById(id); if (!artist) return;
  state.uic = { type: "artist", id, tab: "overview", loaded: new Set() };
  openUIC();
}
function openPen(artistId, penName) {
  const pen = penEntity(artistId, penName); if (!pen) return;
  state.uic = { type: "pen_name", id: pen.id, artistId, penName, tab: "overview", loaded: new Set() };
  openUIC();
}
function openPartner(artistId, level) {
  const partner = partnerEntity(artistId, level); if (!partner) return;
  state.uic = { type: "partner", id: partner.id, artistId, level, tab: "overview", loaded: new Set() };
  openUIC();
}
function openUIC() {
  state.uicToken += 1;
  els.inspector.classList.add("open"); els.inspector.setAttribute("aria-hidden", "false");
  els.scrim.classList.add("visible");
  els.inspectorLabel.textContent = `${state.uic.type === "pen_name" ? "Pen name" : state.uic.type[0].toUpperCase() + state.uic.type.slice(1)} context`;
  renderUIC();
  hydrateUICTab();
}
function renderUIC() {
  if (!state.uic) return;
  const context = currentUICContext(); const { type, entity, artist, voice } = context;
  const identityLabel = type === "voice" ? "VOICE" : type === "artist" ? "ARTIST" : type === "pen_name" ? "PEN NAME" : `PARTNER · ${entity.level}`;
  const subtitle = type === "voice" ? `${artist.name} · ${voice.penName} · ${voice.language}`
    : type === "artist" ? `${artist.voices} voices · ${artist.penNames.length} pen names · ${artist.partner} ${levelChip("L1")}`
      : type === "pen_name" ? `${artist.name} · ${entity.voices} voices · ${entity.languages.join(" / ")}`
        : `${entity.role} · ${artist.name} · ${entity.level}`;
  const footerAction = type === "voice" && state.uic.tab === "opinion" ? "save-opinion" : "uic-next";
  const footerLabel = footerAction === "save-opinion" ? "Save opinion & next" : type === "partner" ? "Mark partner reviewed" : "Mark reviewed";
  els.inspectorBody.innerHTML = `<section class="uic-identity">
      ${planet(voice.id, entity.avatar, entity.name, "planet-xl")}
      <div><span>${identityLabel}</span><h2>${entity.name}</h2><p>${subtitle}</p></div>
      ${statusPill(entity.status)}
    </section>
    <div class="uic-play-note"><span class="signal-dot"></span><p>Click the circular avatar to hear the linked voice sample.</p><strong>${state.playingId === voice.id ? "PLAYING" : "READY"}</strong></div>
    ${compactConnectionRail(context)}
    <div class="uic-tabs" role="tablist">${uicTabs[state.uic.type].map((tab) => `<button type="button" role="tab" aria-selected="${state.uic.tab === tab.id}" class="${state.uic.tab === tab.id ? "active" : ""}" data-uic-tab="${tab.id}">${tab.label}</button>`).join("")}</div>
    <section class="uic-panel" id="uicPanel">${state.uic.loaded.has(state.uic.tab) ? uicPanelContent() : uicPanelSkeleton()}</section>
    <footer class="uic-footer"><span><i></i> Identity cached · each tab loads independently</span><button class="${state.opinionSaving ? "loading" : ""}" type="button" data-action="${footerAction}" ${state.opinionSaving ? "disabled" : ""}>${state.opinionSaving ? `<span class="spinner small"></span> Saving` : footerLabel}</button></footer>`;
  refreshPlanets();
}
function hydrateUICTab() {
  if (!state.uic || state.uic.loaded.has(state.uic.tab)) return;
  const token = ++state.uicToken; const tab = state.uic.tab;
  const panel = $("#uicPanel"); if (panel) panel.innerHTML = uicPanelSkeleton();
  window.setTimeout(() => {
    if (!state.uic || state.uic.tab !== tab || token !== state.uicToken) return;
    state.uic.loaded.add(tab);
    const current = $("#uicPanel"); if (current) current.innerHTML = uicPanelContent();
  }, 320);
}
function uicPanelSkeleton() {
  return `<div class="uic-loading-head"><span class="spinner"></span><div><strong>Loading this view</strong><small>The rest of the inspector stays interactive.</small></div></div><div class="skeleton-line wide"></div><div class="skeleton-block"></div><div class="skeleton-line medium"></div><div class="skeleton-line wide"></div>`;
}
function uicPanelContent() {
  if (!state.uic) return "";
  const context = currentUICContext(); const { type, artist, voice, entity } = context;
  if (type === "voice") return voiceUICContent(voice, artist);
  if (type === "artist") return artistUICContent(artist, voice);
  if (type === "pen_name") return penUICContent(entity, artist, voice);
  return partnerUICContent(entity, artist, voice);
}

function voiceUICContent(voice, artist) {
  const draft = state.opinionDrafts[voice.id];
  if (state.uic.tab === "opinion") {
    const selectedCount = voiceOpinionGroups.reduce((sum, group) => sum + draft[group.id].length, 0);
    const completeness = Math.min(100, 24 + selectedCount * 7 + (draft.note.trim().length >= 30 ? 20 : 0));
    return `<section class="opinion-flow-head">
      <div><span class="eyebrow">VOICE OS DICTIONARY · V1.1</span><h3>Give a human opinion</h3><p>Listen once, choose the words you genuinely hear, then add a short reason. Selected words become confirmed evidence; unselected suggestions stay soft.</p></div>
      <div class="opinion-completeness"><strong>${completeness}%</strong><span><i style="width:${completeness}%"></i></span><small>${draft.saved ? "SAVED OPINION" : "DRAFT"}</small></div>
    </section>
    <div class="opinion-steps"><span class="done">1 · Listen</span><i>→</i><span class="${selectedCount ? "done" : ""}">2 · Choose words</span><i>→</i><span class="${draft.note.trim() ? "done" : ""}">3 · Explain</span><i>→</i><span>4 · Save</span></div>
    ${voiceOpinionGroups.map((group) => `<section class="opinion-group"><div><span>${group.label}</span><small>${group.help}</small></div><div>${group.options.map((option) => `<button class="${draft[group.id].includes(option) ? "selected" : ""}" type="button" data-opinion-group="${group.id}" data-opinion-value="${option}">${option}${draft[group.id].includes(option) ? "<i>✓</i>" : ""}</button>`).join("")}</div></section>`).join("")}
    <section class="opinion-ratings"><div class="section-title"><h3>Quick ratings</h3><span>1–10 · OPTIONAL</span></div>${voiceOpinionRatings.map(([key, label]) => `<label><span>${label}</span><input type="range" min="1" max="10" value="${draft.ratings[key]}" data-opinion-rating="${key}"><b>${draft.ratings[key]}</b></label>`).join("")}</section>
    <label class="opinion-note"><span>What should a buyer know?</span><small>Plain language is better than keywords. This note becomes human evidence.</small><textarea id="opinionNote" rows="4" placeholder="Example: Reassuring low-mid voice. Keeps numbers clear and does not sound rushed.">${esc(draft.note)}</textarea></label>
    <div class="opinion-source"><span>HUMAN OPINION</span><strong>Primary evidence · weight 1.0</strong><small>Stored with reviewer, timestamp, dictionary version and confirmed tags.</small></div>`;
  }
  if (state.uic.tab === "spec") return `<section class="uic-content-block"><div class="section-title"><h3>Voice Spec v1.1</h3><span>${voice.readiness}% COMPLETE</span></div><p class="opinion">${voice.opinion}</p><div class="fact-grid"><div><span>Language</span><strong>${voice.language}</strong></div><div><span>Accent</span><strong>${voice.accent}</strong></div><div><span>Best use</span><strong>${voice.useCases.join(", ")}</strong></div><div><span>Review status</span><strong>${draft.saved ? "Human confirmed" : "Suggested"}</strong></div></div></section><section class="uic-content-block"><div class="section-title"><h3>Dictionary evidence</h3><span>CONFIRMED LEADS</span></div><div class="evidence-tags">${voiceOpinionGroups.flatMap((group) => draft[group.id]).map((tag) => `<span>${tag}<b>confirmed</b></span>`).join("") || `<p>No confirmed words yet. Save a human opinion first.</p>`}</div></section>`;
  if (state.uic.tab === "usage") return `<section class="uic-chart"><div class="section-title"><h3>7-day usage</h3><span>CONFIRMED</span></div><strong>${formatUsage(voice.plays)}</strong><small>${voice.signal}</small>${lineChart([42, 48, 45, 61, 58, 73, 89], "aqua", true)}</section><section class="uic-content-block"><div class="fact-grid"><div><span>Estimated daily</span><strong>${formatUsage(voice.usageDaily)}</strong></div><div><span>Estimated 1 year</span><strong>${formatUsage(voice.usage1y)}</strong></div><div><span>Provider</span><strong>${voice.provider}</strong></div><div><span>Last snapshot</span><strong>${voice.updated} ago</strong></div></div></section>`;
  return timelineBlock([["Human opinion updated", `${artist.partner} · 18 minutes ago`], ["Usage snapshot confirmed", "System · 31 minutes ago"], ["Grow match created", "Neel · 2 hours ago"]]);
}

function artistUICContent(artist, voice) {
  if (state.uic.tab === "overview") return `<div class="next-action-card"><span>NEXT USEFUL ACTION</span><strong>${artist.next}</strong><p>Partner: ${artist.partner} ${levelChip("L1")} · updated ${artist.updated} ago.</p></div><section class="uic-content-block"><div class="section-title"><h3>Artist overview</h3><span>${artist.completeness}% COMPLETE</span></div><div class="fact-grid"><div><span>Languages</span><strong>${artist.languages.join(", ")}</strong></div><div><span>Pen names</span><strong>${artist.penNames.length}</strong></div><div><span>Voices</span><strong>${artist.voices}</strong></div><div><span>Status</span><strong>${artist.status}</strong></div></div></section>`;
  if (state.uic.tab === "voices") return `<section class="uic-content-block"><div class="section-title"><h3>Pen names and voices</h3><span>ARTIST → PEN NAME → VOICE</span></div>${artist.penNames.map((pen, index) => `<div class="hierarchy-row"><span>${index + 1}</span><div><button type="button" data-open-pen="${artist.id}" data-pen-name="${esc(pen)}"><strong>${pen}</strong></button><small>${index === 0 ? voice.name : `${pen} Variant ${index + 1}`} · ${artist.languages.join(" / ")}</small></div><button type="button" data-open-voice="${voice.id}">Open voice ›</button></div>`).join("")}</section>`;
  if (state.uic.tab === "consent") return `<div class="consent-summary ${artist.consentStatus === "Review" ? "review" : ""}"><span>${artist.consentStatus === "Review" ? "!" : "✓"}</span><div><strong>${artist.consentStatus === "Review" ? "Consent needs review" : "Consent is current"}</strong><p>${artist.consentStatus === "Review" ? "The approved usage scope changed after the last artist confirmation." : "Identity, usage scope, public listing and royalty acknowledgement are current."}</p></div></div><section class="uic-content-block"><div class="fact-row"><span>Identity consent</span><strong>Verified</strong></div><div class="fact-row"><span>Voice use scope</span><strong>${artist.consentStatus === "Review" ? "Review" : "Commercial"}</strong></div><div class="fact-row"><span>Public listing</span><strong>${artist.consentStatus === "Review" ? "Held" : "Allowed"}</strong></div><div class="fact-row"><span>Last confirmed</span><strong>18 Jul 2026</strong></div></section>`;
  if (state.uic.tab === "money") return `<section class="uic-chart"><div class="section-title"><h3>Current payout read</h3><span>ROLE-GATED</span></div><strong>${formatMoney(artist.payout)}</strong><small>Estimated from confirmed per-voice reward lines</small>${lineChart([12, 14, 17, 18, 23, 29, 34], "gold", true)}</section><section class="uic-content-block"><div class="fact-row"><span>Reconciliation</span><strong>${artist.consentStatus === "Review" ? "Review" : "Ready"}</strong></div><div class="fact-row"><span>Reward lines</span><strong>${artist.voices}</strong></div><div class="fact-row"><span>Payment profile</span><strong>Current</strong></div></section>`;
  return timelineBlock([["Artist profile checked", `${artist.partner} · ${artist.updated} ago`], ["Primary sample approved", "Voice team · 2 days ago"], ["Payout usage confirmed", "Accounts · 4 days ago"]]);
}

function penUICContent(pen, artist, voice) {
  if (state.uic.tab === "overview") return `<section class="uic-content-block"><div class="section-title"><h3>Pen name memory</h3><span>PUBLIC IDENTITY</span></div><p class="opinion">${pen.name} groups the public-facing voice texture without changing the legal artist record.</p><div class="fact-grid"><div><span>Artist</span><strong>${artist.name}</strong></div><div><span>Voices</span><strong>${pen.voices}</strong></div><div><span>Languages</span><strong>${pen.languages.join(", ")}</strong></div><div><span>Primary voice</span><strong>${voice.name}</strong></div></div></section>`;
  if (state.uic.tab === "voices") return `<section class="uic-content-block"><div class="section-title"><h3>Voices under ${pen.name}</h3><span>${pen.voices} LINKED</span></div><div class="relationship-card">${planet(voice.id, voice.avatar, voice.name)}<button class="relationship-copy" type="button" data-open-voice="${voice.id}"><strong>${voice.name}</strong><small>${voice.language} · ${voice.useCases[0]}</small></button><button class="relationship-open" type="button" data-open-voice="${voice.id}">Open voice ›</button></div></section>`;
  if (state.uic.tab === "usage") return `<section class="uic-chart"><div class="section-title"><h3>Combined 7-day usage</h3><span>ESTIMATED</span></div><strong>${formatUsage(voice.plays * pen.voices)}</strong><small>Across voices currently linked to this pen name</small>${lineChart([22, 31, 28, 39, 45, 51, 58], "aqua", true)}</section>`;
  if (state.uic.tab === "work") return `<section class="uic-content-block"><div class="section-title"><h3>Open work</h3><span>2 ITEMS</span></div><div class="fact-row"><span>Human opinion</span><strong>${voice.status}</strong></div><div class="fact-row"><span>Grow positioning</span><strong>${voice.useCases[0]}</strong></div><div class="fact-row"><span>Public description</span><strong>Current</strong></div></section>`;
  return timelineBlock([["Pen name linked", `${artist.partner} · 12 days ago`], ["Voice description updated", "Voice team · 2 days ago"], ["Usage snapshot confirmed", "System · 31 minutes ago"]]);
}

function partnerUICContent(partner, artist, voice) {
  if (state.uic.tab === "overview") return `<section class="partner-role-card ${partner.level.toLowerCase()}">${levelChip(partner.level)}<div><span>${partner.role}</span><strong>${partner.name}</strong><p>${partner.level === "L0" ? "Account-wide authority including environment keys and finance." : partner.level === "L1" ? "Manages the roster, human opinions and operating follow-up." : "Scoped partner relationship for the linked artist."}</p></div></section><section class="uic-content-block"><div class="fact-grid"><div><span>Linked artist</span><strong>${artist.name}</strong></div><div><span>Voices</span><strong>${artist.voices}</strong></div><div><span>Open actions</span><strong>${artist.next === "No action needed" ? "0" : "1"}</strong></div><div><span>Status</span><strong>${partner.status}</strong></div></div></section>`;
  if (state.uic.tab === "roster") return `<section class="uic-content-block"><div class="section-title"><h3>Linked roster</h3><span>${partner.level} SCOPE</span></div><div class="relationship-card">${planet(voice.id, voice.avatar, artist.name)}<button class="relationship-copy" type="button" data-open-artist="${artist.id}"><strong>${artist.name}</strong><small>${artist.voices} voices · ${artist.penNames.length} pen names</small></button><button class="relationship-open" type="button" data-open-artist="${artist.id}">Open artist ›</button></div></section>`;
  if (state.uic.tab === "performance") return `<section class="uic-chart"><div class="section-title"><h3>Linked voice usage</h3><span>7 DAYS</span></div><strong>${formatUsage(voice.plays)}</strong><small>${voice.signal}</small>${lineChart([32, 38, 41, 37, 49, 57, 64], "green", true)}</section>`;
  if (state.uic.tab === "finance") return `<section class="uic-content-block"><div class="section-title"><h3>Finance visibility</h3><span>${partner.level === "L0" ? "FULL" : "SCOPED"}</span></div><div class="fact-row"><span>Current artist payout</span><strong>${formatMoney(artist.payout)}</strong></div><div class="fact-row"><span>Visibility</span><strong>${partner.level === "L0" ? "Account-wide" : "Linked artist only"}</strong></div><div class="fact-row"><span>Environment keys</span><strong>${partner.level === "L0" ? "Manage" : "No raw access"}</strong></div></section>`;
  return timelineBlock([["Roster reviewed", `${partner.name} · 1 day ago`], ["Human opinion assigned", `${artist.name} · 2 days ago`], ["Usage snapshot confirmed", "System · 31 minutes ago"]]);
}

function timelineBlock(items) {
  return `<section class="uic-content-block"><div class="section-title"><h3>Recent context</h3><span>AUDITED</span></div><div class="uic-timeline">${items.map(([title, detail]) => `<div><i></i><span><strong>${title}</strong><small>${detail}</small></span></div>`).join("")}</div></section>`;
}
function closeUIC() {
  state.uicToken += 1; state.uic = null; els.inspector.classList.remove("open"); els.inspector.setAttribute("aria-hidden", "true"); updateScrim();
}

function openMetric(key) {
  const item = Object.values(metrics).flat().find((entry) => entry.key === key); if (!item) return;
  state.metric = item; state.metricLoaded = false;
  els.metricModal.classList.add("open"); els.metricModal.setAttribute("aria-hidden", "false"); els.scrim.classList.add("visible");
  renderMetric(); window.setTimeout(() => { if (state.metric?.key === key) { state.metricLoaded = true; renderMetric(); } }, 360);
}
function renderMetric() {
  const item = state.metric; if (!item) return;
  els.metricModalBody.innerHTML = `<header class="metric-modal-head"><div><span class="eyebrow">METRIC DETAIL · 7 DAYS</span><h2 id="metricTitle">${item.label}</h2><p>${item.definition}</p></div><button type="button" data-close-metric aria-label="Close metric detail">×</button></header>
    <div class="metric-modal-value"><div><strong>${item.value}</strong><span class="${item.tone}">${item.delta}</span><p>${item.helper}</p></div><div class="coverage-note"><span><i></i> WORKSPACE READ</span><strong>${voices.length + artists.length} identity records</strong><small>Autosaved in this browser</small></div></div>
    <section class="metric-chart-card"><div class="chart-label"><span>7-DAY MOVEMENT</span><strong>Daily confirmed values</strong></div>${lineChart(item.series, item.tone, true)}<div class="chart-days"><span>24 Jul</span><span>25</span><span>26</span><span>27</span><span>28</span><span>29</span><span>30 Jul</span></div></section>
    ${state.metricLoaded ? `<section class="metric-breakdown"><div><span class="eyebrow">BREAKDOWN</span><h3>What makes up this number</h3></div><div>${item.breakdown.map(([label, value]) => `<span><small>${label}</small><strong>${value}</strong></span>`).join("")}</div></section>` : `<section class="metric-breakdown loading"><span class="spinner"></span><div><strong>Loading record breakdown</strong><small>The confirmed headline stays available.</small></div></section>`}
    <footer class="metric-modal-foot"><span>Missing data is never counted as zero.</span><button type="button" data-metric-route="${item.href}">Open filtered ${item.href} view ↗</button></footer>`;
}
function closeMetric() {
  state.metric = null; els.metricModal.classList.remove("open"); els.metricModal.setAttribute("aria-hidden", "true"); updateScrim();
}
function openEnvironmentKeys() {
  closeProfile();
  els.utilityModal.classList.add("open");
  els.utilityModal.setAttribute("aria-hidden", "false");
  els.scrim.classList.add("visible");
  renderEnvironmentKeys();
}
function renderEnvironmentKeys() {
  const keys = state.environmentKeys;
  els.utilityModalBody.innerHTML = `<header class="utility-head">
    <div><span class="eyebrow">ACCOUNT · L0 ONLY</span><h2 id="utilityTitle">Environment keys</h2><p>Add a provider key once. After save, users can run permitted workflows without ever seeing the raw value.</p></div>
    <button type="button" data-close-utility aria-label="Close environment keys">×</button>
  </header>
  <div class="utility-grid">
    <section class="key-list-panel">
      <div class="section-title"><h3>Keys available in this environment</h3><span>${keys.length} CONFIGURED</span></div>
      <div class="key-list">${keys.map((key) => `<article class="key-card">
        <div class="key-card-head"><span class="provider-mark">${key.provider.slice(0, 2).toUpperCase()}</span><div><strong>${key.provider} · ${key.name}</strong><small>${key.environment.toUpperCase()} · ${key.masked}</small></div>${statusPill(key.status)}</div>
        <div class="key-budget"><span><small>Monthly cap</small><strong>${formatMoney(key.budget)}</strong></span><span><small>Tracked spend</small><strong>${formatMoney(key.spent)}</strong></span><i><b style="width:${key.budget ? Math.min(100, key.spent / key.budget * 100) : 0}%"></b></i></div>
        <div class="tag-list">${key.modules.map((module) => `<span>${module}</span>`).join("")}</div>
        <footer><span>Created by Prashant · usage audited</span><button type="button" data-remove-key="${key.id}">Disable</button></footer>
      </article>`).join("")}</div>
      <div class="secret-policy"><span>⌾</span><div><strong>Raw keys never return to the client</strong><p>The production API should store encrypted ciphertext and return only provider, scope, budget, audit metadata and a masked suffix.</p></div></div>
    </section>
    <form class="key-form" id="environmentKeyForm">
      <div><span class="eyebrow">ADD PROVIDER ACCESS</span><h3>New L0 key</h3><p>This workspace stores provider metadata and the masked suffix only. Raw values are discarded.</p></div>
      <label>Provider<select name="provider"><option>ElevenLabs</option><option>OpenAI</option><option>Anthropic</option><option>Google AI</option></select></label>
      <label>Key name<input name="keyName" value="Primary" autocomplete="off"></label>
      <label>API key<input name="rawKey" type="password" placeholder="Paste once; never shown again" autocomplete="new-password" required></label>
      <div class="form-pair"><label>Environment<select name="environment"><option value="test">Test</option><option value="live">Live</option></select></label><label>Monthly cap (INR)<input name="budget" type="number" min="0" step="100" value="5000"></label></div>
      <fieldset><legend>Allowed modules</legend><label><input type="checkbox" name="module" value="Voices" checked> Voices</label><label><input type="checkbox" name="module" value="Provider test lab" checked> Provider test lab</label><label><input type="checkbox" name="module" value="Grow research"> Grow research</label></fieldset>
      <label>Allowed users<input name="users" value="L0 owner" placeholder="L0 owner, named staff"></label>
      <button class="primary-button save-key" type="submit"><span>Save key metadata</span></button>
      <small class="form-footnote">No provider request is made. The raw secret is discarded and never persisted.</small>
    </form>
  </div>
  <footer class="utility-architecture"><span><b>01</b> Current product masks metadata</span><i>→</i><span><b>02</b> Authenticated API required</span><i>→</i><span><b>03</b> Server-side encryption</span><i>→</i><span><b>04</b> Scoped provider use</span></footer>`;
}
function closeUtility() {
  els.utilityModal.classList.remove("open"); els.utilityModal.setAttribute("aria-hidden", "true"); updateScrim();
}
function closeOverlays() { closeUIC(); closeMetric(); closeUtility(); }
function updateScrim() {
  if (!els.inspector.classList.contains("open") && !els.metricModal.classList.contains("open") && !els.utilityModal.classList.contains("open")) els.scrim.classList.remove("visible");
}

function globalItems() {
  return [
    ...voices.map((voice) => ({ id: voice.id, type: "voice", group: "Voice", name: voice.name, detail: `${voice.artist} · ${voice.language}`, avatar: voice.avatar })),
    ...artists.map((artist) => ({ id: artist.id, type: "artist", group: "Artist", name: artist.name, detail: `${artist.voices} voices · ${artist.penNames.join(", ")}`, avatar: artist.avatar })),
    ...artists.flatMap((artist) => artist.penNames.map((penName) => ({ id: `${artist.id}::${penName}`, type: "pen_name", group: "Pen name", name: penName, detail: `${artist.name} · ${artist.languages.join(" / ")}`, avatar: artist.avatar, artistId: artist.id, penName }))),
    ...artists.flatMap((artist) => artist.partners.map(([level, name, role]) => ({ id: `${artist.id}::${level}`, type: "partner", group: `Partner ${level}`, name, detail: `${role} · ${artist.name}`, artistId: artist.id, level }))),
    ...pipelineItems.map((item) => ({ id: item.id, type: "pipeline", group: "Pipeline", name: item.name, detail: `${item.stage} · ${item.next}`, avatar: item.avatar, voiceId: item.voiceId })),
    ...growItems.map((item) => ({ id: item.id, type: "grow", group: "Grow", name: item.name, detail: `${item.voice} · ${item.score}% fit`, voiceId: item.voiceId })),
    ...artists.map((artist) => ({ id: artist.id, type: "finance", group: "Finance", name: artist.name, detail: `${formatMoney(artist.payout)} · ${artist.status}`, avatar: artist.avatar })),
    { id: "environment-keys", type: "utility", group: "Account", name: "Environment keys", detail: "L0 provider access, budgets and scopes" },
  ];
}
function renderGlobalSearch() {
  const q = state.globalQuery.trim().toLowerCase();
  const results = q ? globalItems().filter((item) => [item.name, item.detail, item.group, item.id].join(" ").toLowerCase().includes(q)).slice(0, 9) : [];
  els.searchDropdown.innerHTML = !q
    ? `<div class="search-intro"><span class="eyebrow">UNIVERSAL SEARCH</span><h3>Open anything, from anywhere.</h3><p>This search resolves workspace entities and navigates to context. It never filters the current page.</p><div><kbd>↑↓</kbd> move <kbd>↵</kbd> open <kbd>esc</kbd> close</div></div>`
    : results.length ? `<div class="search-head"><span>RESULTS ACROSS THE WORKSPACE</span><strong>${results.length}</strong></div>${results.map((item) => `<button class="search-result" type="button" data-global-type="${item.type}" data-global-id="${item.id}" data-global-voice="${item.voiceId || ""}" data-global-artist="${item.artistId || ""}" data-global-pen="${esc(item.penName || "")}" data-global-level="${item.level || ""}"><span class="result-symbol ${item.avatar || ""}">${item.avatar ? "" : "↗"}</span><span><strong>${esc(item.name)}</strong><small>${esc(item.detail)}</small></span><b>${item.group}</b><i>›</i></button>`).join("")}`
      : `<div class="search-intro"><strong>No workspace results for “${esc(state.globalQuery)}”</strong><p>Try a stable ID, voice, artist, pen name, pipeline record or brief.</p></div>`;
  els.searchDropdown.classList.add("open");
}
function closeSearch() { state.globalQuery = ""; els.globalSearch.value = ""; els.searchDropdown.classList.remove("open"); }
function openGlobalResult(button) {
  const { globalType: type, globalId: id, globalVoice: voiceId, globalArtist: artistId, globalPen: penName, globalLevel: level } = button.dataset;
  if (type === "voice") setPage("voices", { voice: id });
  else if (type === "artist") setPage("artists", { artist: id });
  else if (type === "pen_name") { closeSearch(); openPen(artistId, penName); }
  else if (type === "partner") { closeSearch(); openPartner(artistId, level); }
  else if (type === "pipeline") setPage("pipeline", voiceId ? { voice: voiceId } : {});
  else if (type === "grow") setPage("grow", { voice: voiceId });
  else if (type === "utility") { closeSearch(); openEnvironmentKeys(); }
  else setPage("finance", { artist: id });
}

function updatePageResults() {
  const results = $("#pageResults"); if (!results) return;
  let count = "";
  if (state.page === "stats") { results.innerHTML = statsRows(); count = `${filteredStatsVoices().length} visible · ${voices.length} total`; }
  else if (state.page === "voices") { results.innerHTML = voicesRows(); count = `${filteredVoices().length} visible · ${voices.length} total`; }
  else if (state.page === "artists") { results.innerHTML = artistsRows(); count = `${filteredArtists().length} visible · ${artists.length} total`; }
  else if (state.page === "pipeline") { results.innerHTML = pipelineRows(); count = `${filteredPipeline().length} visible · ${pipelineItems.length} open`; }
  else if (state.page === "activity") { results.innerHTML = activityRows(); count = `${filteredActivity().length} visible events`; }
  else if (state.page === "finance") { results.innerHTML = financeRows(); count = `${filteredFinanceArtists().length} visible · ${artists.length} total`; }
  else if (state.page === "grow") { results.innerHTML = growBoardHtml(); count = `${filteredGrow().length} visible actions`; }
  const countEl = $("#pageCount"); if (countEl) countEl.textContent = count;
  refreshPlanets();
}
function showPageSearchLoading() {
  const input = $("#pageSearch"); input?.closest(".page-search")?.classList.add("loading");
  window.clearTimeout(showPageSearchLoading.timer);
  showPageSearchLoading.timer = window.setTimeout(() => { input?.closest(".page-search")?.classList.remove("loading"); updatePageResults(); }, 180);
}

function showToast(title, message) {
  window.clearTimeout(state.toastTimer); els.toastTitle.textContent = title; els.toastMessage.textContent = message;
  els.toast.classList.add("visible"); state.toastTimer = window.setTimeout(() => els.toast.classList.remove("visible"), 3300);
}
function refreshOpinionPanel() {
  const panel = $("#uicPanel");
  if (panel && state.uic?.type === "voice" && state.uic.tab === "opinion") panel.innerHTML = uicPanelContent();
}
function saveHumanOpinion() {
  if (state.uic?.type !== "voice") return;
  const voice = voiceById(state.uic.id); const draft = state.opinionDrafts[voice.id];
  const missing = voiceOpinionGroups.filter((group) => !draft[group.id].length).map((group) => group.label);
  if (missing.length) { showToast("Opinion needs one more read", `Choose at least one ${missing.join(", ").toLowerCase()} word.`); return; }
  if (draft.note.trim().length < 20) { showToast("Add a short reason", "A human note keeps the selected words understandable later."); return; }
  state.opinionSaving = true; renderUIC();
  window.setTimeout(() => {
    draft.saved = true; voice.status = "Opinion saved"; voice.confidence = 100; state.opinionSaving = false;
    const next = voices.find((candidate) => candidate.id !== voice.id && !state.opinionDrafts[candidate.id].saved);
    showToast("Human opinion saved", `${voice.name} now has primary Voice OS evidence.`);
    if (next) openVoice(next.id); else { renderUIC(); }
  }, 720);
}
function startJob(title) {
  state.jobValue = 8; $("#jobTitle").textContent = title; $("#jobCount").textContent = "1";
  els.jobsPopover.classList.add("open"); els.jobsPopover.setAttribute("aria-hidden", "false"); updateJob();
  window.clearInterval(state.jobTimer); state.jobTimer = window.setInterval(() => {
    state.jobValue = Math.min(100, state.jobValue + Math.ceil(Math.random() * 10)); updateJob();
    if (state.jobValue >= 100) { window.clearInterval(state.jobTimer); $("#jobTitle").textContent = "Background work complete"; $("#jobCount").textContent = "0"; showToast("Background work complete", "The result is ready without blocking the desk."); }
  }, 520);
}
function updateJob() {
  $("#jobProgress").style.width = `${state.jobValue}%`; $("#jobPercent").textContent = `${state.jobValue}%`;
  $("#jobDetail").textContent = state.jobValue < 100 ? `Processing · ${Math.max(1, Math.round(state.jobValue / 10))} of 10` : "Complete · ready to review";
}
function toggleProfile() {
  const open = !els.profileMenu.classList.contains("open"); els.profileMenu.classList.toggle("open", open);
  els.profileMenu.setAttribute("aria-hidden", String(!open)); els.profileButton.setAttribute("aria-expanded", String(open));
}
function closeProfile() { els.profileMenu.classList.remove("open"); els.profileMenu.setAttribute("aria-hidden", "true"); els.profileButton.setAttribute("aria-expanded", "false"); }

document.addEventListener("click", (event) => {
  const play = event.target.closest("[data-play-id]"); if (play) { event.stopPropagation(); togglePlayback(play.dataset.playId); return; }
  const page = event.target.closest("[data-page]"); if (page) { setPage(page.dataset.page); return; }
  const artistToggle = event.target.closest("[data-toggle-artist]"); if (artistToggle) {
    const id = artistToggle.dataset.toggleArtist;
    if (state.expandedArtists.has(id)) state.expandedArtists.delete(id); else state.expandedArtists.add(id);
    updatePageResults();
    return;
  }
  const opinionChoice = event.target.closest("[data-opinion-group]"); if (opinionChoice && state.uic?.type === "voice") {
    const draft = state.opinionDrafts[state.uic.id]; const group = opinionChoice.dataset.opinionGroup; const value = opinionChoice.dataset.opinionValue;
    draft[group] = draft[group].includes(value) ? draft[group].filter((item) => item !== value) : [...draft[group], value];
    draft.saved = false; refreshOpinionPanel(); return;
  }
  const pen = event.target.closest("[data-open-pen]"); if (pen) { openPen(pen.dataset.openPen, pen.dataset.penName); return; }
  const partner = event.target.closest("[data-open-partner]"); if (partner) { openPartner(partner.dataset.openPartner, partner.dataset.partnerLevel); return; }
  const voice = event.target.closest("[data-open-voice]"); if (voice) { openVoice(voice.dataset.openVoice); return; }
  const artist = event.target.closest("[data-open-artist]"); if (artist) { openArtist(artist.dataset.openArtist); return; }
  const connectionNote = event.target.closest("[data-connection-note]"); if (connectionNote) { showToast("Connected record", `${connectionNote.dataset.connectionNote} · stable relationship link`); return; }
  const metric = event.target.closest("[data-metric-key]"); if (metric) { openMetric(metric.dataset.metricKey); return; }
  const metricRoute = event.target.closest("[data-metric-route]"); if (metricRoute) { setPage(metricRoute.dataset.metricRoute); return; }
  if (event.target.closest("[data-close-metric]")) { closeMetric(); return; }
  if (event.target.closest("[data-close-utility]")) { closeUtility(); return; }
  const removeKey = event.target.closest("[data-remove-key]"); if (removeKey) {
    state.environmentKeys = state.environmentKeys.filter((key) => key.id !== removeKey.dataset.removeKey);
    renderEnvironmentKeys(); showToast("Key metadata removed", "The provider record was removed from this browser."); return;
  }
  const globalResult = event.target.closest("[data-global-type]"); if (globalResult) { openGlobalResult(globalResult); return; }
  const tab = event.target.closest("[data-page-tab]"); if (tab) { state.pageTabs[state.page] = tab.dataset.pageTab; renderPage(); return; }
  const uicTab = event.target.closest("[data-uic-tab]"); if (uicTab && state.uic) { state.uic.tab = uicTab.dataset.uicTab; renderUIC(); hydrateUICTab(); return; }
  const clearPage = event.target.closest("[data-clear-page]"); if (clearPage) { state.pageQueries[clearPage.dataset.clearPage] = ""; renderPage(); return; }
  const pipeline = event.target.closest("[data-pipeline]"); if (pipeline) { showToast("Pipeline record opened", pipeline.dataset.pipeline); return; }
  const action = event.target.closest("[data-action]")?.dataset.action;
  if (action === "refresh") {
    const button = event.target.closest("button"); button.classList.add("loading"); button.querySelector(".refresh-mark").textContent = "";
    window.setTimeout(() => { button.classList.remove("loading"); button.querySelector(".refresh-mark").textContent = "↻"; showToast("Workspace refreshed", "Local records are current."); }, 850);
  } else if (action === "simulate-offline") {
    $("#fallbackBanner")?.classList.toggle("hidden");
  } else if (action === "retry") {
    event.target.textContent = "Checking…"; window.setTimeout(() => { $("#fallbackBanner")?.classList.add("hidden"); showToast("Workspace available", "Local editing and autosave are ready."); }, 700);
  } else if (action === "run-grow") startJob("Grow research across 6 voice matches");
  else if (action === "reconcile") startJob("Reconcile July payout cycle");
  else if (action === "new-voice" || action === "new-pipeline") showToast("Opening editor", "Preparing a persistent workspace record.");
  else if (action === "save-opinion") saveHumanOpinion();
  else if (action === "uic-next") { closeUIC(); showToast("Review saved", "The next queue item is ready."); }
  else if (action === "theme") showToast("Theme demo", "The production preference would persist per account.");
  else if (action === "switch-account") showToast("Account switcher", "Production supports saved accounts and role-aware menus.");
  else if (action === "environment-keys") openEnvironmentKeys();
  if (!event.target.closest(".global-search-shell")) els.searchDropdown.classList.remove("open");
  if (!event.target.closest(".profile-card") && !event.target.closest(".profile-menu")) closeProfile();
});
document.addEventListener("submit", (event) => {
  if (event.target.id !== "environmentKeyForm") return;
  event.preventDefault();
  const data = new FormData(event.target);
  const raw = String(data.get("rawKey") || "");
  const suffix = raw.slice(-4).toUpperCase().padStart(4, "•");
  state.environmentKeys.unshift({
    id: `key-${Date.now()}`,
    provider: String(data.get("provider") || "Provider"),
    name: String(data.get("keyName") || "Primary"),
    environment: String(data.get("environment") || "test"),
    masked: `••••••${suffix}`,
    budget: Number(data.get("budget") || 0),
    modules: data.getAll("module").map(String),
    status: "Metadata saved",
    spent: 0,
  });
  event.target.reset();
  renderEnvironmentKeys();
  showToast("Masked key metadata saved", "The raw value was discarded immediately and was not stored.");
});
document.addEventListener("input", (event) => {
  if (event.target.id === "pageSearch") { state.pageQueries[state.page] = event.target.value; showPageSearchLoading(); }
  if (event.target.matches("[data-opinion-rating]") && state.uic?.type === "voice") {
    state.opinionDrafts[state.uic.id].ratings[event.target.dataset.opinionRating] = Number(event.target.value);
    event.target.closest("label")?.querySelector("b")?.replaceChildren(String(event.target.value));
    state.opinionDrafts[state.uic.id].saved = false;
  }
  if (event.target.id === "opinionNote" && state.uic?.type === "voice") {
    state.opinionDrafts[state.uic.id].note = event.target.value;
    state.opinionDrafts[state.uic.id].saved = false;
  }
});
els.globalSearch.addEventListener("focus", renderGlobalSearch);
els.globalSearch.addEventListener("input", (event) => { state.globalQuery = event.target.value; renderGlobalSearch(); });
els.globalSearch.addEventListener("keydown", (event) => {
  if (event.key === "Escape") closeSearch();
  if (event.key === "Enter") els.searchDropdown.querySelector("[data-global-type]")?.click();
});
document.addEventListener("keydown", (event) => {
  if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") { event.preventDefault(); els.globalSearch.focus(); renderGlobalSearch(); }
  if (event.key === "Escape") { closeSearch(); closeOverlays(); closeProfile(); els.jobsPopover.classList.remove("open"); }
});
$("#closeInspector").addEventListener("click", closeUIC);
els.scrim.addEventListener("click", closeOverlays);
els.profileButton.addEventListener("click", (event) => { event.stopPropagation(); toggleProfile(); });
$("#openQueueButton").addEventListener("click", () => { setPage("voices", { voice: "3AMU7jXQuQa3oRvRqUmb" }); });
els.jobsButton.addEventListener("click", () => { const open = !els.jobsPopover.classList.contains("open"); els.jobsPopover.classList.toggle("open", open); els.jobsPopover.setAttribute("aria-hidden", String(!open)); });
$("#closeJobs").addEventListener("click", () => els.jobsPopover.classList.remove("open"));
$("#mobileMenu").addEventListener("click", () => { els.shell.classList.toggle("nav-open"); $("#mobileBackdrop").style.display = els.shell.classList.contains("nav-open") ? "block" : ""; });
$("#mobileBackdrop").addEventListener("click", () => { els.shell.classList.remove("nav-open"); $("#mobileBackdrop").style.display = ""; });
window.addEventListener("hashchange", () => { const page = window.location.hash.slice(1); if (pageMeta[page] && page !== state.page) setPage(page); });

renderPage();
