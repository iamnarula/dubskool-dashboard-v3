(() => {
  const STORAGE_KEY = "dubskool.voice-os.workspace.v2";
  const PRODUCT_VERSION = 2;
  const nowLabel = () => new Date().toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit", hour12: false });
  const todayLabel = () => new Date().toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" });
  const splitList = (value) => String(value || "").split(",").map((item) => item.trim()).filter(Boolean);
  const slugId = (prefix, value) => `${prefix}_${String(value || "record").toLowerCase().replace(/[^a-z0-9]+/g, "_").replace(/^_|_$/g, "").slice(0, 28)}_${Date.now().toString(36)}`;
  const replaceCollection = (collection, next) => collection.splice(0, collection.length, ...next);
  const deepCopy = (value) => JSON.parse(JSON.stringify(value));

  pageMeta.tasks = ["Tasks", "Daily work"];
  state.pageQueries.tasks = "";
  state.pageTabs.tasks = "Open";

  const productState = {
    tasks: [
      { id: "task-opinion-kavya", title: "Finish Kavya Soft human opinion", context: "Voice OS dictionary", type: "Voice", owner: "Prashant", due: "Today", priority: "High", status: "Open", entityType: "voice", entityId: "3AMU7jXQuQa3oRvRqUmb" },
      { id: "task-consent-meera", title: "Confirm Meera’s public usage scope", context: "Artist consent", type: "Consent", owner: "Aditi", due: "Today", priority: "High", status: "Open", entityType: "artist", entityId: "artist-meera" },
      { id: "task-pipeline-nisha", title: "Verify Nisha Verma onboarding", context: "Pipeline · lead-2048", type: "Pipeline", owner: "Aditi", due: "Today", priority: "Medium", status: "Open", entityType: "pipeline", entityId: "lead-2048" },
      { id: "task-grow-arjun", title: "Approve gaming campaign angle", context: "Grow · Arjun Raw", type: "Grow", owner: "Neel", due: "Tomorrow", priority: "Medium", status: "Open", entityType: "grow", entityId: "grow-2" },
      { id: "task-finance", title: "Review July payout exceptions", context: "Finance · 4 records", type: "Finance", owner: "Accounts", due: "02 Aug", priority: "High", status: "Open", entityType: "page", entityId: "finance" },
      { id: "task-dev", title: "Resolve Dev Calm pacing flag", context: "Voice QA", type: "Voice", owner: "Prashant", due: "Tomorrow", priority: "Medium", status: "Open", entityType: "voice", entityId: "v_dev_calm_01" },
      { id: "task-profile-ishaan", title: "Complete Ishaan profile metadata", context: "Artist profile", type: "Artist", owner: "Neel", due: "03 Aug", priority: "Low", status: "Open", entityType: "artist", entityId: "artist-ishaan" },
      { id: "task-rhea", title: "Publish Rhea editorial positioning", context: "Grow outcome", type: "Grow", owner: "Neel", due: "Completed", priority: "Low", status: "Completed", entityType: "voice", entityId: "v_rhea_grain_03" },
    ],
    inbox: [
      { id: "msg-1", from: "Aditi", subject: "Meera consent scope changed", detail: "Public listing is held until an L0 review.", time: "11:24", read: false, entityType: "artist", entityId: "artist-meera" },
      { id: "msg-2", from: "Neel", subject: "Gaming shortlist is ready", detail: "Arjun Raw has an 88% fit for the new brief.", time: "10:42", read: false, entityType: "grow", entityId: "grow-2" },
      { id: "msg-3", from: "Accounts", subject: "July cycle has four exceptions", detail: "Two require an artist or partner confirmation.", time: "09:16", read: false, entityType: "page", entityId: "finance" },
      { id: "msg-4", from: "System", subject: "Voice registry refresh completed", detail: "All local workspace records are available.", time: "08:48", read: true, entityType: "page", entityId: "voices" },
    ],
    approvals: [
      { id: "approval-1", title: "Publish Arjun Raw", detail: "Voice description and sample passed review.", owner: "Prashant", type: "Voice", status: "Pending", entityType: "voice", entityId: "v_arjun_raw_02" },
      { id: "approval-2", title: "Confirm Meera consent scope", detail: "Commercial use changed after artist confirmation.", owner: "Aditi", type: "Consent", status: "Pending", entityType: "artist", entityId: "artist-meera" },
      { id: "approval-3", title: "Approve Kavya wellness outreach", detail: "Grow brief has human-reviewed language.", owner: "Neel", type: "Grow", status: "Pending", entityType: "grow", entityId: "grow-1" },
      { id: "approval-4", title: "Close Sana documentary QA", detail: "Pronunciation and pacing checks are complete.", owner: "Aditi", type: "Voice", status: "Pending", entityType: "voice", entityId: "v_sana_clear_02" },
      { id: "approval-5", title: "Accept Northstar pipeline record", detail: "Partner relationship and sample source are confirmed.", owner: "Prashant", type: "Pipeline", status: "Pending", entityType: "pipeline", entityId: "lead-2050" },
      { id: "approval-6", title: "Release July payout batch", detail: "118 artist records are reconciled.", owner: "Accounts", type: "Finance", status: "Pending", entityType: "page", entityId: "finance" },
      { id: "approval-7", title: "Publish Rhea editorial card", detail: "Positioning and public description are current.", owner: "Neel", type: "Grow", status: "Pending", entityType: "voice", entityId: "v_rhea_grain_03" },
    ],
    team: [
      { id: "team-prashant", name: "Prashant Narula", email: "voiceos@dubskool.com", level: "L0", role: "Account owner", status: "Active" },
      { id: "team-aditi", name: "Aditi Rao", email: "aditi@dubskool.com", level: "L1", role: "Roster partner", status: "Active" },
      { id: "team-neel", name: "Neel Shah", email: "neel@dubskool.com", level: "L1", role: "Grow partner", status: "Active" },
      { id: "team-accounts", name: "Accounts", email: "accounts@dubskool.com", level: "L2", role: "Finance reviewer", status: "Active" },
    ],
    jobs: [
      { id: "job-initial", title: "Workspace initialized", detail: "Local product data is ready", status: "Completed", time: nowLabel() },
    ],
    savedViews: [],
    filters: { movement: false, fit: false, owner: "", platform: "", partner: "", financeExceptions: false },
    theme: "dark",
    compactTables: false,
    showIds: true,
    savedAt: "",
  };

  function workspaceSnapshot() {
    return {
      version: PRODUCT_VERSION,
      savedAt: productState.savedAt || new Date().toISOString(),
      voices: deepCopy(voices),
      artists: deepCopy(artists),
      pipelineItems: deepCopy(pipelineItems),
      growItems: deepCopy(growItems),
      activities: deepCopy(activities),
      environmentKeys: deepCopy(state.environmentKeys),
      opinionDrafts: deepCopy(state.opinionDrafts),
      product: deepCopy(productState),
    };
  }

  function applyWorkspace(snapshot) {
    if (!snapshot || snapshot.version !== PRODUCT_VERSION) return false;
    if (Array.isArray(snapshot.voices)) replaceCollection(voices, snapshot.voices);
    if (Array.isArray(snapshot.artists)) replaceCollection(artists, snapshot.artists);
    if (Array.isArray(snapshot.pipelineItems)) replaceCollection(pipelineItems, snapshot.pipelineItems);
    if (Array.isArray(snapshot.growItems)) replaceCollection(growItems, snapshot.growItems);
    if (Array.isArray(snapshot.activities)) replaceCollection(activities, snapshot.activities);
    if (Array.isArray(snapshot.environmentKeys)) state.environmentKeys = snapshot.environmentKeys;
    if (snapshot.opinionDrafts) state.opinionDrafts = snapshot.opinionDrafts;
    if (snapshot.product) Object.assign(productState, snapshot.product);
    return true;
  }

  function loadWorkspace() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? applyWorkspace(JSON.parse(raw)) : false;
    } catch (error) {
      console.warn("Workspace restore failed", error);
      return false;
    }
  }

  function persistWorkspace(reason = "Workspace saved") {
    try {
      productState.savedAt = new Date().toISOString();
      const snapshot = workspaceSnapshot();
      localStorage.setItem(STORAGE_KEY, JSON.stringify(snapshot));
      refreshShellCounts();
      const connectionLabel = document.querySelector(".connection-label");
      if (connectionLabel) connectionLabel.textContent = "Saved locally";
      return true;
    } catch (error) {
      showToast("Save failed", "Browser storage is unavailable. Export a backup before leaving.");
      return false;
    }
  }

  function recordActivity(action, target, type = "Voice", tone = "aqua", voiceId = "") {
    activities.unshift({ time: nowLabel(), actor: "Prashant", action, target, type, tone, voiceId });
    activities.splice(80);
  }

  function refreshShellCounts() {
    const openTasks = productState.tasks.filter((task) => task.status !== "Completed").length;
    const unread = productState.inbox.filter((message) => !message.read).length;
    const pending = productState.approvals.filter((approval) => approval.status === "Pending").length;
    const setText = (id, value) => { const element = document.getElementById(id); if (element) element.textContent = String(value); };
    setText("taskNavCount", openTasks);
    setText("inboxCount", unread);
    setText("approvalCount", pending);
    setText("voiceNavCount", voices.length);
    setText("pipelineNavCount", pipelineItems.length);
    setText("growNavCount", growItems.filter((item) => item.stage !== "Completed").length);
    setText("jobCount", productState.jobs.filter((job) => job.status === "Running").length);
    const themeAction = document.querySelector('[data-action="theme"] > span');
    if (themeAction) themeAction.textContent = productState.theme === "light" ? "Dark mode" : "Light mode";
  }

  function updateDerivedMetrics() {
    const readyVoices = voices.filter((voice) => voice.status === "Public ready").length;
    const needsOpinion = voices.filter((voice) => !state.opinionDrafts[voice.id]?.saved).length;
    const consentFollowUp = artists.filter((artist) => artist.consentStatus === "Review").length;
    const openPipeline = pipelineItems.filter((item) => !["Converted", "Archived"].includes(item.stage)).length;
    const openGrowRecords = growItems.filter((item) => !["Completed", "Archived"].includes(item.stage));
    const openGrow = openGrowRecords.length;
    const openTasks = productState.tasks.filter((task) => task.status !== "Completed").length;
    const totalUsage = voices.reduce((sum, voice) => sum + Number(voice.plays || 0), 0);
    const payout = artists.reduce((sum, artist) => sum + Number(artist.payout || 0), 0);
    const metadataGaps = voices.filter((voice) => !voice.accent || !voice.useCases?.length || voice.tags?.length < 3 || voice.status === "Metadata gap").length;
    const artistReview = artists.filter((artist) => artist.status !== "Current" || Number(artist.completeness || 0) < 90 || artist.consentStatus === "Review").length;
    const currentArtists = artists.length - artistReview;
    const rosterHealth = artists.length ? Math.round((currentArtists / artists.length) * 100) : 100;
    const duePipeline = pipelineItems.filter((item) => item.age === "2h" || item.age === "4h" || item.age === "6h").length;
    const stalePipeline = pipelineItems.filter((item) => /d$/.test(item.age) && Number.parseInt(item.age, 10) >= 7).length;
    const readyGrow = growItems.filter((item) => item.stage === "Ready").length;
    const growScores = openGrowRecords.map((item) => Number(item.score || 0)).sort((a, b) => a - b);
    const medianFit = growScores.length ? growScores[Math.floor(growScores.length / 2)] : 0;
    const blockedGrow = openGrowRecords.filter((item) => {
      const voice = voiceById(item.voiceId);
      const artist = voice ? artistById(voice.artistId) : null;
      return !voice || !state.opinionDrafts[voice.id]?.saved || artist?.consentStatus === "Review";
    }).length;
    const humanEvents = activities.filter((item) => item.actor !== "System").length;
    const automationEvents = activities.filter((item) => item.actor === "System").length;
    const exceptionEvents = activities.filter((item) => /flag|failed|exception|blocked/i.test(item.action)).length;
    const financeReview = artists.filter((artist) => artist.status !== "Current" || artist.consentStatus === "Review").length;
    const reconciledArtists = artists.length - financeReview;
    const reconciledPercent = artists.length ? Math.round((reconciledArtists / artists.length) * 100) : 100;
    const estimatedDaily = voices.reduce((sum, voice) => sum + Number(voice.usageDaily || 0), 0);
    const movementAlerts = voices.filter((voice) => /\+|flag|changed|incomplete/i.test(`${voice.signal} ${voice.status}`)).length;
    const usageIndex = voices.length ? Math.round((totalUsage / voices.length / 100000) * 10) / 10 : 0;

    metrics.overview[0].value = String(readyVoices);
    metrics.overview[0].helper = `${voices.length} workspace voices`;
    metrics.overview[1].value = String(needsOpinion);
    metrics.overview[1].helper = `${Math.max(0, voices.length - needsOpinion)} opinions current`;
    metrics.overview[2].value = String(openGrow);
    metrics.overview[2].helper = `${readyGrow} ready to act`;
    metrics.overview[3].value = String(consentFollowUp);
    metrics.overview[3].helper = `${artists.length} artists checked`;
    metrics.stats[0].label = "Usage index";
    metrics.stats[0].value = String(usageIndex);
    metrics.stats[0].helper = "Average 7-day usage · 100k units";
    metrics.stats[1].value = formatUsage(estimatedDaily);
    metrics.stats[1].helper = "Estimated daily usage";
    metrics.stats[2].value = String(movementAlerts);
    metrics.stats[2].helper = `${voices.length - movementAlerts} stable records`;
    metrics.stats[3].value = "100%";
    metrics.stats[3].helper = `${voices.length} of ${voices.length} local rows available`;
    metrics.voices[0].value = String(readyVoices);
    metrics.voices[0].helper = `${voices.length ? Math.round((readyVoices / voices.length) * 100) : 0}% of workspace voices`;
    metrics.voices[1].value = String(voices.length - readyVoices);
    metrics.voices[1].helper = `${needsOpinion} need human opinion`;
    metrics.voices[2].value = formatUsage(totalUsage);
    metrics.voices[2].helper = `Across ${voices.length} voices`;
    metrics.voices[3].value = String(metadataGaps);
    metrics.voices[3].helper = `${metadataGaps ? "Profile work needed" : "All required fields present"}`;
    metrics.artists[0].value = String(artists.length);
    metrics.artists[0].helper = `${currentArtists} currently healthy`;
    metrics.artists[1].value = artists.length ? (voices.length / artists.length).toFixed(1) : "0";
    metrics.artists[1].helper = "Linked voices per artist";
    metrics.artists[2].value = `${rosterHealth}%`;
    metrics.artists[2].helper = `${currentArtists} of ${artists.length} current`;
    metrics.artists[3].value = String(artistReview);
    metrics.artists[3].helper = `${consentFollowUp} consent follow-up`;
    metrics.pipeline[0].value = String(openPipeline);
    metrics.pipeline[0].helper = `${pipelineItems.length} workspace records`;
    metrics.pipeline[1].value = String(duePipeline);
    metrics.pipeline[1].helper = `${pipelineItems.filter((item) => item.owner === "Unassigned").length} unassigned`;
    metrics.pipeline[2].value = `${pipelineItems.length ? Math.round((pipelineItems.filter((item) => item.stage === "Converted").length / pipelineItems.length) * 100) : 0}%`;
    metrics.pipeline[2].helper = "Converted workspace records";
    metrics.pipeline[3].value = String(stalePipeline);
    metrics.pipeline[3].helper = "No change in 7+ days";
    metrics.grow[0].value = String(openGrow);
    metrics.grow[0].helper = `Across ${new Set(openGrowRecords.map((item) => item.voiceId)).size} voices`;
    metrics.grow[1].value = String(readyGrow);
    metrics.grow[1].helper = "Ready for human action";
    metrics.grow[2].value = `${medianFit}%`;
    metrics.grow[2].helper = "Current open shortlist";
    metrics.grow[3].value = String(blockedGrow);
    metrics.grow[3].helper = "Opinion or consent needed";
    metrics.activity[0].value = String(activities.length);
    metrics.activity[0].helper = "Current workspace history";
    metrics.activity[1].value = String(humanEvents);
    metrics.activity[1].helper = "Human-authored events";
    metrics.activity[2].value = String(automationEvents);
    metrics.activity[2].helper = `${productState.jobs.filter((job) => job.status === "Running").length} running now`;
    metrics.activity[3].value = String(exceptionEvents);
    metrics.activity[3].helper = exceptionEvents ? "Reviewable events" : "No open exceptions";
    metrics.finance[0].value = formatMoney(payout);
    metrics.finance[0].helper = `${artists.length} artist records`;
    metrics.finance[1].value = `${reconciledPercent}%`;
    metrics.finance[1].helper = `${reconciledArtists} of ${artists.length} artists`;
    metrics.finance[2].value = String(financeReview);
    metrics.finance[2].helper = financeReview ? "Human follow-up required" : "All records current";
    metrics.overview[0].breakdown = [["Public ready", String(readyVoices)], ["Other states", String(voices.length - readyVoices)], ["Total", String(voices.length)]];
    metrics.overview[1].breakdown = [["Needs opinion", String(needsOpinion)], ["Current", String(voices.length - needsOpinion)], ["Total", String(voices.length)]];
    metrics.overview[2].breakdown = [["Research", String(growItems.filter((item) => item.stage === "Research").length)], ["Draft", String(growItems.filter((item) => item.stage === "Draft").length)], ["Ready", String(readyGrow)]];
    metrics.overview[3].breakdown = [["Consent review", String(consentFollowUp)], ["Current", String(artists.length - consentFollowUp)], ["Total", String(artists.length)]];
    metrics.stats[0].breakdown = [["7-day usage", formatUsage(totalUsage)], ["Voices", String(voices.length)], ["Daily estimate", formatUsage(estimatedDaily)]];
    metrics.stats[1].breakdown = [["Daily estimate", formatUsage(estimatedDaily)], ["Weekly total", formatUsage(totalUsage)], ["Rows", String(voices.length)]];
    metrics.stats[2].breakdown = [["Movement", String(movementAlerts)], ["Stable", String(voices.length - movementAlerts)], ["Total", String(voices.length)]];
    metrics.stats[3].breakdown = [["Current", String(voices.length)], ["Missing", "0"], ["Coverage", "100%"]];
    metrics.voices[0].breakdown = metrics.overview[0].breakdown;
    metrics.voices[1].breakdown = [["Opinion", String(needsOpinion)], ["Other review", String(Math.max(0, voices.length - readyVoices - needsOpinion))], ["Ready", String(readyVoices)]];
    metrics.voices[2].breakdown = [["7-day", formatUsage(totalUsage)], ["Daily estimate", formatUsage(estimatedDaily)], ["Voices", String(voices.length)]];
    metrics.voices[3].breakdown = [["Gaps", String(metadataGaps)], ["Complete", String(voices.length - metadataGaps)], ["Total", String(voices.length)]];
    metrics.artists[0].breakdown = [["Current", String(currentArtists)], ["Review", String(artistReview)], ["Total", String(artists.length)]];
    metrics.artists[1].breakdown = [["Voices", String(voices.length)], ["Artists", String(artists.length)], ["Average", metrics.artists[1].value]];
    metrics.artists[2].breakdown = [["Healthy", String(currentArtists)], ["Action needed", String(artistReview)], ["Health", `${rosterHealth}%`]];
    metrics.artists[3].breakdown = [["Consent", String(consentFollowUp)], ["Other", String(Math.max(0, artistReview - consentFollowUp))], ["Total", String(artistReview)]];
    metrics.pipeline[0].breakdown = [["Onboarding", String(pipelineItems.filter((item) => item.stage === "Onboarding").length)], ["Leads", String(pipelineItems.filter((item) => item.stage === "Leads").length)], ["Suggestions", String(pipelineItems.filter((item) => item.stage === "Suggestions").length)]];
    metrics.pipeline[1].breakdown = [["Due soon", String(duePipeline)], ["Unassigned", String(pipelineItems.filter((item) => item.owner === "Unassigned").length)], ["Open", String(openPipeline)]];
    metrics.pipeline[2].breakdown = [["Converted", String(pipelineItems.filter((item) => item.stage === "Converted").length)], ["Open", String(openPipeline)], ["Total", String(pipelineItems.length)]];
    metrics.pipeline[3].breakdown = [["Stale", String(stalePipeline)], ["Current", String(Math.max(0, openPipeline - stalePipeline))], ["Open", String(openPipeline)]];
    metrics.grow[0].breakdown = metrics.overview[2].breakdown;
    metrics.grow[1].breakdown = [["Ready", String(readyGrow)], ["Open", String(openGrow)], ["Completed", String(growItems.filter((item) => item.stage === "Completed").length)]];
    metrics.grow[2].breakdown = [["90%+", String(openGrowRecords.filter((item) => item.score >= 90).length)], ["80–89%", String(openGrowRecords.filter((item) => item.score >= 80 && item.score < 90).length)], ["Below 80%", String(openGrowRecords.filter((item) => item.score < 80).length)]];
    metrics.grow[3].breakdown = [["Blocked", String(blockedGrow)], ["Clear", String(Math.max(0, openGrow - blockedGrow))], ["Open", String(openGrow)]];
    metrics.activity[0].breakdown = [["Human", String(humanEvents)], ["System", String(automationEvents)], ["Total", String(activities.length)]];
    metrics.activity[1].breakdown = [["Human", String(humanEvents)], ["System", String(automationEvents)], ["Total", String(activities.length)]];
    metrics.activity[2].breakdown = [["System events", String(automationEvents)], ["Running jobs", String(productState.jobs.filter((job) => job.status === "Running").length)], ["Saved jobs", String(productState.jobs.length)]];
    metrics.activity[3].breakdown = [["Exceptions", String(exceptionEvents)], ["Other events", String(Math.max(0, activities.length - exceptionEvents))], ["Total", String(activities.length)]];
    metrics.finance[0].breakdown = [["Workspace total", formatMoney(payout)], ["Artists", String(artists.length)], ["Review", String(financeReview)]];
    metrics.finance[1].breakdown = [["Ready", String(reconciledArtists)], ["Review", String(financeReview)], ["Total", String(artists.length)]];
    metrics.finance[2].breakdown = [["Needs review", String(financeReview)], ["Current", String(reconciledArtists)], ["Total", String(artists.length)]];
    const desk = document.querySelector(".desk-card strong");
    if (desk) desk.textContent = `${openTasks} tasks need attention`;
    const deskCopy = document.querySelector(".desk-card p");
    if (deskCopy) deskCopy.textContent = needsOpinion ? `${needsOpinion} voices still need a human opinion.` : "Voice opinion work is current.";
  }

  function downloadFile(filename, content, type = "text/plain;charset=utf-8") {
    const blob = new Blob([content], { type });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    link.remove();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  function csvCell(value) {
    const text = String(value ?? "");
    return /[",\n]/.test(text) ? `"${text.replace(/"/g, '""')}"` : text;
  }

  function exportCsv(filename, headers, rows) {
    downloadFile(filename, [headers, ...rows].map((row) => row.map(csvCell).join(",")).join("\n"), "text/csv;charset=utf-8");
    showToast("Export ready", `${rows.length} rows downloaded.`);
  }

  function openProductModal({ eyebrow = "WORKSPACE", title, copy = "", content, wide = false }) {
    closeProfile();
    els.utilityModal.classList.toggle("product-wide", wide);
    els.utilityModalBody.innerHTML = `<header class="utility-head">
      <div><span class="eyebrow">${esc(eyebrow)}</span><h2 id="utilityTitle">${esc(title)}</h2><p>${esc(copy)}</p></div>
      <button type="button" data-close-product aria-label="Close ${esc(title)}">×</button>
    </header><div class="product-modal-content">${content}</div>`;
    els.utilityModal.classList.add("open");
    els.utilityModal.setAttribute("aria-hidden", "false");
    els.scrim.classList.add("visible");
  }

  function closeProductModal() {
    els.utilityModal.classList.remove("product-wide");
    closeUtility();
  }

  function field(label, name, value = "", options = {}) {
    const { type = "text", required = false, placeholder = "", min = "", max = "", step = "", help = "" } = options;
    return `<label class="product-field"><span>${esc(label)}${required ? " *" : ""}</span><input name="${name}" type="${type}" value="${esc(value)}" ${required ? "required" : ""} ${placeholder ? `placeholder="${esc(placeholder)}"` : ""} ${min !== "" ? `min="${min}"` : ""} ${max !== "" ? `max="${max}"` : ""} ${step !== "" ? `step="${step}"` : ""}>${help ? `<small>${esc(help)}</small>` : ""}</label>`;
  }

  function selectField(label, name, value, choices, help = "") {
    return `<label class="product-field"><span>${esc(label)}</span><select name="${name}">${choices.map((choice) => {
      const item = typeof choice === "string" ? [choice, choice] : choice;
      return `<option value="${esc(item[0])}" ${String(item[0]) === String(value) ? "selected" : ""}>${esc(item[1])}</option>`;
    }).join("")}</select>${help ? `<small>${esc(help)}</small>` : ""}</label>`;
  }

  function textareaField(label, name, value = "", placeholder = "") {
    return `<label class="product-field product-field-wide"><span>${esc(label)}</span><textarea name="${name}" rows="4" placeholder="${esc(placeholder)}">${esc(value)}</textarea></label>`;
  }

  function formActions(primary, danger = "", dangerLabel = "Archive") {
    return `<footer class="product-form-actions">${danger ? `<button class="danger-button" type="button" ${danger}>${esc(dangerLabel)}</button>` : "<span></span>"}<div><button class="secondary-button" type="button" data-close-product>Cancel</button><button class="primary-button" type="submit">${esc(primary)}</button></div></footer>`;
  }

  function openVoiceEditor(id = "") {
    const voice = id ? voiceById(id) : null;
    const artist = voice ? artistById(voice.artistId) : artists[0];
    const artistOptions = artists.map((item) => [item.id, `${item.name} · ${item.penNames[0]}`]);
    openProductModal({
      eyebrow: voice ? "EDIT VOICE" : "NEW VOICE",
      title: voice ? voice.name : "Add a voice",
      copy: "Voice records save immediately in this browser and enter the human-opinion queue.",
      wide: true,
      content: `<form class="product-form" id="voiceEditorForm">
        <input type="hidden" name="recordId" value="${esc(voice?.id || "")}">
        <div class="product-form-grid">
          ${field("Voice name", "name", voice?.name || "", { required: true, placeholder: "e.g. Kavya Soft" })}
          ${field("Stable voice ID", "voiceId", voice?.id || "", { placeholder: "Generated if left blank", help: "Use the provider ID when available." })}
          ${selectField("Artist", "artistId", voice?.artistId || artist?.id || "", artistOptions)}
          ${field("Pen name", "penName", voice?.penName || artist?.penNames[0] || "", { required: true })}
          ${field("Languages", "language", voice?.language || "", { required: true, placeholder: "Hindi · English" })}
          ${field("Accent", "accent", voice?.accent || "", { placeholder: "Neutral Indian" })}
          ${selectField("Provider", "provider", voice?.provider || "Direct upload", ["Direct upload", "Dubskool", "ElevenLabs", "Other"])}
          ${field("Primary use", "useCase", voice?.useCases?.[0] || "", { required: true, placeholder: "Narration" })}
          ${field("Sample URL", "sampleUrl", voice?.sampleUrl || "", { type: "url", placeholder: "https://…/sample.mp3", help: "The avatar plays this URL. No separate play control is added." })}
          ${selectField("Status", "status", voice?.status || "Needs opinion", ["Needs opinion", "QA follow-up", "Review needed", "Public ready", "Archived"])}
          ${field("7-day usage", "plays", voice?.plays || 0, { type: "number", min: 0, step: 1 })}
          ${field("Readiness", "readiness", voice?.readiness || 60, { type: "number", min: 0, max: 100, step: 1 })}
          ${textareaField("Working description", "opinion", voice?.opinion || "", "Describe what the voice sounds like and where it works.")}
        </div>
        ${formActions(voice ? "Save voice" : "Create voice", voice ? `data-archive-voice="${esc(voice.id)}"` : "")}
      </form>`,
    });
  }

  function saveVoice(form) {
    const data = new FormData(form);
    const recordId = String(data.get("recordId") || "");
    const existing = recordId ? voiceById(recordId) : null;
    const artist = artistById(String(data.get("artistId") || ""));
    if (!artist) return showToast("Choose an artist", "Every voice needs a linked artist.");
    const id = existing?.id || String(data.get("voiceId") || "").trim() || slugId("voice", data.get("name"));
    if (!existing && voiceById(id)) return showToast("Voice ID already exists", "Use the existing voice or choose a different stable ID.");
    const previousArtist = existing ? artistById(existing.artistId) : null;
    const palette = ["mint", "blue", "violet", "rose", "aqua", "gold", "lime", "ember"];
    const values = {
      id,
      type: "voice",
      name: String(data.get("name") || "").trim(),
      artistId: artist.id,
      artist: artist.name,
      penName: String(data.get("penName") || "").trim(),
      avatar: existing?.avatar || palette[voices.length % palette.length],
      language: String(data.get("language") || "").trim(),
      accent: String(data.get("accent") || "").trim() || "Unspecified",
      status: String(data.get("status") || "Needs opinion"),
      signal: existing?.signal || "New workspace voice",
      readiness: Number(data.get("readiness") || 0),
      plays: Number(data.get("plays") || 0),
      comments: existing?.comments || 0,
      royalty: existing?.royalty || "10%",
      updated: "now",
      useCases: [String(data.get("useCase") || "").trim()],
      tags: existing?.tags || [],
      opinion: String(data.get("opinion") || "").trim(),
      confidence: existing?.confidence || 0,
      provider: String(data.get("provider") || "Direct upload"),
      sampleUrl: String(data.get("sampleUrl") || "").trim(),
      usageDaily: Math.round(Number(data.get("plays") || 0) / 7),
      usage1y: Number(data.get("plays") || 0) * 52,
      publishedAt: existing?.publishedAt || todayLabel(),
      estAllTime: Number(data.get("plays") || 0) * 60,
    };
    if (existing) Object.assign(existing, values);
    else voices.unshift(values);

    if (previousArtist && previousArtist.id !== artist.id) {
      previousArtist.voiceIds = previousArtist.voiceIds.filter((voiceId) => voiceId !== id);
      previousArtist.voices = Math.max(0, Number(previousArtist.voices || 1) - 1);
    }
    if (!artist.voiceIds.includes(id)) {
      artist.voiceIds.unshift(id);
      artist.voices = Number(artist.voices || 0) + 1;
    }
    if (!artist.penNames.includes(values.penName)) artist.penNames.push(values.penName);
    state.opinionDrafts[id] = state.opinionDrafts[id] || {
      texture: [], delivery: [], nuance: [],
      ratings: { warmth: 5, grain: 5, emotionalRange: 5, paceStability: 5, numberHandling: 5, pronunciation: 5 },
      note: values.opinion, saved: false,
    };
    productState.tasks = productState.tasks.filter((task) => task.entityId !== id || task.type !== "Voice");
    if (values.status !== "Public ready") productState.tasks.unshift({ id: slugId("task", values.name), title: `Review ${values.name}`, context: "Voice OS opinion and QA", type: "Voice", owner: "Prashant", due: "Today", priority: "High", status: "Open", entityType: "voice", entityId: id });
    recordActivity(existing ? "updated voice" : "created voice", values.name, "Voice", "aqua", id);
    persistWorkspace();
    closeProductModal();
    setPage("voices", { voice: id });
    showToast(existing ? "Voice updated" : "Voice created", `${values.name} is saved and ready for work.`);
  }

  function openArtistEditor(id = "") {
    const artist = id ? artistById(id) : null;
    const l2 = artist?.partners?.find(([level]) => level === "L2");
    openProductModal({
      eyebrow: artist ? "EDIT ARTIST" : "NEW ARTIST",
      title: artist ? artist.name : "Add an artist",
      copy: "Artist identity, pen names, partner ownership, consent and payout stay together.",
      wide: true,
      content: `<form class="product-form" id="artistEditorForm">
        <input type="hidden" name="recordId" value="${esc(artist?.id || "")}">
        <div class="product-form-grid">
          ${field("Artist name", "name", artist?.name || "", { required: true })}
          ${field("Artist ID", "artistId", artist?.id || "", { placeholder: "Generated if left blank" })}
          ${field("Pen names", "penNames", artist?.penNames?.join(", ") || "", { required: true, placeholder: "Primary, alias" })}
          ${field("Languages", "languages", artist?.languages?.join(", ") || "", { required: true, placeholder: "Hindi, English" })}
          ${field("L1 partner", "partner", artist?.partner || "Aditi", { required: true })}
          ${field("L2 partner", "l2Partner", l2?.[1] || "Direct", { required: true })}
          ${selectField("Consent", "consentStatus", artist?.consentStatus || "Current", ["Current", "Review", "Missing"])}
          ${selectField("Roster status", "status", artist?.status || "Current", ["Current", "Follow-up", "Profile gap", "Archived"])}
          ${field("Current payout", "payout", artist?.payout || 0, { type: "number", min: 0, step: 1 })}
          ${field("Profile completeness", "completeness", artist?.completeness || 60, { type: "number", min: 0, max: 100, step: 1 })}
          ${!artist ? field("First voice name", "voiceName", "", { required: true, placeholder: "Creates the first linked voice" }) : ""}
          ${textareaField("Next action", "next", artist?.next || "Complete artist onboarding", "What should happen next?")}
        </div>
        ${formActions(artist ? "Save artist" : "Create artist", artist ? `data-archive-artist="${esc(artist.id)}"` : "")}
      </form>`,
    });
  }

  function saveArtist(form) {
    const data = new FormData(form);
    const recordId = String(data.get("recordId") || "");
    const existing = recordId ? artistById(recordId) : null;
    const id = existing?.id || String(data.get("artistId") || "").trim() || slugId("artist", data.get("name"));
    if (!existing && artistById(id)) return showToast("Artist ID already exists", "Open the existing artist or choose a different ID.");
    const name = String(data.get("name") || "").trim();
    const partner = String(data.get("partner") || "").trim();
    const l2Partner = String(data.get("l2Partner") || "").trim();
    const palette = ["mint", "blue", "violet", "rose", "aqua", "gold", "lime", "ember"];
    const values = {
      id, type: "artist", name,
      avatar: existing?.avatar || palette[artists.length % palette.length],
      voiceIds: existing?.voiceIds || [],
      voices: existing?.voices || 0,
      penNames: splitList(data.get("penNames")),
      languages: splitList(data.get("languages")),
      partner,
      payout: Number(data.get("payout") || 0),
      status: String(data.get("status") || "Current"),
      completeness: Number(data.get("completeness") || 0),
      next: String(data.get("next") || "").trim(),
      updated: "now",
      consentStatus: String(data.get("consentStatus") || "Current"),
      firstPublished: existing?.firstPublished || todayLabel(),
      lastPublished: existing?.lastPublished || "Not published",
      partners: [["L0", "Prashant Narula", "Account owner"], ["L1", partner, "Roster partner"], ["L2", l2Partner, "Talent partner"]],
    };
    if (existing) {
      Object.assign(existing, values);
      existing.voiceIds.forEach((voiceId) => { const voice = voiceById(voiceId); if (voice) { voice.artist = name; voice.penName = values.penNames[0] || voice.penName; } });
    } else {
      artists.unshift(values);
      const firstVoiceName = String(data.get("voiceName") || `${name} Primary`).trim();
      const voiceId = slugId("voice", firstVoiceName);
      const firstVoice = {
        id: voiceId, type: "voice", name: firstVoiceName, artistId: id, artist: name, penName: values.penNames[0], avatar: values.avatar,
        language: values.languages.join(" · "), accent: "Unspecified", status: "Needs opinion", signal: "New artist onboarding",
        readiness: 30, plays: 0, comments: 0, royalty: "10%", updated: "now", useCases: ["Unclassified"], tags: [],
        opinion: "", confidence: 0, provider: "Direct upload", sampleUrl: "", usageDaily: 0, usage1y: 0, publishedAt: "Not published", estAllTime: 0,
      };
      voices.unshift(firstVoice);
      values.voiceIds.push(voiceId); values.voices = 1;
      state.opinionDrafts[voiceId] = { texture: [], delivery: [], nuance: [], ratings: { warmth: 5, grain: 5, emotionalRange: 5, paceStability: 5, numberHandling: 5, pronunciation: 5 }, note: "", saved: false };
      productState.tasks.unshift({ id: slugId("task", name), title: `Complete ${name} onboarding`, context: "Artist profile and first voice", type: "Artist", owner: partner, due: "Today", priority: "High", status: "Open", entityType: "artist", entityId: id });
    }
    recordActivity(existing ? "updated artist" : "created artist", name, "Artist", "green");
    persistWorkspace();
    closeProductModal();
    setPage("artists", { artist: id });
    showToast(existing ? "Artist updated" : "Artist created", `${name} and its connected records are saved.`);
  }

  function openPipelineEditor(id = "") {
    const item = id ? pipelineItems.find((record) => record.id === id) : null;
    openProductModal({
      eyebrow: item ? "PIPELINE RECORD" : "NEW PIPELINE RECORD",
      title: item ? item.name : "Add a pipeline record",
      copy: "Assign ownership, stage and a concrete next action.",
      content: `<form class="product-form" id="pipelineEditorForm">
        <input type="hidden" name="recordId" value="${esc(item?.id || "")}">
        <div class="product-form-grid">
          ${field("Name", "name", item?.name || "", { required: true })}
          ${field("Company", "company", item?.company || "", { required: true })}
          ${selectField("Stage", "stage", item?.stage || "Leads", ["Onboarding", "Leads", "Suggestions", "Converted", "Archived"])}
          ${selectField("Owner", "owner", item?.owner || "Aditi", ["Aditi", "Prashant", "Neel", "Unassigned"])}
          ${field("Fit score", "score", item?.score || 70, { type: "number", min: 0, max: 100, step: 1 })}
          ${field("Age", "age", item?.age || "now")}
          ${textareaField("Next action", "next", item?.next || "", "A specific next step")}
        </div>
        ${formActions(item ? "Save record" : "Create record", item ? `data-archive-pipeline="${esc(item.id)}"` : "")}
      </form>`,
    });
  }

  function savePipeline(form) {
    const data = new FormData(form);
    const recordId = String(data.get("recordId") || "");
    const existing = pipelineItems.find((item) => item.id === recordId);
    const values = {
      id: existing?.id || slugId("lead", data.get("name")),
      type: "pipeline",
      name: String(data.get("name") || "").trim(),
      company: String(data.get("company") || "").trim(),
      stage: String(data.get("stage") || "Leads"),
      owner: String(data.get("owner") || "Unassigned"),
      age: String(data.get("age") || "now"),
      next: String(data.get("next") || "").trim(),
      score: Number(data.get("score") || 0),
      avatar: existing?.avatar || ["rose", "aqua", "gold", "violet"][pipelineItems.length % 4],
      voiceId: existing?.voiceId || "",
    };
    if (existing) Object.assign(existing, values); else pipelineItems.unshift(values);
    productState.tasks = productState.tasks.filter((task) => task.entityType !== "pipeline" || task.entityId !== values.id);
    if (!["Converted", "Archived"].includes(values.stage)) productState.tasks.unshift({ id: slugId("task", values.name), title: values.next || `Advance ${values.name}`, context: `Pipeline · ${values.stage}`, type: "Pipeline", owner: values.owner, due: "Today", priority: "Medium", status: "Open", entityType: "pipeline", entityId: values.id });
    recordActivity(existing ? "updated pipeline record" : "created pipeline record", values.name, "Pipeline", "aqua");
    persistWorkspace();
    closeProductModal();
    setPage("pipeline");
    showToast(existing ? "Pipeline record updated" : "Pipeline record created", `${values.name} is assigned to ${values.owner}.`);
  }

  function openGrowEditor(id = "") {
    const item = id ? growItems.find((record) => record.id === id) : null;
    const voiceOptions = voices.map((voice) => [voice.id, `${voice.name} · ${voice.artist}`]);
    openProductModal({
      eyebrow: item ? "GROW BRIEF" : "NEW GROW BRIEF",
      title: item ? item.name : "Create a Grow brief",
      copy: "Keep the voice, opportunity, human reason and next stage in one record.",
      wide: true,
      content: `<form class="product-form" id="growEditorForm">
        <input type="hidden" name="recordId" value="${esc(item?.id || "")}">
        <div class="product-form-grid">
          ${field("Brief name", "name", item?.name || "", { required: true })}
          ${selectField("Voice", "voiceId", item?.voiceId || voices[0]?.id || "", voiceOptions)}
          ${selectField("Stage", "stage", item?.stage || "Research", ["Research", "Draft", "Ready", "Completed", "Archived"])}
          ${selectField("Owner", "owner", item?.owner || "Neel", ["Aditi", "Prashant", "Neel"])}
          ${field("Fit score", "score", item?.score || 80, { type: "number", min: 0, max: 100, step: 1 })}
          ${field("Due", "due", item?.due || "Today", { required: true })}
          ${textareaField("Human reason", "note", item?.note || "", "Why this voice and opportunity fit")}
        </div>
        ${formActions(item ? "Save brief" : "Create brief", item ? `data-archive-grow="${esc(item.id)}"` : "")}
      </form>`,
    });
  }

  function saveGrow(form) {
    const data = new FormData(form);
    const recordId = String(data.get("recordId") || "");
    const existing = growItems.find((item) => item.id === recordId);
    const voice = voiceById(String(data.get("voiceId") || ""));
    if (!voice) return showToast("Choose a voice", "A Grow brief must stay connected to a voice.");
    const values = {
      id: existing?.id || slugId("grow", data.get("name")),
      type: "grow",
      name: String(data.get("name") || "").trim(),
      voiceId: voice.id,
      voice: voice.name,
      stage: String(data.get("stage") || "Research"),
      score: Number(data.get("score") || 0),
      owner: String(data.get("owner") || "Neel"),
      due: String(data.get("due") || "Today"),
      note: String(data.get("note") || "").trim(),
    };
    if (existing) Object.assign(existing, values); else growItems.unshift(values);
    productState.tasks = productState.tasks.filter((task) => task.entityType !== "grow" || task.entityId !== values.id);
    if (!["Completed", "Archived"].includes(values.stage)) productState.tasks.unshift({ id: slugId("task", values.name), title: `${values.stage}: ${values.name}`, context: `Grow · ${voice.name}`, type: "Grow", owner: values.owner, due: values.due, priority: values.score >= 90 ? "High" : "Medium", status: "Open", entityType: "grow", entityId: values.id });
    recordActivity(existing ? "updated Grow brief" : "created Grow brief", values.name, "Grow", "green", voice.id);
    persistWorkspace();
    closeProductModal();
    setPage("grow");
    showToast(existing ? "Grow brief updated" : "Grow brief created", `${values.name} is in ${values.stage}.`);
  }

  function filteredTasks() {
    const query = (state.pageQueries.tasks || "").toLowerCase().trim();
    const tab = state.pageTabs.tasks || "Open";
    return productState.tasks.filter((task) => {
      const tabMatch = tab === "All" || (tab === "Open" && task.status !== "Completed") || (tab === "Mine" && task.owner === "Prashant" && task.status !== "Completed") || (tab === "Due today" && task.due === "Today" && task.status !== "Completed") || (tab === "Completed" && task.status === "Completed");
      return tabMatch && (!query || [task.title, task.context, task.type, task.owner, task.due, task.priority].join(" ").toLowerCase().includes(query));
    });
  }

  function tasksRows() {
    const rows = filteredTasks();
    if (!rows.length) return emptyState("No tasks match this view", "Change the tab or clear the task search.", "tasks");
    return rows.map((task) => `<div class="task-row ${task.status === "Completed" ? "completed" : ""}">
      <button class="task-check" type="button" data-task-toggle="${task.id}" aria-label="${task.status === "Completed" ? "Reopen" : "Complete"} ${esc(task.title)}">${task.status === "Completed" ? "✓" : ""}</button>
      <button class="task-copy" type="button" data-task-open="${task.id}"><strong>${esc(task.title)}</strong><small>${esc(task.context)}</small></button>
      <span class="task-type">${esc(task.type)}</span>
      <span>${esc(task.owner)}</span>
      <time class="${task.due === "Today" ? "due-now" : ""}">${esc(task.due)}</time>
      <span class="priority-chip ${task.priority.toLowerCase()}">${esc(task.priority)}</span>
      <button class="row-chevron" type="button" data-task-edit="${task.id}" aria-label="Edit ${esc(task.title)}">›</button>
    </div>`).join("");
  }

  function tasksTemplate() {
    const open = productState.tasks.filter((task) => task.status !== "Completed");
    const today = open.filter((task) => task.due === "Today").length;
    const mine = open.filter((task) => task.owner === "Prashant").length;
    const high = open.filter((task) => task.priority === "High").length;
    return `${pageHeading("DAILY OPERATING QUEUE", "Tasks.", "One place for human work across voices, artists, consent, pipeline, Grow and finance.",
      `<button class="secondary-button" type="button" data-action="export-backup">Export backup</button><button class="primary-button" type="button" data-action="new-task">＋ Add task</button>`)}
      <section class="task-summary-grid page-enter">
        <article><span>Open</span><strong>${open.length}</strong><small>Across the workspace</small></article>
        <article><span>Due today</span><strong>${today}</strong><small>Needs a decision</small></article>
        <article><span>Mine</span><strong>${mine}</strong><small>Assigned to Prashant</small></article>
        <article><span>High priority</span><strong>${high}</strong><small>Do these first</small></article>
      </section>
      <section class="panel task-panel page-enter">
        ${pageSearch("Search tasks by title, workflow, owner or due date", `${filteredTasks().length} visible · ${productState.tasks.length} total`, pageTabs("tasks", ["Open", "Mine", "Due today", "Completed", "All"]))}
        <div class="task-head"><span></span><span>Task</span><span>Workflow</span><span>Owner</span><span>Due</span><span>Priority</span><span></span></div>
        <div id="pageResults">${tasksRows()}</div>
      </section>`;
  }

  function openTaskEditor(id = "") {
    const task = id ? productState.tasks.find((item) => item.id === id) : null;
    openProductModal({
      eyebrow: task ? "EDIT TASK" : "NEW TASK",
      title: task ? task.title : "Add a task",
      copy: "Tasks are the daily action layer across every workspace.",
      content: `<form class="product-form" id="taskEditorForm">
        <input type="hidden" name="recordId" value="${esc(task?.id || "")}">
        <div class="product-form-grid">
          ${field("Task", "title", task?.title || "", { required: true })}
          ${selectField("Workflow", "type", task?.type || "Voice", ["Voice", "Artist", "Consent", "Pipeline", "Grow", "Finance", "Operations"])}
          ${selectField("Owner", "owner", task?.owner || "Prashant", ["Prashant", "Aditi", "Neel", "Accounts", "Unassigned"])}
          ${selectField("Priority", "priority", task?.priority || "Medium", ["High", "Medium", "Low"])}
          ${field("Due", "due", task?.due || "Today", { required: true })}
          ${selectField("Status", "status", task?.status || "Open", ["Open", "Completed"])}
          ${textareaField("Context", "context", task?.context || "", "Enough context to make the task actionable")}
        </div>
        ${formActions(task ? "Save task" : "Create task", task ? `data-delete-task="${esc(task.id)}"` : "", "Delete task")}
      </form>`,
    });
  }

  function saveTask(form) {
    const data = new FormData(form);
    const id = String(data.get("recordId") || "");
    const existing = productState.tasks.find((task) => task.id === id);
    const values = {
      id: existing?.id || slugId("task", data.get("title")),
      title: String(data.get("title") || "").trim(),
      context: String(data.get("context") || "").trim(),
      type: String(data.get("type") || "Operations"),
      owner: String(data.get("owner") || "Unassigned"),
      due: String(data.get("due") || "Today"),
      priority: String(data.get("priority") || "Medium"),
      status: String(data.get("status") || "Open"),
      entityType: existing?.entityType || "page",
      entityId: existing?.entityId || "tasks",
    };
    if (existing) Object.assign(existing, values); else productState.tasks.unshift(values);
    recordActivity(existing ? "updated task" : "created task", values.title, "Task", "aqua");
    persistWorkspace();
    closeProductModal();
    setPage("tasks");
    showToast(existing ? "Task updated" : "Task created", `${values.title} is assigned to ${values.owner}.`);
  }

  function openTask(task) {
    if (!task) return;
    if (task.entityType === "voice") setPage("voices", { voice: task.entityId });
    else if (task.entityType === "artist") setPage("artists", { artist: task.entityId });
    else if (task.entityType === "pipeline") openPipelineEditor(task.entityId);
    else if (task.entityType === "grow") openGrowEditor(task.entityId);
    else if (task.entityType === "page" && task.entityId !== "tasks") setPage(task.entityId);
    else openTaskEditor(task.id);
  }

  function openInbox() {
    const rows = productState.inbox.map((message) => `<article class="inbox-row ${message.read ? "" : "unread"}">
      <span class="inbox-avatar" aria-hidden="true"><i></i></span>
      <button type="button" data-message-open="${message.id}"><strong>${esc(message.subject)}</strong><small>${esc(message.from)} · ${esc(message.detail)}</small></button>
      <time>${esc(message.time)}</time><i></i>
    </article>`).join("");
    openProductModal({ eyebrow: "ACCOUNT", title: "Inbox", copy: "Operational messages stay connected to the record they reference.", content: `<div class="product-list">${rows || `<div class="empty-state"><strong>Inbox zero</strong><p>No operational messages need attention.</p></div>`}</div>` });
  }

  function openApprovals() {
    const rows = productState.approvals.map((approval) => `<article class="approval-row ${approval.status.toLowerCase()}">
      <div><span>${esc(approval.type)}</span><strong>${esc(approval.title)}</strong><p>${esc(approval.detail)}</p><small>Owner · ${esc(approval.owner)}</small></div>
      ${approval.status === "Pending" ? `<div><button class="secondary-button" type="button" data-approval-reject="${approval.id}">Reject</button><button class="primary-button" type="button" data-approval-accept="${approval.id}">Approve</button></div>` : statusPill(approval.status)}
    </article>`).join("");
    openProductModal({ eyebrow: "DECISIONS", title: "Approvals", copy: "Only explicit human decisions move these records forward.", wide: true, content: `<div class="product-list approval-list">${rows}</div>` });
  }

  function openTeam() {
    const rows = productState.team.map((member) => `<article class="team-row">
      <span class="team-avatar ${member.level.toLowerCase()}" aria-hidden="true"><i></i></span>
      <div><strong>${esc(member.name)}</strong><small>${esc(member.email)} · ${esc(member.role)}</small></div>
      ${levelChip(member.level)}${statusPill(member.status)}
    </article>`).join("");
    openProductModal({
      eyebrow: "ACCOUNT",
      title: "Team",
      copy: "Role chips control what each partner can see and change.",
      wide: true,
      content: `<div class="product-split"><section class="product-list">${rows}</section><form class="product-form compact-form" id="teamMemberForm"><h3>Add a partner</h3>${field("Name", "name", "", { required: true })}${field("Email", "email", "", { type: "email", required: true })}${selectField("Level", "level", "L2", ["L0", "L1", "L2"])}${field("Role", "role", "Scoped partner", { required: true })}<button class="primary-button" type="submit">Add partner</button></form></div>`,
    });
  }

  function openRoleAccess() {
    const rows = [
      ["L0", "Account owner", "All pages, finance, environment-key metadata, team and approvals"],
      ["L1", "Operating partner", "Assigned roster, voices, consent, Pipeline, Grow and scoped finance"],
      ["L2", "Scoped partner", "Connected artists, pen names, voices and assigned tasks"],
    ];
    openProductModal({ eyebrow: "ACCOUNT SECURITY", title: "Role & access", copy: "Least-privilege defaults for the public product shell.", content: `<div class="role-matrix">${rows.map(([level, role, scope]) => `<article>${levelChip(level)}<div><strong>${role}</strong><p>${scope}</p></div><button type="button" data-role-details="${level}">Review scope</button></article>`).join("")}</div><div class="product-notice warn"><strong>Authentication boundary</strong><p>This static Worker stores workspace data only in the current browser. Server-enforced accounts and permissions require an authenticated API before real private data is connected.</p></div>` });
  }

  function openResources() {
    openProductModal({
      eyebrow: "WORKSPACE DATA",
      title: "Resources & backup",
      copy: "Move the whole workspace safely between browsers without exposing provider secrets.",
      content: `<div class="resource-grid">
        <button type="button" data-action="export-backup"><span>↓</span><strong>Export workspace</strong><small>Voices, artists, tasks, pipeline, Grow and settings as JSON.</small></button>
        <button type="button" data-action="import-workspace"><span>↑</span><strong>Import workspace</strong><small>Validate and restore a previously exported v2 backup.</small></button>
        <button type="button" data-action="export-voices"><span>CSV</span><strong>Export voices</strong><small>Portable voice table for review and reconciliation.</small></button>
        <button type="button" data-action="keyboard-shortcuts"><span>⌘</span><strong>Keyboard shortcuts</strong><small>Move quickly without leaving the current workflow.</small></button>
      </div><div class="product-notice"><strong>Autosave is on</strong><p>Changes persist in this browser after every create, edit, approval and task update. Environment-key raw values are never written to local storage.</p></div>
      <button class="danger-link" type="button" data-action="reset-workspace">Reset this browser workspace</button>`,
    });
  }

  function openNotifications() {
    openInbox();
  }

  function openJobHistory() {
    openProductModal({ eyebrow: "BACKGROUND WORK", title: "Job history", copy: "Long-running work never blocks page navigation.", content: `<div class="product-list">${productState.jobs.map((job) => `<article class="job-history-row"><span>${job.status === "Completed" ? "✓" : "↻"}</span><div><strong>${esc(job.title)}</strong><small>${esc(job.detail)}</small></div><time>${esc(job.time)}</time>${statusPill(job.status)}</article>`).join("")}</div>` });
  }

  function openConnectionStatus() {
    const saved = productState.savedAt ? new Date(productState.savedAt).toLocaleString("en-IN") : "This session";
    openProductModal({ eyebrow: "WORKSPACE STATUS", title: "Saved locally", copy: "Fast, offline-tolerant operation for this browser.", content: `<div class="connection-health"><article><span>01</span><div><strong>Browser workspace</strong><p>${voices.length} voices · ${artists.length} artists · ${productState.tasks.length} tasks</p></div>${statusPill("Healthy")}</article><article><span>02</span><div><strong>Last autosave</strong><p>${esc(saved)}</p></div>${statusPill("Current")}</article><article><span>03</span><div><strong>Cloud sync</strong><p>Not connected. Export a backup for another browser.</p></div>${statusPill("Not configured")}</article></div>` });
  }

  function openSavedViews() {
    const views = productState.savedViews.length ? productState.savedViews.map((view) => `<article class="saved-view-row"><button type="button" data-saved-view-open="${view.id}"><strong>${esc(view.name)}</strong><small>${esc(view.page)} · ${esc(view.query || "No search")} · ${esc(view.tab || "All")}</small></button><button type="button" data-saved-view-delete="${view.id}">×</button></article>`).join("") : `<div class="empty-state"><strong>No saved views yet</strong><p>Save the current page search and tab for one-click reuse.</p></div>`;
    openProductModal({ eyebrow: "PERSONAL WORKSPACE", title: "Saved views", copy: "Store frequently used filters in this browser.", content: `<div class="product-list">${views}</div><form class="inline-save-form" id="savedViewForm">${field("View name", "name", `${pageMeta[state.page][0]} view`, { required: true })}<button class="primary-button" type="submit">Save current view</button></form>` });
  }

  function openImport() {
    openProductModal({ eyebrow: "WORKSPACE DATA", title: "Import workspace", copy: "Only Dubskool v2 JSON backups are accepted.", content: `<form class="product-form" id="workspaceImportForm"><label class="file-drop"><input type="file" name="workspaceFile" accept="application/json,.json" required><span>Choose a Dubskool workspace JSON file</span><small>The file is validated before it replaces this browser’s workspace.</small></label>${formActions("Validate and import")}</form>` });
  }

  function openDigest() {
    const openTasks = productState.tasks.filter((task) => task.status !== "Completed");
    const summary = [
      `${openTasks.length} open tasks; ${openTasks.filter((task) => task.due === "Today").length} due today.`,
      `${voices.filter((voice) => voice.status !== "Public ready").length} voices need review.`,
      `${artists.filter((artist) => artist.consentStatus === "Review").length} artists need consent follow-up.`,
      `${pipelineItems.length} pipeline records and ${growItems.filter((item) => item.stage !== "Completed").length} active Grow briefs.`,
    ];
    openProductModal({ eyebrow: "DAILY DIGEST", title: todayLabel(), copy: "A concise operating read generated from the current workspace.", content: `<div class="digest-card">${summary.map((line, index) => `<article><span>0${index + 1}</span><p>${esc(line)}</p></article>`).join("")}</div><div class="product-form-actions"><span></span><div><button class="secondary-button" type="button" data-action="copy-digest">Copy</button><button class="primary-button" type="button" data-action="download-digest">Download</button></div></div>` });
  }

  function openAINAA() {
    openProductModal({ eyebrow: "AINAA · WORKSPACE ASSISTANT", title: "Ask the workspace", copy: "AINAA answers from the records currently loaded in this browser.", content: `<div class="ainaa-thread" id="ainaaThread"><article><span>✦</span><p>Ask about open work, voices needing opinion, consent follow-up, pipeline ownership or payout exceptions.</p></article></div><form class="ainaa-form" id="ainaaForm"><input name="question" autocomplete="off" placeholder="What needs attention today?" required><button class="primary-button" type="submit">Ask</button></form>` });
  }

  function answerAINAA(question) {
    const q = question.toLowerCase();
    if (q.includes("consent")) {
      const records = artists.filter((artist) => artist.consentStatus === "Review");
      return records.length ? `${records.length} artist consent record${records.length === 1 ? "" : "s"} need review: ${records.map((artist) => artist.name).join(", ")}.` : "Artist consent is current across this workspace.";
    }
    if (q.includes("opinion") || q.includes("voice")) {
      const records = voices.filter((voice) => !state.opinionDrafts[voice.id]?.saved);
      return records.length ? `${records.length} voices need a human opinion: ${records.map((voice) => voice.name).join(", ")}.` : "Every voice has a saved human opinion.";
    }
    if (q.includes("pipeline")) {
      return `${pipelineItems.length} pipeline records are open. ${pipelineItems.filter((item) => item.owner === "Unassigned").length} are unassigned.`;
    }
    if (q.includes("finance") || q.includes("payout")) {
      return `The current workspace payout total is ${formatMoney(artists.reduce((sum, artist) => sum + Number(artist.payout || 0), 0))}. ${artists.filter((artist) => artist.status !== "Current").length} records need review.`;
    }
    const open = productState.tasks.filter((task) => task.status !== "Completed");
    return `${open.length} tasks are open; ${open.filter((task) => task.due === "Today").length} are due today and ${open.filter((task) => task.priority === "High").length} are high priority.`;
  }

  function openKeyboardShortcuts() {
    openProductModal({ eyebrow: "PRODUCTIVITY", title: "Keyboard shortcuts", copy: "Fast paths for everyday work.", content: `<div class="shortcut-list"><div><kbd>⌘ K</kbd><span>Universal search</span></div><div><kbd>G T</kbd><span>Open Tasks</span></div><div><kbd>G V</kbd><span>Open Voices</span></div><div><kbd>G A</kbd><span>Open Artists</span></div><div><kbd>N</kbd><span>New record on the current page</span></div><div><kbd>Esc</kbd><span>Close the current overlay</span></div></div>` });
  }

  function openColumnSettings() {
    document.body.classList.toggle("compact-tables");
    productState.compactTables = document.body.classList.contains("compact-tables");
    persistWorkspace();
    showToast(productState.compactTables ? "Compact rows on" : "Comfortable rows on", "The table density preference is saved.");
  }

  function cycleFilter(kind, values) {
    const current = productState.filters[kind] || "";
    const next = values[(values.indexOf(current) + 1) % values.length];
    productState.filters[kind] = next;
    state.pageQueries[state.page] = next;
    persistWorkspace();
    renderPage();
    showToast(`${kind[0].toUpperCase() + kind.slice(1)} filter`, next || "Showing all records");
  }

  function enhanceUIC() {
    const footer = document.querySelector(".uic-footer");
    if (!footer || footer.querySelector("[data-edit-uic]") || !state.uic) return;
    const primary = footer.querySelector("button");
    if (!primary) return;
    const edit = document.createElement("button");
    edit.type = "button";
    edit.className = "uic-edit-button";
    edit.dataset.editUic = state.uic.type;
    edit.textContent = state.uic.type === "partner" ? "Open team" : "Edit record";
    primary.before(edit);
  }

  const baseRenderPage = renderPage;
  renderPage = function productRenderPage() {
    updateDerivedMetrics();
    if (state.page === "tasks") {
      els.dashboard.innerHTML = tasksTemplate();
      const [title, detail] = pageMeta.tasks;
      els.breadcrumbTitle.textContent = title;
      els.breadcrumbDetail.textContent = detail;
      document.title = `Dubskool — ${title}`;
      document.querySelectorAll("[data-page]").forEach((button) => button.classList.toggle("active", button.dataset.page === "tasks"));
    } else {
      baseRenderPage();
    }
    refreshShellCounts();
    document.body.classList.toggle("compact-tables", Boolean(productState.compactTables));
    document.body.classList.toggle("hide-record-ids", !productState.showIds);
    document.body.classList.toggle("light-mode", productState.theme === "light");
  };

  const baseUpdatePageResults = updatePageResults;
  updatePageResults = function productUpdatePageResults() {
    if (state.page !== "tasks") return baseUpdatePageResults();
    const results = document.getElementById("pageResults");
    if (results) results.innerHTML = tasksRows();
    const count = document.getElementById("pageCount");
    if (count) count.textContent = `${filteredTasks().length} visible · ${productState.tasks.length} total`;
  };

  const baseRenderUIC = renderUIC;
  renderUIC = function productRenderUIC() {
    baseRenderUIC();
    enhanceUIC();
  };

  let activeAudio = null;
  togglePlayback = function productTogglePlayback(id) {
    const voice = voiceById(id);
    if (!voice?.sampleUrl) {
      state.playingId = "";
      refreshPlanets();
      showToast("No sample attached", `Edit ${voice?.name || "this voice"} and add a sample URL.`);
      return;
    }
    if (activeAudio && state.playingId === id) {
      activeAudio.pause();
      activeAudio = null;
      state.playingId = "";
      refreshPlanets();
      showToast("Sample paused", voice.name);
      return;
    }
    if (activeAudio) activeAudio.pause();
    activeAudio = new Audio(voice.sampleUrl);
    activeAudio.preload = "metadata";
    activeAudio.addEventListener("ended", () => { state.playingId = ""; activeAudio = null; refreshPlanets(); }, { once: true });
    activeAudio.addEventListener("error", () => { state.playingId = ""; activeAudio = null; refreshPlanets(); showToast("Sample could not play", "Check the URL and its public audio permissions."); }, { once: true });
    state.playingId = id;
    refreshPlanets();
    activeAudio.play().catch(() => { state.playingId = ""; activeAudio = null; refreshPlanets(); showToast("Playback needs attention", "The browser could not open this sample URL."); });
  };

  const baseStartJob = startJob;
  startJob = function productStartJob(title) {
    const job = { id: slugId("job", title), title, detail: "Processing", status: "Running", time: nowLabel() };
    productState.jobs.unshift(job);
    productState.jobs.splice(20);
    baseStartJob(title);
    const watcher = window.setInterval(() => {
      if (state.jobValue >= 100) {
        window.clearInterval(watcher);
        job.detail = "Completed successfully";
        job.status = "Completed";
        job.time = nowLabel();
        recordActivity("completed background job", title, "System", "green");
        persistWorkspace();
      }
    }, 600);
  };

  function handleAction(action, trigger) {
    const handlers = {
      "new-voice": () => openVoiceEditor(),
      "new-artist": () => openArtistEditor(),
      "new-pipeline": () => openPipelineEditor(),
      "new-grow": () => openGrowEditor(),
      "new-task": () => openTaskEditor(),
      "export-roster": () => exportCsv("dubskool-artists.csv", ["artist_id", "artist", "pen_names", "languages", "partner", "voices", "consent", "payout"], artists.map((artist) => [artist.id, artist.name, artist.penNames.join(" | "), artist.languages.join(" | "), artist.partner, artist.voices, artist.consentStatus, artist.payout])),
      "export-voices": () => exportCsv("dubskool-voices.csv", ["voice_id", "voice", "artist", "pen_name", "language", "accent", "provider", "status", "usage_7d", "sample_url"], voices.map((voice) => [voice.id, voice.name, voice.artist, voice.penName, voice.language, voice.accent, voice.provider, voice.status, voice.plays, voice.sampleUrl || ""])),
      "export-activity": () => exportCsv("dubskool-activity.csv", ["time", "actor", "action", "target", "type"], activities.map((item) => [item.time, item.actor, item.action, item.target, item.type])),
      "export-finance": () => exportCsv("dubskool-finance.csv", ["artist_id", "artist", "usage_7d", "payout", "status", "partner"], artists.map((artist) => [artist.id, artist.name, voiceForArtist(artist)?.plays || 0, artist.payout, artist.status, artist.partner])),
      "export-backup": () => { downloadFile(`dubskool-workspace-${new Date().toISOString().slice(0, 10)}.json`, JSON.stringify(workspaceSnapshot(), null, 2), "application/json"); showToast("Workspace backup ready", "The complete browser workspace was downloaded."); },
      "import-workspace": openImport,
      "inbox": openInbox,
      "notifications": openNotifications,
      "approvals": openApprovals,
      "team": openTeam,
      "role-access": openRoleAccess,
      "resources": openResources,
      "ainaa": openAINAA,
      "job-history": openJobHistory,
      "connection-status": openConnectionStatus,
      "saved-views": openSavedViews,
      "create-digest": openDigest,
      "keyboard-shortcuts": openKeyboardShortcuts,
      "columns": openColumnSettings,
      "toggle-ids": () => { productState.showIds = !productState.showIds; persistWorkspace(); renderPage(); showToast(productState.showIds ? "Stable IDs visible" : "Stable IDs hidden", "The preference is saved."); },
      "owner-filter": () => cycleFilter("owner", ["", "Aditi", "Prashant", "Neel", "Unassigned"]),
      "partner-filter": () => cycleFilter("partner", ["", "Aditi", "Prashant", "Neel"]),
      "platform-filter": () => cycleFilter("platform", ["", "ElevenLabs", "Dubskool", "Direct upload"]),
      "finance-exceptions": () => { productState.filters.financeExceptions = !productState.filters.financeExceptions; state.pageQueries.finance = productState.filters.financeExceptions ? "Review" : ""; persistWorkspace(); renderPage(); },
      "toggle-fit-filter": () => { productState.filters.fit = !productState.filters.fit; persistWorkspace(); renderPage(); showToast(productState.filters.fit ? "Fit filter on" : "Fit filter off", productState.filters.fit ? "Showing briefs at 80% or higher." : "Showing every Grow brief."); },
      "toggle-movement-filter": () => { productState.filters.movement = !productState.filters.movement; persistWorkspace(); renderPage(); showToast(productState.filters.movement ? "Movement filter on" : "Movement filter off", productState.filters.movement ? "Showing meaningful movement." : "Showing all market rows."); },
      "stats-range": () => { const ranges = ["Day", "Week", "Month", "Year"]; state.pageTabs.stats = ranges[(ranges.indexOf(state.pageTabs.stats) + 1) % ranges.length]; renderPage(); },
      "voice-queue": () => { const tabs = ["All", "Needs review", "Public ready"]; state.pageTabs.voices = tabs[(tabs.indexOf(state.pageTabs.voices) + 1) % tabs.length]; renderPage(); },
      "grow-outcomes": () => { state.pageQueries.grow = "Completed"; renderPage(); },
      "copy-digest": async () => { const text = document.querySelector(".digest-card")?.innerText || ""; await navigator.clipboard.writeText(text); showToast("Digest copied", "Ready to paste into a message."); },
      "download-digest": () => downloadFile(`dubskool-digest-${new Date().toISOString().slice(0, 10)}.txt`, document.querySelector(".digest-card")?.innerText || ""),
      "theme": () => { productState.theme = productState.theme === "dark" ? "light" : "dark"; persistWorkspace(); renderPage(); showToast(`${productState.theme === "light" ? "Light" : "Dark"} mode`, "Theme preference saved."); },
      "switch-account": () => openRoleAccess(),
      "sign-out": () => openProductModal({ eyebrow: "ACCOUNT", title: "Session & security", copy: "This public static product has no server-authenticated account session.", content: `<div class="product-notice warn"><strong>Sign-out needs authenticated accounts</strong><p>Workspace data currently belongs to this browser. Export a backup, then reset the browser workspace if this is a shared device.</p></div><div class="product-form-actions"><span></span><div><button class="secondary-button" type="button" data-action="export-backup">Export first</button><button class="danger-button" type="button" data-action="reset-workspace">Reset browser workspace</button></div></div>` }),
      "finance-cycle": () => showToast("Current cycle", "July 2026 · closes 02 Aug at 18:00 IST."),
      "reset-workspace": () => openProductModal({ eyebrow: "CONFIRM RESET", title: "Reset this browser workspace?", copy: "This removes every local edit and returns to the starter records.", content: `<div class="product-notice danger"><strong>This cannot be undone without a backup</strong><p>Voices, artists, tasks, approvals, pipeline and Grow edits in this browser will be removed.</p></div><div class="product-form-actions"><span></span><div><button class="secondary-button" type="button" data-close-product>Cancel</button><button class="danger-button" type="button" data-confirm-reset>Reset workspace</button></div></div>` }),
    };
    if (!handlers[action]) return false;
    handlers[action](trigger);
    return true;
  }

  const baseFilteredGrow = filteredGrow;
  filteredGrow = function productFilteredGrow() {
    return baseFilteredGrow().filter((item) => !productState.filters.fit || Number(item.score) >= 80);
  };

  const baseFilteredStatsVoices = filteredStatsVoices;
  filteredStatsVoices = function productFilteredStatsVoices() {
    const rows = baseFilteredStatsVoices();
    return productState.filters.movement ? rows.filter((voice, index) => index < 6) : rows;
  };

  const baseGlobalItems = globalItems;
  globalItems = function productGlobalItems() {
    return [
      ...baseGlobalItems(),
      ...productState.tasks.map((task) => ({ id: task.id, type: "task", group: "Task", name: task.title, detail: `${task.owner} · ${task.due} · ${task.status}` })),
      ...productState.team.map((member) => ({ id: member.id, type: "team", group: `Partner ${member.level}`, name: member.name, detail: `${member.role} · ${member.status}` })),
      ...productState.approvals.filter((approval) => approval.status === "Pending").map((approval) => ({ id: approval.id, type: "approval", group: "Approval", name: approval.title, detail: `${approval.type} · ${approval.owner}` })),
    ];
  };

  document.addEventListener("click", (event) => {
    const actionElement = event.target.closest("[data-action]");
    const action = actionElement?.dataset.action;
    if (action && handleAction(action, actionElement)) {
      event.preventDefault();
      event.stopImmediatePropagation();
      return;
    }
    if (event.target.closest("[data-close-product]")) {
      event.preventDefault(); event.stopImmediatePropagation(); closeProductModal(); return;
    }
    const pipeline = event.target.closest("[data-pipeline]");
    if (pipeline) { event.preventDefault(); event.stopImmediatePropagation(); openPipelineEditor(pipeline.dataset.pipeline); return; }
    const advance = event.target.closest("[data-grow-advance]");
    if (advance) {
      event.preventDefault(); event.stopImmediatePropagation();
      const item = growItems.find((record) => record.id === advance.dataset.growAdvance);
      if (!item) return;
      const stages = ["Research", "Draft", "Ready", "Completed"];
      item.stage = stages[Math.min(stages.length - 1, stages.indexOf(item.stage) + 1)];
      recordActivity("advanced Grow brief", item.name, "Grow", "green", item.voiceId);
      persistWorkspace(); renderPage(); showToast("Grow brief advanced", `${item.name} is now ${item.stage}.`); return;
    }
    const grow = event.target.closest("[data-grow-id]");
    if (grow) { event.preventDefault(); event.stopImmediatePropagation(); openGrowEditor(grow.dataset.growId); return; }
    const editUIC = event.target.closest("[data-edit-uic]");
    if (editUIC && state.uic) {
      event.preventDefault(); event.stopImmediatePropagation();
      if (state.uic.type === "voice") openVoiceEditor(state.uic.id);
      else if (state.uic.type === "artist") openArtistEditor(state.uic.id);
      else if (state.uic.type === "pen_name") openArtistEditor(state.uic.artistId);
      else openTeam();
      return;
    }
    const uicNext = event.target.closest('[data-action="uic-next"]');
    if (uicNext && state.uic) {
      event.preventDefault();
      event.stopImmediatePropagation();
      const context = currentUICContext();
      recordActivity("reviewed record", context.entity.name, state.uic.type === "pen_name" ? "Pen name" : state.uic.type, "green", context.voice?.id || "");
      persistWorkspace();
      closeUIC();
      showToast("Review saved", `${context.entity.name} is current.`);
      return;
    }
    const taskToggle = event.target.closest("[data-task-toggle]");
    if (taskToggle) {
      event.preventDefault(); event.stopImmediatePropagation();
      const task = productState.tasks.find((item) => item.id === taskToggle.dataset.taskToggle);
      if (!task) return;
      task.status = task.status === "Completed" ? "Open" : "Completed";
      recordActivity(task.status === "Completed" ? "completed task" : "reopened task", task.title, "Task", task.status === "Completed" ? "green" : "aqua");
      persistWorkspace(); updatePageResults(); showToast(task.status === "Completed" ? "Task completed" : "Task reopened", task.title); return;
    }
    const taskOpen = event.target.closest("[data-task-open]");
    if (taskOpen) { event.preventDefault(); event.stopImmediatePropagation(); openTask(productState.tasks.find((task) => task.id === taskOpen.dataset.taskOpen)); return; }
    const taskEdit = event.target.closest("[data-task-edit]");
    if (taskEdit) { event.preventDefault(); event.stopImmediatePropagation(); openTaskEditor(taskEdit.dataset.taskEdit); return; }
    const globalResult = event.target.closest("[data-global-type]");
    if (globalResult && ["task", "team", "approval"].includes(globalResult.dataset.globalType)) {
      event.preventDefault(); event.stopImmediatePropagation(); closeSearch();
      if (globalResult.dataset.globalType === "task") openTaskEditor(globalResult.dataset.globalId);
      else if (globalResult.dataset.globalType === "team") openTeam();
      else openApprovals();
      return;
    }
    const messageOpen = event.target.closest("[data-message-open]");
    if (messageOpen) {
      event.preventDefault(); event.stopImmediatePropagation();
      const message = productState.inbox.find((item) => item.id === messageOpen.dataset.messageOpen);
      if (!message) return;
      message.read = true; persistWorkspace(); closeProductModal();
      openTask({ entityType: message.entityType, entityId: message.entityId }); return;
    }
    const removeKey = event.target.closest("[data-remove-key]");
    if (removeKey) {
      event.preventDefault(); event.stopImmediatePropagation();
      state.environmentKeys = state.environmentKeys.filter((key) => key.id !== removeKey.dataset.removeKey);
      persistWorkspace();
      renderEnvironmentKeys();
      showToast("Key metadata removed", "The provider record was removed from this browser.");
      return;
    }
    const accept = event.target.closest("[data-approval-accept]");
    const reject = event.target.closest("[data-approval-reject]");
    if (accept || reject) {
      event.preventDefault(); event.stopImmediatePropagation();
      const id = accept?.dataset.approvalAccept || reject?.dataset.approvalReject;
      const approval = productState.approvals.find((item) => item.id === id);
      if (!approval) return;
      approval.status = accept ? "Approved" : "Rejected";
      if (accept && approval.entityType === "voice") { const voice = voiceById(approval.entityId); if (voice) voice.status = "Public ready"; }
      recordActivity(accept ? "approved" : "rejected", approval.title, approval.type, accept ? "green" : "coral", approval.entityType === "voice" ? approval.entityId : "");
      persistWorkspace(); openApprovals(); showToast(approval.status, approval.title); return;
    }
    const archiveVoice = event.target.closest("[data-archive-voice]");
    if (archiveVoice) { event.preventDefault(); event.stopImmediatePropagation(); const voice = voiceById(archiveVoice.dataset.archiveVoice); if (voice) { voice.status = "Archived"; recordActivity("archived voice", voice.name, "Voice", "coral", voice.id); persistWorkspace(); closeProductModal(); setPage("voices"); } return; }
    const archiveArtist = event.target.closest("[data-archive-artist]");
    if (archiveArtist) { event.preventDefault(); event.stopImmediatePropagation(); const artist = artistById(archiveArtist.dataset.archiveArtist); if (artist) { artist.status = "Archived"; recordActivity("archived artist", artist.name, "Artist", "coral"); persistWorkspace(); closeProductModal(); setPage("artists"); } return; }
    const archivePipeline = event.target.closest("[data-archive-pipeline]");
    if (archivePipeline) { event.preventDefault(); event.stopImmediatePropagation(); const item = pipelineItems.find((record) => record.id === archivePipeline.dataset.archivePipeline); if (item) { item.stage = "Archived"; persistWorkspace(); closeProductModal(); setPage("pipeline"); } return; }
    const archiveGrow = event.target.closest("[data-archive-grow]");
    if (archiveGrow) { event.preventDefault(); event.stopImmediatePropagation(); const item = growItems.find((record) => record.id === archiveGrow.dataset.archiveGrow); if (item) { item.stage = "Archived"; persistWorkspace(); closeProductModal(); setPage("grow"); } return; }
    const deleteTask = event.target.closest("[data-delete-task]");
    if (deleteTask) { event.preventDefault(); event.stopImmediatePropagation(); productState.tasks = productState.tasks.filter((task) => task.id !== deleteTask.dataset.deleteTask); persistWorkspace(); closeProductModal(); setPage("tasks"); return; }
    const savedOpen = event.target.closest("[data-saved-view-open]");
    if (savedOpen) {
      const view = productState.savedViews.find((item) => item.id === savedOpen.dataset.savedViewOpen);
      if (view) { state.pageQueries[view.page] = view.query; state.pageTabs[view.page] = view.tab; closeProductModal(); setPage(view.page); }
      return;
    }
    const savedDelete = event.target.closest("[data-saved-view-delete]");
    if (savedDelete) { productState.savedViews = productState.savedViews.filter((view) => view.id !== savedDelete.dataset.savedViewDelete); persistWorkspace(); openSavedViews(); return; }
    if (event.target.closest("[data-confirm-reset]")) { event.preventDefault(); event.stopImmediatePropagation(); localStorage.removeItem(STORAGE_KEY); window.location.reload(); }
  }, true);

  document.addEventListener("submit", async (event) => {
    const form = event.target;
    const productForms = ["voiceEditorForm", "artistEditorForm", "pipelineEditorForm", "growEditorForm", "taskEditorForm", "teamMemberForm", "workspaceImportForm", "savedViewForm", "ainaaForm"];
    if (!productForms.includes(form.id)) return;
    event.preventDefault();
    event.stopImmediatePropagation();
    if (form.id === "voiceEditorForm") saveVoice(form);
    else if (form.id === "artistEditorForm") saveArtist(form);
    else if (form.id === "pipelineEditorForm") savePipeline(form);
    else if (form.id === "growEditorForm") saveGrow(form);
    else if (form.id === "taskEditorForm") saveTask(form);
    else if (form.id === "teamMemberForm") {
      const data = new FormData(form);
      productState.team.push({ id: slugId("team", data.get("name")), name: String(data.get("name")), email: String(data.get("email")), level: String(data.get("level")), role: String(data.get("role")), status: "Active" });
      persistWorkspace(); openTeam(); showToast("Partner added", `${data.get("name")} can now be assigned work.`);
    } else if (form.id === "workspaceImportForm") {
      const file = new FormData(form).get("workspaceFile");
      try {
        const snapshot = JSON.parse(await file.text());
        if (!applyWorkspace(snapshot)) throw new Error("Unsupported workspace version");
        persistWorkspace(); closeProductModal(); renderPage(); showToast("Workspace imported", `${voices.length} voices and ${artists.length} artists restored.`);
      } catch (error) {
        showToast("Import failed", "Choose a valid Dubskool workspace v2 JSON backup.");
      }
    } else if (form.id === "savedViewForm") {
      const name = String(new FormData(form).get("name") || "").trim();
      productState.savedViews.push({ id: slugId("view", name), name, page: state.page, query: state.pageQueries[state.page] || "", tab: state.pageTabs[state.page] || "All" });
      persistWorkspace(); openSavedViews(); showToast("View saved", name);
    } else if (form.id === "ainaaForm") {
      const input = form.elements.question;
      const question = input.value.trim();
      const thread = document.getElementById("ainaaThread");
      thread.insertAdjacentHTML("beforeend", `<article class="mine"><span aria-hidden="true"><i></i></span><p>${esc(question)}</p></article><article><span>✦</span><p>${esc(answerAINAA(question))}</p></article>`);
      input.value = "";
      thread.scrollTop = thread.scrollHeight;
    }
  }, true);

  document.addEventListener("submit", (event) => {
    if (event.target.id === "environmentKeyForm") window.setTimeout(() => persistWorkspace("Environment-key metadata saved"), 0);
  });

  const baseSaveHumanOpinion = saveHumanOpinion;
  saveHumanOpinion = function productSaveHumanOpinion() {
    const voiceId = state.uic?.id;
    baseSaveHumanOpinion();
    window.setTimeout(() => {
      const voice = voiceById(voiceId);
      if (voice) recordActivity("saved human opinion", voice.name, "Voice", "green", voice.id);
      persistWorkspace();
    }, 760);
  };

  let shortcutPrefix = "";
  document.addEventListener("keydown", (event) => {
    if (event.target.matches("input, textarea, select")) return;
    const key = event.key.toLowerCase();
    if (shortcutPrefix === "g") {
      shortcutPrefix = "";
      if (key === "t") setPage("tasks");
      else if (key === "v") setPage("voices");
      else if (key === "a") setPage("artists");
      return;
    }
    if (key === "g") { shortcutPrefix = "g"; window.setTimeout(() => { shortcutPrefix = ""; }, 900); }
    if (key === "n") {
      if (state.page === "voices") openVoiceEditor();
      else if (state.page === "artists") openArtistEditor();
      else if (state.page === "pipeline") openPipelineEditor();
      else if (state.page === "grow") openGrowEditor();
      else if (state.page === "tasks") openTaskEditor();
    }
  });

  window.addEventListener("online", () => { const label = document.querySelector(".connection-label"); if (label) label.textContent = "Saved locally"; });
  window.addEventListener("offline", () => { const label = document.querySelector(".connection-label"); if (label) label.textContent = "Offline · saved"; showToast("Working offline", "Changes continue to save in this browser."); });
  window.addEventListener("storage", (event) => { if (event.key === STORAGE_KEY && event.newValue) { applyWorkspace(JSON.parse(event.newValue)); renderPage(); showToast("Workspace updated", "Changes from another tab were loaded."); } });

  const restored = loadWorkspace();
  productState.theme = productState.theme || "dark";
  if (window.location.hash === "#tasks") state.page = "tasks";
  updateDerivedMetrics();
  refreshShellCounts();
  renderPage();
  if (!restored) persistWorkspace("Starter workspace saved");
})();
