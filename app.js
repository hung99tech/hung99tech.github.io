
const FIREBASE_CONFIG = {
  databaseURL: "https://predatore-default-rtdb.asia-southeast1.firebasedatabase.app",
  apiKey: "AIzaSyCGp9gnvNM1WhZFYEDHU851McNANFMFUAo",
  adminEmail: "admin@predatore.com",
  // Khuyến nghị: dán User UID của admin@predatore.com (copy từ Firebase Console → Authentication → Users)
  adminUid: "WRUisR8z4LZRHhkrBtfM0wOuHqr1",
  // Đuôi email nội bộ dùng để ánh xạ username thành viên sang Firebase Email/Password Auth
  memberEmailDomain: "members.predatore.app"
};

const APP_VERSION = "2.4.0";
const PAGE_LOADED_AT = Date.now();

const STORAGE = {
  SCRIPTS: "pedatore_scripts_v1",
  SESSION: "pedatore_session_v1",
  FB_AUTH: "pedatore_fb_auth_v1",
  FAVS: "pedatore_favs_v1",
  COMMENTS: "pedatore_comments_v1",
  SETTINGS: "pedatore_settings_v1",
  QUEUE: "pedatore_queue_v1",
  DEVICE_ID: "pedatore_device_id_v1",
  RELOAD_TOKEN: "pedatore_reload_token_v1",
  LAST_KICK_ID: "pedatore_last_kick_id_v1",
  WELCOME_SEEN: "pedatore_welcome_seen_v1",
  ADMIN_CHAT_READ: "pedatore_admin_chat_read_v1",
  CLIENT_CHAT_SEEN: "pedatore_client_chat_seen_v1",
  FX_PREFS: "pedatore_fx_prefs_v1",
  THEME: "pedatore_theme_v1"
};

const DEFAULT_PIPED = [
  "https://pipedapi.kavin.rocks",
  "https://api.piped.private.coffee",
  "https://pipedapi.adminforge.de",
  "https://pipedapi.ducks.party",
  "https://pipedapi.r4fo.com",
  "https://pipedapi.leptons.xyz",
  "https://pipedapi.tokhmi.xyz"
];

const DEFAULT_INVIDIOUS = [
  "https://inv.nadeko.net",
  "https://invidious.nerdvpn.de",
  "https://inv.perditum.com",
  "https://invidious.f5.si",
  "https://yewtu.be",
  "https://invidious.privacyredirect.com"
];

const DEFAULT_SETTINGS = {
  logoPath: "logo.jpg",
  subtitle: "Tìm kiếm nhanh các script Roblox tiện ích, xem mã nguồn Luau rõ ràng và copy 1 chạm vào clipboard.",
  announcement: "",
  introEnabled: true,
  collabEnabled: true,
  autoFill: true,
  defaultSeason: "auto",
  ytApiKey: "",
  pipedInstances: [...DEFAULT_PIPED],
  invidiousInstances: [...DEFAULT_INVIDIOUS]
};

// Dữ liệu dự phòng (dùng khi mở file:// trực tiếp không chạy được fetch scripts.json)
const FALLBACK_SCRIPTS = [
  {
    id: "fps-ping-hud",
    title: "FPS & Ping Overlay HUD",
    game: "Universal",
    version: "v1.4",
    status: "Hoạt động",
    author: "admin",
    createdAt: "2026-12-20",
    views: 184,
    copies: 96,
    tags: ["Universal", "GUI", "FPS", "Keyless"],
    description: "Bảng hiển thị FPS và Ping thời gian thực gọn nhẹ ở góc màn hình, hỗ trợ kéo thả vị trí và đổi màu theo độ mượt.",
    notes: "Đặt vào StarterPlayerScripts (LocalScript) hoặc thử nghiệm trong Roblox Studio.",
    code: `-- PedatorE Hub | FPS & Ping Overlay HUD (Luau)\nlocal Players = game:GetService("Players")\nlocal RunService = game:GetService("RunService")\nlocal Stats = game:GetService("Stats")\n\nlocal playerGui = Players.LocalPlayer:WaitForChild("PlayerGui")\nlocal old = playerGui:FindFirstChild("PedatorE_HUD")\nif old then old:Destroy() end\n\nlocal gui = Instance.new("ScreenGui", playerGui)\ngui.Name = "PedatorE_HUD"\ngui.ResetOnSpawn = false\n\nlocal frame = Instance.new("Frame", gui)\nframe.Size = UDim2.fromOffset(180, 54)\nframe.Position = UDim2.fromOffset(16, 16)\nframe.BackgroundColor3 = Color3.fromRGB(15, 18, 30)\nframe.Active = true\nframe.Draggable = true\nInstance.new("UICorner", frame).CornerRadius = UDim.new(0, 12)\n\nlocal label = Instance.new("TextLabel", frame)\nlabel.Size = UDim2.new(1, -16, 1, -8)\nlabel.Position = UDim2.fromOffset(8, 4)\nlabel.BackgroundTransparency = 1\nlabel.Font = Enum.Font.GothamBold\nlabel.TextSize = 14\nlabel.RichText = true\nlabel.TextColor3 = Color3.fromRGB(235, 240, 255)\n\nlocal frames, elapsed = 0, 0\nRunService.RenderStepped:Connect(function(dt)\n\tframes += 1; elapsed += dt\n\tif elapsed >= 0.5 then\n\t\tlocal fps = math.floor(frames / elapsed + 0.5)\n\t\tframes, elapsed = 0, 0\n\t\tlocal ping = 0\n\t\tpcall(function() ping = math.floor(Stats.Network.ServerStatsItem["Data Ping"]:GetValue()) end)\n\t\tlabel.Text = string.format("<font color='#a29bfe'>PedatorE</font>\\nFPS: %d | Ping: %dms", fps, ping)\n\tend\nend)`
  },
  {
    id: "smooth-camera-fov",
    title: "Smooth Camera FOV & Zoom",
    game: "Universal",
    version: "v1.2",
    status: "Hoạt động",
    author: "admin",
    createdAt: "2026-12-18",
    views: 142,
    copies: 71,
    tags: ["Universal", "Camera", "Tween"],
    description: "Chỉnh góc nhìn Camera (FOV) mượt mà bằng TweenService với phím tắt [, ], \\.",
    notes: "Phím ] tăng FOV, phím [ giảm FOV, phím \\ đặt lại 70.",
    code: `-- PedatorE Hub | Smooth Camera FOV\nlocal UIS = game:GetService("UserInputService")\nlocal TS = game:GetService("TweenService")\nlocal cam = workspace.CurrentCamera\nlocal target = cam.FieldOfView\n\nlocal function setFov(v)\n\ttarget = math.clamp(v, 40, 110)\n\tTS:Create(cam, TweenInfo.new(0.25), { FieldOfView = target }):Play()\nend\n\nUIS.InputBegan:Connect(function(i, gp)\n\tif gp then return end\n\tif i.KeyCode == Enum.KeyCode.RightBracket then setFov(target + 10)\n\telseif i.KeyCode == Enum.KeyCode.LeftBracket then setFov(target - 10)\n\telseif i.KeyCode == Enum.KeyCode.BackSlash then setFov(70) end\nend)`
  },
  {
    id: "sunset-shader-preset",
    title: "Evening Vibe Lighting Preset",
    game: "UI & Visuals",
    version: "v2.0",
    status: "Cập nhật mới",
    author: "admin",
    createdAt: "2026-12-23",
    views: 229,
    copies: 134,
    tags: ["Visuals", "Shader", "Lighting"],
    description: "Bộ ánh sáng hoàng hôn dịu mắt bằng Atmosphere, Bloom và ColorCorrection.",
    notes: "Không gây lag FPS, chạy tốt trong Roblox Studio.",
    code: `-- PedatorE Hub | Evening Vibe Lighting\nlocal L = game:GetService("Lighting")\nL.ClockTime = 17.6\nL.Brightness = 2.2\nL.Ambient = Color3.fromRGB(70, 62, 102)\nL.OutdoorAmbient = Color3.fromRGB(130, 108, 160)\n\nlocal function ensure(cls, name)\n\tlocal o = L:FindFirstChild(name) or Instance.new(cls, L)\n\to.Name = name\n\treturn o\nend\nlocal atmo = ensure("Atmosphere", "PedatorE_Atmo")\natmo.Density = 0.28; atmo.Haze = 1.4\nlocal bloom = ensure("BloomEffect", "PedatorE_Bloom")\nbloom.Intensity = 0.35; bloom.Size = 24`
  },
  {
    id: "day-night-cycle",
    title: "Day / Night Cycle Controller",
    game: "Tiện ích Studio",
    version: "v1.1",
    status: "Hoạt động",
    author: "admin",
    createdAt: "2026-12-15",
    views: 115,
    copies: 58,
    tags: ["Studio", "Server", "Cycle"],
    description: "Chu kỳ ngày & đêm mượt mà cho game Roblox Studio, dễ chỉnh tốc độ.",
    notes: "Đặt vào ServerScriptService.",
    code: `-- PedatorE Hub | Day/Night Cycle\nlocal L = game:GetService("Lighting")\nlocal RunService = game:GetService("RunService")\nlocal HOURS_PER_MIN = 2\nRunService.Heartbeat:Connect(function(dt)\n\tL.ClockTime = (L.ClockTime + (HOURS_PER_MIN / 60) * dt) % 24\nend)`
  },
  {
    id: "afk-timer-banner",
    title: "Idle / AFK Timer Notification",
    game: "Universal",
    version: "v1.0",
    status: "Demo",
    author: "admin",
    createdAt: "2026-12-12",
    views: 98,
    copies: 42,
    tags: ["Universal", "AFK", "Luau"],
    description: "Theo dõi thời gian người chơi không thao tác và gửi thông báo nhắc AFK.",
    notes: "Thích hợp làm tính năng cảnh báo nghỉ tay trong game.",
    code: `-- PedatorE Hub | AFK Reminder\nlocal UIS = game:GetService("UserInputService")\nlocal SG = game:GetService("StarterGui")\nlocal last, shown = os.clock(), false\nlocal function reset() last = os.clock(); shown = false end\nUIS.InputBegan:Connect(reset)\ntask.spawn(function()\n\twhile task.wait(5) do\n\t\tif os.clock() - last >= 120 and not shown then\n\t\t\tshown = true\n\t\t\tpcall(function() SG:SetCore("SendNotification", { Title = "PedatorE", Text = "Bạn đã AFK 2 phút!", Duration = 5 }) end)\n\t\tend\n\tend\nend)`
  },
  {
    id: "command-bar-ui-template",
    title: "Minimal Dark UI Panel Template",
    game: "UI & Visuals",
    version: "v1.3",
    status: "Hoạt động",
    author: "admin",
    createdAt: "2026-12-22",
    views: 167,
    copies: 89,
    tags: ["UI", "Template", "DarkMode"],
    description: "Khung GUI Dark Mode kéo thả, nhấn RightShift để ẩn/hiện.",
    notes: "Boilerplate sạch cho người học Luau UI.",
    code: `-- PedatorE Hub | Dark UI Template (RightShift để ẩn/hiện)\nlocal Players = game:GetService("Players")\nlocal UIS = game:GetService("UserInputService")\nlocal gui = Instance.new("ScreenGui", Players.LocalPlayer:WaitForChild("PlayerGui"))\ngui.ResetOnSpawn = false\nlocal panel = Instance.new("Frame", gui)\npanel.Size = UDim2.fromOffset(300, 170)\npanel.Position = UDim2.new(0.5, -150, 0.5, -85)\npanel.BackgroundColor3 = Color3.fromRGB(16, 19, 32)\npanel.Active = true; panel.Draggable = true\nInstance.new("UICorner", panel).CornerRadius = UDim.new(0, 14)\nUIS.InputBegan:Connect(function(i, gp)\n\tif not gp and i.KeyCode == Enum.KeyCode.RightShift then panel.Visible = not panel.Visible end\nend)`
  }
];

/* ===== STATE ===== */
let scripts = [];
let users = [];
let session = null;
let favs = [];
let comments = {};
let settings = { ...DEFAULT_SETTINGS };

let currentView = "home"; // home | fav | admin
let activeCategory = "Tất cả";
let activeScriptId = null;

// Firebase sync state
let fbAuth = null;                  // { idToken, refreshToken, expiresAt, email, localId }
let fbRemoteScriptsState = "idle";  // idle | loaded | empty | error
let fbHasEverSyncedScripts = false; // true khi Firebase đã từng có dữ liệu hoặc admin đã lưu/xóa
let fbScriptsES = null;
let fbCommentsES = null;
let fbPollTimer = null;
let fbCommentsMap = {};             // { [scriptId]: { [pushKey]: commentObj } }
let fbUsersMap = {};                // { [uid]: memberProfileObj }
let fbRemoteUsersState = "idle";    // idle | loaded | empty | denied | error
let fbUsersES = null;
let fbUsersPollTimer = null;
let fbMemberCheckPromise = null;
let fbMemberES = null;
let fbMemberPollTimer = null;
let banSequenceActive = false;
let banCountdownTimer = null;
let banIntroTimers = [];

// Live Presence, Device Kick, 1-on-1 Chat, Force Ctrl+F5 & Admin Welcome Notice state
let myDeviceId = "";
let presenceJoinedAt = Date.now();
let presencePingTimer = null;
let presenceMap = {};
let presenceES = null;
let presencePollTimer = null;
let presenceUiTickTimer = null;
let presenceRemoteState = "idle"; // idle | loaded | denied | error

let adminCommandsMap = {};
let adminCommandsES = null;
let adminCommandsPollTimer = null;

let adminChatsMap = {};
let adminChatsES = null;
let adminChatsPollTimer = null;
let adminChatReadMap = {};
let adminChatsInitialized = false;
let activeAdminChatDeviceId = null;
let pendingKickDeviceId = null;

let clientCommandsES = null;
let clientCommandsPollTimer = null;
let clientChatES = null;
let clientChatPollTimer = null;
let clientChatMessages = [];
let clientChatOpen = false;
let clientChatLastSeenMs = 0;
let clientChatInitialized = false;

let kickOverlayActive = false;
let kickCountdownTimer = null;
let activeKickObj = null;

let forceReloadTriggered = false;
let forceReloadCountdownTimer = null;

let systemES = null;
let systemWelcomeNotice = null;
let systemAnnouncement = null;
let systemForceReload = null;
let welcomeNoticeCallback = null;
let lastLiveNoticeShownAt = 0;
let introReplayMode = false;

// Music player & Mix state
let lastSearchResults = [];
let queue = [];
let queueIndex = -1;
let mixSeedTitle = "";
let mixLoading = false;
let shuffleOn = false;
let repeatOn = false;
let videoVisible = false;
let ytPlayer = null;
let ytPlayerReady = false;
let ytPendingVideoId = null;
let ytApiLoading = false;
let activePlayMode = "none"; // none | audio | iframe
let wantsPlaying = false;
let endedHandledForSeq = -1;
let ytProgressTimer = null;
const audioStreamCache = new Map(); // videoId -> { audioUrl, related, ts }

// Network resilience: cache + cooldown + round-robin + abort sequence
const searchCache = new Map();       // queryLower -> { ts, items, sourceLabel }
const instanceCooldown = new Map();  // baseUrl -> expireTimestamp
let rrCursor = 0;
let searchSeq = 0;
let mixSeq = 0;
let playSeq = 0;

/* ===== HELPERS ===== */
const $ = (id) => document.getElementById(id);

function esc(str) {
  return String(str ?? "").replace(/[&<>"']/g, (m) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  }[m]));
}

function safeUrl(url, fallback = "logo.jpg") {
  if (!url) return fallback;
  const trimmed = String(url).trim();
  if (/^(https?:\/\/|logo\.jpg$|\.\/|assets\/)/i.test(trimmed)) return trimmed;
  return fallback;
}

function toast(msg) {
  const box = $("toastContainer");
  const el = document.createElement("div");
  el.className = "toast";
  el.textContent = msg;
  box.appendChild(el);
  setTimeout(() => el.remove(), 2900);
}

function readLS(key, def) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : def;
  } catch { return def; }
}

function writeLS(key, val) {
  try { localStorage.setItem(key, JSON.stringify(val)); } catch {}
}

function fmtTime(sec) {
  if (!sec || !Number.isFinite(sec) || sec < 0) return "0:00";
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${m}:${String(s).padStart(2, "0")}`;
}

function todayStr() {
  return new Date().toISOString().slice(0, 10);
}

function mergeUniqueUrls(saved, defaults) {
  const out = [];
  [...(Array.isArray(saved) ? saved : []), ...defaults].forEach((u) => {
    const clean = String(u || "").trim().replace(/\/+$/, "");
    if (clean && !out.includes(clean)) out.push(clean);
  });
  return out;
}

/* ===== FIREBASE HELPERS (REST API + SSE REAL-TIME, ZERO SDK) ===== */
const FB_DB = FIREBASE_CONFIG.databaseURL.replace(/\/+$/, "");

function fbSafeKey(id) {
  return String(id || "").trim().replace(/[.#$\[\]\/]/g, "-") || `script-${Date.now().toString(36)}`;
}

function slugifyScriptId(title) {
  const base = String(title || "script")
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/đ/g, "d")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 48);
  return `${base || "script"}-${Date.now().toString(36)}`;
}

function normalizeScriptObj(raw, fallbackId) {
  if (!raw || typeof raw !== "object") return null;
  const id = fbSafeKey(raw.id || fallbackId);
  let tags = [];
  if (Array.isArray(raw.tags)) tags = raw.tags.map((x) => String(x).trim()).filter(Boolean);
  else if (typeof raw.tags === "string") tags = raw.tags.split(",").map((x) => x.trim()).filter(Boolean);
  return {
    id,
    title: String(raw.title || "Untitled Script"),
    game: String(raw.game || "Universal"),
    version: String(raw.version || "v1.0"),
    status: String(raw.status || "Hoạt động"),
    author: String(raw.author || "admin"),
    createdAt: String(raw.createdAt || todayStr()),
    createdAtMs: Number(raw.createdAtMs) || 0,
    updatedAtMs: Number(raw.updatedAtMs) || 0,
    views: Number(raw.views) || 0,
    copies: Number(raw.copies) || 0,
    tags,
    description: String(raw.description || ""),
    notes: String(raw.notes || ""),
    highlight: String(raw.highlight || "auto"),
    code: String(raw.code || "")
  };
}

function getScriptHeatScore(s) {
  const boostMap = { top: 400, hot: 300, trending: 250, vip: 220, featured: 200, new: 100 };
  const boost = boostMap[String(s?.highlight || "auto")] || 0;
  return (Number(s?.copies) || 0) * 3 + (Number(s?.views) || 0) + boost;
}

function sortScriptsList(list, sortMode = "newest") {
  const arr = [...list];
  if (sortMode === "trending") arr.sort((a, b) => getScriptHeatScore(b) - getScriptHeatScore(a));
  else if (sortMode === "views") arr.sort((a, b) => (Number(b.views) || 0) - (Number(a.views) || 0));
  else if (sortMode === "copies") arr.sort((a, b) => (Number(b.copies) || 0) - (Number(a.copies) || 0));
  else if (sortMode === "name") arr.sort((a, b) => String(a.title || "").localeCompare(String(b.title || ""), "vi"));
  else {
    arr.sort((a, b) => {
      const msDiff = (Number(b.createdAtMs) || 0) - (Number(a.createdAtMs) || 0);
      if (msDiff !== 0) return msDiff;
      const dateDiff = String(b.createdAt || "").localeCompare(String(a.createdAt || ""));
      if (dateDiff !== 0) return dateDiff;
      return String(b.id || "").localeCompare(String(a.id || ""));
    });
  }
  return arr;
}

function normalizeFirebaseScripts(data) {
  if (!data) return [];
  const out = [];
  if (Array.isArray(data)) {
    data.forEach((item, idx) => {
      const norm = normalizeScriptObj(item, item?.id || `script-${idx}`);
      if (norm) out.push(norm);
    });
  } else if (typeof data === "object") {
    Object.entries(data).forEach(([key, item]) => {
      const norm = normalizeScriptObj(item, key);
      if (norm) out.push(norm);
    });
  }
  return sortScriptsList(out, "newest");
}

function scriptsArrayToMap(list) {
  const map = {};
  (list || []).forEach((s, idx) => {
    const norm = normalizeScriptObj(s, `script-${idx}`);
    if (norm) map[fbSafeKey(norm.id)] = norm;
  });
  return map;
}

function normalizeCommentsForScript(raw) {
  const bucket = {};
  if (!raw) return bucket;
  if (Array.isArray(raw)) {
    raw.forEach((c, idx) => {
      if (c && typeof c === "object" && c.text) {
        bucket[`idx_${idx}`] = {
          id: `idx_${idx}`,
          uid: String(c.uid || ""),
          user: String(c.user || "member"),
          date: String(c.date || ""),
          createdAtMs: Number(c.createdAtMs) || idx,
          text: String(c.text)
        };
      }
    });
  } else if (typeof raw === "object") {
    Object.entries(raw).forEach(([k, c]) => {
      if (c && typeof c === "object" && c.text) {
        bucket[k] = {
          id: c.id || k,
          uid: String(c.uid || ""),
          user: String(c.user || "member"),
          date: String(c.date || ""),
          createdAtMs: Number(c.createdAtMs) || 0,
          text: String(c.text)
        };
      }
    });
  }
  return bucket;
}

function syncCommentsArrayFromMap(scriptId) {
  if (scriptId) {
    const bucket = fbCommentsMap[scriptId] || {};
    comments[scriptId] = Object.values(bucket).sort((a, b) => (a.createdAtMs || 0) - (b.createdAtMs || 0));
  } else {
    const next = {};
    Object.entries(fbCommentsMap).forEach(([sid, bucket]) => {
      next[sid] = Object.values(bucket || {}).sort((a, b) => (a.createdAtMs || 0) - (b.createdAtMs || 0));
    });
    comments = next;
  }
  writeLS(STORAGE.COMMENTS, comments);
}

function isRootAdminAuth(auth = fbAuth) {
  if (!auth || !auth.idToken) return false;
  const configuredUid = String(FIREBASE_CONFIG.adminUid || "").trim();
  if (configuredUid && !configuredUid.startsWith("THAY_BANG")) {
    return String(auth.localId || "") === configuredUid;
  }
  return String(auth.email || "").toLowerCase() === String(FIREBASE_CONFIG.adminEmail || "").toLowerCase();
}

function isRootAdminProfile(u) {
  if (!u) return false;
  const configuredUid = String(FIREBASE_CONFIG.adminUid || "").trim();
  if (configuredUid && !configuredUid.startsWith("THAY_BANG") && String(u.uid || "") === configuredUid) return true;
  return String(u.username || "").toLowerCase() === "admin" && u.role === "admin";
}

function usernameToMemberEmail(username) {
  return `${String(username || "").trim().toLowerCase()}@${FIREBASE_CONFIG.memberEmailDomain}`;
}

function normalizeMemberObj(raw, fallbackUid) {
  if (!raw || typeof raw !== "object") return null;
  const uid = String(raw.uid || fallbackUid || "").trim();
  if (!uid) return null;
  const username = String(raw.username || "member").trim();
  return {
    uid,
    username,
    usernameLower: String(raw.usernameLower || username).toLowerCase(),
    role: raw.role === "admin" ? "admin" : "member",
    banned: Boolean(raw.banned),
    createdAt: String(raw.createdAt || ""),
    createdAtMs: Number(raw.createdAtMs) || 0,
    updatedAtMs: Number(raw.updatedAtMs) || 0
  };
}

function syncUsersArrayFromMap() {
  const list = [];
  Object.entries(fbUsersMap || {}).forEach(([uid, val]) => {
    const norm = normalizeMemberObj(val, uid);
    if (norm) list.push(norm);
  });
  list.sort((a, b) => {
    const msDiff = (Number(b.createdAtMs) || 0) - (Number(a.createdAtMs) || 0);
    if (msDiff !== 0) return msDiff;
    const dDiff = String(b.createdAt || "").localeCompare(String(a.createdAt || ""));
    if (dDiff !== 0) return dDiff;
    return String(a.username || "").localeCompare(String(b.username || ""), "vi");
  });
  users = list;
}

function getMemberRowsOnly() {
  return (users || []).filter((u) => !isRootAdminProfile(u));
}

function getDisplayUserCount() {
  if (fbRemoteUsersState === "loaded" || fbRemoteUsersState === "empty") {
    return String(1 + getMemberRowsOnly().length);
  }
  return "—";
}

function renderUserCounts() {
  const countText = getDisplayUserCount();
  const statEl = $("statUsers");
  if (statEl) statEl.textContent = countText;
  const ovEl = $("ovUsers");
  if (ovEl && currentView === "admin") ovEl.textContent = countText;
}

function clearLocalAuthState() {
  fbAuth = null;
  session = null;
  writeLS(STORAGE.FB_AUTH, null);
  writeLS(STORAGE.SESSION, null);
  stopUsersRealtime();
  stopMemberBanWatcher();
  stopAdminLiveFeatures();
  fbUsersMap = {};
  users = [];
  fbRemoteUsersState = "idle";
}

/* ===== REAL-TIME BAN WATCHER & INTRO BỊ CẤM (15s AUTO-KICK) ===== */
function stopMemberBanWatcher() {
  if (fbMemberPollTimer) {
    clearInterval(fbMemberPollTimer);
    fbMemberPollTimer = null;
  }
  if (fbMemberES) {
    try { fbMemberES.close(); } catch {}
    fbMemberES = null;
  }
}

function startMemberBanPolling() {
  if (fbMemberPollTimer || !session || !fbAuth || isRootAdminAuth(fbAuth)) return;
  fbMemberPollTimer = setInterval(() => {
    if (!session || !fbAuth || isRootAdminAuth(fbAuth) || banSequenceActive) return;
    verifyCurrentMemberSession();
  }, 6000);
}

async function startMemberBanWatcher() {
  stopMemberBanWatcher();
  if (!session || !fbAuth || isRootAdminAuth(fbAuth) || !fbAuth.localId) return;

  startMemberBanPolling();

  if (typeof window.EventSource !== "function") return;
  const token = await getValidFbToken(false);
  if (!token || !fbAuth || !fbAuth.localId) return;

  try {
    const uid = encodeURIComponent(fbAuth.localId);
    fbMemberES = createFbStream(`${FB_DB}/users/${uid}.json?auth=${encodeURIComponent(token)}`);

    const handleMemberProfileUpdate = (rawEventData) => {
      if (banSequenceActive || !session || isRootAdminAuth(fbAuth)) return;
      try {
        const payload = JSON.parse(rawEventData);
        const path = String(payload?.path || "/");
        const data = payload?.data;

        if (path === "/" && data === null) {
          triggerBanSequence(session.username, "Tài khoản của bạn đã bị quản trị viên thu hồi quyền truy cập.");
          return;
        }
        if (path === "/" && data && typeof data === "object" && data.banned === true) {
          triggerBanSequence(data.username || session.username);
          return;
        }
        if (path === "/banned" && data === true) {
          triggerBanSequence(session.username);
        }
      } catch {}
    };

    fbMemberES.addEventListener("put", (e) => handleMemberProfileUpdate(e.data));
    fbMemberES.addEventListener("patch", (e) => handleMemberProfileUpdate(e.data));
    fbMemberES.onerror = () => {
      if (fbMemberES) {
        try { fbMemberES.close(); } catch {}
        fbMemberES = null;
      }
      startMemberBanPolling();
    };
  } catch {
    startMemberBanPolling();
  }
}

function playBanAlertSound() {
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const tones = [
      { freq: 185, start: 0, dur: 0.22, type: "sawtooth", vol: 0.08 },
      { freq: 138, start: 0.24, dur: 0.28, type: "sawtooth", vol: 0.09 },
      { freq: 92, start: 0.65, dur: 0.5, type: "triangle", vol: 0.13 }
    ];
    tones.forEach((n) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = n.type;
      osc.frequency.setValueAtTime(n.freq, ctx.currentTime + n.start);
      gain.gain.setValueAtTime(0.001, ctx.currentTime + n.start);
      gain.gain.exponentialRampToValueAtTime(n.vol, ctx.currentTime + n.start + 0.03);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + n.start + n.dur);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(ctx.currentTime + n.start);
      osc.stop(ctx.currentTime + n.start + n.dur + 0.02);
    });
  } catch {}
}

function clearBanTimers() {
  banIntroTimers.forEach(clearTimeout);
  banIntroTimers = [];
  if (banCountdownTimer) {
    clearInterval(banCountdownTimer);
    banCountdownTimer = null;
  }
}

function finishBanRedirect() {
  clearBanTimers();
  const overlay = $("banOverlay");
  if (overlay) {
    overlay.classList.add("fade-out");
    setTimeout(() => {
      overlay.classList.add("hidden");
      overlay.classList.remove("fade-out", "ban-shake");
      banSequenceActive = false;
      goHome();
      openAuthModal("login");
      showAuthError("Tài khoản của bạn đã bị cấm! Vui lòng đăng nhập bằng tài khoản khác.");
    }, 380);
  } else {
    banSequenceActive = false;
    goHome();
    openAuthModal("login");
  }
}

function triggerBanSequence(bannedUsername = "", customDesc = "") {
  if (banSequenceActive) return;
  banSequenceActive = true;
  clearBanTimers();
  clearIntroTimers();

  wantsPlaying = false;
  stopCurrentPlayback(true);
  clearLocalAuthState();
  updateAuthUI();
  renderUserCounts();
  updateFbSyncBar();

  ["introOverlay", "musicPromptModal", "collabOverlay", "scriptModal", "authModal"].forEach((id) => {
    const el = $(id);
    if (el) el.classList.add("hidden");
  });

  const overlay = $("banOverlay");
  const introStage = $("banIntroStage");
  const shock = $("banShockwave");
  const stamp = $("banStamp");
  const dialog = $("banDialog");
  const descEl = $("banDialogDesc");
  const countEl = $("banCountdownNum");
  const barEl = $("banProgressFill");

  if (!overlay || !introStage || !dialog) {
    banSequenceActive = false;
    goHome();
    openAuthModal("login");
    showAuthError("Bạn đã bị cấm!");
    return;
  }

  const cleanUser = String(bannedUsername || "").trim();
  if (descEl) {
    descEl.innerHTML = customDesc
      ? esc(customDesc)
      : (cleanUser
        ? `Tài khoản <strong>@${esc(cleanUser)}</strong> đã bị quản trị viên khóa quyền truy cập trên hệ thống PedatorE.`
        : "Tài khoản của bạn đã bị quản trị viên khóa quyền truy cập trên hệ thống PedatorE.");
  }

  overlay.classList.remove("hidden", "fade-out", "ban-shake");
  introStage.classList.remove("hidden", "hide-out");
  shock.classList.remove("boom");
  stamp.classList.remove("slam");
  dialog.classList.add("hidden");
  if (countEl) countEl.textContent = "15";
  if (barEl) {
    barEl.style.transition = "none";
    barEl.style.width = "100%";
  }
  void overlay.offsetWidth;

  playBanAlertSound();

  banIntroTimers.push(setTimeout(() => {
    shock.classList.add("boom");
  }, 180));

  banIntroTimers.push(setTimeout(() => {
    stamp.classList.add("slam");
    overlay.classList.add("ban-shake");
  }, 720));

  banIntroTimers.push(setTimeout(() => {
    introStage.classList.add("hide-out");
  }, 2050));

  banIntroTimers.push(setTimeout(() => {
    introStage.classList.add("hidden");
    dialog.classList.remove("hidden");

    let remain = 15;
    if (countEl) countEl.textContent = String(remain);
    if (barEl) {
      barEl.style.transition = "width 1s linear";
      requestAnimationFrame(() => {
        barEl.style.width = `${Math.round(((remain - 1) / 15) * 100)}%`;
      });
    }

    banCountdownTimer = setInterval(() => {
      remain -= 1;
      if (countEl) countEl.textContent = String(Math.max(0, remain));
      if (barEl) {
        barEl.style.width = `${Math.max(0, Math.round(((remain - 1) / 15) * 100))}%`;
      }
      if (remain <= 0) {
        finishBanRedirect();
      }
    }, 1000);
  }, 2450));
}

function translateFbAuthError(code, context = "login") {
  const raw = String(code || "").toUpperCase();
  const baseCode = raw.split(" ")[0].replace(/:$/, "");
  switch (baseCode) {
    case "INVALID_LOGIN_CREDENTIALS":
    case "INVALID_PASSWORD":
    case "EMAIL_NOT_FOUND":
      return context === "admin"
        ? `Sai mật khẩu hoặc chưa tạo tài khoản ${FIREBASE_CONFIG.adminEmail} trong Database.`
        : "Sai tên đăng nhập hoặc mật khẩu.";
    case "EMAIL_EXISTS":
      return "Tên đăng nhập (hoặc email) này đã được đăng ký.";
    case "WEAK_PASSWORD":
      return "Mật khẩu quá yếu — Yêu cầu tối thiểu 6 ký tự.";
    case "INVALID_EMAIL":
      return "Tên đăng nhập hoặc email không hợp lệ.";
    case "TOO_MANY_ATTEMPTS_TRY_LATER":
      return "Thử quá nhiều lần, vui lòng đợi vài phút rồi thử lại.";
    case "USER_DISABLED":
      return "Tài khoản này đã bị vô hiệu hóa trên Database.";
    case "OPERATION_NOT_ALLOWED":
      return "Chưa bật phương thức Email/Password trong Database Authentication → Sign-in method.";
    case "ADMIN_ONLY_OPERATION":
      return "Database đang tắt tự đăng ký tài khoản mới!";
    case "API_KEY_INVALID":
    case "INVALID_API_KEY":
      return "Web API Key Database không hợp lệ.";
    case "NETWORK_REQUEST_FAILED":
      return "Không kết nối được tới Database. Kiểm tra lại mạng internet.";
    default:
      return code ? `Lỗi Database Auth: ${code}` : "Không xác thực được với Database.";
  }
}

// Trình duyệt chỉ cho ~6 kết nối HTTP/1.1 cùng lúc tới một máy chủ. Mỗi stream giữ 1 kết nối,
// mở quá nhiều sẽ làm các request khác bị treo (timeout). Chỉ stream chat và phòng nghe chung,
// phần còn lại dùng polling.
function createFbStream(url) {
  if (/\/(device_chats|listen_rooms)[\/.]/.test(url)) return new window.EventSource(url);
  return { addEventListener() {}, close() {}, onerror: null };
}

async function fbFetchWithTimeout(url, options = {}, ms = 9000) {
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), ms);
  try {
    return await fetch(url, { ...options, signal: ctrl.signal });
  } finally {
    clearTimeout(timer);
  }
}

function saveFbAuthFromResponse(data, fallbackEmail) {
  const expiresInSec = Number(data.expiresIn) || 3600;
  const auth = {
    idToken: data.idToken,
    refreshToken: data.refreshToken,
    expiresAt: Date.now() + expiresInSec * 1000,
    email: data.email || fallbackEmail,
    localId: data.localId || ""
  };
  fbAuth = auth;
  writeLS(STORAGE.FB_AUTH, auth);
  return auth;
}

async function fbSignInWithPassword(email, password, context = "login") {
  const url = `https://identitytoolkit.googleapis.com/v1/accounts:signInWithPassword?key=${encodeURIComponent(FIREBASE_CONFIG.apiKey)}`;
  const res = await fbFetchWithTimeout(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password, returnSecureToken: true })
  }, 10000);
  const data = await res.json().catch(() => ({}));
  if (!res.ok || !data.idToken) {
    const code = data?.error?.message || `HTTP_${res.status}`;
    const err = new Error(translateFbAuthError(code, context));
    err.code = code;
    throw err;
  }
  return saveFbAuthFromResponse(data, email);
}

async function fbSignUpWithPassword(email, password) {
  const url = `https://identitytoolkit.googleapis.com/v1/accounts:signUp?key=${encodeURIComponent(FIREBASE_CONFIG.apiKey)}`;
  const res = await fbFetchWithTimeout(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password, returnSecureToken: true })
  }, 10000);
  const data = await res.json().catch(() => ({}));
  if (!res.ok || !data.idToken) {
    const code = data?.error?.message || `HTTP_${res.status}`;
    const err = new Error(translateFbAuthError(code, "register"));
    err.code = code;
    throw err;
  }
  return saveFbAuthFromResponse(data, email);
}

async function fbDeleteAccountByToken(idToken) {
  if (!idToken) return false;
  try {
    const url = `https://identitytoolkit.googleapis.com/v1/accounts:delete?key=${encodeURIComponent(FIREBASE_CONFIG.apiKey)}`;
    const res = await fbFetchWithTimeout(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ idToken })
    }, 8000);
    return res.ok;
  } catch {
    return false;
  }
}

async function refreshFbToken() {
  if (!fbAuth || !fbAuth.refreshToken) return null;
  try {
    const url = `https://securetoken.googleapis.com/v1/token?key=${encodeURIComponent(FIREBASE_CONFIG.apiKey)}`;
    const res = await fbFetchWithTimeout(url, {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: `grant_type=refresh_token&refresh_token=${encodeURIComponent(fbAuth.refreshToken)}`
    }, 10000);
    if (!res.ok) {
      fbAuth = null;
      writeLS(STORAGE.FB_AUTH, null);
      return null;
    }
    const data = await res.json();
    if (!data.id_token) return null;
    fbAuth = {
      idToken: data.id_token,
      refreshToken: data.refresh_token || fbAuth.refreshToken,
      expiresAt: Date.now() + (Number(data.expires_in) || 3600) * 1000,
      email: fbAuth.email,
      localId: data.user_id || fbAuth.localId
    };
    writeLS(STORAGE.FB_AUTH, fbAuth);
    return fbAuth.idToken;
  } catch {
    return null;
  }
}

async function getValidFbToken(forceRefresh = false) {
  if (!fbAuth) return null;
  if (!forceRefresh && fbAuth.idToken && Date.now() < (Number(fbAuth.expiresAt) || 0) - 60000) {
    return fbAuth.idToken;
  }
  return await refreshFbToken();
}

function handleFbSessionExpired(customMsg = "") {
  const wasAdmin = isAdmin();
  clearLocalAuthState();
  updateAuthUI();
  renderUserCounts();
  updateFbSyncBar();
  if (currentView === "admin") goHome();
  toast(customMsg || (wasAdmin
    ? "Phiên Admin Database đã hết hạn — vui lòng đăng nhập lại!"
    : "Phiên đăng nhập Database đã hết hạn — vui lòng đăng nhập lại!"));
  openAuthModal("login");
}

async function fbDbRequest(path, options = {}, requireAuth = false) {
  const cleanPath = String(path || "").replace(/^\/+/, "").replace(/\/+$/, "");
  const makeUrl = (token) => {
    const authPart = token ? `?auth=${encodeURIComponent(token)}` : "";
    return `${FB_DB}/${cleanPath}.json${authPart}`;
  };

  let token = null;
  if (requireAuth) {
    token = await getValidFbToken(false);
    if (!token) {
      const err = new Error("AUTH_REQUIRED");
      err.status = 401;
      throw err;
    }
  }

  const fetchOpts = {
    method: options.method || "GET",
    cache: "no-store",
    headers: options.body !== undefined ? { "Content-Type": "application/json", ...(options.headers || {}) } : (options.headers || {}),
    body: options.body !== undefined ? JSON.stringify(options.body) : undefined
  };

  let res = await fbFetchWithTimeout(makeUrl(token), fetchOpts, options.timeout || 10000);
  if (requireAuth && res.status === 401) {
    token = await getValidFbToken(true);
    if (token) {
      res = await fbFetchWithTimeout(makeUrl(token), fetchOpts, options.timeout || 10000);
    }
  }

  const text = await res.text();
  let json = null;
  try { json = text ? JSON.parse(text) : null; } catch { json = null; }

  if (!res.ok) {
    const msg = (json && json.error) ? json.error : `HTTP ${res.status}`;
    const err = new Error(msg);
    err.status = res.status;
    throw err;
  }
  return json;
}

function formatFbWriteError(err) {
  if (!err) return "Lỗi không xác định khi lưu lên Database.";
  if (err.message === "AUTH_REQUIRED" || err.status === 401) {
    return "Phiên Admin Database hết hạn — vui lòng đăng nhập lại.";
  }
  if (err.status === 403 || /permission denied/i.test(String(err.message))) {
    return "Database từ chối quyền truy cập (403). Kiểm tra lại Rules Realtime Database và đăng nhập đúng tài khoản Admin.";
  }
  if (err.name === "AbortError") {
    return "Kết nối bị quá thời gian (timeout). Kiểm tra lại mạng internet.";
  }
  return `Không lưu được lên Database: ${err.message || err}`;
}

async function fetchRemoteScripts(showToast = false) {
  try {
    const data = await fbDbRequest("scripts", { timeout: 8000 }, false);
    if (data && typeof data === "object") {
      const normalized = normalizeFirebaseScripts(data);
      if (normalized.length > 0) {
        scripts = normalized;
        fbRemoteScriptsState = "loaded";
        fbHasEverSyncedScripts = true;
        writeLS(STORAGE.SCRIPTS, scripts);
      } else {
        fbRemoteScriptsState = "empty";
        if (fbHasEverSyncedScripts) {
          scripts = [];
          writeLS(STORAGE.SCRIPTS, scripts);
        }
      }
    } else {
      fbRemoteScriptsState = "empty";
      if (fbHasEverSyncedScripts) {
        scripts = [];
        writeLS(STORAGE.SCRIPTS, scripts);
      }
    }
    syncUiAfterScriptsChange();
    if (showToast) toast("Đã tải lại dữ liệu mới nhất từ Database!");
    return true;
  } catch (err) {
    fbRemoteScriptsState = "error";
    updateFbSyncBar();
    if (showToast) toast("Không tải được — kiểm tra mạng internet.");
    return false;
  }
}

async function fetchRemoteComments() {
  try {
    const data = await fbDbRequest("comments", { timeout: 8000 }, false);
    const nextMap = {};
    if (data && typeof data === "object") {
      Object.entries(data).forEach(([sid, val]) => {
        nextMap[sid] = normalizeCommentsForScript(val);
      });
    }
    fbCommentsMap = nextMap;
    syncCommentsArrayFromMap();
    if (activeScriptId && !$("scriptModal").classList.contains("hidden")) {
      renderComments(activeScriptId);
    }
    return true;
  } catch {
    return false;
  }
}

async function fetchRemoteUsers(showToast = false) {
  const adminNow = isAdmin();
  try {
    const data = await fbDbRequest("users", { timeout: 8000 }, adminNow);
    const nextMap = {};
    if (data && typeof data === "object") {
      Object.entries(data).forEach(([uid, val]) => {
        const norm = normalizeMemberObj(val, uid);
        if (norm) nextMap[uid] = norm;
      });
    }
    fbUsersMap = nextMap;
    syncUsersArrayFromMap();
    fbRemoteUsersState = getMemberRowsOnly().length > 0 ? "loaded" : "empty";
    renderUserCounts();
    if (currentView === "admin") renderAdminUserTable();
    updateFbSyncBar();
    if (showToast) toast(`Đã tải ${getMemberRowsOnly().length} thành viên từ Database!`);
    return true;
  } catch (err) {
    if (err.message === "AUTH_REQUIRED" || err.status === 401) {
      if (adminNow) handleFbSessionExpired();
      return false;
    }
    if (err.status === 403 || /permission denied/i.test(String(err.message))) {
      fbRemoteUsersState = "denied";
      if (adminNow) {
        fbUsersMap = {};
        users = [];
        if (currentView === "admin") renderAdminUserTable();
        updateFbSyncBar();
        if (showToast) toast("Database chặn đọc nhánh users (403) — kiểm tra lại Rules!");
      }
      renderUserCounts();
      return false;
    }
    if (adminNow) {
      fbRemoteUsersState = "error";
      if (currentView === "admin") renderAdminUserTable();
      updateFbSyncBar();
      if (showToast) toast("Không tải được danh sách thành viên từ Database.");
    }
    return false;
  }
}

async function verifyCurrentMemberSession() {
  if (!session || !fbAuth || isRootAdminAuth(fbAuth)) return true;
  if (!fbAuth.localId) return true;
  if (fbMemberCheckPromise) return fbMemberCheckPromise;

  fbMemberCheckPromise = (async () => {
    try {
      const profile = await fbDbRequest(`users/${encodeURIComponent(fbAuth.localId)}`, { timeout: 8000 }, true);
      if (!profile || typeof profile !== "object") {
        clearLocalAuthState();
        updateAuthUI();
        renderUserCounts();
        toast("Tài khoản của bạn đã bị Admin xóa hồ sơ hoặc chưa hoàn tất đăng ký.");
        return false;
      }
      if (profile.banned) {
        triggerBanSequence(profile.username || session?.username || "");
        return false;
      }
      const norm = normalizeMemberObj(profile, fbAuth.localId);
      if (norm && (session.username !== norm.username || session.uid !== norm.uid)) {
        session = {
          username: norm.username,
          role: "member",
          uid: norm.uid,
          email: fbAuth.email || "",
          isFirebaseMember: true
        };
        writeLS(STORAGE.SESSION, session);
        updateAuthUI();
      }
      return true;
    } catch (err) {
      if (err.message === "AUTH_REQUIRED" || err.status === 401) {
        handleFbSessionExpired();
        return false;
      }
      return true;
    } finally {
      fbMemberCheckPromise = null;
    }
  })();

  return fbMemberCheckPromise;
}

async function pushAllScriptsToFirebase(silent = false) {
  const map = scriptsArrayToMap(scripts);
  await fbDbRequest("scripts", { method: "PUT", body: map }, true);
  fbRemoteScriptsState = Object.keys(map).length > 0 ? "loaded" : "empty";
  fbHasEverSyncedScripts = true;
  scripts = normalizeFirebaseScripts(map);
  writeLS(STORAGE.SCRIPTS, scripts);
  syncUiAfterScriptsChange();
  if (!silent) toast(`Đã đồng bộ toàn bộ ${scripts.length} script lên Database!`);
}

// Cộng 1 lượt xem / copy trên Database (khách cũng được tính, xem Rules)
function bumpScriptCounter(id, field) {
  if (fbRemoteScriptsState !== "loaded") return;
  fbDbRequest(`scripts/${encodeURIComponent(fbSafeKey(id))}/${field}`, { method: "PUT", body: { ".sv": { increment: 1 } } }, false).catch(() => {});
}

function syncUiAfterScriptsChange() {
  renderCategories();
  renderScripts();
  renderStats();
  if (currentView === "admin") {
    $("ovScripts").textContent = scripts.length;
    $("ovCopies").textContent = scripts.reduce((a, b) => a + (Number(b.copies) || 0), 0);
    $("ovViews").textContent = scripts.reduce((a, b) => a + (Number(b.views) || 0), 0);
    $("ovUsers").textContent = getDisplayUserCount();
    renderAdminScriptTable();
  }
  updateFbSyncBar();
}

function applyScriptsSseEvent(type, payload) {
  if (!payload || typeof payload !== "object") return;
  const path = String(payload.path || "/");
  const data = payload.data;
  const parts = path.split("/").filter(Boolean);

  if (parts.length === 0) {
    if (type === "put") {
      if (data === null) {
        fbRemoteScriptsState = "empty";
        if (fbHasEverSyncedScripts) {
          scripts = [];
          writeLS(STORAGE.SCRIPTS, scripts);
          syncUiAfterScriptsChange();
        } else {
          updateFbSyncBar();
        }
      } else {
        const normalized = normalizeFirebaseScripts(data);
        if (normalized.length > 0) {
          scripts = normalized;
          fbRemoteScriptsState = "loaded";
          fbHasEverSyncedScripts = true;
          writeLS(STORAGE.SCRIPTS, scripts);
          syncUiAfterScriptsChange();
        } else {
          fbRemoteScriptsState = "empty";
          updateFbSyncBar();
        }
      }
    } else if (type === "patch" && data && typeof data === "object") {
      const map = scriptsArrayToMap(scripts);
      Object.entries(data).forEach(([k, v]) => {
        if (v === null) delete map[k];
        else {
          const norm = normalizeScriptObj(v, k);
          if (norm) map[norm.id] = norm;
        }
      });
      scripts = normalizeFirebaseScripts(map);
      fbHasEverSyncedScripts = true;
      fbRemoteScriptsState = scripts.length ? "loaded" : "empty";
      writeLS(STORAGE.SCRIPTS, scripts);
      syncUiAfterScriptsChange();
    }
    return;
  }

  if (parts.length === 1) {
    const sid = parts[0];
    if (data === null) {
      scripts = scripts.filter((x) => fbSafeKey(x.id) !== sid && x.id !== sid);
      fbHasEverSyncedScripts = true;
      fbRemoteScriptsState = scripts.length ? "loaded" : "empty";
    } else if (type === "put") {
      const norm = normalizeScriptObj(data, sid);
      if (!norm) return;
      const idx = scripts.findIndex((x) => x.id === norm.id || fbSafeKey(x.id) === sid);
      if (idx >= 0) scripts[idx] = norm;
      else scripts.unshift(norm);
      scripts = sortScriptsList(scripts, "newest");
      fbHasEverSyncedScripts = true;
      fbRemoteScriptsState = "loaded";
    } else if (type === "patch" && typeof data === "object") {
      const idx = scripts.findIndex((x) => x.id === sid || fbSafeKey(x.id) === sid);
      if (idx >= 0) {
        scripts[idx] = normalizeScriptObj({ ...scripts[idx], ...data }, sid);
        scripts = sortScriptsList(scripts, "newest");
      } else {
        fetchRemoteScripts(false);
        return;
      }
    }
    writeLS(STORAGE.SCRIPTS, scripts);
    syncUiAfterScriptsChange();
    return;
  }

  if (parts.length === 2 && type === "put") {
    const [sid, field] = parts;
    const idx = scripts.findIndex((x) => x.id === sid || fbSafeKey(x.id) === sid);
    if (idx >= 0) {
      const updated = { ...scripts[idx], [field]: data };
      scripts[idx] = normalizeScriptObj(updated, sid);
      writeLS(STORAGE.SCRIPTS, scripts);
      syncUiAfterScriptsChange();
    } else {
      fetchRemoteScripts(false);
    }
    return;
  }

  fetchRemoteScripts(false);
}

function applyCommentsSseEvent(type, payload) {
  if (!payload || typeof payload !== "object") return;
  const path = String(payload.path || "/");
  const data = payload.data;
  const parts = path.split("/").filter(Boolean);

  if (parts.length === 0) {
    if (type === "put") {
      const nextMap = {};
      if (data && typeof data === "object") {
        Object.entries(data).forEach(([sid, val]) => {
          nextMap[sid] = normalizeCommentsForScript(val);
        });
      }
      fbCommentsMap = nextMap;
      syncCommentsArrayFromMap();
    } else if (type === "patch" && data && typeof data === "object") {
      Object.entries(data).forEach(([sid, val]) => {
        if (val === null) delete fbCommentsMap[sid];
        else fbCommentsMap[sid] = normalizeCommentsForScript(val);
      });
      syncCommentsArrayFromMap();
    }
  } else if (parts.length === 1) {
    const sid = parts[0];
    if (data === null) delete fbCommentsMap[sid];
    else if (type === "put") fbCommentsMap[sid] = normalizeCommentsForScript(data);
    else if (type === "patch" && data && typeof data === "object") {
      fbCommentsMap[sid] = fbCommentsMap[sid] || {};
      Object.entries(data).forEach(([k, v]) => {
        if (v === null) delete fbCommentsMap[sid][k];
        else if (v && typeof v === "object" && v.text) {
          fbCommentsMap[sid][k] = { id: v.id || k, uid: String(v.uid || ""), user: String(v.user || "member"), date: String(v.date || ""), createdAtMs: Number(v.createdAtMs) || 0, text: String(v.text) };
        }
      });
    }
    syncCommentsArrayFromMap(sid);
  } else if (parts.length === 2) {
    const [sid, pushKey] = parts;
    fbCommentsMap[sid] = fbCommentsMap[sid] || {};
    if (data === null) delete fbCommentsMap[sid][pushKey];
    else if (data && typeof data === "object" && data.text) {
      fbCommentsMap[sid][pushKey] = { id: data.id || pushKey, uid: String(data.uid || ""), user: String(data.user || "member"), date: String(data.date || ""), createdAtMs: Number(data.createdAtMs) || 0, text: String(data.text) };
    }
    syncCommentsArrayFromMap(sid);
  } else {
    fetchRemoteComments();
    return;
  }

  if (activeScriptId && !$("scriptModal").classList.contains("hidden")) {
    renderComments(activeScriptId);
  }
}

function startFallbackPolling() {
  if (fbPollTimer) return;
  fbPollTimer = setInterval(() => {
    if (document.hidden) return;
    fetchRemoteScripts(false);
    fetchRemoteComments();
    fetchSystemConfig(false);
  }, 15000);
}

function stopFallbackPolling() {
  if (fbPollTimer) {
    clearInterval(fbPollTimer);
    fbPollTimer = null;
  }
}

function applyUsersSseEvent(type, payload) {
  if (!payload || typeof payload !== "object") return;
  const path = String(payload.path || "/");
  const data = payload.data;
  const parts = path.split("/").filter(Boolean);

  if (parts.length === 0) {
    if (type === "put") {
      const nextMap = {};
      if (data && typeof data === "object") {
        Object.entries(data).forEach(([uid, val]) => {
          const norm = normalizeMemberObj(val, uid);
          if (norm) nextMap[uid] = norm;
        });
      }
      fbUsersMap = nextMap;
    } else if (type === "patch" && data && typeof data === "object") {
      Object.entries(data).forEach(([uid, val]) => {
        if (val === null) delete fbUsersMap[uid];
        else {
          const norm = normalizeMemberObj(val, uid);
          if (norm) fbUsersMap[uid] = norm;
        }
      });
    }
  } else if (parts.length === 1) {
    const uid = parts[0];
    if (data === null) delete fbUsersMap[uid];
    else if (type === "put") {
      const norm = normalizeMemberObj(data, uid);
      if (norm) fbUsersMap[uid] = norm;
    } else if (type === "patch" && data && typeof data === "object") {
      const norm = normalizeMemberObj({ ...(fbUsersMap[uid] || { uid }), ...data }, uid);
      if (norm) fbUsersMap[uid] = norm;
    }
  } else if (parts.length === 2 && type === "put") {
    const [uid, field] = parts;
    if (fbUsersMap[uid]) {
      const norm = normalizeMemberObj({ ...fbUsersMap[uid], [field]: data }, uid);
      if (norm) fbUsersMap[uid] = norm;
    } else {
      fetchRemoteUsers(false);
      return;
    }
  } else {
    fetchRemoteUsers(false);
    return;
  }

  syncUsersArrayFromMap();
  fbRemoteUsersState = getMemberRowsOnly().length > 0 ? "loaded" : "empty";
  renderUserCounts();
  if (currentView === "admin") renderAdminUserTable();
  updateFbSyncBar();
}

function startUsersPolling() {
  if (fbUsersPollTimer || !isAdmin()) return;
  fbUsersPollTimer = setInterval(() => {
    if (document.hidden || !isAdmin()) return;
    fetchRemoteUsers(false);
  }, 15000);
}

function stopUsersPolling() {
  if (fbUsersPollTimer) {
    clearInterval(fbUsersPollTimer);
    fbUsersPollTimer = null;
  }
}

function stopUsersRealtime() {
  stopUsersPolling();
  if (fbUsersES) {
    try { fbUsersES.close(); } catch {}
    fbUsersES = null;
  }
}

async function startUsersRealtime() {
  if (!isAdmin()) {
    stopUsersRealtime();
    return;
  }
  if (typeof window.EventSource !== "function") {
    startUsersPolling();
    return;
  }
  const token = await getValidFbToken(false);
  if (!token) return;
  stopUsersRealtime();
  startUsersPolling();
  try {
    fbUsersES = createFbStream(`${FB_DB}/users.json?auth=${encodeURIComponent(token)}`);
    fbUsersES.addEventListener("put", (e) => {
      stopUsersPolling();
      try { applyUsersSseEvent("put", JSON.parse(e.data)); } catch {}
    });
    fbUsersES.addEventListener("patch", (e) => {
      stopUsersPolling();
      try { applyUsersSseEvent("patch", JSON.parse(e.data)); } catch {}
    });
    fbUsersES.onerror = () => {
      if (fbUsersES) {
        try { fbUsersES.close(); } catch {}
        fbUsersES = null;
      }
      startUsersPolling();
    };
  } catch {
    startUsersPolling();
  }
}

function startFirebaseRealtime() {
  startFallbackPolling();
  if (typeof window.EventSource !== "function") {
    startFallbackPolling();
    return;
  }

  if (!fbScriptsES) {
    try {
      fbScriptsES = createFbStream(`${FB_DB}/scripts.json`);
      fbScriptsES.addEventListener("put", (e) => {
        stopFallbackPolling();
        try { applyScriptsSseEvent("put", JSON.parse(e.data)); } catch {}
      });
      fbScriptsES.addEventListener("patch", (e) => {
        stopFallbackPolling();
        try { applyScriptsSseEvent("patch", JSON.parse(e.data)); } catch {}
      });
      fbScriptsES.onerror = () => {
        startFallbackPolling();
      };
    } catch {
      startFallbackPolling();
    }
  }

  if (!fbCommentsES) {
    try {
      fbCommentsES = createFbStream(`${FB_DB}/comments.json`);
      fbCommentsES.addEventListener("put", (e) => {
        try { applyCommentsSseEvent("put", JSON.parse(e.data)); } catch {}
      });
      fbCommentsES.addEventListener("patch", (e) => {
        try { applyCommentsSseEvent("patch", JSON.parse(e.data)); } catch {}
      });
    } catch {}
  }

  document.addEventListener("visibilitychange", () => {
    sendPresencePing(true);
    if (!document.hidden) {
      fetchRemoteScripts(false);
      fetchRemoteComments();
      fetchSystemConfig(false);
      fetchClientCommandsOnce();
      fetchClientChatOnce();
      if (isAdmin()) {
        fetchRemoteUsers(false);
        fetchRemotePresence(false);
        fetchAdminCommands();
        fetchAdminChats();
      } else if (session && fbAuth) {
        verifyCurrentMemberSession();
      }
    }
  });
}

function injectFbSyncBar() {
  const adminView = $("adminView");
  if (!adminView || $("fbSyncBar")) return;
  const bar = document.createElement("div");
  bar.id = "fbSyncBar";
  bar.style.cssText = "display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;padding:10px 14px;margin:10px 0 14px;border-radius:12px;background:rgba(108,92,231,0.14);border:1px solid rgba(162,155,254,0.32);font-size:13px;";
  bar.innerHTML = `
    <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">
      <span id="fbSyncDot" style="width:9px;height:9px;border-radius:50%;background:#6c757d;display:inline-block"></span>
      <span id="fbSyncText">Đang kiểm tra kết nối Database...</span>
    </div>
    <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">
      <button id="fbPullBtn" class="btn btn-xs btn-ghost" type="button">↻ Tải lại Database</button>
      <button id="fbPushAllBtn" class="btn btn-xs btn-primary" type="button">☁ Đồng bộ tất cả lên Database</button>
    </div>
  `;
  const tabs = adminView.querySelector(".admin-tabs");
  if (tabs && tabs.parentNode) tabs.parentNode.insertBefore(bar, tabs);
  else adminView.prepend(bar);

  $("fbPullBtn").addEventListener("click", async () => {
    await fetchRemoteScripts(true);
    await fetchRemoteComments();
    if (isAdmin()) await fetchRemoteUsers(false);
  });
  $("fbPushAllBtn").addEventListener("click", async () => {
    if (!isAdmin()) return;
    if (!confirm(`Đẩy toàn bộ ${scripts.length} script hiện có trên màn hình lên Database (ghi đè dữ liệu cũ trên Database)?`)) return;
    const btn = $("fbPushAllBtn");
    btn.disabled = true;
    btn.textContent = "Đang đồng bộ...";
    try {
      await pushAllScriptsToFirebase(false);
    } catch (err) {
      if (err.message === "AUTH_REQUIRED" || err.status === 401) handleFbSessionExpired();
      else toast(formatFbWriteError(err));
    } finally {
      btn.disabled = false;
      btn.textContent = "☁ Đồng bộ tất cả lên Database";
    }
  });
}

function updateFbSyncBar() {
  const dot = $("fbSyncDot");
  const txt = $("fbSyncText");
  const pushBtn = $("fbPushAllBtn");
  if (!dot || !txt) return;

  if (!isAdmin() || !fbAuth) {
    dot.style.background = "#ff6b6b";
    txt.textContent = "Chưa xác thực Admin — vui lòng đăng nhập lại để đăng/sửa/xóa script.";
    if (pushBtn) pushBtn.disabled = true;
    return;
  }
  if (pushBtn) pushBtn.disabled = false;

  const memberCount = getMemberRowsOnly().length;
  const userPart = (fbRemoteUsersState === "loaded" || fbRemoteUsersState === "empty")
    ? ` • ${memberCount} thành viên`
    : (fbRemoteUsersState === "denied" ? " • nhánh users đang bị chặn quyền đọc (403)" : "");

  if (fbRemoteUsersState === "denied") {
    dot.style.background = "#feca57";
    txt.textContent = `Database (${FIREBASE_CONFIG.adminEmail}) • ${scripts.length} script${userPart}`;
  } else if (fbRemoteScriptsState === "loaded") {
    dot.style.background = "#2ed573";
    txt.textContent = `Database đã kết nối (${FIREBASE_CONFIG.adminEmail}) • ${scripts.length} script${userPart} đồng bộ trực tiếp mọi thiết bị.`;
  } else if (fbRemoteScriptsState === "empty") {
    dot.style.background = "#feca57";
    txt.textContent = "Database hiện chưa có dữ liệu script — bấm “Đồng bộ tất cả lên Database” hoặc đăng script mới.";
  } else if (fbRemoteScriptsState === "error") {
    dot.style.background = "#ff6b6b";
    txt.textContent = "Chưa kết nối được Realtime Database — đang hiển thị bản lưu tạm.";
  } else {
    dot.style.background = "#74b9ff";
    txt.textContent = "Đang kết nối Realtime Database...";
  }
}

/* ===== INIT DATA ===== */
async function initData() {
  const savedSettings = readLS(STORAGE.SETTINGS, {});
  settings = {
    ...DEFAULT_SETTINGS,
    ...savedSettings,
    pipedInstances: mergeUniqueUrls(savedSettings.pipedInstances, DEFAULT_PIPED),
    invidiousInstances: mergeUniqueUrls(savedSettings.invidiousInstances, DEFAULT_INVIDIOUS)
  };
  favs = readLS(STORAGE.FAVS, []);
  queue = readLS(STORAGE.QUEUE, []);

  // Khôi phục & xác minh phiên Firebase Auth (áp dụng cho cả Admin lẫn Thành viên)
  fbAuth = readLS(STORAGE.FB_AUTH, null);
  session = readLS(STORAGE.SESSION, null);
  let needReloginNotice = false;
  let reloginNoticeText = "Vui lòng đăng nhập lại bằng Database Auth!";

  if (session && fbAuth && fbAuth.idToken) {
    const token = await getValidFbToken(false);
    if (!token) {
      clearLocalAuthState();
      needReloginNotice = true;
      reloginNoticeText = "Phiên đăng nhập đã hết hạn — vui lòng đăng nhập lại!";
    } else if (isRootAdminAuth(fbAuth)) {
      const adminEmailLower = FIREBASE_CONFIG.adminEmail.toLowerCase();
      const displayName = (fbAuth.email || "").toLowerCase() === adminEmailLower
        ? "admin"
        : (session.username || String(fbAuth.email || "admin").split("@")[0]);
      session = {
        username: displayName,
        role: "admin",
        uid: fbAuth.localId || "",
        email: fbAuth.email || FIREBASE_CONFIG.adminEmail,
        isFirebaseAdmin: true
      };
      writeLS(STORAGE.SESSION, session);
    } else {
      session = {
        username: session.username || String(fbAuth.email || "member").split("@")[0],
        role: "member",
        uid: fbAuth.localId || "",
        email: fbAuth.email || "",
        isFirebaseMember: true
      };
      writeLS(STORAGE.SESSION, session);
      await verifyCurrentMemberSession();
    }
  } else if (session || fbAuth) {
    // Loại bỏ phiên đăng nhập localStorage cũ không có Firebase token
    clearLocalAuthState();
    needReloginNotice = true;
    reloginNoticeText = "Hệ thống thành viên đã chuyển sang Cloud Google! — vui lòng đăng nhập hoặc đăng ký lại!";
  }

  const localLegacyScripts = readLS(STORAGE.SCRIPTS, null);
  const loadFallbackScripts = async () => {
    if (Array.isArray(localLegacyScripts) && localLegacyScripts.length > 0) {
      return localLegacyScripts.map((x, i) => normalizeScriptObj(x, x?.id || `local-${i}`)).filter(Boolean);
    }
    try {
      const res = await fetch("scripts.json", { cache: "no-store" });
      if (res.ok) {
        const remote = await res.json();
        if (Array.isArray(remote) && remote.length) {
          return remote.map((x, i) => normalizeScriptObj(x, x?.id || `json-${i}`)).filter(Boolean);
        }
      }
    } catch {}
    return structuredClone(FALLBACK_SCRIPTS).map((x, i) => normalizeScriptObj(x, x?.id || `fb-${i}`));
  };

  // Ưu tiên dữ liệu từ Firebase Realtime Database để mọi máy thấy giống nhau
  try {
    const remoteScripts = await fbDbRequest("scripts", { timeout: 8000 }, false);
    if (remoteScripts && typeof remoteScripts === "object") {
      const normalized = normalizeFirebaseScripts(remoteScripts);
      if (normalized.length > 0) {
        scripts = normalized;
        fbRemoteScriptsState = "loaded";
        fbHasEverSyncedScripts = true;
        writeLS(STORAGE.SCRIPTS, scripts);
      } else {
        fbRemoteScriptsState = "empty";
        scripts = await loadFallbackScripts();
      }
    } else {
      fbRemoteScriptsState = "empty";
      scripts = await loadFallbackScripts();
    }
  } catch {
    fbRemoteScriptsState = "error";
    scripts = await loadFallbackScripts();
  }

  // Tải bình luận từ Firebase
  const okComments = await fetchRemoteComments();
  if (!okComments) {
    comments = readLS(STORAGE.COMMENTS, {});
  }

  // Khởi tạo mã thiết bị & làm sạch tham số _v sau khi Ctrl+F5
  cleanCacheBusterUrl();
  myDeviceId = getOrCreateDeviceId();
  adminChatReadMap = readLS(STORAGE.ADMIN_CHAT_READ, {}) || {};
  clientChatLastSeenMs = Number(readLS(STORAGE.CLIENT_CHAT_SEEN, 0)) || 0;

  // Tải cấu hình hệ thống (thông báo mới vào trang, banner Database, lệnh buộc Ctrl+F5)
  await fetchSystemConfig(false);

  // Kiểm tra lệnh riêng cho thiết bị (kick / F5) & tin nhắn Admin trước khi vào trang
  await Promise.allSettled([
    fetchClientCommandsOnce(),
    fetchClientChatOnce()
  ]);

  // Tải danh sách thành viên (Admin luôn đọc được qua token; khách chỉ đọc số lượng nếu Rules cho phép)
  await fetchRemoteUsers(false);

  injectFbSyncBar();
  applyBranding();
  updateAuthUI();
  renderCategories();
  renderScripts();
  renderStats();
  renderQueue();
  updateFbSyncBar();
  $("mwAutoFillBtn").checked = Boolean(settings.autoFill);

  startFirebaseRealtime();
  startSystemRealtime();
  startPresenceHeartbeat();
  startClientCommandsWatcher();
  startClientChatWatcher();

  if (isAdmin()) {
    startUsersRealtime();
    startAdminLiveFeatures();
  } else if (session && fbAuth) {
    startMemberBanWatcher();
  }

  if (needReloginNotice) {
    toast(reloginNoticeText);
  }
}

function applyBranding() {
  const logo = safeUrl(settings.logoPath, "logo.jpg");
  document.querySelectorAll(".brand-img").forEach((img) => { img.src = logo; });
  $("heroSubtitle").textContent = settings.subtitle || DEFAULT_SETTINGS.subtitle;

  const remoteBanner = (systemAnnouncement && typeof systemAnnouncement.text === "string")
    ? systemAnnouncement.text.trim()
    : "";
  const activeBanner = remoteBanner || (settings.announcement ? settings.announcement.trim() : "");

  if (activeBanner) {
    $("announcementText").textContent = activeBanner;
    $("announcementBar").classList.remove("hidden");
  } else {
    $("announcementBar").classList.add("hidden");
  }
}

/* ===== INTRO & MUSIC PROMPT ===== */
let introTimers = [];
function clearIntroTimers() {
  introTimers.forEach(clearTimeout);
  introTimers = [];
}

function startIntroSequence(force = false) {
  clearIntroTimers();
  introReplayMode = Boolean(force);
  if (kickOverlayActive || banSequenceActive || forceReloadTriggered) {
    $("introOverlay").classList.add("hidden");
    return;
  }
  if (!settings.introEnabled && !force) {
    $("introOverlay").classList.add("hidden");
    afterIntroStartup();
    return;
  }

  const overlay = $("introOverlay");
  const stage = $("introStage");
  const wordmark = document.querySelector(".intro-wordmark");
  const pedator = $("introTextPedator");
  const letterE = $("introLetterE");
  const shock = $("introShockwave");
  const baby = $("introBabyReveal");

  overlay.classList.remove("hidden", "fade-out");
  wordmark.classList.remove("hide-up");
  pedator.classList.remove("show");
  letterE.classList.remove("fly-in");
  shock.classList.remove("boom");
  stage.classList.remove("shake");
  baby.classList.remove("show");
  void overlay.offsetWidth;

  introTimers.push(setTimeout(() => pedator.classList.add("show"), 120));
  introTimers.push(setTimeout(() => letterE.classList.add("fly-in"), 980));
  introTimers.push(setTimeout(() => {
    shock.classList.add("boom");
    stage.classList.add("shake");
  }, 1620));
  introTimers.push(setTimeout(() => {
    wordmark.classList.add("hide-up");
    baby.classList.add("show");
  }, 2400));
  introTimers.push(setTimeout(() => finishIntro(), 3950));
}

function finishIntro() {
  clearIntroTimers();
  const overlay = $("introOverlay");
  overlay.classList.add("fade-out");
  setTimeout(() => {
    overlay.classList.add("hidden");
    afterIntroStartup();
  }, 420);
}

function afterIntroStartup() {
  if (kickOverlayActive || banSequenceActive || forceReloadTriggered) return;
  if (!introReplayMode && shouldShowWelcomeNotice(systemWelcomeNotice)) {
    openWelcomeNoticeModal(systemWelcomeNotice, () => {
      openMusicPrompt();
    }, false);
  } else {
    openMusicPrompt();
  }
}

function openMusicPrompt() {
  $("musicPromptModal").classList.remove("hidden");
}

function playCollabChime() {
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const notes = [392.0, 493.88, 587.33, 783.99];
    notes.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "triangle";
      osc.frequency.value = freq;
      const t = ctx.currentTime + idx * 0.1;
      gain.gain.setValueAtTime(0.001, t);
      gain.gain.exponentialRampToValueAtTime(0.12, t + 0.04);
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.55);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(t);
      osc.stop(t + 0.58);
    });
  } catch {}
}

function handleMusicYes() {
  $("musicPromptModal").classList.add("hidden");
  playCollabChime();

  const openPlayer = () => {
    showMusicWidget(true);
    switchMwTab("search");
    $("mwSearchInput").focus();
    toast("Chế độ nhạc PedatorE × YouTube đã bật!");
  };

  if (settings.collabEnabled) {
    const co = $("collabOverlay");
    co.classList.remove("hidden");
    setTimeout(() => {
      co.classList.add("hidden");
      openPlayer();
    }, 2350);
  } else {
    openPlayer();
  }
}

function handleMusicNo() {
  $("musicPromptModal").classList.add("hidden");
  showMusicWidget(false);
}

/* ===== NAVIGATION ===== */
function goHome() {
  currentView = "home";
  $("homeView").classList.remove("hidden");
  $("adminView").classList.add("hidden");
  $("scriptModal").classList.add("hidden");
  $("authModal").classList.add("hidden");
  $("navHomeBtn").classList.add("active");
  $("navFavBtn").classList.remove("active");
  $("navAdminBtn").classList.remove("active");
  renderCategories();
  renderScripts();
  sendPresencePing(true);
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function goFavs() {
  currentView = "fav";
  $("homeView").classList.remove("hidden");
  $("adminView").classList.add("hidden");
  $("navHomeBtn").classList.remove("active");
  $("navFavBtn").classList.add("active");
  $("navAdminBtn").classList.remove("active");
  renderScripts();
  sendPresencePing(true);
}

function goAdmin() {
  if (!isAdmin()) {
    toast("Bạn cần đăng nhập tài khoản admin!");
    openAuthModal("login");
    return;
  }
  currentView = "admin";
  $("homeView").classList.add("hidden");
  $("adminView").classList.remove("hidden");
  $("navHomeBtn").classList.remove("active");
  $("navFavBtn").classList.remove("active");
  $("navAdminBtn").classList.add("active");
  refreshAdminData();
  fetchRemoteUsers(false);
  startUsersRealtime();
  startAdminLiveFeatures();
  sendPresencePing(true);
}

/* ===== SCRIPTS RENDER & SEARCH ===== */
function getCategories() {
  const set = new Set(["Tất cả"]);
  scripts.forEach((s) => { if (s.game) set.add(s.game); });
  return Array.from(set);
}

function renderCategories() {
  const box = $("categoryChips");
  const cats = getCategories();
  if (!cats.includes(activeCategory)) activeCategory = "Tất cả";
  box.innerHTML = cats.map((c) => `
    <button class="chip ${c === activeCategory ? "active" : ""}" data-cat="${esc(c)}" type="button">${esc(c)}</button>
  `).join("");
  box.querySelectorAll(".chip").forEach((btn) => {
    btn.addEventListener("click", () => {
      activeCategory = btn.dataset.cat;
      renderCategories();
      renderScripts();
    });
  });
}

function statusClass(status) {
  if (status === "Cập nhật mới") return "status-new";
  if (status === "Testing") return "status-testing";
  if (status === "Demo") return "status-demo";
  if (status === "Đang bảo trì") return "status-maint";
  return "status-ok";
}

function renderStats() {
  const totalCopies = scripts.reduce((a, b) => a + (Number(b.copies) || 0), 0);
  const totalViews = scripts.reduce((a, b) => a + (Number(b.views) || 0), 0);
  $("statScripts").textContent = scripts.length;
  $("statCopies").textContent = totalCopies;
  $("statViews").textContent = totalViews;
  $("statUsers").textContent = getDisplayUserCount();
}

function computeScriptHighlightMap(allScripts) {
  const map = new Map();
  if (!Array.isArray(allScripts) || !allScripts.length) return map;

  const ranked = [...allScripts].sort((a, b) => {
    const sa = (Number(a.copies) || 0) * 3 + (Number(a.views) || 0);
    const sb = (Number(b.copies) || 0) * 3 + (Number(b.views) || 0);
    return sb - sa;
  });

  const now = Date.now();
  ranked.forEach((s, idx) => {
    const manual = String(s.highlight || "auto");
    if (manual && manual !== "auto") {
      if (manual !== "none") map.set(s.id, manual);
      return;
    }
    const score = (Number(s.copies) || 0) * 3 + (Number(s.views) || 0);
    if (idx === 0 && score >= 150) {
      map.set(s.id, "top");
    } else if (idx <= 1 && (Number(s.copies) || 0) >= 60) {
      map.set(s.id, "hot");
    } else if (idx <= 3 && score >= 250) {
      map.set(s.id, "trending");
    } else if (s.status === "Cập nhật mới") {
      map.set(s.id, "new");
    } else {
      const createdMs = Number(s.createdAtMs) || Date.parse(s.createdAt || "") || 0;
      if (createdMs && now - createdMs < 7 * 86400000) {
        map.set(s.id, "new");
      }
    }
  });
  return map;
}

function getHighlightBadgeMeta(fx) {
  const meta = {
    hot: { label: "🔥 HOT", cls: "fx-ribbon-hot" },
    trending: { label: "📈 TRENDING", cls: "fx-ribbon-trending" },
    top: { label: "👑 TOP", cls: "fx-ribbon-top" },
    featured: { label: "💎 NỔI BẬT", cls: "fx-ribbon-featured" },
    vip: { label: "⭐ VIP", cls: "fx-ribbon-vip" },
    new: { label: "✨ MỚI", cls: "fx-ribbon-new" },
    snowcap: { label: "⛄ TUYẾT ĐỌNG", cls: "fx-ribbon-snowcap" },
    frozen: { label: "🧊 ĐÓNG BĂNG", cls: "fx-ribbon-frozen" },
    hacker: { label: "💻 HACKER", cls: "fx-ribbon-hacker" },
    lights: { label: "💡 ĐÈN NHÁY", cls: "fx-ribbon-lights" },
    ac: { label: "❄️ 16°C MÁT", cls: "fx-ribbon-ac" },
    tet: { label: "🧧 TẾT ĐẾN", cls: "fx-ribbon-tet" },
    rgb: { label: "🌈 RGB", cls: "fx-ribbon-rgb" }
  };
  return meta[fx] || null;
}

const CARD_SKIN_KEYS = ["snowcap", "frozen", "hacker", "lights", "ac", "tet", "rgb"];

function resolveSeasonCardSkin(season) {
  const map = {
    noel: "snowcap",
    winter: "frozen",
    tet: "tet",
    summer: "ac",
    meteor: "rgb",
    midautumn: "lights",
    halloween: "lights"
  };
  return map[season] || "none";
}

function getEffectiveCardSkin() {
  if (!fxPrefs || !fxPrefs.cardFx) return "none";
  // Chủ đề mùa không tác động lên ô script; chỉ áp dụng khi admin tự chọn kiểu phủ
  const chosen = fxPrefs.cardSkin || "none";
  return chosen === "season" ? "none" : chosen;
}

function buildCardSkinDecorHtml(skin) {
  if (!skin || skin === "none") return "";
  if (skin === "snowcap") {
    return `
      <div class="card-decor card-decor-snowcap" aria-hidden="true">
        <svg viewBox="0 0 320 28" preserveAspectRatio="none" class="snowcap-svg">
          <path d="M0,0 L320,0 L320,12 Q305,22 288,12 Q268,26 244,14 Q224,25 202,13 Q180,24 156,12 Q132,26 110,13 Q88,24 64,13 Q42,25 22,12 Q10,18 0,11 Z" fill="url(#snowGradCard)" />
          <defs>
            <linearGradient id="snowGradCard" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="#ffffff" />
              <stop offset="65%" stop-color="#e0f2fe" />
              <stop offset="100%" stop-color="#bae6fd" stop-opacity="0.92" />
            </linearGradient>
          </defs>
        </svg>
        <span class="snow-drop sd-1"></span>
        <span class="snow-drop sd-2"></span>
        <span class="snow-drop sd-3"></span>
      </div>`;
  }
  if (skin === "frozen") {
    return `
      <div class="card-decor card-decor-frozen" aria-hidden="true">
        <svg class="ice-corner ice-tl" viewBox="0 0 64 64"><path d="M0,0 L48,0 L28,12 L34,26 L16,18 L10,44 L0,30 Z" fill="rgba(186,230,253,0.42)" stroke="rgba(224,242,254,0.85)" stroke-width="1.2"/><path d="M0,0 L22,22 M14,0 L18,14 M0,16 L12,18" stroke="#e0f2fe" stroke-width="1"/></svg>
        <svg class="ice-corner ice-br" viewBox="0 0 64 64"><path d="M64,64 L14,64 L36,50 L28,36 L48,46 L54,20 L64,34 Z" fill="rgba(125,211,252,0.38)" stroke="rgba(224,242,254,0.82)" stroke-width="1.2"/></svg>
        <div class="ice-icicles">
          <i></i><i></i><i></i><i></i><i></i><i></i>
        </div>
        <div class="ice-glint"></div>
      </div>`;
  }
  if (skin === "hacker") {
    return `
      <div class="card-decor card-decor-hacker" aria-hidden="true">
        <span class="hk-bracket hk-tl"></span>
        <span class="hk-bracket hk-tr"></span>
        <span class="hk-bracket hk-bl"></span>
        <span class="hk-bracket hk-br"></span>
        <span class="hk-scanline"></span>
        <span class="hk-rain">01011001 10110100 01101110</span>
        <span class="hk-tag">&gt; ROOT_ACCESS</span>
      </div>`;
  }
  if (skin === "lights") {
    const cols = ["#ff4d6d", "#fde047", "#38bdf8", "#4ade80", "#c084fc", "#fb923c", "#f472b6", "#2dd4bf"];
    const bulbs = cols.map((c, i) => {
      const left = 6 + i * 12.5;
      const top = i % 2 === 0 ? 5 : 9;
      return `<span class="cl-bulb" style="left:${left}%;top:${top}px;--bc:${c};--bd:${(1.1 + (i % 4) * 0.35).toFixed(2)}s;--bdel:-${(i * 0.2).toFixed(2)}s;"></span>`;
    }).join("");
    return `
      <div class="card-decor card-decor-lights" aria-hidden="true">
        <svg viewBox="0 0 320 18" preserveAspectRatio="none" class="cl-wire">
          <path d="M0,2 Q40,14 80,6 Q120,16 160,6 Q200,15 240,6 Q280,14 320,3" fill="none" stroke="rgba(148,163,184,0.6)" stroke-width="1.4" />
        </svg>
        ${bulbs}
      </div>`;
  }
  if (skin === "ac") {
    return `
      <div class="card-decor card-decor-ac" aria-hidden="true">
        <div class="ac-unit">
          <span class="ac-led">16°C</span>
          <span class="ac-dot"></span>
          <span class="ac-flap"></span>
        </div>
        <div class="ac-wind">
          <i class="aw-1"></i>
          <i class="aw-2"></i>
          <i class="aw-3"></i>
        </div>
        <div class="ac-mist"></div>
      </div>`;
  }
  if (skin === "tet") {
    return `
      <div class="card-decor card-decor-tet" aria-hidden="true">
        <svg class="tet-banh-chung" viewBox="0 0 46 46" title="Bánh chưng Tết">
          <rect x="4" y="4" width="38" height="38" rx="6" fill="#15803d" stroke="#166534" stroke-width="2" />
          <rect x="8" y="8" width="30" height="30" rx="3" fill="#22c55e" fill-opacity="0.35" />
          <path d="M4,17 L42,17 M4,29 L42,29 M17,4 L17,42 M29,4 L29,42" stroke="#fde047" stroke-width="2.2" />
          <circle cx="17" cy="17" r="1.4" fill="#fef9c3" />
          <circle cx="29" cy="29" r="1.4" fill="#fef9c3" />
        </svg>
        <div class="tet-firecracker">
          <span class="fc-fuse"></span>
          <span class="fc-row"><i class="fc-l"></i><i class="fc-r"></i></span>
          <span class="fc-row"><i class="fc-l"></i><i class="fc-r"></i></span>
          <span class="fc-row"><i class="fc-l"></i><i class="fc-r"></i></span>
          <span class="fc-spark"></span>
        </div>
      </div>`;
  }
  return "";
}

function renderScripts() {
  const q = $("scriptSearchInput").value.trim().toLowerCase();
  const sort = $("sortSelect").value;

  let list = scripts.filter((s) => {
    if (currentView === "fav" && !favs.includes(s.id)) return false;
    if (activeCategory !== "Tất cả" && s.game !== activeCategory && currentView === "home") return false;
    if (!q) return true;
    const hay = `${s.title} ${s.game} ${s.description} ${(s.tags || []).join(" ")} ${s.author}`.toLowerCase();
    return hay.includes(q);
  });

  list = sortScriptsList(list, sort);
  const hlMap = computeScriptHighlightMap(scripts);
  const globalSkin = getEffectiveCardSkin();

  const grid = $("scriptsGrid");
  if (!list.length) {
    grid.innerHTML = "";
    $("emptyState").classList.remove("hidden");
    return;
  }
  $("emptyState").classList.add("hidden");

  grid.innerHTML = list.map((s) => {
    const isFav = favs.includes(s.id);
    const fx = hlMap.get(s.id) || "";
    const fxMeta = getHighlightBadgeMeta(fx);
    const fxCardCls = fxMeta ? `card-fx-${fx}` : "";
    const effectiveSkin = CARD_SKIN_KEYS.includes(fx) ? fx : globalSkin;
    const skinCls = effectiveSkin && effectiveSkin !== "none" ? `card-skin-${effectiveSkin}` : "";
    const skinDecorHtml = (typeof fxPrefs !== "undefined" && !fxPrefs.cardFx) ? "" : buildCardSkinDecorHtml(effectiveSkin);
    const fxRibbonHtml = fxMeta ? `<span class="card-fx-ribbon ${fxMeta.cls}">${fxMeta.label}</span>` : "";
    const tags = (s.tags || []).slice(0, 3).map((t) => `<span class="tag">#${esc(t)}</span>`).join("");
    return `
      <article class="script-card ${fxCardCls} ${skinCls}" data-id="${esc(s.id)}">
        ${skinDecorHtml}
        <div class="card-top">
          <div class="badge-row">
            ${fxRibbonHtml}
            <span class="chip-badge">${esc(s.game)}</span>
            <span class="status-badge ${statusClass(s.status)}">${esc(s.status)}</span>
          </div>
          <button class="card-fav-btn ${isFav ? "faved" : ""}" data-fav="${esc(s.id)}" type="button" title="Yêu thích">${isFav ? "♥" : "♡"}</button>
        </div>
        <h3>${esc(s.title)}</h3>
        <p>${esc(s.description)}</p>
        <div class="tag-row">${tags}</div>
        <div class="card-foot">
          <span>@${esc(s.author)} • ${esc(s.version || "v1.0")}</span>
          <span>👁 ${s.views || 0} &nbsp; 📋 ${s.copies || 0}</span>
        </div>
      </article>
    `;
  }).join("");

  grid.querySelectorAll(".script-card").forEach((card) => {
    card.addEventListener("click", (e) => {
      if (e.target.closest(".card-fav-btn")) return;
      openScriptModal(card.dataset.id);
    });
  });

  grid.querySelectorAll(".card-fav-btn").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      toggleFav(btn.dataset.fav);
    });
  });
}

function toggleFav(id) {
  if (favs.includes(id)) favs = favs.filter((x) => x !== id);
  else favs.push(id);
  writeLS(STORAGE.FAVS, favs);
  renderScripts();
  if (activeScriptId === id) {
    $("smLikeBtn").textContent = favs.includes(id) ? "♥ Đã thích" : "♡ Yêu thích";
  }
}

function highlightLua(code) {
  const safe = esc(code);
  return safe
    .replace(/(--.*$)/gm, '<span class="lua-cmt">$1</span>')
    .replace(/(&quot;[^&]*?&quot;|&#39;[^&]*?&#39;)/g, '<span class="lua-str">$1</span>')
    .replace(/\b(local|function|end|if|then|elseif|else|for|in|do|while|repeat|until|return|true|false|nil|and|or|not)\b/g, '<span class="lua-kw">$1</span>')
    .replace(/\b(\d+(?:\.\d+)?)\b/g, '<span class="lua-num">$1</span>');
}

function openScriptModal(id) {
  const s = scripts.find((x) => x.id === id);
  if (!s) return;
  activeScriptId = id;
  s.views = (Number(s.views) || 0) + 1;
  writeLS(STORAGE.SCRIPTS, scripts);
  bumpScriptCounter(s.id, "views");
  renderStats();
  renderScripts();

  $("smTitle").textContent = s.title;
  $("smGame").textContent = s.game;
  const st = $("smStatus");
  st.textContent = s.status;
  st.className = `status-badge ${statusClass(s.status)}`;
  $("smVersion").textContent = s.version || "v1.0";
  $("smAuthor").textContent = `@${s.author}`;
  $("smDate").textContent = s.createdAt || "";
  $("smViews").textContent = s.views;
  $("smCopies").textContent = s.copies || 0;
  $("smDesc").textContent = s.description;
  if (s.notes) {
    $("smNotes").textContent = `Ghi chú: ${s.notes}`;
    $("smNotes").classList.remove("hidden");
  } else {
    $("smNotes").classList.add("hidden");
  }
  $("smTags").innerHTML = (s.tags || []).map((t) => `<span class="tag">#${esc(t)}</span>`).join("");
  $("smCodeBlock").innerHTML = highlightLua(s.code);
  $("smLikeBtn").textContent = favs.includes(s.id) ? "♥ Đã thích" : "♡ Yêu thích";
  $("smCopyBtn").textContent = "📋 Copy Script";
  $("smAdminActions").classList.toggle("hidden", !isAdmin());

  renderComments(id);
  $("scriptModal").classList.remove("hidden");
  sendPresencePing(true);
}

async function copyTextSafe(text) {
  if (navigator.clipboard && window.isSecureContext) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {}
  }
  const ta = document.createElement("textarea");
  ta.value = text;
  ta.style.position = "fixed";
  ta.style.opacity = "0";
  document.body.appendChild(ta);
  ta.select();
  const ok = document.execCommand("copy");
  ta.remove();
  return ok;
}

function renderComments(scriptId) {
  const list = comments[scriptId] || [];
  const box = $("smCommentsList");
  if (!list.length) {
    box.innerHTML = `<div class="muted small">Chưa có bình luận nào.</div>`;
    return;
  }
  box.innerHTML = list.map((c) => `
    <div class="comment-item">
      <strong>@${esc(c.user)}</strong> <span class="muted small">• ${esc(c.date)}</span>
      <div>${esc(c.text)}</div>
    </div>
  `).join("");
}

/* ===== AUTH (FIREBASE AUTHENTICATION) ===== */
function isAdmin() {
  return Boolean(session && session.role === "admin" && isRootAdminAuth(fbAuth));
}

function updateAuthUI() {
  // Chỉ admin mới thấy nút và bảng chỉnh chủ đề
  $("navFxBtn")?.classList.toggle("hidden", !isAdmin());
  if (!isAdmin()) $("fxPanelModal")?.classList.add("hidden");

  if (session && fbAuth) {
    const adminFlag = isAdmin();
    $("navAuthBtn").classList.add("hidden");
    $("userPill").classList.remove("hidden");
    $("userPillName").textContent = `@${session.username}`;
    $("userRoleBadge").textContent = adminFlag ? "ADMIN" : "MEMBER";
    $("userRoleBadge").classList.toggle("admin", adminFlag);
    $("navAdminBtn").classList.toggle("hidden", !adminFlag);
  } else {
    $("navAuthBtn").classList.remove("hidden");
    $("userPill").classList.add("hidden");
    $("navAdminBtn").classList.add("hidden");
  }
}

function openAuthModal(tab = "login") {
  $("authError").classList.add("hidden");
  const uInput = $("loginUser");
  const pInput = $("loginPass");
  const ruInput = $("regUser");
  const rpInput = $("regPass");
  const rp2Input = $("regPass2");
  if (uInput) uInput.placeholder = "admin hoặc tên đăng nhập";
  if (pInput) pInput.placeholder = "Mật khẩu";
  if (ruInput) ruInput.placeholder = "Tên đăng nhập (a-z, 0-9, _)";
  if (rpInput) rpInput.placeholder = "Mật khẩu tối thiểu 6 ký tự";
  if (rp2Input) rp2Input.placeholder = "Nhập lại mật khẩu";
  switchAuthTab(tab);
  $("authModal").classList.remove("hidden");
}

function switchAuthTab(tab) {
  const isLogin = tab === "login";
  $("tabLogin").classList.toggle("active", isLogin);
  $("tabRegister").classList.toggle("active", !isLogin);
  $("loginForm").classList.toggle("hidden", !isLogin);
  $("registerForm").classList.toggle("hidden", isLogin);
  $("authError").classList.add("hidden");
}

function showAuthError(msg) {
  $("authError").textContent = msg;
  $("authError").classList.remove("hidden");
}

async function handleLogin(e) {
  e.preventDefault();
  const rawUser = $("loginUser").value.trim();
  const lowerUser = rawUser.toLowerCase();
  const pass = $("loginPass").value;
  if (!rawUser || !pass) return showAuthError("Vui lòng nhập đầy đủ tên đăng nhập và mật khẩu.");

  const adminEmailLower = FIREBASE_CONFIG.adminEmail.toLowerCase();
  const isAdminLabel = lowerUser === "admin" || lowerUser === adminEmailLower;
  const email = lowerUser === "admin"
    ? FIREBASE_CONFIG.adminEmail
    : (rawUser.includes("@") ? rawUser : usernameToMemberEmail(rawUser));
  const ctx = isAdminLabel ? "admin" : "login";

  const submitBtn = $("loginForm").querySelector('button[type="submit"]');
  const oldBtnText = submitBtn ? submitBtn.textContent : "";
  if (submitBtn) {
    submitBtn.disabled = true;
    submitBtn.textContent = "Đang xác thực Database...";
  }
  $("authError").classList.add("hidden");

  try {
    const auth = await fbSignInWithPassword(email, pass, ctx);

    if (isRootAdminAuth(auth)) {
      const displayName = (auth.email || "").toLowerCase() === adminEmailLower
        ? "admin"
        : String(auth.email || "admin").split("@")[0];
      session = {
        username: displayName,
        role: "admin",
        uid: auth.localId || "",
        email: auth.email,
        isFirebaseAdmin: true
      };
      writeLS(STORAGE.SESSION, session);
      updateAuthUI();
      updateFbSyncBar();
      $("authModal").classList.add("hidden");
      $("loginForm").reset();
      toast(`Đăng nhập Admin Database thành công (@${session.username})!`);

      // Tải danh sách thành viên, thiết bị online & chat thời gian thực cho Admin
      fetchRemoteUsers(false);
      startUsersRealtime();
      startAdminLiveFeatures();
      sendPresencePing(true);

      // Kiểm tra trạng thái Firebase sau khi đăng nhập (tránh mất dữ liệu cũ đã lưu trên máy)
      if (fbRemoteScriptsState !== "loaded") {
        const prevScripts = [...scripts];
        await fetchRemoteScripts(false);
        if (fbRemoteScriptsState === "empty" && prevScripts.length > 0) {
          scripts = prevScripts;
          const doSeed = confirm(
            `Database hiện chưa có script nào.\nBạn có muốn đẩy toàn bộ ${scripts.length} script đang có trên máy này lên Database ngay bây giờ không?`
          );
          if (doSeed) {
            try {
              await pushAllScriptsToFirebase(false);
            } catch (err) {
              toast(formatFbWriteError(err));
            }
          }
        }
      }
      return;
    }

    // Thành viên: đọc hồ sơ users/{uid} từ Firebase Realtime Database để lấy username & kiểm tra trạng thái khóa
    let profile = null;
    try {
      profile = await fbDbRequest(`users/${encodeURIComponent(auth.localId)}`, { timeout: 8000 }, true);
    } catch (dbErr) {
      clearLocalAuthState();
      updateAuthUI();
      if (dbErr.status === 403 || /permission denied/i.test(String(dbErr.message))) {
        showAuthError("Database chưa mở quyền đọc hồ sơ thành viên (users/$uid). Kiểm tra lại Rules Realtime Database.");
      } else {
        showAuthError("Không kiểm tra được hồ sơ thành viên trên Database. Vui lòng thử lại.");
      }
      return;
    }

    if (!profile || typeof profile !== "object") {
      clearLocalAuthState();
      updateAuthUI();
      showAuthError("Tài khoản này chưa có hồ sơ hoặc đã bị Admin xóa.");
      return;
    }

    if (profile.banned) {
      $("loginForm").reset();
      triggerBanSequence(profile.username || rawUser);
      return;
    }

    const norm = normalizeMemberObj(profile, auth.localId);
    session = {
      username: norm.username,
      role: "member",
      uid: norm.uid,
      email: auth.email || "",
      isFirebaseMember: true
    };
    writeLS(STORAGE.SESSION, session);
    stopUsersRealtime();
    stopAdminLiveFeatures();
    startMemberBanWatcher();
    updateAuthUI();
    sendPresencePing(true);
    $("authModal").classList.add("hidden");
    $("loginForm").reset();
    toast(`Xin chào @${session.username}!`);
  } catch (err) {
    if (err.name === "AbortError" || /failed to fetch|network/i.test(String(err.message))) {
      showAuthError("Không kết nối được tới Database. Kiểm tra lại mạng internet.");
    } else {
      showAuthError(err.message || "Đăng nhập Database thất bại.");
    }
  } finally {
    if (submitBtn) {
      submitBtn.disabled = false;
      submitBtn.textContent = oldBtnText || "Đăng nhập";
    }
  }
}

async function handleRegister(e) {
  e.preventDefault();
  const username = $("regUser").value.trim();
  const lower = username.toLowerCase();
  const p1 = $("regPass").value;
  const p2 = $("regPass2").value;

  if (!/^[a-zA-Z0-9_]{3,20}$/.test(username)) {
    return showAuthError("Username chỉ gồm chữ không dấu, số, dấu gạch dưới (3–20 ký tự).");
  }
  if (lower === "admin") {
    return showAuthError("Tên đăng nhập 'admin' được giữ riêng cho quản trị viên.");
  }
  if (p1.length < 6) {
    return showAuthError("Mật khẩu tối thiểu 6 ký tự.");
  }
  if (p1 !== p2) {
    return showAuthError("Mật khẩu xác nhận không khớp.");
  }

  const submitBtn = $("registerForm").querySelector('button[type="submit"]');
  const oldBtnText = submitBtn ? submitBtn.textContent : "";
  if (submitBtn) {
    submitBtn.disabled = true;
    submitBtn.textContent = "Đang tạo tài khoản...";
  }
  $("authError").classList.add("hidden");

  try {
    // Kiểm tra nhanh trùng username nếu Rules mở đọc usernames (lỗi bỏ qua, Firebase Auth vẫn chặn trùng chắc chắn)
    try {
      const existingUid = await fbDbRequest(`usernames/${encodeURIComponent(lower)}`, { timeout: 5000 }, false);
      if (existingUid) {
        return showAuthError("Tên đăng nhập này đã có người đăng ký.");
      }
    } catch {}

    const syntheticEmail = usernameToMemberEmail(username);
    const auth = await fbSignUpWithPassword(syntheticEmail, p1);
    const profile = {
      uid: auth.localId,
      username,
      usernameLower: lower,
      role: "member",
      banned: false,
      createdAt: todayStr(),
      createdAtMs: Date.now(),
      updatedAtMs: Date.now()
    };

    try {
      await fbDbRequest(`users/${encodeURIComponent(auth.localId)}`, { method: "PUT", body: profile }, true);
    } catch (dbErr) {
      // Hoàn tác tài khoản Auth vừa tạo nếu không ghi được hồ sơ (tránh tài khoản mồ côi)
      await fbDeleteAccountByToken(auth.idToken);
      clearLocalAuthState();
      updateAuthUI();
      if (dbErr.status === 403 || /permission denied/i.test(String(dbErr.message))) {
        return showAuthError("Database từ chối lưu hồ sơ thành viên (403). Hãy cập nhật Rules cho nhánh users/$uid.");
      }
      return showAuthError("Không lưu được hồ sơ thành viên lên Database. Vui lòng thử lại.");
    }

    // Lưu bảng ánh xạ tên đăng nhập (tùy chọn, không làm hỏng đăng ký nếu chưa mở nhánh usernames trong Rules)
    fbDbRequest(`usernames/${encodeURIComponent(lower)}`, { method: "PUT", body: auth.localId }, true).catch(() => {});

    session = {
      username,
      role: "member",
      uid: auth.localId,
      email: auth.email || syntheticEmail,
      isFirebaseMember: true
    };
    writeLS(STORAGE.SESSION, session);

    if (fbRemoteUsersState === "loaded" || fbRemoteUsersState === "empty") {
      fbUsersMap[auth.localId] = normalizeMemberObj(profile, auth.localId);
      syncUsersArrayFromMap();
      fbRemoteUsersState = "loaded";
    }
    updateAuthUI();
    startMemberBanWatcher();
    renderUserCounts();
    sendPresencePing(true);
    $("authModal").classList.add("hidden");
    $("registerForm").reset();
    toast(`Đăng ký thành công! Chào @${username}`);
  } catch (err) {
    if (err.name === "AbortError" || /failed to fetch|network/i.test(String(err.message))) {
      showAuthError("Không kết nối được!. Kiểm tra lại mạng internet.");
    } else {
      showAuthError(err.message || "Đăng ký Database thất bại.");
    }
  } finally {
    if (submitBtn) {
      submitBtn.disabled = false;
      submitBtn.textContent = oldBtnText || "Đăng ký";
    }
  }
}

/* ===== ADMIN PANEL ===== */
function switchAdminTab(name) {
  document.querySelectorAll(".admin-tab").forEach((b) => b.classList.toggle("active", b.dataset.tab === name));
  ["overview", "upload", "scripts", "users", "online", "broadcast", "settings"].forEach((t) => {
    const cap = t.charAt(0).toUpperCase() + t.slice(1);
    const pane = $(`adminTab${cap}`);
    if (pane) pane.classList.toggle("hidden", t !== name);
  });
  refreshAdminData();
  if (name === "users" && isAdmin()) fetchRemoteUsers(false);
  if (name === "online" && isAdmin()) {
    fetchRemotePresence(false);
    fetchAdminCommands();
    fetchAdminChats();
    renderAdminOnlineTable();
  }
  if (name === "broadcast" && isAdmin()) {
    fetchSystemConfig(false).then(() => populateBroadcastTab());
    populateBroadcastTab();
  }
}

function refreshAdminData() {
  $("ovScripts").textContent = scripts.length;
  $("ovCopies").textContent = scripts.reduce((a, b) => a + (Number(b.copies) || 0), 0);
  $("ovViews").textContent = scripts.reduce((a, b) => a + (Number(b.views) || 0), 0);
  $("ovUsers").textContent = getDisplayUserCount();
  const ovOnline = $("ovOnline");
  if (ovOnline) ovOnline.textContent = String(getOnlineSummary().totalOnline);

  renderAdminScriptTable();
  renderAdminUserTable();
  renderAdminOnlineTable();
  populateBroadcastTab();
  updateFbSyncBar();

  $("setYtKey").value = settings.ytApiKey || "";
  $("setPipedList").value = (settings.pipedInstances || []).join("\n");
  $("setInvidiousList").value = (settings.invidiousInstances || []).join("\n");
  $("setLogoPath").value = settings.logoPath || "logo.jpg";
  $("setSubtitle").value = settings.subtitle || "";
  $("setAnnouncement").value = settings.announcement || "";
  $("setIntroEnabled").checked = Boolean(settings.introEnabled);
  $("setCollabEnabled").checked = Boolean(settings.collabEnabled);
  $("setAutoFill").checked = Boolean(settings.autoFill);
}

function renderAdminScriptTable() {
  const q = $("adminScriptFilter").value.trim().toLowerCase();
  const rows = sortScriptsList(scripts.filter((s) => !q || `${s.title} ${s.game}`.toLowerCase().includes(q)), "newest");
  $("adminScriptTable").innerHTML = rows.map((s) => `
    <tr>
      <td><strong>${esc(s.title)}</strong><div class="muted small">${esc(s.version || "v1.0")}</div></td>
      <td>${esc(s.game)}</td>
      <td><span class="status-badge ${statusClass(s.status)}">${esc(s.status)}</span></td>
      <td>${s.views || 0} / ${s.copies || 0}</td>
      <td>
        <div class="row-actions">
          <button class="btn btn-xs btn-ghost" data-act="edit" data-id="${esc(s.id)}">Sửa</button>
          <button class="btn btn-xs btn-ghost" data-act="dup" data-id="${esc(s.id)}">Nhân bản</button>
          <button class="btn btn-xs btn-danger" data-act="del" data-id="${esc(s.id)}">Xóa</button>
        </div>
      </td>
    </tr>
  `).join("");

  $("adminScriptTable").querySelectorAll("button").forEach((b) => {
    b.addEventListener("click", () => {
      const id = b.dataset.id;
      if (b.dataset.act === "edit") loadScriptIntoForm(id);
      if (b.dataset.act === "dup") duplicateScript(id);
      if (b.dataset.act === "del") deleteScript(id);
    });
  });
}

function loadScriptIntoForm(id) {
  const s = scripts.find((x) => x.id === id);
  if (!s) return;
  $("sfId").value = s.id;
  $("sfTitle").value = s.title;
  $("sfGame").value = s.game;
  $("sfVersion").value = s.version || "v1.0";
  $("sfStatus").value = s.status || "Hoạt động";
  $("sfTags").value = (s.tags || []).join(", ");
  if ($("sfHighlight")) $("sfHighlight").value = s.highlight || "auto";
  $("sfDesc").value = s.description;
  $("sfNotes").value = s.notes || "";
  $("sfCode").value = s.code;
  $("sfSubmitBtn").textContent = "Lưu cập nhật";
  $("sfCancelEditBtn").classList.remove("hidden");
  switchAdminTab("upload");
}

function resetScriptForm() {
  $("scriptForm").reset();
  $("sfId").value = "";
  $("sfVersion").value = "v1.0";
  if ($("sfHighlight")) $("sfHighlight").value = "auto";
  $("sfSubmitBtn").textContent = "Đăng Script";
  $("sfCancelEditBtn").classList.add("hidden");
}

async function duplicateScript(id) {
  if (!isAdmin()) return openAuthModal("login");
  const s = scripts.find((x) => x.id === id);
  if (!s) return;
  const copyId = fbSafeKey(`${s.id}-${Date.now().toString(36)}`);
  const copy = normalizeScriptObj({
    ...s,
    id: copyId,
    title: `${s.title} (Bản sao)`,
    author: session.username,
    createdAt: todayStr(),
    createdAtMs: Date.now(),
    updatedAtMs: Date.now(),
    views: 0,
    copies: 0
  }, copyId);
  try {
    await fbDbRequest(`scripts/${encodeURIComponent(copyId)}`, { method: "PUT", body: copy }, true);
    fbHasEverSyncedScripts = true;
    fbRemoteScriptsState = "loaded";
    if (!scripts.some((x) => x.id === copy.id)) scripts.unshift(copy);
    scripts = sortScriptsList(scripts, "newest");
    writeLS(STORAGE.SCRIPTS, scripts);
    syncUiAfterScriptsChange();
    toast("Đã nhân bản script lên Database!");
  } catch (err) {
    if (err.message === "AUTH_REQUIRED" || err.status === 401) handleFbSessionExpired();
    else toast(formatFbWriteError(err));
  }
}

async function deleteScript(id) {
  if (!isAdmin()) return openAuthModal("login");
  if (!confirm("Xóa script này khỏi Database (mọi máy sẽ không còn thấy nữa)?")) return;
  const safeId = fbSafeKey(id);
  try {
    await fbDbRequest(`scripts/${encodeURIComponent(safeId)}`, { method: "DELETE" }, true);
    scripts = scripts.filter((x) => x.id !== id && fbSafeKey(x.id) !== safeId);
    fbHasEverSyncedScripts = true;
    fbRemoteScriptsState = scripts.length ? "loaded" : "empty";
    writeLS(STORAGE.SCRIPTS, scripts);
    $("scriptModal").classList.add("hidden");
    syncUiAfterScriptsChange();
    toast("Đã xóa script khỏi Database.");
  } catch (err) {
    if (err.message === "AUTH_REQUIRED" || err.status === 401) handleFbSessionExpired();
    else toast(formatFbWriteError(err));
  }
}

function renderAdminUserTable() {
  const table = $("adminUserTable");
  if (!table) return;

  const memberRows = getMemberRowsOnly();
  const rootRowHtml = `
    <tr>
      <td><strong>@admin</strong></td>
      <td><span class="role-badge admin">admin</span></td>
      <td>Hoạt động</td>
      <td>—</td>
      <td><span class="muted small">Admin gốc Database (${esc(FIREBASE_CONFIG.adminEmail)})</span></td>
    </tr>
  `;

  let bodyHtml = rootRowHtml;

  if (fbRemoteUsersState === "denied") {
    bodyHtml += `
      <tr>
        <td colspan="5" class="muted small">
          Database chặn đọc danh sách thành viên (403). Vui lòng cập nhật Rules cho nhánh <code>users</code> bằng đúng UID Admin của bạn.
        </td>
      </tr>
    `;
  } else if (fbRemoteUsersState === "error") {
    bodyHtml += `
      <tr>
        <td colspan="5" class="muted small">
          Chưa tải được danh sách thành viên từ Database — bấm “↻ Tải lại Database” phía trên để thử lại.
        </td>
      </tr>
    `;
  } else if (fbRemoteUsersState === "idle") {
    bodyHtml += `
      <tr>
        <td colspan="5" class="muted small">Đang tải danh sách thành viên từ Database...</td>
      </tr>
    `;
  } else if (!memberRows.length) {
    bodyHtml += `
      <tr>
        <td colspan="5" class="muted small">Chưa có thành viên nào đăng ký qua Database Authentication.</td>
      </tr>
    `;
  } else {
    bodyHtml += memberRows.map((u) => `
      <tr>
        <td><strong>@${esc(u.username)}</strong></td>
        <td><span class="role-badge">member</span></td>
        <td>${u.banned ? "Bị khóa" : "Hoạt động"}</td>
        <td>${esc(u.createdAt || "")}</td>
        <td>
          <div class="row-actions">
            <button class="btn btn-xs btn-ghost" data-uact="ban" data-uid="${esc(u.uid)}">${u.banned ? "Mở khóa" : "Khóa"}</button>
            <button class="btn btn-xs btn-danger" data-uact="del" data-uid="${esc(u.uid)}">Xóa hồ sơ</button>
          </div>
        </td>
      </tr>
    `).join("");
  }

  table.innerHTML = bodyHtml;

  table.querySelectorAll("button").forEach((b) => {
    b.addEventListener("click", async () => {
      if (!isAdmin()) return openAuthModal("login");
      const uid = b.dataset.uid;
      const target = fbUsersMap[uid];
      if (!target || isRootAdminProfile(target)) return;

      const act = b.dataset.uact;
      const uname = target.username;
      const unameLower = String(target.usernameLower || uname).toLowerCase();

      if (act === "ban") {
        const nextBanned = !target.banned;
        b.disabled = true;
        try {
          await fbDbRequest(`users/${encodeURIComponent(uid)}`, {
            method: "PATCH",
            body: { banned: nextBanned, updatedAtMs: Date.now() }
          }, true);
          fbUsersMap[uid] = { ...target, banned: nextBanned, updatedAtMs: Date.now() };
          syncUsersArrayFromMap();
          renderAdminUserTable();
          toast(nextBanned ? `Đã khóa tài khoản @${uname}.` : `Đã mở khóa tài khoản @${uname}.`);
        } catch (err) {
          if (err.message === "AUTH_REQUIRED" || err.status === 401) handleFbSessionExpired();
          else toast(formatFbWriteError(err));
          b.disabled = false;
        }
      }

      if (act === "del") {
        if (!confirm(`Xóa hồ sơ thành viên @${uname} khỏi Database?\n(Họ sẽ bị đăng xuất và không thể đăng nhập hay bình luận trên web. Để xóa luôn tài khoản gốc và cho phép người khác dùng lại username này, hãy xóa thêm trong Database Console → Authentication → Users.)`)) {
          return;
        }
        b.disabled = true;
        try {
          await fbDbRequest(`users/${encodeURIComponent(uid)}`, { method: "DELETE" }, true);
          fbDbRequest(`usernames/${encodeURIComponent(unameLower)}`, { method: "DELETE" }, true).catch(() => {});
          delete fbUsersMap[uid];
          syncUsersArrayFromMap();
          fbRemoteUsersState = getMemberRowsOnly().length > 0 ? "loaded" : "empty";
          renderUserCounts();
          renderAdminUserTable();
          updateFbSyncBar();
          toast(`Đã xóa hồ sơ @${uname} khỏi Database.`);
        } catch (err) {
          if (err.message === "AUTH_REQUIRED" || err.status === 401) handleFbSessionExpired();
          else toast(formatFbWriteError(err));
          b.disabled = false;
        }
      }
    });
  });
}

function downloadBlob(content, filename, type) {
  const blob = new Blob([content], { type });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = filename;
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 1500);
}

/* =====================================================================
   YOUTUBE MUSIC PLAYER — TÌM KIẾM XOAY VÒNG + DANH SÁCH KẾT HỢP (MIX)
   ===================================================================== */

function showMusicWidget(show) {
  $("musicWidget").classList.toggle("hidden", !show);
  $("musicFab").classList.toggle("hidden", show);
  requestAnimationFrame(updateYtBoxVisibility);
}

function switchMwTab(tab) {
  ["player", "search", "queue"].forEach((t) => {
    const cap = t.charAt(0).toUpperCase() + t.slice(1);
    $(`mwTab${cap}`).classList.toggle("active", t === tab);
    $(`mwPane${cap}`).classList.toggle("hidden", t !== tab);
  });
  requestAnimationFrame(updateYtBoxVisibility);
}

function extractYouTubeId(input) {
  const s = String(input || "").trim();
  if (/^[a-zA-Z0-9_-]{11}$/.test(s)) return s;
  const m = s.match(/(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/)|youtu\.be\/|\/watch\?v=)([a-zA-Z0-9_-]{11})/);
  return m ? m[1] : null;
}

async function fetchJsonTimeout(url, ms = 5000) {
  const ctrl = new AbortController();
  const id = setTimeout(() => ctrl.abort(), ms);
  try {
    const res = await fetch(url, { signal: ctrl.signal });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return await res.json();
  } finally {
    clearTimeout(id);
  }
}

function markCooldown(base, ms = 45000) {
  instanceCooldown.set(base, Date.now() + ms);
}

function getRotatedPool(list) {
  const now = Date.now();
  const clean = (list || []).map((u) => u.replace(/\/+$/, "")).filter(Boolean);
  if (!clean.length) return [];
  const healthy = clean.filter((u) => (instanceCooldown.get(u) || 0) <= now);
  const pool = healthy.length ? healthy : clean; // Nếu tất cả đang cooldown thì tự reset để thử lại
  if (!healthy.length) clean.forEach((u) => instanceCooldown.delete(u));
  const shift = rrCursor % pool.length;
  rrCursor++;
  return pool.slice(shift).concat(pool.slice(0, shift));
}

// Chạy song song từng nhóm 3 server, lấy kết quả trả về nhanh nhất & hợp lệ
async function racePool(urls, fn, batchSize = 3) {
  const rotated = getRotatedPool(urls);
  for (let i = 0; i < rotated.length; i += batchSize) {
    const batch = rotated.slice(i, i + batchSize);
    try {
      const winner = await Promise.any(batch.map(async (base) => {
        try {
          const out = await fn(base);
          if (!out) throw new Error("empty");
          return out;
        } catch (err) {
          markCooldown(base, 45000);
          throw err;
        }
      }));
      if (winner) return winner;
    } catch {
      // Thử nhóm tiếp theo
    }
  }
  return null;
}

// Chuẩn hóa tên bài hát để lọc trùng (tránh playlist toàn bản remix/live của cùng 1 bài)
function normalizeSongTitle(title) {
  return String(title || "")
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/đ/g, "d")
    .replace(/[\(\[\{][^\)\]\}]*[\)\]\}]/g, " ")
    .replace(/\b(official|mv|music|video|audio|lyric|lyrics|live|remix|cover|karaoke|beat|hd|4k|speed up|sped up|slowed|lofi|acoustic|full|ver|version|ft|feat)\b/g, " ")
    .replace(/[^a-z0-9\s]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function extractCoreSongName(title) {
  // Lấy phần chính trước dấu | hoặc sau dấu -
  const beforePipe = String(title || "").split("|")[0];
  const parts = beforePipe.split(/\s[-–—]\s/).map((p) => normalizeSongTitle(p)).filter(Boolean);
  if (parts.length >= 2) {
    // Thường dạng "Ca Sĩ - Tên Bài" hoặc "Tên Bài - Ca Sĩ" -> trả về mảng cả 2 vế
    return parts;
  }
  const norm = normalizeSongTitle(beforePipe);
  return norm ? [norm] : [];
}

function isSameSongTitle(titleA, titleB) {
  const partsA = extractCoreSongName(titleA);
  const partsB = extractCoreSongName(titleB);
  const fullA = normalizeSongTitle(titleA);
  const fullB = normalizeSongTitle(titleB);
  if (!fullA || !fullB) return false;
  if (fullA === fullB) return true;

  for (const a of partsA) {
    if (a.length < 4) continue;
    for (const b of partsB) {
      if (b.length < 4) continue;
      if (a === b || (a.length >= 5 && b.includes(a)) || (b.length >= 5 && a.includes(b))) {
        return true;
      }
    }
  }

  // So sánh độ trùng từ
  const wordsA = new Set(fullA.split(" ").filter((w) => w.length > 1));
  const wordsB = new Set(fullB.split(" ").filter((w) => w.length > 1));
  if (!wordsA.size || !wordsB.size) return false;
  let common = 0;
  wordsA.forEach((w) => { if (wordsB.has(w)) common++; });
  const ratio = common / Math.min(wordsA.size, wordsB.size);
  return ratio >= 0.72;
}

// Lọc danh sách Mix đa dạng giống YouTube: loại bài trùng tên + tránh 1 kênh chiếm hết list
function filterDiverseMix(seedTrack, candidates, existingQueue = []) {
  const result = [];
  const seenIds = new Set(existingQueue.map((x) => x.id));
  const seenTitles = existingQueue.map((x) => x.title);
  const authorCounts = new Map();

  if (seedTrack) {
    seenIds.add(seedTrack.id);
    seenTitles.push(seedTrack.title);
  }

  // Ưu tiên bài đơn lẻ (dưới 10 phút) trước, video dài đẩy xuống sau
  const sorted = [...candidates].sort((a, b) => {
    const aLong = (a.duration || 0) > 600 ? 1 : 0;
    const bLong = (b.duration || 0) > 600 ? 1 : 0;
    return aLong - bLong;
  });

  for (const item of sorted) {
    if (!item || !item.id || seenIds.has(item.id)) continue;
    if (seenTitles.some((t) => isSameSongTitle(t, item.title))) continue;

    const authorKey = normalizeSongTitle(item.author || "unknown");
    const count = authorCounts.get(authorKey) || 0;
    if (authorKey && authorKey !== "youtube" && count >= 2) continue;

    seenIds.add(item.id);
    seenTitles.push(item.title);
    if (authorKey) authorCounts.set(authorKey, count + 1);
    result.push(item);

    if (result.length >= 15) break;
  }
  return result;
}

async function fetchVideoMetaOembed(videoId) {
  try {
    const meta = await fetchJsonTimeout(
      `https://noembed.com/embed?url=https://www.youtube.com/watch?v=${videoId}`,
      4000
    );
    if (meta && meta.title) {
      return {
        id: videoId,
        title: meta.title,
        author: meta.author_name || "YouTube",
        thumb: `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`,
        duration: 0
      };
    }
  } catch {}
  return {
    id: videoId,
    title: `Bài hát YouTube (${videoId})`,
    author: "YouTube",
    thumb: `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`,
    duration: 0
  };
}

/* ===== TÌM KIẾM YOUTUBE (ĐA NGUỒN + CACHE + KHÔNG BỊ KẸT BẬN) ===== */
async function searchYouTube(forceRetry = false) {
  const q = $("mwSearchInput").value.trim();
  if (!q) return;

  const mySeq = ++searchSeq;
  switchMwTab("search");

  if (forceRetry) {
    instanceCooldown.clear();
    searchCache.delete(q.toLowerCase());
  }

  // 1) Dán thẳng link hoặc Video ID YouTube -> hoạt động 100% không cần API search
  const directId = extractYouTubeId(q);
  if (directId) {
    $("mwSearchStatus").textContent = "Đang lấy thông tin link YouTube...";
    const item = await fetchVideoMetaOembed(directId);
    if (mySeq !== searchSeq) return;
    lastSearchResults = [item];
    renderSearchResults(lastSearchResults);
    $("mwSearchStatus").textContent = "Đã nhận link YouTube — đang phát & tạo Danh sách kết hợp!";
    playTrackFromSearch(0);
    return;
  }

  // 2) Kiểm tra cache (15 phút) -> tìm lại không bao giờ bị giới hạn
  const cacheKey = q.toLowerCase();
  const cached = searchCache.get(cacheKey);
  if (cached && Date.now() - cached.ts < 15 * 60 * 1000) {
    lastSearchResults = cached.items;
    $("mwSearchStatus").textContent = `Tìm thấy ${cached.items.length} bài (${cached.sourceLabel}). Bấm bài bất kỳ để tạo Mix đa dạng!`;
    renderSearchResults(cached.items);
    return;
  }

  $("mwSearchStatus").textContent = "Đang tìm bài hát trên YouTube...";
  $("mwResults").innerHTML = "";

  let results = [];
  let sourceLabel = "";

  // 3) YouTube Data API v3 (nếu admin cấu hình key -> nhanh & ổn định 100%)
  if (settings.ytApiKey && settings.ytApiKey.trim()) {
    try {
      const data = await fetchJsonTimeout(
        `https://www.googleapis.com/youtube/v3/search?part=snippet&type=video&maxResults=12&q=${encodeURIComponent(q)}&key=${encodeURIComponent(settings.ytApiKey.trim())}`,
        5500
      );
      if (Array.isArray(data.items) && data.items.length) {
        results = data.items.map((it) => ({
          id: it.id.videoId,
          title: it.snippet.title,
          author: it.snippet.channelTitle,
          thumb: it.snippet.thumbnails?.medium?.url || `https://i.ytimg.com/vi/${it.id.videoId}/hqdefault.jpg`,
          duration: 0
        }));
        sourceLabel = "YouTube API";
      }
    } catch {}
  }

  // 4) Song song Piped + Invidious (xoay vòng, lọc server lỗi, không chờ tuần tự)
  if (!results.length) {
    const pipedTask = racePool(settings.pipedInstances, async (base) => {
      const data = await fetchJsonTimeout(`${base}/search?q=${encodeURIComponent(q)}&filter=all`, 4800);
      const items = (data.items || []).filter((it) => it.url && it.url.includes("v="));
      if (!items.length) return null;
      return {
        sourceLabel: "Piped",
        items: items.slice(0, 12).map((it) => {
          const vid = extractYouTubeId(it.url);
          return {
            id: vid,
            title: it.title,
            author: it.uploaderName || "YouTube",
            thumb: it.thumbnail || `https://i.ytimg.com/vi/${vid}/hqdefault.jpg`,
            duration: it.duration || 0
          };
        }).filter((x) => x.id)
      };
    }, 3);

    const invTask = racePool(settings.invidiousInstances, async (base) => {
      const data = await fetchJsonTimeout(`${base}/api/v1/search?q=${encodeURIComponent(q)}&type=video`, 4800);
      if (!Array.isArray(data) || !data.length) return null;
      return {
        sourceLabel: "Invidious",
        items: data.slice(0, 12).map((it) => ({
          id: it.videoId,
          title: it.title,
          author: it.author || "YouTube",
          thumb: (it.videoThumbnails && it.videoThumbnails[0]?.url) || `https://i.ytimg.com/vi/${it.videoId}/hqdefault.jpg`,
          duration: it.lengthSeconds || 0
        })).filter((x) => x.id)
      };
    }, 3);

    try {
      const fastest = await Promise.any([
        pipedTask.then((r) => { if (!r) throw new Error(); return r; }),
        invTask.then((r) => { if (!r) throw new Error(); return r; })
      ]);
      results = fastest.items;
      sourceLabel = fastest.sourceLabel;
    } catch {}
  }

  if (mySeq !== searchSeq) return;

  if (!results.length) {
    $("mwSearchStatus").innerHTML = `
      Các máy chủ tìm kiếm miễn phí đang tạm nghẽn.
      <button id="mwRetrySearchBtn" class="btn btn-xs btn-primary" type="button" style="margin:4px 4px 4px 0">↻ Thử lại ngay</button>
      Hoặc dán thẳng link YouTube vào ô tìm kiếm, hay nhập YouTube API Key miễn phí trong <strong>Quản trị → Cài đặt</strong>.
    `;
    const retryBtn = $("mwRetrySearchBtn");
    if (retryBtn) retryBtn.addEventListener("click", () => searchYouTube(true));
    return;
  }

  searchCache.set(cacheKey, { ts: Date.now(), items: results, sourceLabel });
  lastSearchResults = results;
  $("mwSearchStatus").textContent = `Tìm thấy ${results.length} bài (${sourceLabel}). Ấn vào để phát & tạo Danh sách kết hợp!`;
  renderSearchResults(results);
}

function renderSearchResults(items) {
  $("mwResults").innerHTML = items.map((it, idx) => `
    <div class="mw-item" data-idx="${idx}">
      <img src="${esc(safeUrl(it.thumb))}" alt="" />
      <div class="mw-item-info">
        <div class="mw-item-title">${esc(it.title)}</div>
        <div class="mw-item-sub">${esc(it.author)}${it.duration ? " • " + fmtTime(it.duration) : ""}</div>
      </div>
      <span class="muted small">▶</span>
    </div>
  `).join("");
  $("mwResults").querySelectorAll(".mw-item").forEach((row) => {
    row.addEventListener("click", () => playTrackFromSearch(Number(row.dataset.idx)));
  });
}

/* ===== TẠO PLAYLIST "DANH SÁCH KẾT HỢP" (YOUTUBE MIX ĐA DẠNG BÀI) ===== */
async function fetchDiverseMixCandidates(seedTrack) {
  const vid = seedTrack.id;

  // Nguồn 1: YouTube Mix Radio chính chủ (RD{videoId}) qua Invidious & Piped
  const invMix = racePool(settings.invidiousInstances, async (base) => {
    const data = await fetchJsonTimeout(`${base}/api/v1/mixes/RD${vid}`, 4800);
    const list = data && Array.isArray(data.videos) ? data.videos : [];
    if (list.length < 2) return null;
    return list.map((v) => ({
      id: v.videoId,
      title: v.title,
      author: v.author || "YouTube",
      thumb: `https://i.ytimg.com/vi/${v.videoId}/hqdefault.jpg`,
      duration: v.lengthSeconds || 0
    }));
  }, 3);

  const pipedMix = racePool(settings.pipedInstances, async (base) => {
    const data = await fetchJsonTimeout(`${base}/playlists/RD${vid}`, 4800);
    const list = data && Array.isArray(data.relatedStreams) ? data.relatedStreams : [];
    if (list.length < 2) return null;
    return list.map((v) => {
      const id = extractYouTubeId(v.url);
      return {
        id,
        title: v.title,
        author: v.uploaderName || "YouTube",
        thumb: v.thumbnail || `https://i.ytimg.com/vi/${id}/hqdefault.jpg`,
        duration: v.duration || 0
      };
    }).filter((x) => x.id);
  }, 3);

  try {
    const mixList = await Promise.any([
      invMix.then((r) => { if (!r || !r.length) throw new Error(); return r; }),
      pipedMix.then((r) => { if (!r || !r.length) throw new Error(); return r; })
    ]);
    if (mixList && mixList.length) return mixList;
  } catch {}

  // Nguồn 2: Video đề xuất (recommendedVideos / relatedStreams)
  const invRec = racePool(settings.invidiousInstances, async (base) => {
    const data = await fetchJsonTimeout(`${base}/api/v1/videos/${vid}`, 4800);
    const list = data && Array.isArray(data.recommendedVideos) ? data.recommendedVideos : [];
    if (!list.length) return null;
    return list.map((v) => ({
      id: v.videoId,
      title: v.title,
      author: v.author || "YouTube",
      thumb: `https://i.ytimg.com/vi/${v.videoId}/hqdefault.jpg`,
      duration: v.lengthSeconds || 0
    }));
  }, 2);

  const pipedRec = racePool(settings.pipedInstances, async (base) => {
    const data = await fetchJsonTimeout(`${base}/streams/${vid}`, 4800);
    const list = data && Array.isArray(data.relatedStreams) ? data.relatedStreams : [];
    if (!list.length) return null;
    return list.map((v) => {
      const id = extractYouTubeId(v.url);
      return {
        id,
        title: v.title,
        author: v.uploaderName || "YouTube",
        thumb: v.thumbnail || `https://i.ytimg.com/vi/${id}/hqdefault.jpg`,
        duration: v.duration || 0
      };
    }).filter((x) => x.id);
  }, 2);

  try {
    const recList = await Promise.any([
      invRec.then((r) => { if (!r || !r.length) throw new Error(); return r; }),
      pipedRec.then((r) => { if (!r || !r.length) throw new Error(); return r; })
    ]);
    if (recList && recList.length) return recList;
  } catch {}

  // Nguồn 3: Nếu có YouTube Data API key, tìm danh sách nhạc cùng vibe (không tìm trùng tên bài gốc)
  if (settings.ytApiKey && settings.ytApiKey.trim()) {
    try {
      const artistHint = seedTrack.author && seedTrack.author !== "YouTube"
        ? `${seedTrack.author} nhạc trẻ hay nhất`
        : "nhạc trẻ Việt Nam hay nhất tuyển chọn";
      const data = await fetchJsonTimeout(
        `https://www.googleapis.com/youtube/v3/search?part=snippet&type=video&videoCategoryId=10&maxResults=18&q=${encodeURIComponent(artistHint)}&key=${encodeURIComponent(settings.ytApiKey.trim())}`,
        5000
      );
      if (Array.isArray(data.items)) {
        return data.items.map((it) => ({
          id: it.id.videoId,
          title: it.snippet.title,
          author: it.snippet.channelTitle,
          thumb: it.snippet.thumbnails?.medium?.url || `https://i.ytimg.com/vi/${it.id.videoId}/hqdefault.jpg`,
          duration: 0
        }));
      }
    } catch {}
  }

  return [];
}

async function buildYouTubeMixPlaylist(seedTrack, append = false) {
  if (!seedTrack || !$("mwAutoFillBtn").checked) return;
  const myMixSeq = ++mixSeq;
  mixLoading = true;
  if (!append) mixSeedTitle = seedTrack.title;
  renderQueue();

  const rawCandidates = await fetchDiverseMixCandidates(seedTrack);
  if (myMixSeq !== mixSeq) return;

  mixLoading = false;
  const diverse = filterDiverseMix(seedTrack, rawCandidates, queue);
  if (diverse.length) {
    queue = queue.concat(diverse);
    writeLS(STORAGE.QUEUE, queue);
    renderQueue();
    toast(`Đã tạo Danh sách kết hợp (${queue.length} bài đa dạng)!`);
  } else {
    renderQueue();
  }
}

// Khi chọn bài từ kết quả tìm kiếm: KHÔNG nhồi các bản trùng tên vào playlist!
function playTrackFromSearch(idx) {
  const chosen = lastSearchResults[idx];
  if (!chosen) return;

  if ($("mwAutoFillBtn").checked) {
    queue = [chosen];
    queueIndex = 0;
    mixSeedTitle = chosen.title;
    writeLS(STORAGE.QUEUE, queue);
    renderQueue();
    loadAndPlayTrack(chosen);
    switchMwTab("player");
    // Tự động lấy Danh sách kết hợp (YouTube Mix đa dạng bài)
    buildYouTubeMixPlaylist(chosen, false);
  } else {
    const exist = queue.findIndex((x) => x.id === chosen.id);
    if (exist >= 0) queueIndex = exist;
    else {
      queue.unshift(chosen);
      queueIndex = 0;
    }
    writeLS(STORAGE.QUEUE, queue);
    renderQueue();
    loadAndPlayTrack(queue[queueIndex]);
    switchMwTab("player");
  }
}

/* ===== PHÁT NHẠC (CHẠY LIÊN TỤC KỂ CẢ KHI CHUYỂN TAB KHÁC) ===== */
function hasBlockingOverlayAboveTogether() {
  const ids = [
    "fxPanelModal", "wifiInviteModal", "adminKickModal", "adminChatModal",
    "authModal", "scriptModal", "welcomeNoticeModal", "roomPinModal",
    "kickOverlay", "forceReloadOverlay", "banOverlay", "pairingFxOverlay"
  ];
  return ids.some((id) => {
    const el = $(id);
    return el && !el.classList.contains("hidden");
  });
}

function updateYtBoxVisibility() {
  const box = $("mwYtContainer");
  const slot = $("mwYtSlot");
  if (!box) return;
  box.classList.remove("hidden");

  // Ưu tiên 1: Dock khung YouTube vào chế độ Xem chung màn hình YouTube trong phòng Voice
  const tgModal = $("togetherModal");
  const tgSlot = $("tgVideoSlot");
  const tgModalOpen = Boolean(tgRoomCode && tgModal && !tgModal.classList.contains("hidden"));
  const tgTabAllowsVideo = window.innerWidth > 820 || tgMobileRoomTab === "video";
  const shouldShowInTogether = Boolean(
    typeof tgWatchTogetherOpen !== "undefined" &&
    tgWatchTogetherOpen &&
    tgModalOpen &&
    tgTabAllowsVideo &&
    tgSlot &&
    activePlayMode === "iframe" &&
    !hasBlockingOverlayAboveTogether()
  );

  const emptyHint = $("tgVideoEmptyHint");
  if (emptyHint) {
    emptyHint.classList.toggle("hidden", shouldShowInTogether || (activePlayMode === "iframe" && Boolean(queue[queueIndex]?.id)));
  }

  if (shouldShowInTogether) {
    const r = tgSlot.getBoundingClientRect();
    if (r.width >= 40 && r.height >= 40) {
      if (slot) slot.classList.add("hidden");
      box.classList.remove("yt-bg-hidden", "yt-floating-visible");
      box.classList.add("yt-together-visible");
      box.style.left = `${Math.round(r.left)}px`;
      box.style.top = `${Math.round(r.top)}px`;
      box.style.width = `${Math.round(r.width)}px`;
      box.style.height = `${Math.round(r.height)}px`;
      return;
    }
  }

  box.classList.remove("yt-together-visible");

  // Ưu tiên 2: Hiển thị ở widget nhạc nổi góc dưới trái
  const widgetOpen = !$("musicWidget").classList.contains("hidden");
  const fullOpen = !$("mwFull").classList.contains("hidden");
  const playerTabOpen = !$("mwPanePlayer").classList.contains("hidden");
  const shouldShow = videoVisible && activePlayMode === "iframe" && widgetOpen && fullOpen && playerTabOpen;

  if (slot) slot.classList.toggle("hidden", !shouldShow);

  if (shouldShow && slot) {
    const r = slot.getBoundingClientRect();
    box.classList.remove("yt-bg-hidden");
    box.classList.add("yt-floating-visible");
    box.style.left = `${Math.round(r.left)}px`;
    box.style.top = `${Math.round(r.top)}px`;
    box.style.width = `${Math.round(r.width)}px`;
    box.style.height = `${Math.round(r.height)}px`;
  } else {
    box.classList.remove("yt-floating-visible");
    box.classList.add("yt-bg-hidden");
    box.style.left = "";
    box.style.top = "";
    box.style.width = "";
    box.style.height = "";
  }
}

function updateMediaSession(track, isPlaying = true) {
  if (!("mediaSession" in navigator) || !track) return;
  try {
    navigator.mediaSession.metadata = new MediaMetadata({
      title: track.title || "PedatorE Music",
      artist: track.author || "YouTube",
      album: "PedatorE × YouTube",
      artwork: [
        { src: safeUrl(track.thumb), sizes: "480x360", type: "image/jpeg" }
      ]
    });
    navigator.mediaSession.playbackState = isPlaying ? "playing" : "paused";
    navigator.mediaSession.setActionHandler("play", () => {
      if (!wantsPlaying) togglePlayPause();
    });
    navigator.mediaSession.setActionHandler("pause", () => {
      if (wantsPlaying) togglePlayPause();
    });
    navigator.mediaSession.setActionHandler("previoustrack", () => playPrev());
    navigator.mediaSession.setActionHandler("nexttrack", () => playNext());
  } catch {}
}

async function resolveAudioStream(videoId) {
  const cached = audioStreamCache.get(videoId);
  if (cached && Date.now() - cached.ts < 20 * 60 * 1000) {
    return cached;
  }
  const result = await racePool(settings.pipedInstances.slice(0, 4), async (base) => {
    const data = await fetchJsonTimeout(`${base}/streams/${videoId}`, 3800);
    const audios = (data.audioStreams || []).filter((a) => a.url);
    if (!audios.length) return null;
    audios.sort((a, b) => (b.bitrate || 0) - (a.bitrate || 0));
    return {
      audioUrl: audios[0].url,
      related: Array.isArray(data.relatedStreams) ? data.relatedStreams : [],
      ts: Date.now()
    };
  }, 2);
  if (result && result.audioUrl) {
    audioStreamCache.set(videoId, result);
  }
  return result;
}

function preloadNextTrackAudio() {
  if (!queue.length || queue.length < 2 || repeatOn) return;
  const nextIdx = (queueIndex + 1) % queue.length;
  const nextTrack = queue[nextIdx];
  if (!nextTrack || !nextTrack.id) return;
  const cached = audioStreamCache.get(nextTrack.id);
  if (cached && Date.now() - cached.ts < 20 * 60 * 1000) return;
  resolveAudioStream(nextTrack.id).catch(() => {});
}

function stopCurrentPlayback(destroyIframe = false) {
  const audio = $("mwAudio");
  audio.pause();
  if (destroyIframe) {
    audio.removeAttribute("src");
    audio.load();
  }
  if (ytProgressTimer) {
    clearInterval(ytProgressTimer);
    ytProgressTimer = null;
  }
  if (ytPlayer) {
    try {
      if (destroyIframe && ytPlayer.destroy) {
        ytPlayer.destroy();
        ytPlayer = null;
        ytPlayerReady = false;
        $("mwYtContainer").innerHTML = "";
      } else if (ytPlayerReady && ytPlayer.stopVideo) {
        ytPlayer.stopVideo();
      }
    } catch {}
  }
  if (destroyIframe) {
    activePlayMode = "none";
    $("mwPlayBtn").textContent = "▶";
    $("mwMiniPlayBtn").textContent = "▶";
    if ("mediaSession" in navigator) {
      try { navigator.mediaSession.playbackState = "none"; } catch {}
    }
  }
  updateYtBoxVisibility();
}

function startYtProgressWatchdog() {
  if (ytProgressTimer) clearInterval(ytProgressTimer);
  ytProgressTimer = setInterval(() => {
    if (activePlayMode !== "iframe" || !ytPlayer || !ytPlayerReady) return;
    try {
      const cur = ytPlayer.getCurrentTime ? (ytPlayer.getCurrentTime() || 0) : 0;
      const dur = ytPlayer.getDuration ? (ytPlayer.getDuration() || 0) : 0;
      const state = ytPlayer.getPlayerState ? ytPlayer.getPlayerState() : -1;

      $("mwTimeCur").textContent = fmtTime(cur);
      $("mwTimeDur").textContent = fmtTime(dur);
      if (dur > 0) $("mwProgress").value = Math.round((cur / dur) * 100);

      if (wantsPlaying && dur > 5 && cur >= dur - 0.5 && endedHandledForSeq !== playSeq) {
        endedHandledForSeq = playSeq;
        playNext();
        return;
      }
      if (wantsPlaying && state === 0 && endedHandledForSeq !== playSeq) {
        endedHandledForSeq = playSeq;
        playNext();
      }
    } catch {}
  }, 800);
}

async function loadAndPlayTrack(track, fromTogetherSync = false, forceIframe = false) {
  if (!track) return;
  const wantVideoIframe = Boolean(forceIframe || (typeof tgWatchTogetherOpen !== "undefined" && tgWatchTogetherOpen && tgRoomCode));
  if (!fromTogetherSync && typeof togetherNotifyTrackChange === "function") {
    togetherNotifyTrackChange(track, 0, true, wantVideoIframe ? "video" : undefined);
  }
  const myPlaySeq = ++playSeq;
  wantsPlaying = true;
  endedHandledForSeq = -1;

  stopCurrentPlayback(false);

  $("mwNowTitle").textContent = track.title;
  $("mwMiniTitle").textContent = track.title;
  $("mwNowMeta").textContent = `${track.author || "YouTube"} • Đang tải...`;
  $("mwThumb").src = safeUrl(track.thumb);
  $("mwProgress").value = 0;
  $("mwTimeCur").textContent = "0:00";
  $("mwTimeDur").textContent = track.duration ? fmtTime(track.duration) : "0:00";
  renderQueue();
  updateMediaSession(track, true);

  if ($("mwAutoFillBtn").checked && queue.length >= 2 && queueIndex >= queue.length - 2 && !mixLoading) {
    buildYouTubeMixPlaylist(queue[queue.length - 1], true);
  }

  const cachedAudio = audioStreamCache.get(track.id);
  const preferDirectIframe = wantVideoIframe || (document.hidden && ytPlayer && ytPlayerReady && !cachedAudio);

  let resolved = null;
  if (!preferDirectIframe) {
    resolved = await resolveAudioStream(track.id);
    if (myPlaySeq !== playSeq) return;
  }

  if (resolved && resolved.audioUrl) {
    activePlayMode = "audio";
    $("mwModeBadge").textContent = "Audio • No-Ads";
    updateYtBoxVisibility();

    const audio = $("mwAudio");
    audio.src = resolved.audioUrl;
    audio.volume = Number($("mwVolume").value) || 0.8;
    try {
      await audio.play();
      if (myPlaySeq !== playSeq) return;
      tgMusicAutoplayBlocked = false;
      if (typeof tgUpdateAudioUnlockBanners === "function") tgUpdateAudioUnlockBanners();
      $("mwNowMeta").textContent = `${track.author || "YouTube"} • Audio không quảng cáo`;
      $("mwPlayBtn").textContent = "⏸";
      $("mwMiniPlayBtn").textContent = "⏸";
      updateMediaSession(track, true);
      setTimeout(preloadNextTrackAudio, 1500);
    } catch (playErr) {
      if (myPlaySeq !== playSeq) return;
      const errName = String(playErr?.name || "");
      const errMsg = String(playErr?.message || "");
      const isAutoplayBlock = errName === "NotAllowedError" || /notallowed|gesture|interact|autoplay|user agent/i.test(errMsg);
      if (isAutoplayBlock) {
        wantsPlaying = false;
        tgMusicAutoplayBlocked = true;
        $("mwNowMeta").textContent = `${track.author || "YouTube"} • Chạm ▶ để bật tiếng`;
        $("mwPlayBtn").textContent = "▶";
        $("mwMiniPlayBtn").textContent = "▶";
        if (typeof tgUpdateAudioUnlockBanners === "function") tgUpdateAudioUnlockBanners();
        return;
      }
      activePlayMode = "iframe";
      $("mwModeBadge").textContent = "YT NoCookie";
      $("mwNowMeta").textContent = `${track.author || "YouTube"} • YouTube Mix`;
      updateYtBoxVisibility();
      loadYouTubeIframePlayer(track.id);
      $("mwPlayBtn").textContent = "⏸";
      $("mwMiniPlayBtn").textContent = "⏸";
      return;
    }

    if ($("mwAutoFillBtn").checked && queue.length <= 1 && resolved.related.length) {
      const mapped = resolved.related.map((rel) => {
        const rid = extractYouTubeId(rel.url);
        return {
          id: rid,
          title: rel.title || "Bài liên quan",
          author: rel.uploaderName || "YouTube",
          thumb: rel.thumbnail || `https://i.ytimg.com/vi/${rid}/hqdefault.jpg`,
          duration: rel.duration || 0
        };
      }).filter((x) => x.id);
      const diverse = filterDiverseMix(track, mapped, queue);
      if (diverse.length) {
        queue = queue.concat(diverse);
        writeLS(STORAGE.QUEUE, queue);
        renderQueue();
        setTimeout(preloadNextTrackAudio, 1000);
      }
    }
    return;
  }

  activePlayMode = "iframe";
  $("mwModeBadge").textContent = "YT NoCookie";
  $("mwNowMeta").textContent = `${track.author || "YouTube"} • YouTube Mix`;
  updateYtBoxVisibility();
  loadYouTubeIframePlayer(track.id);
  $("mwPlayBtn").textContent = "⏸";
  $("mwMiniPlayBtn").textContent = "⏸";
  setTimeout(preloadNextTrackAudio, 2500);
}

async function syncNativeYouTubeMix(player, seedId) {
  if (!$("mwAutoFillBtn").checked || queue.length > 2) return;
  try {
    const ids = player.getPlaylist ? player.getPlaylist() : null;
    if (!Array.isArray(ids) || ids.length < 2) return;
    const extraIds = ids.filter((id) => id && id !== seedId && !queue.some((q) => q.id === id)).slice(0, 12);
    if (!extraIds.length) return;
    const metas = await Promise.all(extraIds.map((id) => fetchVideoMetaOembed(id)));
    const seed = queue[queueIndex] || queue[0];
    const diverse = filterDiverseMix(seed, metas, queue);
    if (diverse.length) {
      queue = queue.concat(diverse);
      writeLS(STORAGE.QUEUE, queue);
      renderQueue();
    }
  } catch {}
}

function loadYouTubeIframePlayer(videoId) {
  const wrap = $("mwYtContainer");
  updateYtBoxVisibility();

  if (ytPlayer && ytPlayerReady && typeof ytPlayer.loadVideoById === "function") {
    try {
      ytPlayer.setVolume(Math.round((Number($("mwVolume").value) || 0.8) * 100));
      ytPlayer.loadVideoById({ videoId });
      ytPlayer.playVideo();
      startYtProgressWatchdog();
      setTimeout(() => {
        if (activePlayMode === "iframe" && wantsPlaying && ytPlayer && ytPlayer.getPlayerState) {
          const st = ytPlayer.getPlayerState();
          if (st === 5 || st === -1 || st === 2) ytPlayer.playVideo();
        }
      }, 400);
      return;
    } catch {
      ytPlayer = null;
      ytPlayerReady = false;
    }
  }

  ytPendingVideoId = videoId;
  const useNativeMix = $("mwAutoFillBtn").checked && queue.length <= 1;

  const init = () => {
    const vid = ytPendingVideoId || videoId;
    wrap.innerHTML = `<div id="ytInnerPlayer"></div>`;
    const playerVars = { autoplay: 1, rel: 0, modestbranding: 1, playsinline: 1 };
    if (useNativeMix) {
      playerVars.listType = "playlist";
      playerVars.list = `RD${vid}`;
    }
    ytPlayerReady = false;
    ytPlayer = new YT.Player("ytInnerPlayer", {
      host: "https://www.youtube-nocookie.com",
      videoId: vid,
      playerVars,
      events: {
        onReady: (e) => {
          ytPlayerReady = true;
          e.target.setVolume(Math.round((Number($("mwVolume").value) || 0.8) * 100));
          if (ytPendingVideoId && ytPendingVideoId !== vid) {
            e.target.loadVideoById({ videoId: ytPendingVideoId });
          }
          if (wantsPlaying && activePlayMode === "iframe") {
            e.target.playVideo();
          }
          if (useNativeMix) setTimeout(() => syncNativeYouTubeMix(e.target, vid), 1500);
          startYtProgressWatchdog();
        },
        onStateChange: (e) => {
          if (activePlayMode !== "iframe") return;
          if (e.data === YT.PlayerState.ENDED) {
            if (endedHandledForSeq !== playSeq) {
              endedHandledForSeq = playSeq;
              playNext();
            }
          } else if (e.data === YT.PlayerState.PLAYING) {
            $("mwPlayBtn").textContent = "⏸";
            $("mwMiniPlayBtn").textContent = "⏸";
            updateMediaSession(queue[queueIndex], true);
            if (useNativeMix && queue.length <= 1) syncNativeYouTubeMix(e.target, ytPendingVideoId || vid);
          } else if (e.data === YT.PlayerState.PAUSED) {
            $("mwPlayBtn").textContent = "▶";
            $("mwMiniPlayBtn").textContent = "▶";
            updateMediaSession(queue[queueIndex], false);
          } else if (e.data === YT.PlayerState.CUED && wantsPlaying) {
            e.target.playVideo();
          }
        },
        onError: () => {
          if (activePlayMode === "iframe" && wantsPlaying && queue.length > 1) {
            playNext();
          }
        }
      }
    });
  };

  if (window.YT && window.YT.Player) {
    init();
    return;
  }

  window.onYouTubeIframeAPIReady = () => {
    ytApiLoading = false;
    if (activePlayMode === "iframe" && ytPendingVideoId) init();
  };

  if (!document.getElementById("ytIframeApiScript") && !ytApiLoading) {
    ytApiLoading = true;
    const tag = document.createElement("script");
    tag.id = "ytIframeApiScript";
    tag.src = "https://www.youtube.com/iframe_api";
    document.head.appendChild(tag);
  }
}

function togglePlayPause(fromTogetherSync = false) {
  if (activePlayMode === "audio") {
    const a = $("mwAudio");
    if (!a.src && queue.length) return loadAndPlayTrack(queue[queueIndex >= 0 ? queueIndex : 0], fromTogetherSync);
    if (a.paused) {
      wantsPlaying = true;
      a.play().catch(() => {});
      $("mwPlayBtn").textContent = "⏸";
      $("mwMiniPlayBtn").textContent = "⏸";
      updateMediaSession(queue[queueIndex], true);
      if (!fromTogetherSync && typeof togetherNotifyPlayState === "function") togetherNotifyPlayState(true);
    } else {
      wantsPlaying = false;
      a.pause();
      $("mwPlayBtn").textContent = "▶";
      $("mwMiniPlayBtn").textContent = "▶";
      updateMediaSession(queue[queueIndex], false);
      if (!fromTogetherSync && typeof togetherNotifyPlayState === "function") togetherNotifyPlayState(false);
    }
  } else if (activePlayMode === "iframe" && ytPlayer && ytPlayerReady && ytPlayer.getPlayerState) {
    const st = ytPlayer.getPlayerState();
    if (st === 1) {
      wantsPlaying = false;
      ytPlayer.pauseVideo();
      if (!fromTogetherSync && typeof togetherNotifyPlayState === "function") togetherNotifyPlayState(false);
    } else {
      wantsPlaying = true;
      ytPlayer.playVideo();
      if (!fromTogetherSync && typeof togetherNotifyPlayState === "function") togetherNotifyPlayState(true);
    }
  } else if (queue.length) {
    queueIndex = queueIndex >= 0 ? queueIndex : 0;
    loadAndPlayTrack(queue[queueIndex], fromTogetherSync);
  }
}

function playNext() {
  if (!queue.length) return;
  if (repeatOn && queueIndex >= 0) return loadAndPlayTrack(queue[queueIndex]);
  if (shuffleOn && queue.length > 1) {
    let next = queueIndex;
    while (next === queueIndex) next = Math.floor(Math.random() * queue.length);
    queueIndex = next;
  } else {
    queueIndex = (queueIndex + 1) % queue.length;
  }
  loadAndPlayTrack(queue[queueIndex]);
}

function playPrev() {
  if (!queue.length) return;
  queueIndex = (queueIndex - 1 + queue.length) % queue.length;
  loadAndPlayTrack(queue[queueIndex]);
}

function renderQueue() {
  $("mwQueueCount").textContent = queue.length;
  const box = $("mwQueueList");

  if (!queue.length) {
    box.innerHTML = `<div class="muted small">Playlist trống. Tìm và chọn 1 bài hát để tự động tạo <strong>Danh sách kết hợp</strong> đa dạng giống YouTube!</div>`;
    return;
  }

  const headerHtml = `
    <div class="mw-item" style="background:rgba(108,92,231,0.16);border:1px solid rgba(162,155,254,0.35);cursor:default;margin-bottom:4px">
      <div class="mw-item-info">
        <div class="mw-item-title">Danh sách kết hợp${mixSeedTitle ? " – " + esc(mixSeedTitle) : ""}</div>
        <div class="mw-item-sub">${mixLoading ? "Đang trộn thêm các bài liên quan..." : "Mix tự động • Đa dạng ca sĩ & bài hát"}</div>
      </div>
      <button id="mwRefreshMixBtn" class="btn btn-xs btn-ghost" type="button" title="Làm mới Mix">↻ Mix</button>
    </div>
  `;

  box.innerHTML = headerHtml + queue.map((t, idx) => `
    <div class="mw-item ${idx === queueIndex ? "playing" : ""}" data-qidx="${idx}">
      <img src="${esc(safeUrl(t.thumb))}" alt="" />
      <div class="mw-item-info">
        <div class="mw-item-title">${idx === queueIndex ? "▶ " : ""}${esc(t.title)}</div>
        <div class="mw-item-sub">${esc(t.author || "YouTube")}${t.duration ? " • " + fmtTime(t.duration) : ""}</div>
      </div>
      <button class="icon-btn sm" data-qdel="${idx}" type="button" title="Xóa">×</button>
    </div>
  `).join("");

  const refreshBtn = $("mwRefreshMixBtn");
  if (refreshBtn) {
    refreshBtn.addEventListener("click", () => {
      const seed = queue[queueIndex] || queue[0];
      if (!seed) return;
      queue = [seed];
      queueIndex = 0;
      instanceCooldown.clear();
      buildYouTubeMixPlaylist(seed, false);
    });
  }

  box.querySelectorAll(".mw-item[data-qidx]").forEach((row) => {
    row.addEventListener("click", (e) => {
      if (e.target.closest("[data-qdel]")) return;
      queueIndex = Number(row.dataset.qidx);
      loadAndPlayTrack(queue[queueIndex]);
    });
  });

  box.querySelectorAll("[data-qdel]").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      const idx = Number(btn.dataset.qdel);
      queue.splice(idx, 1);
      if (idx === queueIndex) queueIndex = -1;
      else if (idx < queueIndex) queueIndex--;
      writeLS(STORAGE.QUEUE, queue);
      renderQueue();
    });
  });
}

/* ===== WIRE EVENTS ===== */
function bindEvents() {
  const banExitBtn = $("banExitBtn");
  if (banExitBtn) banExitBtn.addEventListener("click", finishBanRedirect);

  $("introSkipBtn").addEventListener("click", finishIntro);
  $("musicYesBtn").addEventListener("click", handleMusicYes);
  $("musicNoBtn").addEventListener("click", handleMusicNo);
  $("announcementClose").addEventListener("click", () => $("announcementBar").classList.add("hidden"));

  $("brandHomeLink").addEventListener("click", (e) => { e.preventDefault(); goHome(); });
  $("navHomeBtn").addEventListener("click", goHome);
  $("navFavBtn").addEventListener("click", goFavs);
  $("navMusicBtn").addEventListener("click", () => showMusicWidget(true));
  $("navAdminBtn").addEventListener("click", goAdmin);
  $("adminBackHomeBtn").addEventListener("click", goHome);
  $("navAuthBtn").addEventListener("click", () => openAuthModal("login"));
  $("logoutBtn").addEventListener("click", () => {
    clearLocalAuthState();
    updateAuthUI();
    renderUserCounts();
    updateFbSyncBar();
    if (currentView === "admin") goHome();
    sendPresencePing(true);
    toast("Đã đăng xuất.");
  });

  $("scriptSearchInput").addEventListener("input", renderScripts);
  $("sortSelect").addEventListener("change", renderScripts);
  document.addEventListener("keydown", (e) => {
    if (e.key === "/" && !/INPUT|TEXTAREA/.test(document.activeElement.tagName)) {
      e.preventDefault();
      $("scriptSearchInput").focus();
    }
    if (e.key === "Escape") {
      if (banSequenceActive || kickOverlayActive || forceReloadTriggered) return;
      $("scriptModal").classList.add("hidden");
      $("authModal").classList.add("hidden");
      $("adminKickModal").classList.add("hidden");
      closeAdminChatModal();
      if (!$("welcomeNoticeModal").classList.contains("hidden")) closeWelcomeNoticeModal();
    }
  });

  $("smCloseBtn").addEventListener("click", () => { $("scriptModal").classList.add("hidden"); sendPresencePing(true); });
  $("scriptModal").addEventListener("click", (e) => { if (e.target === $("scriptModal")) { $("scriptModal").classList.add("hidden"); sendPresencePing(true); } });
  $("smLikeBtn").addEventListener("click", () => { if (activeScriptId) toggleFav(activeScriptId); });
  $("smCopyBtn").addEventListener("click", async () => {
    const s = scripts.find((x) => x.id === activeScriptId);
    if (!s) return;
    const ok = await copyTextSafe(s.code);
    if (ok) {
      s.copies = (Number(s.copies) || 0) + 1;
      writeLS(STORAGE.SCRIPTS, scripts);
      bumpScriptCounter(s.id, "copies");
      $("smCopies").textContent = s.copies;
      $("smCopyBtn").textContent = "✓ Đã copy!";
      renderStats();
      renderScripts();
      toast("Đã copy script vào clipboard!");
      setTimeout(() => { $("smCopyBtn").textContent = "📋 Copy Script"; }, 1800);
    } else toast("Không thể copy tự động — hãy bôi đen mã và nhấn Ctrl+C.");
  });
  $("smDownloadBtn").addEventListener("click", () => {
    const s = scripts.find((x) => x.id === activeScriptId);
    if (!s) return;
    downloadBlob(s.code, `${s.id}.lua`, "text/plain;charset=utf-8");
  });
  $("smEditBtn").addEventListener("click", () => {
    $("scriptModal").classList.add("hidden");
    goAdmin();
    loadScriptIntoForm(activeScriptId);
  });
  $("smDeleteBtn").addEventListener("click", () => deleteScript(activeScriptId));
  $("smCommentForm").addEventListener("submit", async (e) => {
    e.preventDefault();
    if (!session || !fbAuth) return openAuthModal("login");
    const text = $("smCommentInput").value.trim();
    if (!text || !activeScriptId) return;
    if (text.length > 500) {
      toast("Bình luận tối đa 500 ký tự.");
      return;
    }

    const btn = $("smCommentForm").querySelector('button[type="submit"]');
    if (btn) btn.disabled = true;
    try {
      if (!isAdmin()) {
        const alive = await verifyCurrentMemberSession();
        if (!alive) return;
      }
      const sid = fbSafeKey(activeScriptId);
      const entry = {
        uid: fbAuth.localId || session.uid || "",
        user: session.username,
        date: todayStr(),
        createdAtMs: Date.now(),
        text
      };
      const res = await fbDbRequest(`comments/${encodeURIComponent(sid)}`, { method: "POST", body: entry }, true);
      const pushKey = (res && res.name) ? res.name : `local_${Date.now()}`;
      fbCommentsMap[sid] = fbCommentsMap[sid] || {};
      fbCommentsMap[sid][pushKey] = { ...entry, id: pushKey };
      syncCommentsArrayFromMap(sid);
      $("smCommentInput").value = "";
      renderComments(activeScriptId);
      toast("Đã gửi bình luận!");
    } catch (err) {
      if (err.message === "AUTH_REQUIRED" || err.status === 401) {
        handleFbSessionExpired();
      } else if (err.status === 403 || /permission denied/i.test(String(err.message))) {
        const alive = isAdmin() ? true : await verifyCurrentMemberSession();
        if (alive) toast("Database từ chối gửi bình luận (403) — kiểm tra lại Rules nhánh comments.");
      } else {
        toast("Không gửi được bình luận lên Database — thử lại sau.");
      }
    } finally {
      if (btn) btn.disabled = false;
    }
  });

  $("authCloseBtn").addEventListener("click", () => $("authModal").classList.add("hidden"));
  $("tabLogin").addEventListener("click", () => switchAuthTab("login"));
  $("tabRegister").addEventListener("click", () => switchAuthTab("register"));
  $("loginForm").addEventListener("submit", handleLogin);
  $("registerForm").addEventListener("submit", handleRegister);

  document.querySelectorAll(".admin-tab").forEach((b) => {
    b.addEventListener("click", () => switchAdminTab(b.dataset.tab));
  });
  $("adminScriptFilter").addEventListener("input", renderAdminScriptTable);
  $("sfCancelEditBtn").addEventListener("click", resetScriptForm);
  $("scriptForm").addEventListener("submit", async (e) => {
    e.preventDefault();
    if (!isAdmin()) {
      toast("Vui lòng đăng nhập tài khoản Admin Database!");
      openAuthModal("login");
      return;
    }
    const editId = $("sfId").value.trim();
    const tags = $("sfTags").value.split(",").map((x) => x.trim()).filter(Boolean);
    const payload = {
      title: $("sfTitle").value.trim(),
      game: $("sfGame").value.trim(),
      version: $("sfVersion").value.trim() || "v1.0",
      status: $("sfStatus").value,
      tags,
      highlight: $("sfHighlight") ? $("sfHighlight").value : "auto",
      description: $("sfDesc").value.trim(),
      notes: $("sfNotes").value.trim(),
      code: $("sfCode").value
    };
    if (!payload.title || !payload.code) {
      toast("Vui lòng nhập đầy đủ Tiêu đề và Mã nguồn script!");
      return;
    }

    const submitBtn = $("sfSubmitBtn");
    submitBtn.disabled = true;
    submitBtn.textContent = editId ? "Đang lưu lên Database..." : "Đang đăng lên Database...";

    try {
      if (editId) {
        const safeId = fbSafeKey(editId);
        const existing = scripts.find((x) => x.id === editId || fbSafeKey(x.id) === safeId) || {};
        const updated = normalizeScriptObj({
          ...existing,
          ...payload,
          id: safeId,
          updatedAtMs: Date.now()
        }, safeId);
        await fbDbRequest(`scripts/${encodeURIComponent(safeId)}`, { method: "PUT", body: updated }, true);
        const idx = scripts.findIndex((x) => x.id === editId || fbSafeKey(x.id) === safeId);
        if (idx >= 0) scripts[idx] = updated;
        else scripts.unshift(updated);
        fbRemoteScriptsState = "loaded";
        fbHasEverSyncedScripts = true;
        scripts = sortScriptsList(scripts, "newest");
        writeLS(STORAGE.SCRIPTS, scripts);
        toast("Đã cập nhật script lên Database — mọi máy đều thấy ngay!");
      } else {
        const newId = slugifyScriptId(payload.title);
        const newScript = normalizeScriptObj({
          id: newId,
          ...payload,
          author: session.username,
          createdAt: todayStr(),
          createdAtMs: Date.now(),
          updatedAtMs: Date.now(),
          views: 0,
          copies: 0
        }, newId);

        if (fbRemoteScriptsState === "empty" && scripts.length > 0) {
          const pushAll = confirm(
            `Database hiện chưa có script nào.\nBạn muốn đẩy luôn ${scripts.length} script hiện có cùng script mới này lên Database không?\n(Bấm Cancel nếu chỉ muốn đăng riêng script mới này.)`
          );
          if (pushAll) {
            const merged = [newScript, ...scripts];
            await fbDbRequest("scripts", { method: "PUT", body: scriptsArrayToMap(merged) }, true);
            scripts = sortScriptsList(merged, "newest");
          } else {
            await fbDbRequest(`scripts/${encodeURIComponent(newId)}`, { method: "PUT", body: newScript }, true);
            scripts = [newScript];
          }
        } else {
          await fbDbRequest(`scripts/${encodeURIComponent(newId)}`, { method: "PUT", body: newScript }, true);
          if (!scripts.some((x) => x.id === newId)) scripts.unshift(newScript);
          scripts = sortScriptsList(scripts, "newest");
        }
        fbRemoteScriptsState = "loaded";
        fbHasEverSyncedScripts = true;
        writeLS(STORAGE.SCRIPTS, scripts);
        toast("Đã đăng script lên Database — mọi máy đều thấy ngay!");
      }
      resetScriptForm();
      syncUiAfterScriptsChange();
      switchAdminTab("scripts");
    } catch (err) {
      if (err.message === "AUTH_REQUIRED" || err.status === 401) handleFbSessionExpired();
      else toast(formatFbWriteError(err));
    } finally {
      submitBtn.disabled = false;
      submitBtn.textContent = $("sfId").value.trim() ? "Lưu cập nhật" : "Đăng Script";
    }
  });

  $("saveSettingsBtn").addEventListener("click", () => {
    settings = {
      ...settings,
      ytApiKey: $("setYtKey").value.trim(),
      pipedInstances: $("setPipedList").value.split("\n").map((x) => x.trim()).filter(Boolean),
      invidiousInstances: $("setInvidiousList").value.split("\n").map((x) => x.trim()).filter(Boolean),
      logoPath: $("setLogoPath").value.trim() || "logo.jpg",
      subtitle: $("setSubtitle").value.trim(),
      announcement: $("setAnnouncement").value.trim(),
      introEnabled: $("setIntroEnabled").checked,
      collabEnabled: $("setCollabEnabled").checked,
      autoFill: $("setAutoFill").checked
    };
    instanceCooldown.clear();
    writeLS(STORAGE.SETTINGS, settings);
    applyBranding();
    if (typeof applySeasonalFx === "function") applySeasonalFx();
    $("mwAutoFillBtn").checked = Boolean(settings.autoFill);
    toast("Đã lưu cài đặt!");
  });

  $("exportScriptsBtn").addEventListener("click", () => {
    downloadBlob(JSON.stringify(scripts, null, 2), "scripts.json", "application/json");
    toast("Đã xuất file sao lưu scripts.json!");
  });
  $("importScriptsInput").addEventListener("change", (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = async () => {
      try {
        const parsed = JSON.parse(reader.result);
        const normalized = normalizeFirebaseScripts(parsed);
        if (!normalized.length && !(Array.isArray(parsed) || (parsed && typeof parsed === "object"))) {
          throw new Error("Invalid JSON");
        }
        scripts = normalized;
        writeLS(STORAGE.SCRIPTS, scripts);
        if (isAdmin() && fbAuth) {
          if (confirm(`Đã đọc ${scripts.length} script từ file. Bạn có muốn đồng bộ đè lên Database ngay không?`)) {
            try {
              await pushAllScriptsToFirebase(false);
            } catch (err) {
              if (err.message === "AUTH_REQUIRED" || err.status === 401) handleFbSessionExpired();
              else toast(formatFbWriteError(err));
            }
          }
        }
        syncUiAfterScriptsChange();
        toast(`Đã nhập ${scripts.length} script từ file JSON!`);
      } catch {
        toast("File JSON không hợp lệ.");
      } finally {
        e.target.value = "";
      }
    };
    reader.readAsText(file);
  });
  $("replayIntroBtn").addEventListener("click", () => { goHome(); startIntroSequence(true); });
  $("resetAllBtn").addEventListener("click", () => {
    if (!confirm("Xóa bộ nhớ tạm trên máy này và tải lại dữ liệu mới nhất từ Database? (Không xóa script trên Database)")) return;
    localStorage.removeItem(STORAGE.SCRIPTS);
    localStorage.removeItem(STORAGE.SETTINGS);
    localStorage.removeItem(STORAGE.COMMENTS);
    location.reload();
  });

  // Music Player
  $("musicFab").addEventListener("click", () => showMusicWidget(true));
  $("mwCloseBtn").addEventListener("click", () => showMusicWidget(false));
  $("mwMinimizeBtn").addEventListener("click", () => {
    $("mwFull").classList.add("hidden");
    $("mwMiniBar").classList.remove("hidden");
    requestAnimationFrame(updateYtBoxVisibility);
  });
  $("mwMiniExpandBtn").addEventListener("click", () => {
    $("mwMiniBar").classList.add("hidden");
    $("mwFull").classList.remove("hidden");
    requestAnimationFrame(updateYtBoxVisibility);
  });
  $("mwVideoToggleBtn").addEventListener("click", () => {
    videoVisible = !videoVisible;
    updateYtBoxVisibility();
    toast(videoVisible ? "Đã bật khung video thu nhỏ" : "Đã chuyển sang chế độ gọn (ẩn video)");
  });
  window.addEventListener("resize", () => updateYtBoxVisibility());
  const mwPanePlayer = $("mwPanePlayer");
  if (mwPanePlayer) mwPanePlayer.addEventListener("scroll", () => updateYtBoxVisibility());

  $("mwTabPlayer").addEventListener("click", () => switchMwTab("player"));
  $("mwTabSearch").addEventListener("click", () => switchMwTab("search"));
  $("mwTabQueue").addEventListener("click", () => switchMwTab("queue"));
  $("mwSearchBtn").addEventListener("click", () => searchYouTube(false));
  $("mwSearchInput").addEventListener("keydown", (e) => { if (e.key === "Enter") searchYouTube(false); });
  $("mwPlayBtn").addEventListener("click", togglePlayPause);
  $("mwMiniPlayBtn").addEventListener("click", togglePlayPause);
  $("mwNextBtn").addEventListener("click", playNext);
  $("mwPrevBtn").addEventListener("click", playPrev);
  $("mwShuffleBtn").addEventListener("click", () => {
    shuffleOn = !shuffleOn;
    $("mwShuffleBtn").classList.toggle("active", shuffleOn);
    toast(shuffleOn ? "Đã bật trộn bài" : "Đã tắt trộn bài");
  });
  $("mwRepeatBtn").addEventListener("click", () => {
    repeatOn = !repeatOn;
    $("mwRepeatBtn").classList.toggle("active", repeatOn);
    toast(repeatOn ? "Đã bật lặp bài" : "Đã tắt lặp bài");
  });
  $("mwClearQueueBtn").addEventListener("click", () => {
    queue = [];
    queueIndex = -1;
    mixSeedTitle = "";
    writeLS(STORAGE.QUEUE, queue);
    renderQueue();
  });
  $("mwVolume").addEventListener("input", () => {
    const v = Number($("mwVolume").value);
    $("mwAudio").volume = v;
    if (ytPlayer && ytPlayer.setVolume) ytPlayer.setVolume(Math.round(v * 100));
  });
  $("mwProgress").addEventListener("input", () => {
    const pct = Number($("mwProgress").value) / 100;
    let targetSec = 0;
    if (activePlayMode === "audio" && $("mwAudio").duration) {
      targetSec = pct * $("mwAudio").duration;
      $("mwAudio").currentTime = targetSec;
    } else if (activePlayMode === "iframe" && ytPlayer && ytPlayer.getDuration) {
      targetSec = pct * ytPlayer.getDuration();
      ytPlayer.seekTo(targetSec, true);
    }
    if (typeof togetherNotifySeek === "function") togetherNotifySeek(targetSec);
  });

  $("mwAudio").addEventListener("timeupdate", () => {
    const a = $("mwAudio");
    $("mwTimeCur").textContent = fmtTime(a.currentTime);
    $("mwTimeDur").textContent = fmtTime(a.duration);
    if (a.duration) $("mwProgress").value = Math.round((a.currentTime / a.duration) * 100);
  });
  $("mwAudio").addEventListener("ended", playNext);
  $("mwAudio").addEventListener("error", () => {
    if (activePlayMode === "audio" && wantsPlaying && queue[queueIndex]) {
      activePlayMode = "iframe";
      $("mwModeBadge").textContent = "YT NoCookie";
      $("mwNowMeta").textContent = `${queue[queueIndex].author || "YouTube"} • YouTube Mix`;
      updateYtBoxVisibility();
      loadYouTubeIframePlayer(queue[queueIndex].id);
    }
  });

  document.addEventListener("visibilitychange", () => {
    if (!document.hidden && wantsPlaying) {
      if (activePlayMode === "audio" && $("mwAudio").src && $("mwAudio").paused) {
        $("mwAudio").play().catch(() => {});
      } else if (activePlayMode === "iframe" && ytPlayer && ytPlayerReady && ytPlayer.getPlayerState) {
        const st = ytPlayer.getPlayerState();
        if (st === 5 || st === -1) ytPlayer.playVideo();
      }
    }
  });

  bindNewFeatureEvents();
}


/* =====================================================================
   TÍNH NĂNG MỚI: ONLINE PRESENCE, KICK, LIVE CHAT, CTRL+F5 & THÔNG BÁO
   ===================================================================== */

function cleanCacheBusterUrl() {
  try {
    const url = new URL(window.location.href);
    if (url.searchParams.has("_v")) {
      url.searchParams.delete("_v");
      window.history.replaceState(null, "", url.pathname + url.search + url.hash);
    }
  } catch {}
}

let memFallbackDeviceId = "";

function getOrCreateDeviceId() {
  if (/^dev_[a-zA-Z0-9_-]{8,48}$/.test(memFallbackDeviceId)) return memFallbackDeviceId;
  let id = "";
  try {
    id = String(localStorage.getItem(STORAGE.DEVICE_ID) || "").trim();
  } catch {}
  if (!/^dev_[a-zA-Z0-9_-]{8,48}$/.test(id)) {
    try {
      id = String(sessionStorage.getItem(STORAGE.DEVICE_ID) || "").trim();
    } catch {}
  }
  if (/^dev_[a-zA-Z0-9_-]{8,48}$/.test(id)) {
    memFallbackDeviceId = id;
    return id;
  }

  let rand = "";
  try {
    const arr = new Uint8Array(10);
    crypto.getRandomValues(arr);
    rand = Array.from(arr, (b) => b.toString(16).padStart(2, "0")).join("");
  } catch {
    rand = (Math.random().toString(36).slice(2) + Date.now().toString(36) + "0000000000").replace(/[^a-zA-Z0-9]/g, "");
  }
  id = `dev_${rand.slice(0, 20)}`;
  memFallbackDeviceId = id;
  try { localStorage.setItem(STORAGE.DEVICE_ID, id); } catch {}
  try { sessionStorage.setItem(STORAGE.DEVICE_ID, id); } catch {}
  return id;
}

function ensureMyDeviceId() {
  if (!/^dev_[a-zA-Z0-9_-]{8,48}$/.test(myDeviceId || "")) {
    myDeviceId = getOrCreateDeviceId();
  }
  return myDeviceId;
}

function getLocalReloadToken() {
  try { return String(localStorage.getItem(STORAGE.RELOAD_TOKEN) || ""); } catch { return ""; }
}

function setLocalReloadToken(tok) {
  try { localStorage.setItem(STORAGE.RELOAD_TOKEN, String(tok || "")); } catch {}
}

function detectDeviceMeta() {
  const ua = navigator.userAgent || "";
  const isIpadDesktopUA = (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
  let os = "Khác";
  if (/Android/i.test(ua)) os = "Android";
  else if (/iPhone|iPad|iPod/i.test(ua) || isIpadDesktopUA) os = "iOS";
  else if (/Windows NT/i.test(ua)) os = "Windows";
  else if (/Mac OS X/i.test(ua)) os = "macOS";
  else if (/CrOS/i.test(ua)) os = "ChromeOS";
  else if (/Linux/i.test(ua)) os = "Linux";

  let browser = "Trình duyệt";
  if (/Zalo/i.test(ua)) browser = "Zalo";
  else if (/FBAN|FBAV|Messenger/i.test(ua)) browser = "Facebook/Messenger";
  else if (/Edg\/|EdgiOS|EdgA/i.test(ua)) browser = "Edge";
  else if (/coc_coc_browser/i.test(ua)) browser = "Cốc Cốc";
  else if (/OPR\/|Opera|OPiOS/i.test(ua)) browser = "Opera";
  else if (/Firefox\/|FxiOS/i.test(ua)) browser = "Firefox";
  else if (/CriOS/i.test(ua) || (/Chrome\//i.test(ua) && !/Chromium/i.test(ua))) browser = "Chrome";
  else if (/Safari\//i.test(ua)) browser = "Safari";

  const isCoarsePointer = Boolean(window.matchMedia && window.matchMedia("(pointer: coarse)").matches);
  const vw = window.innerWidth || window.screen?.width || 0;
  const vh = window.innerHeight || window.screen?.height || 0;
  const sw = window.screen?.width || vw;
  const sh = window.screen?.height || vh;

  let deviceType = "Desktop";
  if (/iPad|Tablet/i.test(ua) || isIpadDesktopUA) deviceType = "Tablet";
  else if (/Mobile|Android|iPhone|iPod/i.test(ua) || (isCoarsePointer && Math.min(sw, sh) <= 900)) deviceType = "Mobile";

  const category = (deviceType === "Mobile" || deviceType === "Tablet") ? "mobile" : "desktop";
  const categoryLabel = deviceType === "Tablet" ? "Máy tính bảng" : category === "mobile" ? "Điện thoại" : "Máy tính";
  const icon = category === "mobile" ? "📱" : "💻";

  return {
    os,
    browser,
    deviceType,
    category,
    categoryLabel,
    icon,
    screen: `${vw}×${vh}`,
    label: `${os} • ${browser}`
  };
}

function getCurrentPageLabel() {
  if (kickOverlayActive) return "Đang bị Kick";
  const sm = $("scriptModal");
  if (sm && !sm.classList.contains("hidden") && activeScriptId) {
    const s = scripts.find((x) => x.id === activeScriptId);
    if (s) return `Xem script: ${s.title.slice(0, 36)}`;
  }
  if (currentView === "admin") return "Bảng điều khiển Admin";
  if (currentView === "fav") return "Mục Yêu thích";
  return "Trang chủ";
}

function fmtRelativeTime(tsMs) {
  const diffSec = Math.max(0, Math.floor((Date.now() - Number(tsMs || 0)) / 1000));
  if (diffSec < 10) return "Vừa xong";
  if (diffSec < 60) return `${diffSec} giây trước`;
  const m = Math.floor(diffSec / 60);
  if (m < 60) return `${m} phút trước`;
  const h = Math.floor(m / 60);
  if (h < 24) return `${h} giờ trước`;
  return `${Math.floor(h / 24)} ngày trước`;
}

function fmtClockTime(tsMs) {
  if (!tsMs) return "";
  try {
    return new Date(Number(tsMs)).toLocaleTimeString("vi-VN", { hour: "2-digit", minute: "2-digit" });
  } catch { return ""; }
}

function fmtDateTime(tsMs) {
  if (!tsMs) return "";
  try {
    return new Date(Number(tsMs)).toLocaleString("vi-VN", {
      hour: "2-digit", minute: "2-digit", day: "2-digit", month: "2-digit", year: "numeric"
    });
  } catch { return ""; }
}

function playSoftChatChime() {
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    [587.33, 880].forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.value = freq;
      const t = ctx.currentTime + idx * 0.09;
      gain.gain.setValueAtTime(0.001, t);
      gain.gain.exponentialRampToValueAtTime(0.08, t + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.24);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(t);
      osc.stop(t + 0.26);
    });
  } catch {}
}

function playKickAlertSound() {
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    [320, 220, 150].forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sawtooth";
      osc.frequency.value = freq;
      const t = ctx.currentTime + idx * 0.14;
      gain.gain.setValueAtTime(0.001, t);
      gain.gain.exponentialRampToValueAtTime(0.08, t + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.22);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(t);
      osc.stop(t + 0.24);
    });
  } catch {}
}

/* ---------- 1. CLIENT PRESENCE HEARTBEAT ---------- */
function sendPresencePing(online = true, useKeepalive = false) {
  if (!myDeviceId) return;
  const meta = detectDeviceMeta();
  const payload = {
    deviceId: myDeviceId,
    username: session ? session.username : "Khách",
    role: session ? (isAdmin() ? "admin" : "member") : "guest",
    uid: fbAuth?.localId || "",
    os: meta.os,
    browser: meta.browser,
    deviceType: meta.deviceType,
    deviceLabel: meta.label,
    screen: meta.screen,
    page: getCurrentPageLabel(),
    appVersion: APP_VERSION,
    reloadToken: getLocalReloadToken(),
    loadedAt: PAGE_LOADED_AT,
    joinedAt: presenceJoinedAt,
    lastSeen: Date.now(),
    online: Boolean(online),
    tabVisible: online ? !document.hidden : false
  };

  const url = `${FB_DB}/presence/${encodeURIComponent(myDeviceId)}.json`;
  if (useKeepalive) {
    try {
      fetch(url, {
        method: "PATCH",
        keepalive: true,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          deviceId: myDeviceId,
          online: false,
          tabVisible: false,
          lastSeen: Date.now()
        })
      }).catch(() => {});
    } catch {}
    return;
  }

  fbDbRequest(`presence/${encodeURIComponent(myDeviceId)}`, {
    method: "PUT",
    body: payload,
    timeout: 6500
  }, false).catch(() => {});
}

function startPresenceHeartbeat() {
  if (presencePingTimer) clearInterval(presencePingTimer);
  sendPresencePing(true);
  presencePingTimer = setInterval(() => {
    if (kickOverlayActive || banSequenceActive) return;
    sendPresencePing(true);
  }, 15000);

  window.addEventListener("pagehide", () => sendPresencePing(false, true));
  window.addEventListener("beforeunload", () => sendPresencePing(false, true));
}

/* ---------- 2. SYSTEM CONFIG (WELCOME NOTICE, BANNER, FORCE CTRL+F5) ---------- */
function applySystemData(data) {
  if (!data || typeof data !== "object") {
    systemWelcomeNotice = null;
    systemAnnouncement = null;
    systemForceReload = null;
    applyRemoteTheme(null);
    applyBranding();
    return;
  }
  systemWelcomeNotice = data.welcomeNotice && typeof data.welcomeNotice === "object" ? data.welcomeNotice : null;
  systemAnnouncement = data.announcement && typeof data.announcement === "object" ? data.announcement : null;
  systemForceReload = data.forceReload && typeof data.forceReload === "object" ? data.forceReload : null;
  applyRemoteTheme(data.theme);
  applyBranding();
  if (systemForceReload) evaluateForceReload(systemForceReload, false);
  if (currentView === "admin") {
    renderAdminOnlineTable();
    populateBroadcastTab();
  }
}

async function fetchSystemConfig(showToast = false) {
  try {
    const data = await fbDbRequest("system", { timeout: 7000 }, false);
    applySystemData(data);
    if (showToast) toast("Đã tải cấu hình thông báo & cập nhật từ Database!");
    return true;
  } catch {
    return false;
  }
}

function applySystemSseEvent(type, payload) {
  if (!payload || typeof payload !== "object") return;
  const path = String(payload.path || "/");
  const data = payload.data;
  const parts = path.split("/").filter(Boolean);

  if (parts.length === 0) {
    if (type === "put") {
      const prevNoticeAt = Number(systemWelcomeNotice?.updatedAt || 0);
      applySystemData(data);
      maybeShowLiveWelcomeNotice(prevNoticeAt);
      if (systemForceReload) evaluateForceReload(systemForceReload, true);
    } else if (type === "patch" && data && typeof data === "object") {
      if ("welcomeNotice" in data) {
        const prevAt = Number(systemWelcomeNotice?.updatedAt || 0);
        systemWelcomeNotice = data.welcomeNotice;
        maybeShowLiveWelcomeNotice(prevAt);
      }
      if ("theme" in data) applyRemoteTheme(data.theme);
      if ("announcement" in data) {
        systemAnnouncement = data.announcement;
        applyBranding();
      }
      if ("forceReload" in data) {
        systemForceReload = data.forceReload;
        if (systemForceReload) evaluateForceReload(systemForceReload, true);
      }
      if (currentView === "admin") {
        renderAdminOnlineTable();
        populateBroadcastTab();
      }
    }
    return;
  }

  const rootKey = parts[0];
  if (rootKey === "welcomeNotice") {
    const prevAt = Number(systemWelcomeNotice?.updatedAt || 0);
    if (parts.length === 1) systemWelcomeNotice = data && typeof data === "object" ? data : null;
    else if (systemWelcomeNotice) systemWelcomeNotice[parts[1]] = data;
    else fetchSystemConfig(false);
    maybeShowLiveWelcomeNotice(prevAt);
    if (currentView === "admin") populateBroadcastTab();
  } else if (rootKey === "theme") {
    if (parts.length === 1) applyRemoteTheme(data);
    else fetchSystemConfig(false);
  } else if (rootKey === "announcement") {
    if (parts.length === 1) systemAnnouncement = data && typeof data === "object" ? data : null;
    else if (systemAnnouncement) systemAnnouncement[parts[1]] = data;
    applyBranding();
    if (currentView === "admin") populateBroadcastTab();
  } else if (rootKey === "forceReload") {
    if (parts.length === 1) systemForceReload = data && typeof data === "object" ? data : null;
    else if (systemForceReload) systemForceReload[parts[1]] = data;
    if (systemForceReload) evaluateForceReload(systemForceReload, true);
    if (currentView === "admin") {
      renderAdminOnlineTable();
      populateBroadcastTab();
    }
  }
}

function startSystemRealtime() {
  if (typeof window.EventSource !== "function" || systemES) return;
  try {
    systemES = createFbStream(`${FB_DB}/system.json`);
    systemES.addEventListener("put", (e) => {
      try { applySystemSseEvent("put", JSON.parse(e.data)); } catch {}
    });
    systemES.addEventListener("patch", (e) => {
      try { applySystemSseEvent("patch", JSON.parse(e.data)); } catch {}
    });
    systemES.onerror = () => {
      startFallbackPolling();
    };
  } catch {
    startFallbackPolling();
  }
}

/* ---------- 3. ADMIN WELCOME NOTICE POPUP ---------- */
function shouldShowWelcomeNotice(notice) {
  if (!notice || !notice.enabled) return false;
  if (!String(notice.title || "").trim() && !String(notice.message || "").trim()) return false;
  if (notice.showOncePerUpdate) {
    const seenAt = Number(readLS(STORAGE.WELCOME_SEEN, 0)) || 0;
    const updAt = Number(notice.updatedAt || 0);
    if (updAt > 0 && seenAt >= updAt) return false;
  }
  return true;
}

function maybeShowLiveWelcomeNotice(prevUpdatedAt) {
  if (!systemWelcomeNotice || !systemWelcomeNotice.enabled || !systemWelcomeNotice.pushLive) return;
  if (kickOverlayActive || banSequenceActive || forceReloadTriggered) return;
  const updAt = Number(systemWelcomeNotice.updatedAt || 0);
  if (!updAt || updAt <= PAGE_LOADED_AT || updAt <= prevUpdatedAt || updAt <= lastLiveNoticeShownAt) return;
  if (isAdmin() && currentView === "admin") return;
  lastLiveNoticeShownAt = updAt;
  openWelcomeNoticeModal(systemWelcomeNotice, null, false);
}

let wnFxRafId = null;

function stopWelcomeNoticeFx() {
  if (wnFxRafId) {
    cancelAnimationFrame(wnFxRafId);
    wnFxRafId = null;
  }
  const cvs = $("wnFxCanvas");
  if (cvs) {
    const ctx = cvs.getContext("2d");
    if (ctx) ctx.clearRect(0, 0, cvs.width, cvs.height);
  }
}

function playOfficialNoticeSound(type = "info") {
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const now = ctx.currentTime;
    const notes = type === "warning"
      ? [587.33, 440, 587.33]
      : type === "event"
        ? [523.25, 659.25, 783.99, 1046.5]
        : type === "update"
          ? [493.88, 659.25, 987.77]
          : [523.25, 659.25, 783.99];
    notes.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = type === "warning" ? "triangle" : "sine";
      osc.frequency.setValueAtTime(freq, now + idx * 0.085);
      gain.gain.setValueAtTime(0.0001, now + idx * 0.085);
      gain.gain.exponentialRampToValueAtTime(0.11, now + idx * 0.085 + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + idx * 0.085 + 0.34);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + idx * 0.085);
      osc.stop(now + idx * 0.085 + 0.36);
    });
    setTimeout(() => ctx.close().catch(() => {}), 1400);
  } catch {}
}

function startWelcomeNoticeFx(effectMode, type) {
  stopWelcomeNoticeFx();
  const cvs = $("wnFxCanvas");
  if (!cvs) return;
  const ctx = cvs.getContext("2d");
  if (!ctx) return;

  const mode = effectMode === "auto"
    ? (type === "event" ? "confetti" : type === "warning" ? "alert" : "shockwave")
    : effectMode;
  if (mode === "glass") return;

  cvs.width = window.innerWidth;
  cvs.height = window.innerHeight;
  const particles = [];
  const palette = mode === "alert"
    ? ["#facc15", "#fb923c", "#fde047", "#f87171"]
    : mode === "confetti"
      ? ["#f472b6", "#00d2ff", "#a855f7", "#fde047", "#4ade80", "#ffffff"]
      : ["#00d2ff", "#7c6cff", "#a29bfe", "#e0f2fe"];

  const count = mode === "confetti" ? 95 : 44;
  for (let i = 0; i < count; i++) {
    particles.push({
      x: Math.random() * cvs.width,
      y: mode === "confetti" ? -20 - Math.random() * cvs.height * 0.6 : Math.random() * cvs.height,
      vx: (Math.random() - 0.5) * (mode === "confetti" ? 3.2 : 1.1),
      vy: mode === "confetti" ? 2.2 + Math.random() * 3.4 : -(0.5 + Math.random() * 1.4),
      size: mode === "confetti" ? 5 + Math.random() * 6 : 2 + Math.random() * 3.5,
      rot: Math.random() * Math.PI * 2,
      vrot: (Math.random() - 0.5) * 0.16,
      color: palette[i % palette.length],
      alpha: 0.45 + Math.random() * 0.55
    });
  }

  let frame = 0;
  function tick() {
    frame++;
    ctx.clearRect(0, 0, cvs.width, cvs.height);
    for (const p of particles) {
      p.x += p.vx;
      p.y += p.vy;
      p.rot += p.vrot;
      if (mode === "confetti") {
        p.vy = Math.min(p.vy + 0.025, 5.2);
        if (p.y > cvs.height + 24) {
          if (frame < 240) {
            p.y = -18;
            p.x = Math.random() * cvs.width;
          }
        }
      } else {
        if (p.y < -15) {
          p.y = cvs.height + 15;
          p.x = Math.random() * cvs.width;
        }
      }
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      ctx.globalAlpha = p.alpha;
      ctx.fillStyle = p.color;
      if (mode === "confetti") {
        ctx.fillRect(-p.size / 2, -p.size / 3, p.size, p.size * 0.58);
      } else {
        ctx.beginPath();
        ctx.arc(0, 0, p.size, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }
    if (!$("welcomeNoticeModal").classList.contains("hidden")) {
      wnFxRafId = requestAnimationFrame(tick);
    } else {
      stopWelcomeNoticeFx();
    }
  }
  wnFxRafId = requestAnimationFrame(tick);
}

function formatOfficialNoticeHtml(rawText) {
  const safe = esc(String(rawText || "").replace(/\r\n/g, "\n"));
  const inlineFmt = (line) => line
    .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
    .replace(/(https?:\/\/[^\s<]+)/g, (u) => `<a href="${safeUrl(u)}" target="_blank" rel="noopener noreferrer">${u}</a>`);

  const lines = safe.split("\n");
  let out = "";
  let inList = false;
  for (const rawLine of lines) {
    const t = rawLine.trim();
    if (!t) {
      if (inList) { out += "</ul>"; inList = false; }
      continue;
    }
    if (/^([-•*])\s+/.test(t)) {
      if (!inList) { out += "<ul>"; inList = true; }
      out += `<li>${inlineFmt(t.replace(/^([-•*])\s+/, ""))}</li>`;
    } else if (/^&gt;\s+/.test(t)) {
      if (inList) { out += "</ul>"; inList = false; }
      out += `<blockquote>${inlineFmt(t.replace(/^&gt;\s+/, ""))}</blockquote>`;
    } else {
      if (inList) { out += "</ul>"; inList = false; }
      out += `<p>${inlineFmt(t)}</p>`;
    }
  }
  if (inList) out += "</ul>";
  return out || "<p>(Không có nội dung)</p>";
}

function openWelcomeNoticeModal(notice, onCloseCb = null, isPreview = false) {
  if (!notice) return;
  const typeMap = {
    info: { icon: "📢", badge: "THÔNG BÁO CHÍNH THỨC", cls: "wn-type-info", defFx: "shockwave" },
    update: { icon: "🚀", badge: "CẬP NHẬT PHIÊN BẢN MỚI", cls: "wn-type-update", defFx: "shockwave" },
    warning: { icon: "⚠️", badge: "CẢNH BÁO / BẢO TRÌ KHẨN", cls: "wn-type-warning", defFx: "alert" },
    event: { icon: "🎉", badge: "SỰ KIỆN ĐẶC BIỆT", cls: "wn-type-event", defFx: "confetti" }
  };
  const cfg = typeMap[notice.type] || typeMap.info;
  const chosenFx = !notice.effect || notice.effect === "auto" ? cfg.defFx : notice.effect;

  const card = $("wnModalCard");
  card.className = `welcome-dialog ${cfg.cls} wn-fx-${chosenFx}`;
  $("wnModalIcon").textContent = cfg.icon;
  const tagText = String(notice.tag || "").trim() || cfg.badge;
  $("wnModalBadge").textContent = isPreview ? `${tagText} • XEM TRƯỚC` : tagText;
  $("wnModalTitle").textContent = String(notice.title || "Thông báo từ Quản trị viên");
  $("wnModalMessage").innerHTML = formatOfficialNoticeHtml(notice.message || "");
  $("wnModalTime").textContent = notice.updatedAt ? `Ban hành lúc: ${fmtDateTime(notice.updatedAt)}` : "Thông báo hệ thống chính thức";
  $("wnModalConfirmBtn").textContent = String(notice.buttonText || "Đã hiểu").trim() || "Đã hiểu";

  const linkBtn = $("wnModalLinkBtn");
  const linkUrl = safeUrl(notice.linkUrl || "");
  if (linkBtn) {
    if (linkUrl && /^https?:\/\//i.test(linkUrl)) {
      linkBtn.href = linkUrl;
      linkBtn.textContent = `${String(notice.linkLabel || "Xem chi tiết").trim() || "Xem chi tiết"} ↗`;
      linkBtn.classList.remove("hidden");
    } else {
      linkBtn.classList.add("hidden");
    }
  }

  welcomeNoticeCallback = { fn: onCloseCb, isPreview, updatedAt: Number(notice.updatedAt || 0) };
  $("welcomeNoticeModal").classList.remove("hidden");

  startWelcomeNoticeFx(chosenFx, notice.type || "info");
  if (notice.sound !== false) {
    playOfficialNoticeSound(notice.type || "info");
  }
}

function closeWelcomeNoticeModal() {
  stopWelcomeNoticeFx();
  $("welcomeNoticeModal").classList.add("hidden");
  const cb = welcomeNoticeCallback;
  welcomeNoticeCallback = null;
  if (cb && !cb.isPreview && cb.updatedAt > 0) {
    writeLS(STORAGE.WELCOME_SEEN, cb.updatedAt);
  }
  if (cb && typeof cb.fn === "function") {
    cb.fn();
  }
}

/* ---------- 4. FORCE CTRL + F5 (HARD RELOAD CHO THIẾT BỊ BẢN CŨ) ---------- */
function evaluateForceReload(cmd, isLiveEvent = false, isSingleDevice = false) {
  if (!cmd || !cmd.token || forceReloadTriggered) return;
  const token = String(cmd.token);
  const savedToken = getLocalReloadToken();
  let sessionReloaded = "";
  try { sessionReloaded = String(sessionStorage.getItem("pedatore_reloaded_token") || ""); } catch {}

  if (sessionReloaded === token || savedToken === token) return;

  if (!isSingleDevice && cmd.skipAdmin && isAdmin()) {
    setLocalReloadToken(token);
    return;
  }

  if (isSingleDevice) {
    if (Date.now() - Number(cmd.issuedAt || 0) > 5 * 60 * 1000) {
      setLocalReloadToken(token);
      return;
    }
    triggerForceReload(cmd.reason || "Quản trị viên yêu cầu làm mới trang (Ctrl+F5).", token);
    return;
  }

  const targetVer = String(cmd.targetVersion || "").trim();
  const issuedAt = Number(cmd.issuedAt || 0);
  const versionMismatch = Boolean(targetVer && targetVer !== APP_VERSION);
  const loadedBeforeCommand = Boolean(issuedAt > 0 && PAGE_LOADED_AT < issuedAt);
  const hadOlderToken = Boolean(savedToken && savedToken !== token);

  if (!isLiveEvent && !versionMismatch && !loadedBeforeCommand && !hadOlderToken) {
    setLocalReloadToken(token);
    return;
  }

  if (versionMismatch || loadedBeforeCommand || hadOlderToken) {
    triggerForceReload(
      cmd.reason || "Quản trị viên vừa phát hành bản cập nhật mới. Trang sẽ tự động tải lại (Ctrl+F5)!",
      token
    );
  }
}

async function performHardReloadNow(token) {
  setLocalReloadToken(token);
  try { sessionStorage.setItem("pedatore_reloaded_token", String(token)); } catch {}

  try {
    if ("caches" in window && typeof caches.keys === "function") {
      const keys = await caches.keys();
      await Promise.allSettled(keys.map((k) => caches.delete(k)));
    }
  } catch {}

  try {
    if ("serviceWorker" in navigator && navigator.serviceWorker.getRegistrations) {
      const regs = await navigator.serviceWorker.getRegistrations();
      await Promise.allSettled(regs.map((r) => r.unregister()));
    }
  } catch {}

  try {
    await Promise.allSettled([
      fetch("./", { cache: "reload" }),
      fetch("index.html", { cache: "reload" }),
      fetch("style.css", { cache: "reload" }),
      fetch("app.js", { cache: "reload" })
    ]);
  } catch {}

  try {
    const url = new URL(window.location.href);
    url.searchParams.set("_v", String(token));
    window.location.replace(url.toString());
  } catch {
    window.location.reload();
  }
}

function triggerForceReload(reason, token) {
  if (forceReloadTriggered) return;
  forceReloadTriggered = true;
  setLocalReloadToken(token);
  try { sessionStorage.setItem("pedatore_reloaded_token", String(token)); } catch {}

  wantsPlaying = false;
  stopCurrentPlayback(true);
  clearIntroTimers();

  const overlay = $("forceReloadOverlay");
  const reasonEl = $("frOverlayReason");
  const numEl = $("frCountdownNum");
  const nowBtn = $("frReloadNowBtn");

  if (!overlay) {
    performHardReloadNow(token);
    return;
  }

  if (reasonEl) reasonEl.textContent = reason;
  let sec = 3;
  if (numEl) numEl.textContent = String(sec);
  overlay.classList.remove("hidden");

  if (nowBtn) {
    nowBtn.onclick = () => {
      if (forceReloadCountdownTimer) clearInterval(forceReloadCountdownTimer);
      nowBtn.disabled = true;
      nowBtn.textContent = "Đang xóa cache & tải lại...";
      performHardReloadNow(token);
    };
  }

  Promise.allSettled([
    fetch("index.html", { cache: "reload" }),
    fetch("style.css", { cache: "reload" }),
    fetch("app.js", { cache: "reload" })
  ]).catch(() => {});

  forceReloadCountdownTimer = setInterval(() => {
    sec -= 1;
    if (numEl) numEl.textContent = String(Math.max(0, sec));
    if (sec <= 0) {
      clearInterval(forceReloadCountdownTimer);
      forceReloadCountdownTimer = null;
      performHardReloadNow(token);
    }
  }, 1000);
}

/* ---------- 5. CLIENT COMMANDS WATCHER (KICK & SINGLE-DEVICE F5) ---------- */
function handleClientCommandSnapshot(cmdObj) {
  if (!cmdObj || typeof cmdObj !== "object") {
    if (kickOverlayActive) releaseKickScreen(true);
    return;
  }

  if (cmdObj.forceReload && typeof cmdObj.forceReload === "object") {
    evaluateForceReload(cmdObj.forceReload, true, true);
  }

  const kick = cmdObj.kick && typeof cmdObj.kick === "object" ? cmdObj.kick : null;
  if (!kick) {
    if (kickOverlayActive) releaseKickScreen(true);
    return;
  }

  if (isAdmin()) return;

  const now = Date.now();
  const kickUntil = Number(kick.kickUntil || 0);
  const lastHandledKickId = String(readLS(STORAGE.LAST_KICK_ID, "") || "");
  const isPermanent = kickUntil === -1;
  const isTimedActive = kickUntil > now;
  const isFreshSingleKick = kick.kickId && kick.kickId !== lastHandledKickId && (now - Number(kick.kickedAt || 0)) < 180000;

  if (isPermanent || isTimedActive || isFreshSingleKick) {
    activateKickScreen(kick);
  } else if (kickOverlayActive) {
    releaseKickScreen(false);
  }
}

function activateKickScreen(kick) {
  if (activeKickObj && activeKickObj.kickId === kick.kickId && kickOverlayActive) return;
  activeKickObj = kick;
  kickOverlayActive = true;
  if (kick.kickId) writeLS(STORAGE.LAST_KICK_ID, kick.kickId);

  clearIntroTimers();
  wantsPlaying = false;
  stopCurrentPlayback(true);
  if (session && !isAdmin()) {
    clearLocalAuthState();
    updateAuthUI();
    renderUserCounts();
  }
  sendPresencePing(false, false);

  ["introOverlay", "musicPromptModal", "collabOverlay", "scriptModal", "authModal", "welcomeNoticeModal", "clientChatWidget"].forEach((id) => {
    const el = $(id);
    if (el) el.classList.add("hidden");
  });

  const overlay = $("kickOverlay");
  const reasonEl = $("kickOverlayReason");
  const metaEl = $("kickOverlayMeta");
  const countText = $("kickCountdownText");
  const reconnectBtn = $("kickReconnectBtn");

  if (reasonEl) reasonEl.textContent = String(kick.reason || "Bạn đã bị quản trị viên kick khỏi trang web.");
  if (metaEl) metaEl.textContent = `Mã thiết bị: ${myDeviceId} • Thời điểm: ${fmtDateTime(kick.kickedAt || Date.now())}`;
  overlay.classList.remove("hidden");
  playKickAlertSound();

  if (kickCountdownTimer) clearInterval(kickCountdownTimer);

  const kickUntil = Number(kick.kickUntil || 0);
  if (kickUntil === -1) {
    if (countText) countText.textContent = "Thiết bị đang bị giữ khóa bởi Quản trị viên cho tới khi được gỡ lệnh.";
    if (reconnectBtn) {
      reconnectBtn.disabled = true;
      reconnectBtn.textContent = "🔒 Đang chờ Admin gỡ lệnh Kick";
    }
    return;
  }

  const unlockAt = kickUntil > Date.now() ? kickUntil : Date.now() + 15000;
  const updateTick = () => {
    const remainSec = Math.ceil((unlockAt - Date.now()) / 1000);
    if (remainSec > 0) {
      const m = Math.floor(remainSec / 60);
      const s = remainSec % 60;
      const str = m > 0 ? `${m} phút ${String(s).padStart(2, "0")} giây` : `${s} giây`;
      if (countText) countText.textContent = `Có thể kết nối lại sau ${str}...`;
      if (reconnectBtn) {
        reconnectBtn.disabled = true;
        reconnectBtn.textContent = `⏳ Chờ ${str}`;
      }
    } else {
      if (kickCountdownTimer) {
        clearInterval(kickCountdownTimer);
        kickCountdownTimer = null;
      }
      if (countText) countText.textContent = "Đã hết thời gian chờ — bạn có thể quay lại trang web.";
      if (reconnectBtn) {
        reconnectBtn.disabled = false;
        reconnectBtn.textContent = "🔄 Vào lại trang web";
      }
    }
  };
  updateTick();
  kickCountdownTimer = setInterval(updateTick, 1000);
}

function releaseKickScreen(showNotice = false) {
  if (kickCountdownTimer) {
    clearInterval(kickCountdownTimer);
    kickCountdownTimer = null;
  }
  kickOverlayActive = false;
  activeKickObj = null;
  const overlay = $("kickOverlay");
  if (overlay) overlay.classList.add("hidden");
  sendPresencePing(true);
  if (showNotice) toast("Quản trị viên đã gỡ lệnh Kick cho máy của bạn!");
}

async function fetchClientCommandsOnce() {
  if (!myDeviceId) return;
  try {
    const data = await fbDbRequest(`device_commands/${encodeURIComponent(myDeviceId)}`, { timeout: 6500 }, false);
    handleClientCommandSnapshot(data);
  } catch {}
}

function startClientCommandsWatcher() {
  if (!myDeviceId) return;
  if (clientCommandsPollTimer) clearInterval(clientCommandsPollTimer);
  clientCommandsPollTimer = setInterval(() => {
    if (document.hidden && !kickOverlayActive) return;
    fetchClientCommandsOnce();
  }, 8000);

  if (typeof window.EventSource !== "function") return;
  if (clientCommandsES) {
    try { clientCommandsES.close(); } catch {}
    clientCommandsES = null;
  }
  try {
    clientCommandsES = createFbStream(`${FB_DB}/device_commands/${encodeURIComponent(myDeviceId)}.json`);
    const onCmdEvt = () => { fetchClientCommandsOnce(); };
    clientCommandsES.addEventListener("put", (e) => {
      try {
        const p = JSON.parse(e.data);
        if (p && p.path === "/") handleClientCommandSnapshot(p.data);
        else onCmdEvt();
      } catch { onCmdEvt(); }
    });
    clientCommandsES.addEventListener("patch", onCmdEvt);
  } catch {}
}

/* ---------- 6. CLIENT 1-ON-1 CHAT VỚI ADMIN ---------- */
function isDbPushId(id) {
  return typeof id === "string" && /^-[A-Za-z0-9_-]{15,}$/.test(id);
}

function compareChatOrder(a, b) {
  // Firebase Push IDs được sinh theo thứ tự thời gian tuyệt đối của máy chủ,
  // tránh hoàn toàn lỗi lệch đồng hồ giữa máy khách và máy Admin làm tin nhắn nhảy lên trên.
  const aPush = isDbPushId(a.id);
  const bPush = isDbPushId(b.id);
  if (aPush && bPush) {
    if (a.id < b.id) return -1;
    if (a.id > b.id) return 1;
    return 0;
  }
  const diff = (Number(a.createdAtMs) || 0) - (Number(b.createdAtMs) || 0);
  if (diff !== 0) return diff;
  return String(a.id || "").localeCompare(String(b.id || ""));
}

function normalizeChatList(raw) {
  if (!raw || typeof raw !== "object") return [];
  const arr = [];
  Object.entries(raw).forEach(([id, m]) => {
    if (!m || typeof m !== "object" || !m.text) return;
    arr.push({
      id,
      sender: m.sender === "admin" ? "admin" : "client",
      senderName: String(m.senderName || (m.sender === "admin" ? "Admin" : "Khách")),
      text: String(m.text),
      createdAtMs: Number(m.createdAtMs) || 0
    });
  });
  arr.sort(compareChatOrder);
  return arr;
}

function renderClientChatUI(autoPopupOnNewAdminMsg = false) {
  const fab = $("clientChatFab");
  const widget = $("clientChatWidget");
  const box = $("clientChatMessages");
  const badge = $("clientChatUnreadBadge");
  if (!fab || !widget || !box) return;

  if (!clientChatMessages.length || isAdmin()) {
    fab.classList.add("hidden");
    widget.classList.add("hidden");
    clientChatOpen = false;
    return;
  }

  const unreadAdminMsgs = clientChatMessages.filter(
    (m) => m.sender === "admin" && m.createdAtMs > clientChatLastSeenMs
  );

  if (autoPopupOnNewAdminMsg && unreadAdminMsgs.length > 0 && !kickOverlayActive && !banSequenceActive) {
    playSoftChatChime();
    if (!clientChatOpen) {
      clientChatOpen = true;
      toast("💬 Quản trị viên vừa gửi tin nhắn cho bạn!");
    }
  }

  if (clientChatOpen) {
    const latestMs = clientChatMessages[clientChatMessages.length - 1]?.createdAtMs || Date.now();
    if (latestMs > clientChatLastSeenMs) {
      clientChatLastSeenMs = latestMs;
      writeLS(STORAGE.CLIENT_CHAT_SEEN, clientChatLastSeenMs);
    }
    fab.classList.add("hidden");
    widget.classList.remove("hidden");
  } else {
    widget.classList.add("hidden");
    fab.classList.remove("hidden");
    const cnt = unreadAdminMsgs.length;
    if (badge) {
      badge.textContent = String(cnt);
      badge.classList.toggle("hidden", cnt <= 0);
    }
  }

  box.innerHTML = clientChatMessages.map((m) => {
    const isMe = m.sender === "client";
    return `
      <div class="chat-bubble-row ${isMe ? "from-me" : "from-other"}">
        <div class="chat-bubble-meta">${isMe ? "Bạn" : "🛡️ Admin"} • ${esc(fmtClockTime(m.createdAtMs))}</div>
        <div class="chat-bubble">${esc(m.text)}</div>
      </div>
    `;
  }).join("");
  box.scrollTop = box.scrollHeight;
}

async function fetchClientChatOnce() {
  if (!myDeviceId || isAdmin()) return;
  try {
    const data = await fbDbRequest(`device_chats/${encodeURIComponent(myDeviceId)}`, { timeout: 6500 }, false);
    const prevMaxAdmin = clientChatMessages.filter((m) => m.sender === "admin").reduce((a, b) => Math.max(a, b.createdAtMs), 0);
    clientChatMessages = normalizeChatList(data);
    const newMaxAdmin = clientChatMessages.filter((m) => m.sender === "admin").reduce((a, b) => Math.max(a, b.createdAtMs), 0);
    const hasNewAdmin = clientChatInitialized && newMaxAdmin > prevMaxAdmin;
    const hasUnreadOnBoot = !clientChatInitialized && newMaxAdmin > clientChatLastSeenMs;
    clientChatInitialized = true;
    renderClientChatUI(hasNewAdmin || hasUnreadOnBoot);
  } catch {}
}

function startClientChatWatcher() {
  if (!myDeviceId) return;
  if (clientChatPollTimer) clearInterval(clientChatPollTimer);
  clientChatPollTimer = setInterval(() => {
    if (document.hidden || isAdmin()) return;
    fetchClientChatOnce();
  }, 10000);

  if (typeof window.EventSource !== "function") return;
  if (clientChatES) {
    try { clientChatES.close(); } catch {}
    clientChatES = null;
  }
  try {
    clientChatES = createFbStream(`${FB_DB}/device_chats/${encodeURIComponent(myDeviceId)}.json`);
    const onEvt = () => { if (!isAdmin()) fetchClientChatOnce(); };
    clientChatES.addEventListener("put", onEvt);
    clientChatES.addEventListener("patch", onEvt);
  } catch {}
}

async function sendClientChatReply(text) {
  const clean = String(text || "").trim();
  if (!clean || !myDeviceId) return;
  const localNow = Date.now();
  const payload = {
    sender: "client",
    senderName: session?.username ? `@${session.username}` : "Khách",
    text: clean.slice(0, 600),
    createdAtMs: { ".sv": "timestamp" }
  };
  const res = await fbDbRequest(`device_chats/${encodeURIComponent(myDeviceId)}`, {
    method: "POST",
    body: payload
  }, false);
  const id = res?.name || `c_${localNow}`;
  const lastMs = clientChatMessages.length ? (clientChatMessages[clientChatMessages.length - 1].createdAtMs || 0) : 0;
  const displayMs = Math.max(localNow, lastMs + 1);
  if (!clientChatMessages.some((m) => m.id === id)) {
    clientChatMessages.push({
      id,
      sender: payload.sender,
      senderName: payload.senderName,
      text: payload.text,
      createdAtMs: displayMs
    });
    clientChatMessages.sort(compareChatOrder);
  }
  clientChatLastSeenMs = displayMs;
  writeLS(STORAGE.CLIENT_CHAT_SEEN, clientChatLastSeenMs);
  renderClientChatUI(false);
}

/* ---------- 7. ADMIN LIVE MONITORING (PRESENCE, COMMANDS, 1-ON-1 CHATS) ---------- */
function getDeviceOnlineStatus(d, now = Date.now()) {
  if (!d) return "offline";
  const age = now - Number(d.lastSeen || 0);
  if (d.online === false) return "offline";
  if (d.tabVisible !== false && age < 45000) return "online";
  if (age < 95000) return "away";
  return "offline";
}

function isDeviceOutdated(d) {
  if (!d) return false;
  const devVer = String(d.appVersion || "").trim();
  const targetVer = String(systemForceReload?.targetVersion || APP_VERSION).trim();
  if (devVer && targetVer && devVer !== targetVer) return true;
  if (systemForceReload?.token && systemForceReload?.issuedAt) {
    const devTok = String(d.reloadToken || "");
    const devLoaded = Number(d.loadedAt || 0);
    if (devTok !== String(systemForceReload.token) && devLoaded > 0 && devLoaded < Number(systemForceReload.issuedAt)) {
      return true;
    }
  }
  return false;
}

function getUnreadChatCountForDevice(deviceId) {
  const list = normalizeChatList(adminChatsMap[deviceId]);
  const readAt = Number(adminChatReadMap[deviceId] || 0);
  return list.filter((m) => m.sender === "client" && m.createdAtMs > readAt).length;
}

function getTotalAdminUnreadChats() {
  return Object.keys(adminChatsMap || {}).reduce((acc, devId) => acc + getUnreadChatCountForDevice(devId), 0);
}

function getOnlineSummary() {
  const now = Date.now();
  let active = 0;
  let away = 0;
  let outdated = 0;
  Object.values(presenceMap || {}).forEach((d) => {
    const st = getDeviceOnlineStatus(d, now);
    if (st === "online") active++;
    else if (st === "away") away++;
    if (st !== "offline" && isDeviceOutdated(d)) outdated++;
  });
  return {
    active,
    away,
    totalOnline: active + away,
    outdated,
    unreadChats: getTotalAdminUnreadChats()
  };
}

function updateOnlineBadges() {
  const sum = getOnlineSummary();
  const tabBadge = $("adminOnlineBadge");
  if (tabBadge) tabBadge.textContent = String(sum.totalOnline);
  const unreadBadge = $("adminChatUnreadBadge");
  if (unreadBadge) {
    unreadBadge.textContent = String(sum.unreadChats);
    unreadBadge.classList.toggle("hidden", sum.unreadChats <= 0);
  }
  const ovOnline = $("ovOnline");
  if (ovOnline) ovOnline.textContent = String(sum.totalOnline);
  const aEl = $("onlActiveCount");
  if (aEl) aEl.textContent = String(sum.active);
  const awEl = $("onlAwayCount");
  if (awEl) awEl.textContent = String(sum.away);
  const outEl = $("onlOutdatedCount");
  if (outEl) outEl.textContent = String(sum.outdated);
  const unEl = $("onlUnreadCount");
  if (unEl) unEl.textContent = String(sum.unreadChats);
}

function renderAdminOnlineTable() {
  updateOnlineBadges();
  const tbody = $("adminOnlineTable");
  if (!tbody) return;

  if (!isAdmin()) {
    tbody.innerHTML = `<tr><td colspan="6" class="muted small">Chỉ Admin mới có quyền xem thiết bị online.</td></tr>`;
    return;
  }
  if (presenceRemoteState === "denied") {
    tbody.innerHTML = `<tr><td colspan="6" class="muted small">Database đang chặn quyền đọc nhánh <code>presence</code> (403). Hãy cập nhật Database Rules mới!</td></tr>`;
    return;
  }

  const now = Date.now();
  const q = ($("adminOnlineFilter")?.value || "").trim().toLowerCase();
  const showOffline = Boolean($("showOfflineDevices")?.checked);

  let rows = Object.values(presenceMap || {}).map((d) => {
    const st = getDeviceOnlineStatus(d, now);
    const kickObj = adminCommandsMap[d.deviceId]?.kick || null;
    const isKicked = Boolean(kickObj && (Number(kickObj.kickUntil) === -1 || Number(kickObj.kickUntil) > now));
    const unread = getUnreadChatCountForDevice(d.deviceId);
    const outdated = isDeviceOutdated(d);
    return { ...d, _status: st, _isKicked: isKicked, _unread: unread, _outdated: outdated };
  });

  rows = rows.filter((r) => {
    if (!showOffline && r._status === "offline" && !r._isKicked && r._unread === 0) return false;
    if (!q) return true;
    const hay = `${r.deviceId} ${r.username} ${r.role} ${r.deviceLabel} ${r.page} ${r.appVersion}`.toLowerCase();
    return hay.includes(q);
  });

  const statusOrder = { online: 0, away: 1, offline: 2 };
  rows.sort((a, b) => {
    if (b._unread !== a._unread) return b._unread - a._unread;
    const sd = statusOrder[a._status] - statusOrder[b._status];
    if (sd !== 0) return sd;
    return Number(b.lastSeen || 0) - Number(a.lastSeen || 0);
  });

  if (!rows.length) {
    tbody.innerHTML = `<tr><td colspan="6" class="muted small">Không có thiết bị nào khớp bộ lọc hiện tại.</td></tr>`;
    return;
  }

  tbody.innerHTML = rows.map((d) => {
    const isSelf = d.deviceId === myDeviceId;
    const stLabel = d._status === "online" ? "Đang xem trang" : (d._status === "away" ? "Tab ẩn" : "Đã rời đi");
    const roleCls = d.role === "admin" ? "admin" : "";
    const roleTxt = d.role === "admin" ? "ADMIN" : (d.role === "member" ? "MEMBER" : "KHÁCH");
    const verHtml = d._outdated
      ? `<span class="ver-badge outdated">⚠️ v${esc(d.appVersion || "?")} • Bản cũ</span>`
      : `<span class="ver-badge latest">✓ v${esc(d.appVersion || APP_VERSION)} • Mới nhất</span>`;
    const kickBadge = d._isKicked ? `<span class="ver-badge kicked">⛔ Đang bị Kick</span>` : "";
    const shortId = d.deviceId.length > 14 ? `${d.deviceId.slice(0, 12)}…` : d.deviceId;
    const chatCountHtml = d._unread > 0 ? ` <span class="tab-badge unread" style="margin-left:2px">${d._unread}</span>` : "";

    return `
      <tr>
        <td>
          <div class="device-status-cell">
            <span class="presence-dot ${d._status}" title="${stLabel}"></span>
            <div>
              <div><strong>${stLabel}</strong>${isSelf ? `<span class="self-tag">Máy này</span>` : ""}</div>
              <div class="device-id-code" title="${esc(d.deviceId)}">${esc(shortId)}</div>
            </div>
          </div>
        </td>
        <td>
          <strong>${d.username && d.username !== "Khách" ? "@" + esc(d.username) : "Khách"}</strong>
          <div><span class="role-badge ${roleCls}">${roleTxt}</span></div>
        </td>
        <td>
          <div>${esc(d.deviceLabel || "Không rõ")}</div>
          <div class="muted small">${esc(d.deviceType || "Desktop")} • ${esc(d.screen || "")}</div>
        </td>
        <td>
          <div>${esc(d.page || "Trang chủ")}</div>
          <div>${verHtml} ${kickBadge}</div>
        </td>
        <td>
          <div>${esc(fmtRelativeTime(d.lastSeen))}</div>
          <div class="muted small">Vào lúc ${esc(fmtClockTime(d.joinedAt || d.lastSeen))}</div>
        </td>
        <td>
          <div class="row-actions">
            ${isSelf ? "" : `<button class="btn btn-xs btn-primary" data-dact="chat" data-did="${esc(d.deviceId)}" type="button">💬 Chat${chatCountHtml}</button>`}
            ${isSelf ? "" : `<button class="btn btn-xs btn-warn" data-dact="f5" data-did="${esc(d.deviceId)}" type="button" title="Buộc máy này Ctrl+F5">🔄 F5</button>`}
            ${isSelf ? `<span class="muted small">Máy Admin</span>` : (d._isKicked
              ? `<button class="btn btn-xs btn-ghost" data-dact="unkick" data-did="${esc(d.deviceId)}" type="button">🔓 Gỡ Kick</button>`
              : `<button class="btn btn-xs btn-danger" data-dact="kick" data-did="${esc(d.deviceId)}" type="button">⛔ Kick</button>`
            )}
          </div>
        </td>
      </tr>
    `;
  }).join("");

  tbody.querySelectorAll("button[data-dact]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const did = btn.dataset.did;
      const act = btn.dataset.dact;
      if (act === "chat") openAdminChatModal(did);
      if (act === "kick") openAdminKickModal(did);
      if (act === "unkick") unkickDevice(did);
      if (act === "f5") forceReloadSingleDevice(did);
    });
  });

  if (activeAdminChatDeviceId && !$("adminChatModal").classList.contains("hidden")) {
    updateAdminChatHeader(activeAdminChatDeviceId);
  }
}

async function fetchRemotePresence(showToast = false) {
  if (!isAdmin()) return false;
  try {
    const data = await fbDbRequest("presence", { timeout: 8000 }, true);
    presenceMap = data && typeof data === "object" ? data : {};
    presenceRemoteState = "loaded";
    renderAdminOnlineTable();
    populateBroadcastTab();
    if (showToast) toast(`Đã làm mới danh sách thiết bị từ Database (${getOnlineSummary().totalOnline} đang online)!`);
    return true;
  } catch (err) {
    if (err.status === 403 || /permission denied/i.test(String(err.message))) {
      presenceRemoteState = "denied";
      renderAdminOnlineTable();
      if (showToast) toast("Database chặn đọc nhánh presence (403) — kiểm tra lại Database Rules!");
    } else if (err.status === 401 || err.message === "AUTH_REQUIRED") {
      handleFbSessionExpired();
    } else {
      presenceRemoteState = "error";
      if (showToast) toast("Không tải được danh sách thiết bị từ Database.");
    }
    return false;
  }
}

async function fetchAdminCommands() {
  if (!isAdmin()) return false;
  try {
    const data = await fbDbRequest("device_commands", { timeout: 7500 }, true);
    adminCommandsMap = data && typeof data === "object" ? data : {};
    renderAdminOnlineTable();
    return true;
  } catch { return false; }
}

async function fetchAdminChats() {
  if (!isAdmin()) return false;
  try {
    const data = await fbDbRequest("device_chats", { timeout: 7500 }, true);
    const prevMap = adminChatsMap || {};
    const nextMap = data && typeof data === "object" ? data : {};

    if (adminChatsInitialized) {
      Object.keys(nextMap).forEach((devId) => {
        const oldList = normalizeChatList(prevMap[devId]);
        const newList = normalizeChatList(nextMap[devId]);
        const oldMax = oldList.filter((m) => m.sender === "client").reduce((a, b) => Math.max(a, b.createdAtMs), 0);
        const latestNew = newList.filter((m) => m.sender === "client" && m.createdAtMs > oldMax);
        if (latestNew.length && activeAdminChatDeviceId !== devId) {
          const last = latestNew[latestNew.length - 1];
          playSoftChatChime();
          toast(`💬 Tin nhắn từ ${last.senderName}: "${last.text.slice(0, 48)}"`);
        }
      });
    }

    adminChatsMap = nextMap;
    adminChatsInitialized = true;
    renderAdminOnlineTable();
    if (activeAdminChatDeviceId && !$("adminChatModal").classList.contains("hidden")) {
      renderAdminChatMessages(activeAdminChatDeviceId);
    }
    return true;
  } catch { return false; }
}

function stopAdminLiveFeatures() {
  [presencePollTimer, presenceUiTickTimer, adminCommandsPollTimer, adminChatsPollTimer].forEach((t) => {
    if (t) clearInterval(t);
  });
  presencePollTimer = null;
  presenceUiTickTimer = null;
  adminCommandsPollTimer = null;
  adminChatsPollTimer = null;

  [presenceES, adminCommandsES, adminChatsES].forEach((es) => {
    if (es) { try { es.close(); } catch {} }
  });
  presenceES = null;
  adminCommandsES = null;
  adminChatsES = null;
  presenceMap = {};
  adminCommandsMap = {};
  adminChatsMap = {};
  adminChatsInitialized = false;
  presenceRemoteState = "idle";
}

async function startAdminLiveFeatures() {
  if (!isAdmin()) return;
  stopAdminLiveFeatures();

  await Promise.allSettled([
    fetchRemotePresence(false),
    fetchAdminCommands(),
    fetchAdminChats()
  ]);

  presenceUiTickTimer = setInterval(() => {
    if (currentView === "admin" && !document.hidden) {
      renderAdminOnlineTable();
    }
  }, 5000);

  presencePollTimer = setInterval(() => {
    if (!document.hidden && isAdmin()) {
      fetchRemotePresence(false);
      fetchAdminCommands();
      fetchAdminChats();
    }
  }, 12000);

  if (typeof window.EventSource !== "function") return;
  const token = await getValidFbToken(false);
  if (!token || !isAdmin()) return;

  try {
    presenceES = createFbStream(`${FB_DB}/presence.json?auth=${encodeURIComponent(token)}`);
    const onPresenceEvt = () => { fetchRemotePresence(false); };
    presenceES.addEventListener("put", (e) => {
      try {
        const p = JSON.parse(e.data);
        if (p && p.path === "/") {
          presenceMap = p.data && typeof p.data === "object" ? p.data : {};
          presenceRemoteState = "loaded";
          renderAdminOnlineTable();
        } else {
          onPresenceEvt();
        }
      } catch { onPresenceEvt(); }
    });
    presenceES.addEventListener("patch", onPresenceEvt);
    presenceES.addEventListener("auth_revoked", async () => {
      const fresh = await getValidFbToken(true);
      if (fresh && isAdmin()) startAdminLiveFeatures();
    });
  } catch {}

  try {
    adminChatsES = createFbStream(`${FB_DB}/device_chats.json?auth=${encodeURIComponent(token)}`);
    const onChatEvt = () => { fetchAdminChats(); };
    adminChatsES.addEventListener("put", onChatEvt);
    adminChatsES.addEventListener("patch", onChatEvt);
    adminChatsES.addEventListener("auth_revoked", async () => {
      const fresh = await getValidFbToken(true);
      if (fresh && isAdmin()) startAdminLiveFeatures();
    });
  } catch {}

  try {
    adminCommandsES = createFbStream(`${FB_DB}/device_commands.json?auth=${encodeURIComponent(token)}`);
    const onCmdEvt = () => { fetchAdminCommands(); };
    adminCommandsES.addEventListener("put", onCmdEvt);
    adminCommandsES.addEventListener("patch", onCmdEvt);
  } catch {}
}

/* ---------- 8. ADMIN ACTIONS: KICK, UNKICK, CLEAN OFFLINE, SINGLE/ALL CTRL+F5 ---------- */
function openAdminKickModal(deviceId) {
  if (!isAdmin() || !deviceId || deviceId === myDeviceId) return;
  pendingKickDeviceId = deviceId;
  const d = presenceMap[deviceId];
  const label = d
    ? `${d.username && d.username !== "Khách" ? "@" + d.username : "Khách"} • ${d.deviceLabel || "Thiết bị"} (${deviceId})`
    : deviceId;
  $("kickTargetInfo").textContent = `Thiết bị mục tiêu: ${label}`;
  $("kickReasonInput").value = "Bạn đã bị quản trị viên kick khỏi trang web.";
  $("kickDurationSelect").value = "0";
  $("adminKickModal").classList.remove("hidden");
  $("kickReasonInput").focus();
}

async function confirmKickDevice() {
  if (!isAdmin() || !pendingKickDeviceId) return;
  const deviceId = pendingKickDeviceId;
  const reason = $("kickReasonInput").value.trim() || "Bạn đã bị quản trị viên kick khỏi trang web.";
  const durationMin = Number($("kickDurationSelect").value);
  const now = Date.now();
  const kickUntil = durationMin === -1 ? -1 : (durationMin > 0 ? now + durationMin * 60000 : now + 15000);
  const kickPayload = {
    kickId: `kick_${now}_${Math.random().toString(36).slice(2, 7)}`,
    reason,
    durationMin,
    kickedAt: now,
    kickUntil,
    by: session?.username || "admin"
  };

  const btn = $("kickModalConfirmBtn");
  btn.disabled = true;
  btn.textContent = "Đang gửi lệnh Kick...";
  try {
    await fbDbRequest(`device_commands/${encodeURIComponent(deviceId)}/kick`, {
      method: "PUT",
      body: kickPayload
    }, true);
    adminCommandsMap[deviceId] = { ...(adminCommandsMap[deviceId] || {}), kick: kickPayload };
    $("adminKickModal").classList.add("hidden");
    pendingKickDeviceId = null;
    renderAdminOnlineTable();
    toast("Đã gửi lệnh Kick thiết bị lên Database!");
  } catch (err) {
    if (err.status === 401 || err.message === "AUTH_REQUIRED") handleFbSessionExpired();
    else toast(formatFbWriteError(err));
  } finally {
    btn.disabled = false;
    btn.textContent = "⛔ Xác nhận Kick";
  }
}

async function unkickDevice(deviceId) {
  if (!isAdmin() || !deviceId) return;
  try {
    await fbDbRequest(`device_commands/${encodeURIComponent(deviceId)}/kick`, { method: "DELETE" }, true);
    if (adminCommandsMap[deviceId]) delete adminCommandsMap[deviceId].kick;
    renderAdminOnlineTable();
    toast("Đã gỡ lệnh Kick cho thiết bị!");
  } catch (err) {
    if (err.status === 401 || err.message === "AUTH_REQUIRED") handleFbSessionExpired();
    else toast(formatFbWriteError(err));
  }
}

async function forceReloadSingleDevice(deviceId) {
  if (!isAdmin() || !deviceId) return;
  const d = presenceMap[deviceId];
  const name = d ? `${d.username || "Khách"} (${d.deviceLabel || deviceId})` : deviceId;
  if (!confirm(`Buộc máy ${name} tải lại trang xóa cache (Ctrl+F5) ngay bây giờ?`)) return;
  const payload = {
    token: `fr_one_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
    reason: "Quản trị viên yêu cầu làm mới trang (Ctrl+F5) để cập nhật dữ liệu mới nhất.",
    issuedAt: Date.now(),
    issuedBy: session?.username || "admin"
  };
  try {
    await fbDbRequest(`device_commands/${encodeURIComponent(deviceId)}/forceReload`, {
      method: "PUT",
      body: payload
    }, true);
    toast("Đã gửi lệnh buộc Ctrl+F5 tới thiết bị!");
  } catch (err) {
    if (err.status === 401 || err.message === "AUTH_REQUIRED") handleFbSessionExpired();
    else toast(formatFbWriteError(err));
  }
}

async function cleanOfflineDevices() {
  if (!isAdmin()) return;
  const now = Date.now();
  const offlineIds = Object.values(presenceMap || {})
    .filter((d) => d.deviceId !== myDeviceId && getDeviceOnlineStatus(d, now) === "offline")
    .map((d) => d.deviceId);
  if (!offlineIds.length) {
    toast("Không có thiết bị offline nào cần dọn.");
    return;
  }
  if (!confirm(`Xóa ${offlineIds.length} bản ghi thiết bị đã offline khỏi Database?`)) return;
  try {
    const patchBody = {};
    offlineIds.forEach((id) => { patchBody[id] = null; });
    await fbDbRequest("presence", { method: "PATCH", body: patchBody }, true);
    offlineIds.forEach((id) => { delete presenceMap[id]; });
    renderAdminOnlineTable();
    toast(`Đã dọn ${offlineIds.length} thiết bị offline khỏi Database!`);
  } catch (err) {
    if (err.status === 401 || err.message === "AUTH_REQUIRED") handleFbSessionExpired();
    else toast(formatFbWriteError(err));
  }
}

/* ---------- 9. ADMIN 1-ON-1 CHAT MODAL ---------- */
function updateAdminChatHeader(deviceId) {
  const d = presenceMap[deviceId];
  const st = getDeviceOnlineStatus(d);
  const dot = $("adminChatOnlineDot");
  if (dot) dot.className = `presence-dot ${st}`;
  const displayName = d
    ? `${d.username && d.username !== "Khách" ? "@" + d.username : "Khách"} (${d.deviceLabel || "Thiết bị"})`
    : `Thiết bị ${deviceId}`;
  $("adminChatTargetName").textContent = displayName;
  const stTxt = st === "online" ? "Đang online" : (st === "away" ? "Tab ẩn" : "Đã offline");
  $("adminChatTargetMeta").textContent = `${stTxt} • ${d?.page || "Không rõ vị trí"} • ${deviceId}`;
}

function renderAdminChatMessages(deviceId) {
  const box = $("adminChatMessages");
  if (!box) return;
  const list = normalizeChatList(adminChatsMap[deviceId]);
  if (!list.length) {
    box.innerHTML = `<div class="muted small center" style="padding: 24px 0;">Chưa có tin nhắn nào. Hãy gửi tin nhắn đầu tiên tới thiết bị này!</div>`;
    return;
  }
  const latestMs = list[list.length - 1]?.createdAtMs || Date.now();
  adminChatReadMap[deviceId] = Math.max(Number(adminChatReadMap[deviceId] || 0), latestMs);
  writeLS(STORAGE.ADMIN_CHAT_READ, adminChatReadMap);
  updateOnlineBadges();

  box.innerHTML = list.map((m) => {
    const isAdminMsg = m.sender === "admin";
    return `
      <div class="chat-bubble-row ${isAdminMsg ? "from-me" : "from-other"}">
        <div class="chat-bubble-meta">${isAdminMsg ? "Bạn (Admin)" : esc(m.senderName)} • ${esc(fmtClockTime(m.createdAtMs))} <button type="button" class="btn btn-xs btn-ghost" data-del-msg="${esc(m.id)}" title="Xóa tin nhắn này">🗑 Xóa</button></div>
        <div class="chat-bubble">${esc(m.text)}</div>
      </div>
    `;
  }).join("");
  box.querySelectorAll("button[data-del-msg]").forEach((btn) => {
    btn.addEventListener("click", () => deleteAdminChatMessage(deviceId, btn.dataset.delMsg));
  });
  box.scrollTop = box.scrollHeight;
}

function openAdminChatModal(deviceId) {
  if (!isAdmin() || !deviceId) return;
  activeAdminChatDeviceId = deviceId;
  updateAdminChatHeader(deviceId);
  renderAdminChatMessages(deviceId);
  $("adminChatModal").classList.remove("hidden");
  $("adminChatInput").focus();
  renderAdminOnlineTable();
}

function closeAdminChatModal() {
  activeAdminChatDeviceId = null;
  const m = $("adminChatModal");
  if (m) m.classList.add("hidden");
}

async function sendAdminChatMessage(text) {
  if (!isAdmin() || !activeAdminChatDeviceId) return;
  const clean = String(text || "").trim();
  if (!clean) return;
  const devId = activeAdminChatDeviceId;
  const localNow = Date.now();
  const payload = {
    sender: "admin",
    senderName: "Admin",
    text: clean.slice(0, 600),
    createdAtMs: { ".sv": "timestamp" }
  };
  const res = await fbDbRequest(`device_chats/${encodeURIComponent(devId)}`, {
    method: "POST",
    body: payload
  }, true);
  const key = res?.name || `a_${localNow}`;
  adminChatsMap[devId] = adminChatsMap[devId] || {};
  const existing = normalizeChatList(adminChatsMap[devId]);
  const lastMs = existing.length ? (existing[existing.length - 1].createdAtMs || 0) : 0;
  const displayMs = Math.max(localNow, lastMs + 1);
  adminChatsMap[devId][key] = {
    sender: payload.sender,
    senderName: payload.senderName,
    text: payload.text,
    createdAtMs: displayMs
  };
  adminChatReadMap[devId] = displayMs;
  writeLS(STORAGE.ADMIN_CHAT_READ, adminChatReadMap);
  renderAdminChatMessages(devId);
}

async function deleteAdminChatMessage(deviceId, msgId) {
  if (!isAdmin() || !deviceId || !msgId) return;
  if (!confirm("Xóa tin nhắn này?")) return;
  try {
    await fbDbRequest(`device_chats/${encodeURIComponent(deviceId)}/${encodeURIComponent(msgId)}`, { method: "DELETE" }, true);
    if (adminChatsMap[deviceId]) delete adminChatsMap[deviceId][msgId];
    renderAdminChatMessages(deviceId);
    renderAdminOnlineTable();
    toast("Đã xóa tin nhắn.");
  } catch (err) {
    if (err.status === 401 || err.message === "AUTH_REQUIRED") handleFbSessionExpired();
    else toast(formatFbWriteError(err));
  }
}

async function deleteAllAdminChats() {
  if (!isAdmin()) return;
  if (!confirm("Xóa TOÀN BỘ tin nhắn của mọi thiết bị? Không thể khôi phục.")) return;
  try {
    await fbDbRequest("device_chats", { method: "DELETE" }, true);
    adminChatsMap = {};
    if (activeAdminChatDeviceId) renderAdminChatMessages(activeAdminChatDeviceId);
    renderAdminOnlineTable();
    updateOnlineBadges();
    toast("Đã xóa toàn bộ tin nhắn.");
  } catch (err) {
    if (err.status === 401 || err.message === "AUTH_REQUIRED") handleFbSessionExpired();
    else toast(formatFbWriteError(err));
  }
}

async function clearAdminChatHistory() {
  if (!isAdmin() || !activeAdminChatDeviceId) return;
  const devId = activeAdminChatDeviceId;
  if (!confirm("Xóa toàn bộ lịch sử trò chuyện với thiết bị này trên Database?")) return;
  try {
    await fbDbRequest(`device_chats/${encodeURIComponent(devId)}`, { method: "DELETE" }, true);
    delete adminChatsMap[devId];
    renderAdminChatMessages(devId);
    renderAdminOnlineTable();
    toast("Đã xóa lịch sử trò chuyện trên Database.");
  } catch (err) {
    if (err.status === 401 || err.message === "AUTH_REQUIRED") handleFbSessionExpired();
    else toast(formatFbWriteError(err));
  }
}

/* ---------- 10. ADMIN TAB: THÔNG BÁO KHI MỚI VÀO TRANG & BUỘC CTRL+F5 ---------- */
function populateBroadcastTab() {
  const badge = $("wnStatusBadge");
  const verBadge = $("frCurrentVerBadge");
  if (verBadge) verBadge.textContent = `Bản hiện tại: v${APP_VERSION}`;

  const wn = systemWelcomeNotice;
  if ($("wnEnabled") && document.activeElement?.closest?.("#adminTabBroadcast") == null) {
    $("wnEnabled").checked = Boolean(wn?.enabled);
    $("wnOnce").checked = Boolean(wn?.showOncePerUpdate);
    if ($("wnSound")) $("wnSound").checked = wn?.sound !== false;
    $("wnTitle").value = wn?.title || "";
    $("wnType").value = wn?.type || "info";
    if ($("wnEffect")) $("wnEffect").value = wn?.effect || "auto";
    if ($("wnTag")) $("wnTag").value = wn?.tag || "";
    $("wnBtnText").value = wn?.buttonText || "Đã hiểu";
    if ($("wnLinkLabel")) $("wnLinkLabel").value = wn?.linkLabel || "";
    if ($("wnLinkUrl")) $("wnLinkUrl").value = wn?.linkUrl || "";
    $("wnMessage").value = wn?.message || "";
  }
  if (badge) {
    if (wn?.enabled) {
      badge.textContent = "Đang bật";
      badge.className = "status-badge status-ok";
    } else {
      badge.textContent = "Đang tắt";
      badge.className = "status-badge status-maint";
    }
  }
  const wnTxt = $("wnStatusText");
  if (wnTxt) {
    wnTxt.textContent = wn?.updatedAt
      ? `Lần lưu cuối lên Database: ${fmtDateTime(wn.updatedAt)} (${wn.enabled ? "Đang bật" : "Đang tắt"}${wn.showOncePerUpdate ? " • Hiện 1 lần/bản" : " • Hiện mỗi lần vào trang"}).`
      : "Chưa có thông báo khi mới vào trang nào trên Database.";
  }

  const gbInput = $("globalBannerInput");
  if (gbInput && document.activeElement !== gbInput) {
    gbInput.value = systemAnnouncement?.text || "";
  }

  const frVerInput = $("frTargetVersion");
  if (frVerInput && !frVerInput.value) {
    frVerInput.value = systemForceReload?.targetVersion || APP_VERSION;
  }

  const sum = getOnlineSummary();
  const frInfo = $("frInfoBox");
  if (frInfo) {
    frInfo.innerHTML = `Hiện có <strong>${sum.totalOnline}</strong> thiết bị đang kết nối (<strong>${sum.outdated}</strong> thiết bị ở bản cũ, <strong>${Math.max(0, sum.totalOnline - sum.outdated)}</strong> thiết bị ở bản v${esc(APP_VERSION)}). Khi bấm nút bên dưới, mọi máy đang mở trước thời điểm phát lệnh hoặc chạy bản cũ sẽ tự động xóa cache &amp; tải lại (Ctrl + F5).`;
  }
  const frLast = $("frLastIssuedText");
  if (frLast) {
    frLast.textContent = systemForceReload?.issuedAt
      ? `Lệnh buộc Ctrl + F5 gần nhất: ${fmtDateTime(systemForceReload.issuedAt)} (Mục tiêu: v${systemForceReload.targetVersion || APP_VERSION}).`
      : "Chưa có lệnh buộc Ctrl + F5 nào được phát trên Database.";
  }
}

async function saveWelcomeNoticeToDb(pushLive = false) {
  if (!isAdmin()) return openAuthModal("login");
  const enabled = $("wnEnabled").checked;
  const title = $("wnTitle").value.trim();
  const message = $("wnMessage").value.trim();
  if (enabled && !title && !message) {
    toast("Vui lòng nhập tiêu đề hoặc nội dung thông báo!");
    return;
  }

  const payload = {
    enabled,
    showOncePerUpdate: $("wnOnce").checked,
    sound: $("wnSound") ? $("wnSound").checked : true,
    title: title || "Thông báo từ Admin",
    message,
    type: $("wnType").value || "info",
    effect: $("wnEffect")?.value || "auto",
    tag: $("wnTag")?.value.trim() || "",
    buttonText: $("wnBtnText").value.trim() || "Đã hiểu",
    linkLabel: $("wnLinkLabel")?.value.trim() || "",
    linkUrl: $("wnLinkUrl")?.value.trim() || "",
    pushLive: Boolean(pushLive && enabled),
    updatedAt: Date.now(),
    updatedBy: session?.username || "admin"
  };

  try {
    await fbDbRequest("system/welcomeNotice", { method: "PUT", body: payload }, true);
    systemWelcomeNotice = payload;
    populateBroadcastTab();
    toast(pushLive && enabled
      ? "Đã lưu & đẩy thông báo ngay tới tất cả máy đang online!"
      : "Đã lưu thông báo khi mới vào trang lên Database!");
  } catch (err) {
    if (err.status === 401 || err.message === "AUTH_REQUIRED") handleFbSessionExpired();
    else toast(formatFbWriteError(err));
  }
}

async function saveGlobalBannerToDb(text) {
  if (!isAdmin()) return openAuthModal("login");
  const clean = String(text || "").trim();
  try {
    const payload = { text: clean, updatedAt: Date.now(), updatedBy: session?.username || "admin" };
    await fbDbRequest("system/announcement", { method: "PUT", body: payload }, true);
    systemAnnouncement = payload;
    applyBranding();
    populateBroadcastTab();
    toast(clean ? "Đã cập nhật Banner đầu trang lên Database!" : "Đã tắt Banner đầu trang trên Database!");
  } catch (err) {
    if (err.status === 401 || err.message === "AUTH_REQUIRED") handleFbSessionExpired();
    else toast(formatFbWriteError(err));
  }
}

async function triggerGlobalForceReload() {
  if (!isAdmin()) return openAuthModal("login");
  const targetVersion = ($("frTargetVersion")?.value || "").trim() || APP_VERSION;
  const reason = ($("frReason")?.value || "").trim() || "Quản trị viên vừa phát hành bản cập nhật mới. Trang sẽ tự động làm mới (Ctrl+F5)!";
  const skipAdmin = $("frSkipAdmin") ? $("frSkipAdmin").checked : true;

  if (!confirm(`Phát lệnh buộc Ctrl + F5 lên Database cho tất cả thiết bị đang kết nối ở bản cũ (mục tiêu: v${targetVersion})?`)) {
    return;
  }

  const payload = {
    token: `fr_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
    targetVersion,
    reason,
    skipAdmin,
    issuedAt: Date.now(),
    issuedBy: session?.username || "admin"
  };

  try {
    if (skipAdmin) setLocalReloadToken(payload.token);
    await fbDbRequest("system/forceReload", { method: "PUT", body: payload }, true);
    systemForceReload = payload;
    populateBroadcastTab();
    renderAdminOnlineTable();
    toast("Đã phát lệnh buộc Ctrl + F5 lên Database tới các thiết bị bản cũ!");
  } catch (err) {
    if (err.status === 401 || err.message === "AUTH_REQUIRED") handleFbSessionExpired();
    else toast(formatFbWriteError(err));
  }
}

/* ---------- 11. BIND EVENTS FOR ALL NEW FEATURES ---------- */
function bindNewFeatureEvents() {
  // Welcome Notice Modal
  $("wnModalCloseX")?.addEventListener("click", closeWelcomeNoticeModal);
  $("wnModalConfirmBtn")?.addEventListener("click", closeWelcomeNoticeModal);
  $("welcomeNoticeModal")?.addEventListener("click", (e) => {
    if (e.target === $("welcomeNoticeModal")) closeWelcomeNoticeModal();
  });

  // Online Tab Toolbar
  $("adminOnlineFilter")?.addEventListener("input", renderAdminOnlineTable);
  $("showOfflineDevices")?.addEventListener("change", renderAdminOnlineTable);
  $("refreshOnlineBtn")?.addEventListener("click", () => {
    fetchRemotePresence(true);
    fetchAdminCommands();
    fetchAdminChats();
  });
  $("cleanOfflineBtn")?.addEventListener("click", cleanOfflineDevices);
  $("deleteAllChatsBtn")?.addEventListener("click", deleteAllAdminChats);
  $("quickForceReloadBtn")?.addEventListener("click", triggerGlobalForceReload);

  // Kick Modal
  $("kickModalCloseX")?.addEventListener("click", () => $("adminKickModal").classList.add("hidden"));
  $("kickModalCancelBtn")?.addEventListener("click", () => $("adminKickModal").classList.add("hidden"));
  $("adminKickModal")?.addEventListener("click", (e) => {
    if (e.target === $("adminKickModal")) $("adminKickModal").classList.add("hidden");
  });
  $("kickModalConfirmBtn")?.addEventListener("click", confirmKickDevice);
  $("kickReconnectBtn")?.addEventListener("click", () => window.location.reload());

  // Admin Chat Modal
  $("adminChatCloseBtn")?.addEventListener("click", closeAdminChatModal);
  $("adminChatModal")?.addEventListener("click", (e) => {
    if (e.target === $("adminChatModal")) closeAdminChatModal();
  });
  $("adminChatClearBtn")?.addEventListener("click", clearAdminChatHistory);
  $("adminChatKickBtn")?.addEventListener("click", () => {
    if (activeAdminChatDeviceId) openAdminKickModal(activeAdminChatDeviceId);
  });
  $("adminChatForceReloadBtn")?.addEventListener("click", () => {
    if (activeAdminChatDeviceId) forceReloadSingleDevice(activeAdminChatDeviceId);
  });
  $("adminChatForm")?.addEventListener("submit", async (e) => {
    e.preventDefault();
    const input = $("adminChatInput");
    const text = input.value.trim();
    if (!text) return;
    const btn = $("adminChatForm").querySelector('button[type="submit"]');
    if (btn) btn.disabled = true;
    try {
      await sendAdminChatMessage(text);
      input.value = "";
    } catch (err) {
      if (err.status === 401 || err.message === "AUTH_REQUIRED") handleFbSessionExpired();
      else toast(formatFbWriteError(err));
    } finally {
      if (btn) btn.disabled = false;
      input.focus();
    }
  });

  // Client Floating Chat
  $("clientChatFab")?.addEventListener("click", () => {
    clientChatOpen = true;
    renderClientChatUI(false);
    $("clientChatInput")?.focus();
  });
  $("clientChatMinimizeBtn")?.addEventListener("click", () => {
    clientChatOpen = false;
    renderClientChatUI(false);
  });
  $("clientChatForm")?.addEventListener("submit", async (e) => {
    e.preventDefault();
    const input = $("clientChatInput");
    const text = input.value.trim();
    if (!text) return;
    const btn = $("clientChatForm").querySelector('button[type="submit"]');
    if (btn) btn.disabled = true;
    try {
      await sendClientChatReply(text);
      input.value = "";
    } catch {
      toast("Không gửi được tin nhắn lên Database — vui lòng thử lại.");
    } finally {
      if (btn) btn.disabled = false;
      input.focus();
    }
  });

  // Broadcast & Force Reload Tab
  $("wnPreviewBtn")?.addEventListener("click", () => {
    openWelcomeNoticeModal({
      enabled: true,
      sound: $("wnSound") ? $("wnSound").checked : true,
      title: $("wnTitle").value.trim() || "Thông báo chính thức từ Admin",
      message: $("wnMessage").value.trim() || "- Đã nâng cấp **Hệ thống thông báo chuẩn** với nhiều hiệu ứng đẹp mắt\n- Thêm tính năng **Nghe nhạc chung & Voice Chat**",
      type: $("wnType").value || "info",
      effect: $("wnEffect")?.value || "auto",
      tag: $("wnTag")?.value.trim() || "",
      buttonText: $("wnBtnText").value.trim() || "Đã hiểu",
      linkLabel: $("wnLinkLabel")?.value.trim() || "",
      linkUrl: $("wnLinkUrl")?.value.trim() || "",
      updatedAt: Date.now()
    }, null, true);
  });
  $("wnSaveBtn")?.addEventListener("click", () => saveWelcomeNoticeToDb(false));
  $("wnPushLiveBtn")?.addEventListener("click", () => saveWelcomeNoticeToDb(true));
  $("saveGlobalBannerBtn")?.addEventListener("click", () => saveGlobalBannerToDb($("globalBannerInput").value));
  $("clearGlobalBannerBtn")?.addEventListener("click", () => {
    $("globalBannerInput").value = "";
    saveGlobalBannerToDb("");
  });
  $("frTriggerBtn")?.addEventListener("click", triggerGlobalForceReload);
}

/* ===== START ===== */


/* =====================================================================
   TÍNH NĂNG NGHE NHẠC CHUNG, PHÂN LOẠI ĐIỆN THOẠI / MÁY TÍNH,
   GHÉP ĐÔI (6 SỐ / CÙNG WI-FI), VOICE CHAT (WEBRTC) & CHAT PHÒNG
   ===================================================================== */

// ===== CẤU HÌNH TURN (Metered) =====
const TG_TURN_USERNAME = "50e5294b2b056dbe1b34444d";
const TG_TURN_PASSWORD = "YN+yEx3DtnL4TySR";

const tgIceServers = [
  { urls: "stun:stun.relay.metered.ca:80" },
  { urls: "stun:stun.l.google.com:19302" },
  {
    urls: [
      "turn:global.relay.metered.ca:80",
      "turn:global.relay.metered.ca:80?transport=tcp",
      "turn:global.relay.metered.ca:443",
      "turns:global.relay.metered.ca:443?transport=tcp"
    ],
    username: TG_TURN_USERNAME,
    credential: TG_TURN_PASSWORD
  }
];

const TG_SILENT_WAV_URI = "data:audio/wav;base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA";
const TG_MEMBER_TTL_MS = 210000; // 3.5 phút (tránh iOS Safari tạm ngủ làm văng thành viên)

let tgRoomCode = null;
let tgRoomData = null;
let tgRoomEventSource = null;
let tgRoomPollTimer = null;
let tgHeartbeatTimer = null;
let tgWifiPollTimer = null;
let tgInvitePollTimer = null;
let tgSeekSyncTimer = null;
let tgUiClockTimer = null;
let tgApplyingSync = false;
let tgLastAppliedSig = "";
let tgUnreadCount = 0;
let tgMobileChatUnread = 0;
let tgLastChatId = "";
let tgWifiHash = null;
let tgWifiPeers = [];
let tgWifiFilter = "all"; // "all" | "mobile" | "desktop"
let tgMobileLobbyTab = "code"; // "code" | "wifi"
let tgMobileRoomTab = "voice"; // "video" | "voice" | "chat"
let tgWatchTogetherOpen = false;
let tgVideoExpanded = false;
let tgVideoSlotObserver = null;
let tgYtDockRaf = 0;
let tgPendingInvite = null;
let tgHandledInviteIds = new Set();

// Đồng bộ đồng hồ theo máy chủ Firebase & Mở khóa Audio iOS Safari
let tgServerTimeOffsetMs = 0;
let tgServerClockSynced = false;
let tgMusicAutoplayBlocked = false;
let tgVoiceAutoplayBlocked = false;
let tgAudioUnlocked = false;

// WebRTC Voice Chat state
let tgInVoice = false;
let tgMicMuted = false;
let tgDeafened = false;
let tgVoiceVolume = 0.9;
let tgVoiceSessionId = "";
let tgLocalStream = null;
let tgPeerConns = new Map();
let tgRemoteAudios = new Map();
let tgSpeakingMap = new Map();
let tgPendingIceMap = new Map();
let tgPeerConnStateMap = new Map();
let tgPeerVoiceSessionMap = new Map();
let tgIceRestartTimers = new Map();
let tgRemoteStatsTimer = null;
let tgProcessedSignals = new Set();
let tgVoiceSignalPollTimer = null;
let tgVoiceSignalEventSource = null;
let tgVoicePollingNow = false;
let tgAudioCtxForMeter = null;

function tgUpdateServerOffset(serverTs) {
  const num = Number(serverTs);
  if (Number.isFinite(num) && num > 1700000000000) {
    tgServerTimeOffsetMs = num - Date.now();
    tgServerClockSynced = true;
  }
}

function tgServerNow() {
  return Date.now() + tgServerTimeOffsetMs;
}

function tgBuildMyMemberPayload(overrides = {}) {
  const prof = tgGetMyDeviceProfile();
  return {
    deviceId: myDeviceId,
    name: tgMyDisplayName(),
    device: prof.label,
    deviceCategory: prof.category,
    deviceIcon: prof.icon,
    inVoice: Boolean(tgInVoice),
    muted: Boolean(tgMicMuted),
    voiceSessionId: tgInVoice ? tgVoiceSessionId : "",
    lastSeen: { ".sv": "timestamp" },
    ...overrides
  };
}

async function tgSyncMyMemberPresence(overrides = {}, codeOverride = null) {
  const code = codeOverride || tgRoomCode;
  if (!code || !myDeviceId) return null;
  try {
    const res = await fbDbRequest(`listen_rooms/${tgKeyOf(code)}/members/${encodeURIComponent(myDeviceId)}`, {
      method: "PATCH",
      body: tgBuildMyMemberPayload(overrides)
    }, false);
    if (res && res.lastSeen) tgUpdateServerOffset(res.lastSeen);
    return res;
  } catch {
    return null;
  }
}

function tgIsLocallyActuallyPlaying() {
  if (activePlayMode === "audio") {
    const a = $("mwAudio");
    return Boolean(a && a.src && !a.paused && !a.ended);
  }
  if (activePlayMode === "iframe" && ytPlayer && ytPlayerReady && typeof ytPlayer.getPlayerState === "function") {
    try {
      const st = ytPlayer.getPlayerState();
      return st === 1 || st === 3;
    } catch {}
  }
  return false;
}

function tgUpdateAudioUnlockBanners() {
  const musicBanner = $("tgMusicUnlockBanner");
  if (musicBanner) {
    const showMusic = Boolean(tgRoomCode && tgMusicAutoplayBlocked && tgRoomData?.playback?.track && tgRoomData?.playback?.isPlaying);
    musicBanner.classList.toggle("hidden", !showMusic);
  }
  const voiceBanner = $("tgVoiceUnlockBanner");
  if (voiceBanner) {
    const showVoice = Boolean(tgRoomCode && tgInVoice && tgVoiceAutoplayBlocked);
    voiceBanner.classList.toggle("hidden", !showVoice);
  }
}

function tgUnlockAudioForIOS() {
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (AudioCtx) {
      if (!tgAudioCtxForMeter || tgAudioCtxForMeter.state === "closed") {
        tgAudioCtxForMeter = new AudioCtx();
      }
      if (tgAudioCtxForMeter.state === "suspended") {
        tgAudioCtxForMeter.resume().catch(() => {});
      }
    }
  } catch {}

  try {
    const a = $("mwAudio");
    if (a && (!a.src || (a.paused && !wantsPlaying && activePlayMode !== "audio"))) {
      const prevSrc = a.getAttribute("src");
      const prevMuted = a.muted;
      a.muted = true;
      a.src = TG_SILENT_WAV_URI;
      const p = a.play();
      if (p && typeof p.then === "function") {
        p.then(() => {
          a.pause();
          a.muted = prevMuted;
          if (prevSrc) a.src = prevSrc;
          else a.removeAttribute("src");
          tgAudioUnlocked = true;
        }).catch(() => {
          a.muted = prevMuted;
          if (prevSrc) a.src = prevSrc;
          else a.removeAttribute("src");
        });
      }
    } else {
      tgAudioUnlocked = true;
    }
  } catch {}

  tgResumeAllRemoteVoiceAudios(false);
}

async function tgResumeAllRemoteVoiceAudios(showToast = false) {
  let anyBlocked = false;
  let resumed = 0;
  for (const [, audioEl] of tgRemoteAudios.entries()) {
    try {
      audioEl.volume = tgVoiceVolume;
      audioEl.muted = tgDeafened;
      await audioEl.play();
      resumed++;
    } catch {
      anyBlocked = true;
    }
  }
  tgVoiceAutoplayBlocked = anyBlocked;
  tgUpdateAudioUnlockBanners();
  if (showToast && !anyBlocked) {
    toast(resumed > 0 ? "🔊 Đã bật tiếng Voice Chat!" : "🔊 Loa Voice Chat đã sẵn sàng!");
  }
}

async function tgUnlockAndSyncMusic() {
  tgUnlockAudioForIOS();
  const pb = tgRoomData?.playback;
  if (!pb || !pb.track) {
    tgMusicAutoplayBlocked = false;
    tgUpdateAudioUnlockBanners();
    return;
  }
  const elapsed = pb.isPlaying && pb.updatedAt
    ? Math.max(0, Math.min(3600, (tgServerNow() - Number(pb.updatedAt)) / 1000))
    : 0;
  const expectedPos = Math.max(0, Number(pb.position || 0) + elapsed);
  const currentId = queue[queueIndex]?.id || "";

  if (currentId === pb.track.id && activePlayMode === "audio" && $("mwAudio")?.src) {
    const a = $("mwAudio");
    try {
      a.muted = false;
      a.volume = Number($("mwVolume")?.value) || 0.8;
      if (Number.isFinite(a.duration) && a.duration > 0 && expectedPos < a.duration - 0.8) {
        try { a.currentTime = expectedPos; } catch {}
      }
      wantsPlaying = true;
      await a.play();
      if (expectedPos > 1.2 && Math.abs((a.currentTime || 0) - expectedPos) > 1.8) {
        try { a.currentTime = expectedPos; } catch {}
      }
      tgMusicAutoplayBlocked = false;
      $("mwPlayBtn").textContent = "⏸";
      $("mwMiniPlayBtn").textContent = "⏸";
      $("mwNowMeta").textContent = `${pb.track.author || "YouTube"} • Audio đồng bộ`;
      tgUpdateAudioUnlockBanners();
      updateTogetherPlayerProgressUI();
      toast("🔊 Đã bật nhạc và đồng bộ đúng giây với phòng!");
      return;
    } catch {}
  }

  if (currentId === pb.track.id && activePlayMode === "iframe" && ytPlayer && ytPlayerReady) {
    try {
      wantsPlaying = true;
      ytPlayer.unMute?.();
      ytPlayer.setVolume?.(Math.round((Number($("mwVolume")?.value) || 0.8) * 100));
      ytPlayer.seekTo?.(expectedPos, true);
      ytPlayer.playVideo?.();
      tgMusicAutoplayBlocked = false;
      $("mwPlayBtn").textContent = "⏸";
      $("mwMiniPlayBtn").textContent = "⏸";
      tgUpdateAudioUnlockBanners();
      updateTogetherPlayerProgressUI();
      toast("🔊 Đã bật nhạc YouTube đồng bộ với phòng!");
      return;
    } catch {}
  }

  tgMusicAutoplayBlocked = false;
  tgUpdateAudioUnlockBanners();
  await applyRemotePlayback(pb, true);
}

function tgMyDisplayName() {
  ensureMyDeviceId();
  if (session?.username) return `@${session.username}`;
  const shortId = (myDeviceId || "dev_guest").slice(-4).toUpperCase();
  return `Khách-${shortId}`;
}

function tgGetMyDeviceProfile() {
  try {
    const meta = detectDeviceMeta();
    if (meta) return meta;
  } catch {}
  return {
    os: "Web",
    browser: "Trình duyệt",
    deviceType: "Desktop",
    category: "desktop",
    categoryLabel: "Máy tính",
    icon: "💻",
    screen: `${window.innerWidth || 0}×${window.innerHeight || 0}`,
    label: "Trình duyệt Web"
  };
}

function tgMyDeviceLabel() {
  return tgGetMyDeviceProfile().label;
}

function tgInferDeviceCategory(item) {
  if (!item) return "desktop";
  if (item.deviceCategory === "mobile" || item.deviceCategory === "desktop") return item.deviceCategory;
  const txt = `${item.device || ""} ${item.deviceType || ""}`.toLowerCase();
  if (/(ios|android|mobile|iphone|ipad|tablet|điện thoại|máy tính bảng)/.test(txt)) return "mobile";
  return "desktop";
}

function tgDeviceCategoryTagHtml(category) {
  const isMob = category === "mobile";
  return `<span class="wifi-dev-type-tag ${isMob ? "is-mobile" : "is-desktop"}">${isMob ? "📱 ĐIỆN THOẠI" : "💻 MÁY TÍNH"}</span>`;
}

function tgFormatDevicePolicy(policy) {
  if (policy === "mobile") return "📱 Chỉ Điện thoại";
  if (policy === "desktop") return "💻 Chỉ Máy tính";
  return "🌐 Mọi thiết bị";
}

function tgDescribeDbError(err, fallbackMsg) {
  const status = Number(err?.status || 0);
  const raw = String(err?.message || "").trim();
  if (status === 401 || status === 403 || /permission denied/i.test(raw)) {
    return "Firebase từ chối quyền ghi (Permission denied). Hãy chắc chắn bạn đã dán database.rules.json mới và bấm Publish!";
  }
  if (/abort|timeout/i.test(raw)) {
    return "Kết nối tới Database bị quá thời gian chờ. Kiểm tra lại Wi-Fi/4G và thử lại.";
  }
  if (/failed to fetch|networkerror|load failed/i.test(raw)) {
    return "Trình duyệt không thể kết nối tới Firebase (mạng yếu, VPN hoặc trình chặn nội dung đang chặn).";
  }
  return raw ? `${fallbackMsg} (${raw})` : fallbackMsg;
}

function renderMyDeviceStrip(dbState = "ready", dbLabel = "") {
  const prof = tgGetMyDeviceProfile();
  const badge = $("tgMyDeviceBadge");
  const spec = $("tgMyDeviceSpec");
  const dbEl = $("tgDbReadyBadge");
  if (badge) {
    badge.textContent = `${prof.icon} ${prof.categoryLabel}`;
    badge.className = `tg-device-badge ${prof.category === "mobile" ? "is-mobile" : "is-desktop"}`;
  }
  if (spec) {
    spec.textContent = `${prof.os} • ${prof.browser} (${prof.screen})`;
  }
  if (dbEl) {
    dbEl.className = `tg-db-pill ${dbState === "error" ? "error" : "ready"}`;
    dbEl.textContent = dbLabel || (dbState === "error" ? "● Lỗi kết nối DB" : "● Sẵn sàng kết nối DB");
  }
}

function switchTogetherLobbyTab(tab) {
  tgMobileLobbyTab = tab === "wifi" ? "wifi" : "code";
  const wrap = $("tgLobbyWrap");
  if (wrap) wrap.dataset.mobileLobby = tgMobileLobbyTab;
  $("tgMobLobbyCodeTab")?.classList.toggle("active", tgMobileLobbyTab === "code");
  $("tgMobLobbyWifiTab")?.classList.toggle("active", tgMobileLobbyTab === "wifi");
  if (tgMobileLobbyTab === "wifi") {
    scanSameWifiDevices();
  }
}

function switchTogetherRoomTab(tab) {
  const valid = tab === "chat" ? "chat" : tab === "video" ? "video" : "voice";
  tgMobileRoomTab = valid;
  const view = $("tgRoomView");
  if (view) view.dataset.mobileRoom = tgMobileRoomTab;
  $("tgMobRoomVideoTab")?.classList.toggle("active", tgMobileRoomTab === "video");
  $("tgMobRoomVoiceTab")?.classList.toggle("active", tgMobileRoomTab === "voice");
  $("tgMobRoomChatTab")?.classList.toggle("active", tgMobileRoomTab === "chat");
  if (tgMobileRoomTab === "video" && tgRoomCode && !tgWatchTogetherOpen) {
    setWatchTogetherMode(true, false);
  }
  if (tgMobileRoomTab === "chat") {
    tgMobileChatUnread = 0;
    updateMobileRoomChatBadge();
    const box = $("tgChatMessages");
    if (box) {
      requestAnimationFrame(() => { box.scrollTop = box.scrollHeight; });
    }
  }
  scheduleYtDockUpdate();
}

function updateMobileRoomChatBadge() {
  const b = $("tgMobChatBadge");
  if (!b) return;
  b.textContent = String(tgMobileChatUnread);
  b.classList.toggle("hidden", tgMobileChatUnread <= 0);
}

function tgIsHost() {
  return Boolean(tgRoomData && tgRoomData.hostId === myDeviceId);
}

function tgCanControlMusic() {
  if (!tgRoomCode || !tgRoomData) return false;
  if (tgIsHost()) return true;
  return tgRoomData.allowGuestControl !== false;
}

function getCurrentPlayerPositionSec() {
  if (activePlayMode === "audio") {
    return Number($("mwAudio")?.currentTime || 0);
  }
  if (activePlayMode === "iframe" && ytPlayer && ytPlayerReady && typeof ytPlayer.getCurrentTime === "function") {
    try { return Number(ytPlayer.getCurrentTime() || 0); } catch {}
  }
  return 0;
}

function getCurrentPlayerDurationSec() {
  if (activePlayMode === "audio") {
    return Number($("mwAudio")?.duration || 0);
  }
  if (activePlayMode === "iframe" && ytPlayer && ytPlayerReady && typeof ytPlayer.getDuration === "function") {
    try { return Number(ytPlayer.getDuration() || 0); } catch {}
  }
  return Number(queue[queueIndex]?.duration || 0);
}

function seekLocalPlayerTo(sec) {
  const s = Math.max(0, Number(sec) || 0);
  if (activePlayMode === "audio" && $("mwAudio")) {
    try { $("mwAudio").currentTime = s; } catch {}
  } else if (activePlayMode === "iframe" && ytPlayer && ytPlayerReady && typeof ytPlayer.seekTo === "function") {
    try { ytPlayer.seekTo(s, true); } catch {}
  }
}

/* ---------- Âm thanh & Hiệu ứng Ghép Đôi ---------- */
function playPairingSuccessSound() {
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const now = ctx.currentTime;
    const seq = [392.0, 523.25, 659.25, 783.99, 1046.5];
    seq.forEach((f, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = i === seq.length - 1 ? "triangle" : "sine";
      osc.frequency.setValueAtTime(f, now + i * 0.085);
      gain.gain.setValueAtTime(0.0001, now + i * 0.085);
      gain.gain.exponentialRampToValueAtTime(0.11, now + i * 0.085 + 0.025);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + i * 0.085 + 0.42);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + i * 0.085);
      osc.stop(now + i * 0.085 + 0.45);
    });
    setTimeout(() => ctx.close().catch(() => {}), 1500);
  } catch {}
}

function playPairingAnimation({ modeLabel = "GHÉP ĐÔI THÀNH CÔNG", rightLabel = "Phòng", rightIcon = "🎵", title = "Đã ghép đôi vào phòng nghe chung!", sub = "Đồng bộ âm thanh & mở kênh Voice Chat" } = {}) {
  return new Promise((resolve) => {
    const ov = $("pairingFxOverlay");
    if (!ov) return resolve();
    const prof = tgGetMyDeviceProfile();
    if ($("pfLeftIcon")) $("pfLeftIcon").textContent = prof.icon;
    if ($("pfRightIcon")) $("pfRightIcon").textContent = rightIcon || "🎵";
    if ($("pfLeftLabel")) $("pfLeftLabel").textContent = `${tgMyDisplayName()}`;
    if ($("pfRightLabel")) $("pfRightLabel").textContent = rightLabel;
    if ($("pfModePill")) $("pfModePill").textContent = modeLabel;
    if ($("pfTitle")) $("pfTitle").textContent = title;
    if ($("pfSub")) $("pfSub").textContent = sub;

    ov.classList.remove("hidden");
    ov.querySelectorAll(".p-orb, .p-beam, .pairing-shockwave").forEach((el) => {
      el.style.animation = "none";
      void el.offsetWidth;
      el.style.animation = "";
    });
    playPairingSuccessSound();
    setTimeout(() => {
      ov.classList.add("hidden");
      resolve();
    }, 1750);
  });
}

/* ---------- Quét thiết bị cùng mạng Wi-Fi (Hash SHA-256 an toàn, không lưu IP thô) ---------- */
async function sha256Hex(str) {
  if (window.crypto?.subtle) {
    try {
      const data = new TextEncoder().encode(str);
      const buf = await crypto.subtle.digest("SHA-256", data);
      return Array.from(new Uint8Array(buf)).map((b) => b.toString(16).padStart(2, "0")).join("");
    } catch {}
  }
  let h1 = 0x811c9dc5, h2 = 0x9e3779b9;
  for (let i = 0; i < str.length; i++) {
    h1 ^= str.charCodeAt(i);
    h1 = Math.imul(h1, 0x01000193);
    h2 ^= str.charCodeAt(i);
    h2 = Math.imul(h2, 0x85ebca6b);
  }
  return ((h1 >>> 0).toString(16).padStart(8, "0") + (h2 >>> 0).toString(16).padStart(8, "0") + "00000000").slice(0, 24);
}

async function tgFetchWithShortTimeout(url, ms = 4200) {
  const ctrl = typeof AbortController !== "undefined" ? new AbortController() : null;
  const timer = ctrl ? setTimeout(() => ctrl.abort(), ms) : null;
  try {
    return await fetch(url, { cache: "no-store", signal: ctrl?.signal });
  } finally {
    if (timer) clearTimeout(timer);
  }
}

async function detectSameWifiHash(forceRetry = false) {
  if (tgWifiHash && !forceRetry) return tgWifiHash;
  const providers = [
    async () => {
      const r = await tgFetchWithShortTimeout("https://api.ipify.org?format=json");
      if (!r.ok) throw new Error();
      const d = await r.json();
      return d.ip;
    },
    async () => {
      const r = await tgFetchWithShortTimeout("https://api4.ipify.org?format=json");
      if (!r.ok) throw new Error();
      const d = await r.json();
      return d.ip;
    },
    async () => {
      const r = await tgFetchWithShortTimeout("https://api.seeip.org/jsonip");
      if (!r.ok) throw new Error();
      const d = await r.json();
      return d.ip;
    },
    async () => {
      const r = await tgFetchWithShortTimeout("https://ipwho.is/");
      if (!r.ok) throw new Error();
      const d = await r.json();
      return d.ip;
    },
    async () => {
      const r = await tgFetchWithShortTimeout("https://www.cloudflare.com/cdn-cgi/trace");
      if (!r.ok) throw new Error();
      const txt = await r.text();
      const m = txt.match(/ip=([^\s]+)/);
      return m ? m[1] : null;
    }
  ];
  for (const fn of providers) {
    try {
      const ip = await fn();
      if (ip && typeof ip === "string" && ip.trim().length >= 6) {
        const full = await sha256Hex(`pedatore_wifi_v2::${ip.trim()}`);
        tgWifiHash = full.slice(0, 32);
        return tgWifiHash;
      }
    } catch {}
  }
  return null;
}

async function publishWifiPresence(forceRetry = false) {
  ensureMyDeviceId();
  if (!myDeviceId) return;
  const hash = await detectSameWifiHash(forceRetry);
  if (!hash) {
    const prof = tgGetMyDeviceProfile();
    if ($("tgWifiStatusText")) {
      $("tgWifiStatusText").textContent = prof.os === "iOS"
        ? "Safari đang bật Ẩn địa chỉ IP / Chuyển tiếp bảo mật nên không lấy được tín hiệu Wi-Fi."
        : "Không nhận diện được mạng Wi-Fi (trình chặn quảng cáo/VPN có thể đã chặn).";
    }
    if ($("tgWifiHashBadge")) {
      $("tgWifiHashBadge").textContent = "Mẹo: Bạn vẫn ghép đôi bình thường bằng Mã 6 chữ số (không bị ảnh hưởng)!";
    }
    return;
  }
  if ($("tgWifiHashBadge")) {
    $("tgWifiHashBadge").textContent = `Mã mạng Wi-Fi: #${hash.slice(0, 8).toUpperCase()} • Tự động cập nhật thiết bị cùng mạng`;
  }
  const prof = tgGetMyDeviceProfile();
  const entry = {
    deviceId: myDeviceId,
    name: tgMyDisplayName(),
    device: prof.label,
    deviceCategory: prof.category,
    deviceType: prof.deviceType,
    deviceIcon: prof.icon,
    roomCode: tgRoomCode || "",
    lastSeen: Date.now(),
    online: true
  };
  try {
    await fbDbRequest(`wifi_radar/${hash}/${encodeURIComponent(myDeviceId)}`, {
      method: "PUT",
      body: entry
    }, false);
    renderMyDeviceStrip("ready", "● Đã kết nối Database");
  } catch (err) {
    renderMyDeviceStrip("error", "● Lỗi ghi Wi-Fi DB");
  }
}

async function scanSameWifiDevices(forceRetry = false) {
  ensureMyDeviceId();
  const hash = await detectSameWifiHash(forceRetry);
  if (!hash) {
    renderWifiDevicesUI();
    return;
  }
  try {
    await publishWifiPresence(false);
    const raw = await fbDbRequest(`wifi_radar/${hash}`, {}, false);
    const now = Date.now();
    const list = [];
    if (raw && typeof raw === "object") {
      Object.values(raw).forEach((d) => {
        if (!d || !d.deviceId || d.deviceId === myDeviceId) return;
        if (d.online === false) return;
        if (now - Number(d.lastSeen || 0) > 65000) return;
        list.push({
          ...d,
          deviceCategory: tgInferDeviceCategory(d)
        });
      });
    }
    list.sort((a, b) => Number(b.lastSeen || 0) - Number(a.lastSeen || 0));
    tgWifiPeers = list;
    renderWifiDevicesUI();
  } catch {}
}

function renderWifiDevicesUI() {
  const statusEl = $("tgWifiStatusText");
  const listEl = $("tgWifiList");
  const blipsEl = $("tgRadarBlips");
  const quickEl = $("tgRoomWifiQuick");

  const mobilePeers = tgWifiPeers.filter((p) => tgInferDeviceCategory(p) === "mobile");
  const desktopPeers = tgWifiPeers.filter((p) => tgInferDeviceCategory(p) === "desktop");

  if ($("tgCntAll")) $("tgCntAll").textContent = String(tgWifiPeers.length);
  if ($("tgCntMobile")) $("tgCntMobile").textContent = String(mobilePeers.length);
  if ($("tgCntDesktop")) $("tgCntDesktop").textContent = String(desktopPeers.length);
  if ($("tgLobbyWifiCount")) {
    $("tgLobbyWifiCount").textContent = String(tgWifiPeers.length);
    $("tgLobbyWifiCount").classList.toggle("hidden", tgWifiPeers.length <= 0);
  }

  const filtered = tgWifiFilter === "mobile"
    ? mobilePeers
    : tgWifiFilter === "desktop"
      ? desktopPeers
      : tgWifiPeers;

  if (blipsEl) {
    blipsEl.innerHTML = filtered.slice(0, 6).map((p, idx) => {
      const cat = tgInferDeviceCategory(p);
      const angle = (idx * 67 + 28) * (Math.PI / 180);
      const radius = 20 + (idx % 3) * 10;
      const x = 41 + Math.cos(angle) * radius;
      const y = 41 + Math.sin(angle) * radius;
      return `<span class="radar-blip ${cat === "mobile" ? "is-mobile" : "is-desktop"}" style="left:${x.toFixed(0)}px;top:${y.toFixed(0)}px" title="${esc(p.name)} (${cat === "mobile" ? "Điện thoại" : "Máy tính"})"></span>`;
    }).join("");
  }

  if (statusEl) {
    if (!tgWifiHash) {
      const prof = tgGetMyDeviceProfile();
      statusEl.textContent = prof.os === "iOS"
        ? "Safari đang ẩn IP Wi-Fi — chạm aA để tắt hoặc dùng Mã 6 số!"
        : "Chưa lấy được tín hiệu Wi-Fi — thử tắt chặn quảng cáo hoặc dùng Mã 6 số";
    } else if (tgWifiPeers.length) {
      statusEl.textContent = `Phát hiện ${tgWifiPeers.length} thiết bị cùng Wi-Fi (${mobilePeers.length} Điện thoại • ${desktopPeers.length} Máy tính)`;
    } else {
      statusEl.textContent = "Đang quét cùng mạng Wi-Fi • Chưa thấy thiết bị khác mở web";
    }
  }

  if (listEl) {
    if (!tgWifiPeers.length) {
      listEl.innerHTML = `<div class="muted small center" style="padding:18px 8px;">Mở trang web này trên Điện thoại hoặc Máy tính khác trong cùng mạng Wi-Fi để thấy họ xuất hiện ngay trên Radar!</div>`;
    } else if (!filtered.length) {
      listEl.innerHTML = `<div class="muted small center" style="padding:18px 8px;">Chưa có ${tgWifiFilter === "mobile" ? "📱 Điện thoại" : "💻 Máy tính"} nào khác trong cùng mạng Wi-Fi. Thử chuyển sang tab "Tất cả".</div>`;
    } else {
      listEl.innerHTML = filtered.map((p) => {
        const cat = tgInferDeviceCategory(p);
        const icon = cat === "mobile" ? "📱" : "💻";
        const hasRoom = p.roomCode && /^\d{6}$/.test(p.roomCode);
        return `
          <div class="wifi-dev-card">
            <div class="wifi-dev-info">
              <span class="presence-dot online"></span>
              <div style="min-width:0;">
                <div class="wifi-dev-name">${tgDeviceCategoryTagHtml(cat)}${esc(p.name || "Thiết bị cùng Wi-Fi")}</div>
                <div class="muted small">${esc(p.device || "Web")}${hasRoom ? ` • Phòng #${esc(p.roomCode)}` : " • Đang xem web"}</div>
              </div>
            </div>
            ${hasRoom
              ? `<button class="btn btn-xs btn-primary" data-wifi-join="${esc(p.roomCode)}" data-wifi-name="${esc(p.name)}" data-wifi-icon="${icon}" type="button">🔗 Vào phòng</button>`
              : `<button class="btn btn-xs btn-primary" data-wifi-pair="${esc(p.deviceId)}" data-wifi-name="${esc(p.name)}" type="button">⚡ Ghép đôi</button>`
            }
          </div>`;
      }).join("");
    }
  }

  if (quickEl) {
    const inviteable = tgWifiPeers.filter((p) => p.roomCode !== tgRoomCode);
    if (!inviteable.length) {
      quickEl.innerHTML = `<span class="muted small">Không có thiết bị khác ngoài phòng trên cùng Wi-Fi.</span>`;
    } else {
      quickEl.innerHTML = inviteable.map((p) => {
        const icon = tgInferDeviceCategory(p) === "mobile" ? "📱" : "💻";
        return `
          <button class="btn btn-xs btn-ghost" data-wifi-pair="${esc(p.deviceId)}" data-wifi-name="${esc(p.name)}" type="button">
            ${icon} Mời ${esc(p.name)}
          </button>`;
      }).join("");
    }
  }
}

async function sendWifiPairInvite(targetDeviceId, targetName = "bạn bè") {
  ensureMyDeviceId();
  try {
    let code = tgRoomCode;
    if (!code) {
      code = await createTogetherRoom(false);
    }
    if (!code) return;
    const prof = tgGetMyDeviceProfile();
    const invId = `inv_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`;
    await fbDbRequest(`wifi_invites/${encodeURIComponent(targetDeviceId)}`, {
      method: "PUT",
      body: {
        id: invId,
        fromDeviceId: myDeviceId,
        fromName: tgMyDisplayName(),
        fromDevice: `${prof.icon} ${prof.categoryLabel} (${prof.label})`,
        fromCategory: prof.category,
        fromIcon: prof.icon,
        roomCode: code,
        createdAt: Date.now()
      }
    }, false);
    toast(`📡 Đã gửi lời mời ghép đôi Wi-Fi tới ${targetName} (Phòng #${code})!`);
  } catch (err) {
    toast(tgDescribeDbError(err, "Không gửi được lời mời Wi-Fi"));
  }
}

async function checkIncomingWifiInvites() {
  ensureMyDeviceId();
  if (!myDeviceId) return;
  try {
    const inv = await fbDbRequest(`wifi_invites/${encodeURIComponent(myDeviceId)}`, {}, false);
    if (!inv || !inv.id || !inv.roomCode) return;
    if (tgHandledInviteIds.has(inv.id)) return;
    if (Date.now() - Number(inv.createdAt || 0) > 90000) return;
    if (inv.roomCode === tgRoomCode) {
      tgHandledInviteIds.add(inv.id);
      return;
    }
    tgPendingInvite = inv;
    tgHandledInviteIds.add(inv.id);
    if ($("wifiInvTitle")) $("wifiInvTitle").textContent = `${inv.fromName || "Ai đó"} mời bạn nghe nhạc chung!`;
    if ($("wifiInvDesc")) {
      $("wifiInvDesc").textContent = `${inv.fromDevice || "Thiết bị cùng Wi-Fi"} muốn ghép đôi vào phòng #${inv.roomCode} cùng bạn (có Voice Chat & Chat tin nhắn).`;
    }
    $("wifiInviteModal")?.classList.remove("hidden");
    playOfficialNoticeSound("event");
  } catch {}
}

async function clearMyWifiInvite() {
  if (!myDeviceId) return;
  try {
    await fbDbRequest(`wifi_invites/${encodeURIComponent(myDeviceId)}`, { method: "DELETE" }, false);
  } catch {}
}

/* ---------- Tạo / Tham gia / Rời phòng Nghe Nhạc Chung ---------- */
/* ---------- Mã PIN phòng ----------
   Dữ liệu phòng nằm ở listen_rooms/<mã 6 số>_<khóa tạo từ PIN>.
   Không biết PIN thì không biết đường dẫn, nên không đọc/ghi được phòng. */
const tgRoomKeys = new Map(); // mã phòng -> khóa
const tgRoomPins = new Map(); // mã phòng -> PIN (chỉ giữ trong bộ nhớ máy này)
let tgPinFails = 0;
let tgPinLockUntil = 0;
let tgPinResolve = null;

function tgKeyOf(code) {
  return tgRoomKeys.get(code) || "none";
}

async function deriveRoomKey(code, pin) {
  if (!window.crypto?.subtle) throw new Error("Cần mở trang bằng https:// để dùng phòng có mã PIN.");
  const enc = new TextEncoder();
  const material = await crypto.subtle.importKey("raw", enc.encode(pin), "PBKDF2", false, ["deriveBits"]);
  const bits = await crypto.subtle.deriveBits(
    { name: "PBKDF2", salt: enc.encode(`pedatore-room-${code}`), iterations: 100000, hash: "SHA-256" },
    material, 128
  );
  const hex = Array.from(new Uint8Array(bits), (b) => b.toString(16).padStart(2, "0")).join("");
  return `${code}_${hex}`;
}

function closeRoomPin(value) {
  $("roomPinModal")?.classList.add("hidden");
  const done = tgPinResolve;
  tgPinResolve = null;
  if (done) done(value);
}

// Hiện hộp nhập PIN, trả về chuỗi 4 số hoặc null nếu hủy
function askRoomPin({ title, desc, button, value = "", error = "" }) {
  closeRoomPin(null);
  $("roomPinTitle").textContent = title;
  $("roomPinDesc").textContent = desc;
  $("roomPinOk").textContent = button;
  $("roomPinError").textContent = error;
  $("roomPinError").classList.toggle("hidden", !error);
  const input = $("roomPinInput");
  input.value = value;
  $("roomPinModal").classList.remove("hidden");
  setTimeout(() => { input.focus(); input.select(); }, 30);
  return new Promise((resolve) => { tgPinResolve = resolve; });
}

function bindRoomPinModal() {
  const input = $("roomPinInput");
  input.addEventListener("input", () => { input.value = input.value.replace(/\D/g, "").slice(0, 4); });
  $("roomPinForm").addEventListener("submit", (e) => {
    e.preventDefault();
    if (!/^\d{4}$/.test(input.value)) {
      $("roomPinError").textContent = "Mã PIN gồm đúng 4 chữ số.";
      $("roomPinError").classList.remove("hidden");
      return;
    }
    tgUnlockAudioForIOS();
    closeRoomPin(input.value);
  });
  $("roomPinCancel").addEventListener("click", () => closeRoomPin(null));
  $("roomPinModal").addEventListener("click", (e) => { if (e.target === $("roomPinModal")) closeRoomPin(null); });
  $("roomPinModal").addEventListener("keydown", (e) => {
    if (e.key === "Escape") { e.stopPropagation(); closeRoomPin(null); }
  });
}

function generate6DigitCode() {
  return String(Math.floor(100000 + Math.random() * 900000));
}

async function createTogetherRoom(withAnim = true) {
  ensureMyDeviceId();
  const errEl = $("tgLobbyError");
  if (errEl) errEl.classList.add("hidden");

  const code = generate6DigitCode();
  const pin = await askRoomPin({
    title: "Đặt mã PIN cho phòng",
    desc: "Bạn bè cần mã PIN 4 số này để vào phòng. Bạn có thể đổi số gợi ý.",
    button: "Tạo phòng",
    value: String(Math.floor(1000 + Math.random() * 9000))
  });
  if (!pin) return null;
  const prof = tgGetMyDeviceProfile();
  const selectedPolicy = $("tgRoomDevicePolicy")?.value || "all";
  const curTrack = queue[queueIndex] || null;
  const nowTrackPayload = curTrack ? {
    id: curTrack.id,
    title: curTrack.title || "YouTube Track",
    author: curTrack.author || "YouTube",
    thumb: curTrack.thumb || `https://i.ytimg.com/vi/${curTrack.id}/hqdefault.jpg`,
    duration: Number(curTrack.duration || 0)
  } : null;

  const roomInit = {
    code,
    hostId: myDeviceId,
    hostName: tgMyDisplayName(),
    hostCategory: prof.category,
    devicePolicy: selectedPolicy,
    allowGuestControl: true,
    createdAt: { ".sv": "timestamp" },
    playback: {
      track: nowTrackPayload,
      isPlaying: Boolean(nowTrackPayload && wantsPlaying),
      position: getCurrentPlayerPositionSec(),
      updatedAt: { ".sv": "timestamp" },
      updatedBy: myDeviceId,
      updatedByName: tgMyDisplayName(),
      seq: 1
    },
    members: {
      [myDeviceId]: {
        deviceId: myDeviceId,
        name: tgMyDisplayName(),
        device: prof.label,
        deviceCategory: prof.category,
        deviceIcon: prof.icon,
        inVoice: false,
        muted: false,
        voiceSessionId: "",
        lastSeen: { ".sv": "timestamp" }
      }
    }
  };

  try {
    tgRoomKeys.set(code, await deriveRoomKey(code, pin));
    tgRoomPins.set(code, pin);
    const createdRes = await fbDbRequest(`listen_rooms/${tgKeyOf(code)}`, { method: "PUT", body: roomInit }, false);
    tgUpdateServerOffset(createdRes?.createdAt || createdRes?.members?.[myDeviceId]?.lastSeen);
    renderMyDeviceStrip("ready", "● Đã kết nối phòng");
    if (withAnim) {
      await playPairingAnimation({
        modeLabel: `TẠO PHÒNG 6 SỐ • ${tgFormatDevicePolicy(selectedPolicy).toUpperCase()}`,
        rightLabel: `#${code}`,
        rightIcon: selectedPolicy === "mobile" ? "📱" : selectedPolicy === "desktop" ? "💻" : "🎵",
        title: `Phòng #${code} đã sẵn sàng!`,
        sub: `Gửi bạn bè mã ${code} và PIN ${pin} để nghe chung`
      });
    }
    await enterTogetherRoom(code, true);
    await postRoomSystemMessage(`🎉 ${prof.icon} ${tgMyDisplayName()} (${prof.categoryLabel}) đã tạo phòng #${code} (${tgFormatDevicePolicy(selectedPolicy)}).`);
    return code;
  } catch (err) {
    renderMyDeviceStrip("error", "● Lỗi kết nối DB");
    const msg = tgDescribeDbError(err, "Không tạo được phòng");
    if (errEl) {
      errEl.textContent = msg;
      errEl.classList.remove("hidden");
    }
    toast(msg);
    return null;
  }
}

async function joinTogetherRoomByCode(rawCode, pairSource = "MÃ 6 CHỮ SỐ", rightLabel = "", rightIcon = "🎵") {
  ensureMyDeviceId();
  const code = String(rawCode || "").replace(/\D/g, "").slice(0, 6);
  const errEl = $("tgLobbyError");
  if (errEl) errEl.classList.add("hidden");
  if (code.length !== 6) {
    if (errEl) {
      errEl.textContent = "Vui lòng nhập đủ 6 chữ số của mã phòng.";
      errEl.classList.remove("hidden");
    }
    return false;
  }
  const prof = tgGetMyDeviceProfile();
  if (tgRoomCode === code) return true;
  try {
    let existing = null;
    let key = "";
    let pin = "";
    let pinError = "";
    while (!existing?.hostId) {
      const wait = Math.ceil((tgPinLockUntil - Date.now()) / 1000);
      if (wait > 0) {
        toast(`Nhập sai quá nhiều lần, thử lại sau ${wait} giây.`);
        return false;
      }
      pin = await askRoomPin({
        title: `Vào phòng #${code}`,
        desc: "Nhập mã PIN 4 số do chủ phòng đặt.",
        button: "Vào phòng",
        error: pinError
      });
      if (!pin) return false;
      key = await deriveRoomKey(code, pin);
      existing = await fbDbRequest(`listen_rooms/${key}`, {}, false);
      if (!existing?.hostId) {
        pinError = "Sai mã PIN, hoặc phòng này không còn.";
        if (++tgPinFails >= 5) {
          tgPinFails = 0;
          tgPinLockUntil = Date.now() + 60000;
        }
      }
    }
    tgPinFails = 0;

    const policy = existing.devicePolicy || "all";
    if (policy === "mobile" && prof.category !== "mobile") {
      const m = `Phòng #${code} đang đặt chế độ 📱 Chỉ ghép Điện thoại — thiết bị hiện tại của bạn là 💻 Máy tính.`;
      if (errEl) { errEl.textContent = m; errEl.classList.remove("hidden"); }
      toast(m);
      return false;
    }
    if (policy === "desktop" && prof.category !== "desktop") {
      const m = `Phòng #${code} đang đặt chế độ 💻 Chỉ ghép Máy tính — thiết bị hiện tại của bạn là 📱 Điện thoại.`;
      if (errEl) { errEl.textContent = m; errEl.classList.remove("hidden"); }
      toast(m);
      return false;
    }

    if (tgRoomCode && tgRoomCode !== code) {
      await leaveTogetherRoom(true);
    }
    tgRoomKeys.set(code, key);
    tgRoomPins.set(code, pin);

    const joinedMemberRes = await fbDbRequest(`listen_rooms/${tgKeyOf(code)}/members/${encodeURIComponent(myDeviceId)}`, {
      method: "PUT",
      body: {
        deviceId: myDeviceId,
        name: tgMyDisplayName(),
        device: prof.label,
        deviceCategory: prof.category,
        deviceIcon: prof.icon,
        inVoice: false,
        muted: false,
        voiceSessionId: "",
        lastSeen: { ".sv": "timestamp" }
      }
    }, false);
    tgUpdateServerOffset(joinedMemberRes?.lastSeen);
    renderMyDeviceStrip("ready", "● Đã kết nối phòng");

    await playPairingAnimation({
      modeLabel: `GHÉP ĐÔI • ${pairSource}`,
      rightLabel: rightLabel || `#${code}`,
      rightIcon: rightIcon || (existing.hostCategory === "mobile" ? "📱" : existing.hostCategory === "desktop" ? "💻" : "🎵"),
      title: `Đã ghép đôi vào phòng #${code}!`,
      sub: `${prof.icon} ${prof.categoryLabel} đã đồng bộ nhạc & kết nối phòng chat`
    });

    await enterTogetherRoom(code, false);
    await postRoomSystemMessage(`🎧 ${prof.icon} ${tgMyDisplayName()} (${prof.categoryLabel}) đã ghép đôi vào phòng.`);
    return true;
  } catch (err) {
    renderMyDeviceStrip("error", "● Lỗi kết nối DB");
    const msg = tgDescribeDbError(err, "Lỗi kết nối phòng");
    if (errEl) {
      errEl.textContent = msg;
      errEl.classList.remove("hidden");
    }
    toast(msg);
    return false;
  }
}

async function enterTogetherRoom(code, isCreator = false) {
  tgRoomCode = code;
  tgUnreadCount = 0;
  tgMobileChatUnread = 0;
  tgLastAppliedSig = "";
  tgProcessedSignals.clear();

  $("tgLobbyWrap")?.classList.add("hidden");
  $("tgRoomView")?.classList.remove("hidden");
  switchTogetherRoomTab("voice");
  updateWatchTogetherUI();
  $("tgRoomCodeText").textContent = code;
  $("tgRoomPinText").textContent = `PIN ${tgRoomPins.get(code) || "----"}`;
  $("tgPillCode").textContent = code;
  $("navTogetherBtn")?.classList.add("in-room");
  $("mwTogetherBtn")?.classList.add("active-room");

  publishWifiPresence();
  await fetchAndApplyRoomSnapshot(true);
  startTogetherRoomListeners();
  updateTogetherBadges();
}

async function leaveTogetherRoom(silent = false) {
  const oldCode = tgRoomCode;
  if (!oldCode) return;

  await leaveVoiceChat(true);
  stopTogetherRoomListeners();

  try {
    await postRoomSystemMessage(`👋 ${tgMyDisplayName()} đã rời phòng.`, oldCode);
    await fbDbRequest(`listen_rooms/${tgKeyOf(oldCode)}/members/${encodeURIComponent(myDeviceId)}`, { method: "DELETE" }, false);
  } catch {}

  tgRoomCode = null;
  tgRoomData = null;
  tgUnreadCount = 0;
  tgMobileChatUnread = 0;
  tgLastChatId = "";
  tgLastAppliedSig = "";
  tgMusicAutoplayBlocked = false;
  tgVoiceAutoplayBlocked = false;
  tgWatchTogetherOpen = false;
  tgVideoExpanded = false;
  updateWatchTogetherUI();
  tgUpdateAudioUnlockBanners();
  updateYtBoxVisibility();

  $("tgRoomView")?.classList.add("hidden");
  $("tgLobbyWrap")?.classList.remove("hidden");
  $("togetherMiniPill")?.classList.add("hidden");
  $("navTogetherBtn")?.classList.remove("in-room");
  $("mwTogetherBtn")?.classList.remove("active-room");

  publishWifiPresence();
  updateTogetherBadges();
  updateMobileRoomChatBadge();
  if (!silent) toast(`Đã rời phòng nghe chung #${oldCode}`);
}

function stopTogetherRoomListeners() {
  if (tgRoomEventSource) {
    try { tgRoomEventSource.close(); } catch {}
    tgRoomEventSource = null;
  }
  if (tgRoomPollTimer) { clearInterval(tgRoomPollTimer); tgRoomPollTimer = null; }
  if (tgHeartbeatTimer) { clearInterval(tgHeartbeatTimer); tgHeartbeatTimer = null; }
  if (tgUiClockTimer) { clearInterval(tgUiClockTimer); tgUiClockTimer = null; }
}

function startTogetherRoomListeners() {
  stopTogetherRoomListeners();
  if (!tgRoomCode) return;

  tgRoomPollTimer = setInterval(() => {
    if (tgRoomCode) fetchAndApplyRoomSnapshot(false);
  }, 2400);

  if (typeof EventSource !== "undefined" && typeof FB_DB === "string" && FB_DB) {
    try {
      const es = createFbStream(`${FB_DB}/listen_rooms/${tgKeyOf(tgRoomCode)}.json`);
      const onEv = () => {
        if (tgRoomCode) fetchAndApplyRoomSnapshot(false);
      };
      es.addEventListener("put", onEv);
      es.addEventListener("patch", onEv);
      es.onerror = () => {
        try { es.close(); } catch {}
        tgRoomEventSource = null;
      };
      tgRoomEventSource = es;
    } catch {}
  }

  // Gửi ngay 1 nhịp khi vào phòng để hiệu chuẩn đồng hồ máy chủ Firebase
  tgSyncMyMemberPresence();

  tgHeartbeatTimer = setInterval(() => {
    if (!tgRoomCode || !myDeviceId) return;
    tgSyncMyMemberPresence();
  }, 10000);

  tgUiClockTimer = setInterval(updateTogetherPlayerProgressUI, 600);
}

async function fetchAndApplyRoomSnapshot(forceSyncPlayback = false) {
  if (!tgRoomCode) return;
  try {
    const data = await fbDbRequest(`listen_rooms/${tgKeyOf(tgRoomCode)}`, {}, false);
    if (!data) return;
    tgRoomData = data;
    // Nếu bản ghi của chính mình vô tình bị mất trên DB (do Safari background/beforeunload), tự khôi phục ngay
    const myRec = data.members && data.members[myDeviceId];
    if (!myRec || !myRec.deviceId) {
      tgSyncMyMemberPresence();
    }
    renderTogetherRoomUI();
    if (data.playback) {
      applyRemotePlayback(data.playback, forceSyncPlayback);
    }
    if (tgInVoice) {
      syncVoicePeersWithRoomMembers();
    }
    tgUpdateAudioUnlockBanners();
  } catch {}
}

/* ---------- Đồng bộ Phát Nhạc (Track / Play / Pause / Seek) ---------- */
async function publishRoomPlayback(partial) {
  if (!tgRoomCode || !tgCanControlMusic() || tgApplyingSync) return;
  const prevSeq = Number(tgRoomData?.playback?.seq || 0);
  const curTrack = partial.track !== undefined
    ? partial.track
    : (queue[queueIndex] ? {
        id: queue[queueIndex].id,
        title: queue[queueIndex].title || "YouTube",
        author: queue[queueIndex].author || "YouTube",
        thumb: queue[queueIndex].thumb || `https://i.ytimg.com/vi/${queue[queueIndex].id}/hqdefault.jpg`,
        duration: Number(queue[queueIndex].duration || 0)
      } : tgRoomData?.playback?.track || null);

  const payload = {
    track: curTrack,
    isPlaying: partial.isPlaying !== undefined ? Boolean(partial.isPlaying) : Boolean(wantsPlaying),
    position: partial.position !== undefined ? Number(partial.position) : getCurrentPlayerPositionSec(),
    watchMode: partial.watchMode || (tgWatchTogetherOpen ? "video" : (tgRoomData?.playback?.watchMode || "audio")),
    updatedAt: { ".sv": "timestamp" },
    updatedBy: myDeviceId,
    updatedByName: tgMyDisplayName(),
    seq: prevSeq + 1
  };
  tgLastAppliedSig = `${payload.seq}:${payload.track?.id || ""}:${payload.isPlaying}:${payload.watchMode}`;
  try {
    const pbRes = await fbDbRequest(`listen_rooms/${tgKeyOf(tgRoomCode)}/playback`, { method: "PUT", body: payload }, false);
    tgUpdateServerOffset(pbRes?.updatedAt);
  } catch {}
}

function togetherNotifyTrackChange(track, position = 0, isPlaying = true, watchMode = undefined) {
  if (!tgRoomCode || tgApplyingSync) return;
  if (!tgCanControlMusic()) {
    toast("Chủ phòng đang khóa quyền đổi bài của thành viên.");
    return;
  }
  const mode = watchMode || (tgWatchTogetherOpen ? "video" : "audio");
  publishRoomPlayback({
    track: {
      id: track.id,
      title: track.title || "YouTube",
      author: track.author || "YouTube",
      thumb: track.thumb || `https://i.ytimg.com/vi/${track.id}/hqdefault.jpg`,
      duration: Number(track.duration || 0)
    },
    position,
    isPlaying,
    watchMode: mode
  });
  const verb = mode === "video" ? "📺" : "🎵";
  postRoomSystemMessage(`${verb} ${tgMyDisplayName()} đã phát: ${track.title || "Nội dung mới"}`);
}

function togetherNotifyPlayState(isPlaying) {
  if (!tgRoomCode || tgApplyingSync || !tgCanControlMusic()) return;
  publishRoomPlayback({ isPlaying, position: getCurrentPlayerPositionSec() });
}

function togetherNotifySeek(sec) {
  if (!tgRoomCode || tgApplyingSync || !tgCanControlMusic()) return;
  if (tgSeekSyncTimer) clearTimeout(tgSeekSyncTimer);
  tgSeekSyncTimer = setTimeout(() => {
    publishRoomPlayback({ position: sec, isPlaying: wantsPlaying });
  }, 260);
}

async function applyRemotePlayback(pb, force = false) {
  if (!pb || !pb.track || !pb.track.id) return;
  const remoteWatchMode = pb.watchMode === "video" ? "video" : "audio";
  const sig = `${pb.seq || 0}:${pb.track.id}:${pb.isPlaying}:${Math.round(Number(pb.position || 0))}:${remoteWatchMode}`;
  if (!force && pb.updatedBy === myDeviceId && sig === tgLastAppliedSig) return;
  if (!force && sig === tgLastAppliedSig) return;

  // Nếu phòng chuyển sang chế độ Xem chung YouTube, tự mở sân khấu video cho mọi người
  if (remoteWatchMode === "video" && !tgWatchTogetherOpen && pb.updatedBy !== myDeviceId) {
    tgWatchTogetherOpen = true;
    if (window.innerWidth <= 820) switchTogetherRoomTab("video");
    updateWatchTogetherUI();
    toast("📺 Phòng đã bật chế độ Xem chung màn hình YouTube!");
  } else if (remoteWatchMode === "video" && tgWatchTogetherOpen) {
    updateWatchTogetherUI();
  }

  tgLastAppliedSig = sig;
  tgApplyingSync = true;
  try {
    const currentId = queue[queueIndex]?.id || "";
    const calcExpectedPos = () => {
      const elapsed = pb.isPlaying && pb.updatedAt
        ? Math.max(0, Math.min(3600, (tgServerNow() - Number(pb.updatedAt)) / 1000))
        : 0;
      return Math.max(0, Number(pb.position || 0) + elapsed);
    };
    const expectedPos = calcExpectedPos();
    const needUpgradeToIframe = (tgWatchTogetherOpen || remoteWatchMode === "video") && activePlayMode !== "iframe";

    if (currentId !== pb.track.id || needUpgradeToIframe || (force && !tgIsLocallyActuallyPlaying() && pb.isPlaying && activePlayMode !== "audio" && activePlayMode !== "iframe")) {
      const idx = queue.findIndex((t) => t.id === pb.track.id);
      if (idx >= 0) {
        queueIndex = idx;
      } else {
        queue.unshift(pb.track);
        queueIndex = 0;
        writeLS(STORAGE.QUEUE, queue);
      }
      await loadAndPlayTrack(queue[queueIndex], true, tgWatchTogetherOpen || remoteWatchMode === "video");
      scheduleYtDockUpdate();

      const syncSeekAfterLoad = () => {
        const target = calcExpectedPos();
        if (target > 1.5) seekLocalPlayerTo(target);
      };
      if (activePlayMode === "audio" && $("mwAudio")) {
        const a = $("mwAudio");
        if (a.readyState >= 1) syncSeekAfterLoad();
        else a.addEventListener("loadedmetadata", syncSeekAfterLoad, { once: true });
      }
      setTimeout(syncSeekAfterLoad, 900);

      if (!pb.isPlaying) {
        tgMusicAutoplayBlocked = false;
        tgUpdateAudioUnlockBanners();
        setTimeout(() => {
          wantsPlaying = false;
          if (activePlayMode === "audio") $("mwAudio")?.pause();
          else if (activePlayMode === "iframe" && ytPlayer?.pauseVideo) ytPlayer.pauseVideo();
          $("mwPlayBtn").textContent = "▶";
          $("mwMiniPlayBtn").textContent = "▶";
        }, 700);
      } else {
        // Kiểm tra sau 1.9s xem iOS Safari có chặn phát iframe/audio ở 0:00 không
        setTimeout(() => {
          if (!tgRoomCode || !tgRoomData?.playback?.isPlaying) return;
          if (tgRoomData.playback.track?.id !== pb.track.id) return;
          if (!tgIsLocallyActuallyPlaying()) {
            tgMusicAutoplayBlocked = true;
            tgUpdateAudioUnlockBanners();
          } else {
            tgMusicAutoplayBlocked = false;
            tgUpdateAudioUnlockBanners();
          }
        }, 1900);
      }
    } else {
      const localPos = getCurrentPlayerPositionSec();
      if (force || Math.abs(localPos - expectedPos) > 2.4) {
        seekLocalPlayerTo(expectedPos);
      }
      if (pb.isPlaying) {
        if (!tgIsLocallyActuallyPlaying()) {
          wantsPlaying = true;
          if (activePlayMode === "audio" && $("mwAudio")?.src) {
            $("mwAudio").play().then(() => {
              tgMusicAutoplayBlocked = false;
              $("mwPlayBtn").textContent = "⏸";
              $("mwMiniPlayBtn").textContent = "⏸";
              tgUpdateAudioUnlockBanners();
            }).catch(() => {
              wantsPlaying = false;
              tgMusicAutoplayBlocked = true;
              $("mwPlayBtn").textContent = "▶";
              $("mwMiniPlayBtn").textContent = "▶";
              tgUpdateAudioUnlockBanners();
            });
          } else if (activePlayMode === "iframe" && ytPlayer?.playVideo) {
            ytPlayer.playVideo();
            $("mwPlayBtn").textContent = "⏸";
            $("mwMiniPlayBtn").textContent = "⏸";
            setTimeout(() => {
              if (tgRoomCode && tgRoomData?.playback?.isPlaying && !tgIsLocallyActuallyPlaying()) {
                tgMusicAutoplayBlocked = true;
                tgUpdateAudioUnlockBanners();
              }
            }, 1500);
          } else {
            await loadAndPlayTrack(queue[queueIndex], true);
          }
        }
      } else {
        tgMusicAutoplayBlocked = false;
        tgUpdateAudioUnlockBanners();
        wantsPlaying = false;
        if (activePlayMode === "audio") $("mwAudio")?.pause();
        else if (activePlayMode === "iframe" && ytPlayer?.pauseVideo) ytPlayer.pauseVideo();
        $("mwPlayBtn").textContent = "▶";
        $("mwMiniPlayBtn").textContent = "▶";
      }
    }
  } finally {
    setTimeout(() => { tgApplyingSync = false; }, 350);
  }
}

/* ---------- Giao diện phòng & Chat trong phòng ---------- */
function getActiveRoomMembers() {
  if (!tgRoomData?.members || typeof tgRoomData.members !== "object") return [];
  const rawList = Object.entries(tgRoomData.members)
    .filter(([, m]) => m && typeof m === "object")
    .map(([key, m]) => ({ ...m, deviceId: m.deviceId || key }));

  // Dùng giờ máy chủ Firebase (đã hiệu chuẩn) để 2 máy lệch đồng hồ KHÔNG bao giờ bị đá nhau khỏi danh sách
  let refNow = tgServerNow();
  if (!tgServerClockSynced) {
    const maxSeen = rawList.reduce((acc, m) => Math.max(acc, Number(m.lastSeen || 0)), 0);
    if (maxSeen > 1700000000000) refNow = Math.max(refNow, maxSeen);
  }

  return rawList
    .filter((m) => {
      if (!m.deviceId) return false;
      if (m.deviceId === myDeviceId) return true;
      const seen = Number(m.lastSeen || 0);
      if (!seen) return true;
      const age = refNow - seen;
      return age < TG_MEMBER_TTL_MS && age > -120000;
    })
    .sort((a, b) => (a.deviceId === tgRoomData.hostId ? -1 : b.deviceId === tgRoomData.hostId ? 1 : String(a.name || "").localeCompare(String(b.name || ""))));
}

function updateTogetherBadges() {
  const navBadge = $("navTogetherBadge");
  const pill = $("togetherMiniPill");
  const pillMembers = $("tgPillMembers");
  const pillUnread = $("tgPillUnread");
  const pillMic = $("tgPillMicBtn");
  const modalHidden = $("togetherModal")?.classList.contains("hidden");

  const membersCount = tgRoomCode ? Math.max(1, getActiveRoomMembers().length) : 0;

  if (navBadge) {
    if (tgRoomCode) {
      navBadge.textContent = tgUnreadCount > 0 ? String(tgUnreadCount) : String(membersCount);
      navBadge.classList.toggle("unread", tgUnreadCount > 0);
      navBadge.classList.remove("hidden");
    } else {
      navBadge.classList.add("hidden");
    }
  }

  if (pill) {
    pill.classList.toggle("hidden", !(tgRoomCode && modalHidden));
  }
  if (pillMembers) pillMembers.textContent = String(membersCount);
  if (pillUnread) {
    pillUnread.textContent = String(tgUnreadCount);
    pillUnread.classList.toggle("hidden", tgUnreadCount <= 0);
  }
  if (pillMic) {
    pillMic.classList.toggle("hidden", !tgInVoice);
    pillMic.textContent = tgMicMuted ? "🔇" : "🎤";
  }
}

function updateTogetherPlayerProgressUI() {
  if (!tgRoomCode) return;
  const cur = getCurrentPlayerPositionSec();
  const dur = getCurrentPlayerDurationSec();
  if ($("tgCurTime")) $("tgCurTime").textContent = fmtTime(cur);
  if ($("tgDurTime")) $("tgDurTime").textContent = fmtTime(dur);
  if ($("tgSeekBar") && dur > 0 && document.activeElement !== $("tgSeekBar")) {
    $("tgSeekBar").value = String(Math.min(100, Math.round((cur / dur) * 100)));
  }
  if ($("tgPlayPauseBtn")) {
    const playingNow = tgIsLocallyActuallyPlaying();
    $("tgPlayPauseBtn").textContent = playingNow ? "⏸" : "▶";
  }
}

function renderTogetherRoomUI() {
  if (!tgRoomCode || !tgRoomData) return;

  const isHost = tgIsHost();
  if ($("tgRoleBadge")) {
    $("tgRoleBadge").textContent = isHost ? "👑 CHỦ PHÒNG" : "🎧 THÀNH VIÊN";
    $("tgRoleBadge").className = `role-badge ${isHost ? "admin" : "member"}`;
  }
  if ($("tgRoomPolicyBadge")) {
    $("tgRoomPolicyBadge").textContent = tgFormatDevicePolicy(tgRoomData.devicePolicy || "all");
  }
  if ($("tgGuestCtrlWrap")) {
    $("tgGuestCtrlWrap").classList.toggle("hidden", !isHost);
  }
  if ($("tgAllowGuestCtrl") && document.activeElement !== $("tgAllowGuestCtrl")) {
    $("tgAllowGuestCtrl").checked = tgRoomData.allowGuestControl !== false;
  }

  const pb = tgRoomData.playback;
  if (pb?.track) {
    if ($("tgTrackThumb")) $("tgTrackThumb").src = safeUrl(pb.track.thumb || "logo.jpg");
    if ($("tgTrackTitle")) $("tgTrackTitle").textContent = pb.track.title || "Đang phát";
    if ($("tgTrackMeta")) {
      $("tgTrackMeta").textContent = `${pb.track.author || "YouTube"} • ${pb.isPlaying ? "Đang phát đồng bộ" : "Đang tạm dừng"}${pb.updatedByName ? ` • bởi ${pb.updatedByName}` : ""}`;
    }
  } else {
    if ($("tgTrackTitle")) $("tgTrackTitle").textContent = "Chưa có bài hát nào trong phòng";
    if ($("tgTrackMeta")) $("tgTrackMeta").textContent = "Bấm \"🎵 Chọn bài\" để mở trình tìm kiếm nhạc YouTube & phát chung!";
  }
  updateTogetherPlayerProgressUI();

  const members = getActiveRoomMembers();
  if ($("tgMemberCount")) $("tgMemberCount").textContent = String(members.length);
  if ($("tgMobMemberCount")) $("tgMobMemberCount").textContent = String(members.length);
  const grid = $("tgMembersGrid");
  if (grid) {
    grid.innerHTML = members.map((m) => {
      const isMe = m.deviceId === myDeviceId;
      const cat = tgInferDeviceCategory(m);
      const devIcon = m.deviceIcon || (cat === "mobile" ? "📱" : "💻");
      const devLabel = m.device || (cat === "mobile" ? "Điện thoại" : "Máy tính");
      const speaking = Boolean(tgSpeakingMap.get(m.deviceId));
      const voiceCls = m.inVoice ? (m.muted ? "in-voice muted-mic" : "in-voice") : "";
      const voiceLabel = m.inVoice
        ? (m.muted ? "🔇 Đã tắt mic" : speaking ? "🗣️ Đang nói..." : "🎙️ Trong Voice")
        : "🎧 Chỉ nghe";
      const pNet = !isMe && tgInVoice && m.inVoice ? tgPeerConnStateMap.get(m.deviceId) : null;
      let netHtml = "";
      if (pNet) {
        if (pNet.state === "connected") {
          const modeTxt = pNet.transport === "relay" ? "✓ TURN Xuyên mạng" : "✓ P2P Trực tiếp";
          netHtml = `<span class="tg-peer-net-tag ok">${modeTxt}</span>`;
        } else if (pNet.state === "failed" || pNet.state === "disconnected") {
          netHtml = `<span class="tg-peer-net-tag warn">↻ Đang nối lại...</span>`;
        } else {
          netHtml = `<span class="tg-peer-net-tag">⏳ Đang kết nối...</span>`;
        }
      }
      const initials = (m.name || "U").replace(/^@/, "").slice(0, 2).toUpperCase();
      return `
        <div class="tg-member-card ${voiceCls} ${speaking ? "speaking" : ""}" data-peer="${esc(m.deviceId)}">
          <div class="tg-member-avatar">${esc(initials)}</div>
          <div class="tg-member-name">${m.deviceId === tgRoomData.hostId ? "👑 " : ""}${esc(m.name || "Khách")}${isMe ? " (Bạn)" : ""}</div>
          <div class="tg-member-device-tag">${devIcon} ${esc(devLabel)}</div>
          <span class="tg-member-voice-tag">${voiceLabel}</span>
          ${netHtml}
        </div>`;
    }).join("");
  }

  renderTogetherChatMessages();
  renderWifiDevicesUI();
  updateTogetherBadges();
  updateWatchTogetherUI();
}

function renderTogetherChatMessages() {
  const box = $("tgChatMessages");
  if (!box || !tgRoomData) return;
  const raw = tgRoomData.chat || {};
  const list = Object.entries(raw)
    .filter(([, m]) => m && typeof m === "object" && m.text)
    .map(([id, m]) => ({
      id,
      senderId: String(m.senderId || ""),
      senderName: String(m.senderName || "Khách"),
      senderIcon: String(m.senderIcon || ""),
      text: String(m.text),
      type: m.type || "msg",
      createdAtMs: Number(m.createdAtMs) || 0
    }))
    .sort(compareChatOrder);

  const latest = list.length ? list[list.length - 1] : null;
  const modalHidden = $("togetherModal")?.classList.contains("hidden");
  const isSmallScreen = window.innerWidth <= 820;
  if (latest && latest.id !== tgLastChatId) {
    if (tgLastChatId && latest.senderId !== myDeviceId) {
      if (modalHidden) tgUnreadCount++;
      if (isSmallScreen && tgMobileRoomTab !== "chat" && latest.type !== "system") {
        tgMobileChatUnread++;
        updateMobileRoomChatBadge();
      }
    }
    tgLastChatId = latest.id;
  }

  if (!list.length) {
    box.innerHTML = `<div class="muted small center" style="padding:20px 0;">Chào mừng đến phòng nghe nhạc chung #${esc(tgRoomCode)}!</div>`;
    return;
  }

  const prevScrollBottom = box.scrollHeight - box.scrollTop - box.clientHeight < 65;
  box.innerHTML = list.map((m) => {
    if (m.type === "system") {
      return `<div class="chat-sys-line">${esc(m.text)}</div>`;
    }
    const isMine = m.senderId === myDeviceId;
    const prefix = m.senderIcon ? `${m.senderIcon} ` : "";
    return `
      <div class="chat-bubble ${isMine ? "from-me" : "from-other"}">
        <div class="chat-bubble-head">
          <strong>${esc(isMine ? "Bạn" : `${prefix}${m.senderName}`)}</strong>
          <span>${m.createdAtMs ? fmtClockTime(m.createdAtMs) : ""}</span>
        </div>
        <div class="chat-bubble-text">${esc(m.text)}</div>
      </div>`;
  }).join("");

  if (prevScrollBottom) box.scrollTop = box.scrollHeight;
}

async function postRoomSystemMessage(text, codeOverride = null) {
  const code = codeOverride || tgRoomCode;
  if (!code) return;
  try {
    await fbDbRequest(`listen_rooms/${tgKeyOf(code)}/chat`, {
      method: "POST",
      body: {
        type: "system",
        senderId: "system",
        senderName: "Hệ thống",
        text: String(text).slice(0, 300),
        createdAtMs: { ".sv": "timestamp" }
      }
    }, false);
  } catch {}
}

async function sendRoomChatMessage(text) {
  ensureMyDeviceId();
  const clean = String(text || "").trim();
  if (!clean || !tgRoomCode) return;
  const prof = tgGetMyDeviceProfile();
  try {
    await fbDbRequest(`listen_rooms/${tgKeyOf(tgRoomCode)}/chat`, {
      method: "POST",
      body: {
        type: "msg",
        senderId: myDeviceId,
        senderName: tgMyDisplayName(),
        senderIcon: prof.icon,
        text: clean.slice(0, 500),
        createdAtMs: { ".sv": "timestamp" }
      }
    }, false);
    await fetchAndApplyRoomSnapshot(false);
    const box = $("tgChatMessages");
    if (box) box.scrollTop = box.scrollHeight;
  } catch (err) {
    toast(tgDescribeDbError(err, "Không gửi được tin nhắn phòng"));
  }
}

/* ---------- PHÒNG VOICE CHAT (WEBRTC MESH AUDIO + TURN XUYÊN MẠNG + iOS FIX) ---------- */
function setupSpeakingMeter(peerId, stream) {
  try {
    // Trên iOS Safari, gắn remote WebRTC stream vào AudioContext dễ làm WebKit tắt tiếng thẻ <audio>.
    // Với máy khách từ xa trên iOS, ta đọc audioLevel qua WebRTC getStats() thay vì AudioContext.
    const prof = tgGetMyDeviceProfile();
    if (peerId !== myDeviceId && prof.os === "iOS") return;

    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    if (!tgAudioCtxForMeter || tgAudioCtxForMeter.state === "closed") {
      tgAudioCtxForMeter = new AudioCtx();
    }
    if (tgAudioCtxForMeter.state === "suspended") {
      tgAudioCtxForMeter.resume().catch(() => {});
    }
    const src = tgAudioCtxForMeter.createMediaStreamSource(stream);
    const analyser = tgAudioCtxForMeter.createAnalyser();
    analyser.fftSize = 256;
    src.connect(analyser);
    const data = new Uint8Array(analyser.frequencyBinCount);

    const check = () => {
      if (!tgInVoice) return;
      if (peerId !== myDeviceId && !tgPeerConns.has(peerId)) return;
      if (peerId === myDeviceId && tgMicMuted) {
        tgSpeakingMap.set(peerId, false);
      } else {
        analyser.getByteFrequencyData(data);
        let sum = 0;
        for (let i = 0; i < data.length; i++) sum += data[i];
        const avg = sum / data.length;
        const speaking = avg > 15;
        if (tgSpeakingMap.get(peerId) !== speaking) {
          tgSpeakingMap.set(peerId, speaking);
          const card = document.querySelector(`.tg-member-card[data-peer="${CSS.escape(peerId)}"]`);
          if (card) card.classList.toggle("speaking", speaking);
        }
      }
      setTimeout(check, 170);
    };
    check();
  } catch {}
}

function startRemoteVoiceStatsPoller() {
  if (tgRemoteStatsTimer) clearInterval(tgRemoteStatsTimer);
  tgRemoteStatsTimer = setInterval(async () => {
    if (!tgInVoice) return;
    for (const [peerId, pc] of tgPeerConns.entries()) {
      if (!pc || pc.connectionState === "closed") continue;
      try {
        const stats = await pc.getStats();
        let activeCandidatePair = null;
        let localCandMap = new Map();
        let remoteSpeaking = false;

        stats.forEach((report) => {
          if (report.type === "local-candidate") {
            localCandMap.set(report.id, report);
          } else if (report.type === "candidate-pair" && (report.nominated || report.state === "succeeded") && report.currentRoundTripTime !== undefined) {
            activeCandidatePair = report;
          } else if (report.type === "inbound-rtp" && report.kind === "audio" && typeof report.audioLevel === "number") {
            if (report.audioLevel > 0.03) remoteSpeaking = true;
          }
        });

        const curInfo = tgPeerConnStateMap.get(peerId) || { state: pc.connectionState || "connecting", transport: "" };
        if (activeCandidatePair && activeCandidatePair.localCandidateId) {
          const lc = localCandMap.get(activeCandidatePair.localCandidateId);
          if (lc && lc.candidateType) {
            const tr = lc.candidateType === "relay" ? "relay" : "p2p";
            if (curInfo.transport !== tr) {
              curInfo.transport = tr;
              tgPeerConnStateMap.set(peerId, curInfo);
              updateVoiceControlsUI();
              renderTogetherRoomUI();
            }
          }
        }

        // Cập nhật hiệu ứng đang nói cho remote peer trên iOS
        if (tgGetMyDeviceProfile().os === "iOS" && tgSpeakingMap.get(peerId) !== remoteSpeaking) {
          tgSpeakingMap.set(peerId, remoteSpeaking);
          const card = document.querySelector(`.tg-member-card[data-peer="${CSS.escape(peerId)}"]`);
          if (card) card.classList.toggle("speaking", remoteSpeaking);
        }
      } catch {}
    }
  }, 1800);
}

function stopVoiceSignalListeners() {
  if (tgVoiceSignalEventSource) {
    try { tgVoiceSignalEventSource.close(); } catch {}
    tgVoiceSignalEventSource = null;
  }
  if (tgVoiceSignalPollTimer) {
    clearInterval(tgVoiceSignalPollTimer);
    tgVoiceSignalPollTimer = null;
  }
  if (tgRemoteStatsTimer) {
    clearInterval(tgRemoteStatsTimer);
    tgRemoteStatsTimer = null;
  }
}

function startVoiceSignalListeners() {
  stopVoiceSignalListeners();
  if (!tgInVoice || !tgRoomCode || !myDeviceId) return;

  // Poll dự phòng nhanh (900ms)
  tgVoiceSignalPollTimer = setInterval(pollVoiceSignals, 900);

  // EventSource thời gian thực cho tín hiệu WebRTC (<150ms)
  if (typeof EventSource !== "undefined" && typeof FB_DB === "string" && FB_DB) {
    try {
      const es = createFbStream(`${FB_DB}/listen_rooms/${tgKeyOf(tgRoomCode)}/voice_signals/${encodeURIComponent(myDeviceId)}.json`);
      const trigger = () => {
        if (tgInVoice && tgRoomCode) pollVoiceSignals();
      };
      es.addEventListener("put", trigger);
      es.addEventListener("patch", trigger);
      es.onerror = () => {
        try { es.close(); } catch {}
        tgVoiceSignalEventSource = null;
      };
      tgVoiceSignalEventSource = es;
    } catch {}
  }
  startRemoteVoiceStatsPoller();
}

async function joinVoiceChat() {
  ensureMyDeviceId();
  if (!tgRoomCode || tgInVoice) return;
  if (!navigator.mediaDevices?.getUserMedia) {
    toast("Trình duyệt không hỗ trợ Voice Chat (hãy mở bằng Safari/Chrome chuẩn trên HTTPS).");
    return;
  }

  // Mở khóa AudioContext & Audio element NGAY trong thao tác chạm tay của người dùng (bắt buộc cho iOS Safari)
  tgUnlockAudioForIOS();

  try {
    tgLocalStream = await navigator.mediaDevices.getUserMedia({
      audio: { echoCancellation: true, noiseSuppression: true, autoGainControl: true },
      video: false
    });
  } catch {
    try {
      tgLocalStream = await navigator.mediaDevices.getUserMedia({ audio: true, video: false });
    } catch {
      toast("Không truy cập được Micro! Hãy cấp quyền Micro trong cài đặt trình duyệt rồi thử lại.");
      return;
    }
  }

  tgInVoice = true;
  tgMicMuted = false;
  tgDeafened = false;
  tgVoiceAutoplayBlocked = false;
  tgVoiceSessionId = `vs_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 7)}`;
  tgProcessedSignals.clear();
  tgPendingIceMap.clear();
  tgPeerConnStateMap.clear();
  tgPeerVoiceSessionMap.clear();

  setupSpeakingMeter(myDeviceId, tgLocalStream);
  updateVoiceControlsUI();

  // QUAN TRỌNG: Xóa tín hiệu cũ TRƯỚC khi đánh dấu inVoice:true để KHÔNG xóa nhầm Offer của đối phương vừa gửi sang
  try {
    await fbDbRequest(`listen_rooms/${tgKeyOf(tgRoomCode)}/voice_signals/${encodeURIComponent(myDeviceId)}`, { method: "DELETE" }, false);
  } catch {}

  startVoiceSignalListeners();

  await tgSyncMyMemberPresence({
    inVoice: true,
    muted: false,
    voiceSessionId: tgVoiceSessionId
  });

  await postRoomSystemMessage(`🎙️ ${tgMyDisplayName()} đã tham gia kênh Voice Chat.`);
  await fetchAndApplyRoomSnapshot(false);
  await syncVoicePeersWithRoomMembers();
  pollVoiceSignals();
}

async function leaveVoiceChat(silent = false) {
  if (!tgInVoice && !tgLocalStream) return;
  tgInVoice = false;
  tgMicMuted = false;
  tgVoiceSessionId = "";
  tgVoiceAutoplayBlocked = false;
  stopVoiceSignalListeners();

  tgIceRestartTimers.forEach((t) => clearTimeout(t));
  tgIceRestartTimers.clear();
  tgPeerConns.forEach((pc) => {
    try { pc.close(); } catch {}
  });
  tgPeerConns.clear();
  tgRemoteAudios.forEach((el) => {
    try { el.srcObject = null; el.remove(); } catch {}
  });
  tgRemoteAudios.clear();
  tgPendingIceMap.clear();
  tgPeerConnStateMap.clear();
  tgPeerVoiceSessionMap.clear();
  tgSpeakingMap.clear();
  if (tgLocalStream) {
    tgLocalStream.getTracks().forEach((t) => t.stop());
    tgLocalStream = null;
  }
  updateVoiceControlsUI();
  tgUpdateAudioUnlockBanners();

  if (tgRoomCode) {
    await tgSyncMyMemberPresence({ inVoice: false, muted: false, voiceSessionId: "" });
    try {
      await fbDbRequest(`listen_rooms/${tgKeyOf(tgRoomCode)}/voice_signals/${encodeURIComponent(myDeviceId)}`, { method: "DELETE" }, false);
    } catch {}
    if (!silent) await postRoomSystemMessage(`📞 ${tgMyDisplayName()} đã rời Voice Chat.`);
  }
}

async function reconnectAllVoicePeers() {
  if (!tgInVoice || !tgRoomCode) return;
  tgUnlockAudioForIOS();
  toast("↻ Đang làm mới kết nối Voice Chat xuyên mạng (STUN/TURN)...");

  for (const peerId of Array.from(tgPeerConns.keys())) {
    cleanupVoicePeer(peerId);
  }
  tgProcessedSignals.clear();
  tgPendingIceMap.clear();
  tgPeerConnStateMap.clear();
  tgPeerVoiceSessionMap.clear();
  tgVoiceSessionId = `vs_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 7)}`;

  try {
    await fbDbRequest(`listen_rooms/${tgKeyOf(tgRoomCode)}/voice_signals/${encodeURIComponent(myDeviceId)}`, { method: "DELETE" }, false);
  } catch {}
  await tgSyncMyMemberPresence({ inVoice: true, muted: tgMicMuted, voiceSessionId: tgVoiceSessionId });
  await fetchAndApplyRoomSnapshot(false);
  await syncVoicePeersWithRoomMembers();
  pollVoiceSignals();
  updateVoiceControlsUI();
}

function updateVoiceControlsUI() {
  $("tgVoiceJoinBtn")?.classList.toggle("hidden", tgInVoice);
  $("tgVoiceActiveBar")?.classList.toggle("hidden", !tgInVoice);
  if ($("tgVoiceStateBadge")) {
    if (!tgInVoice) {
      $("tgVoiceStateBadge").textContent = "Chưa vào Voice";
    } else if (tgMicMuted) {
      $("tgVoiceStateBadge").textContent = "🔇 Đã tắt Micro";
    } else {
      const states = Array.from(tgPeerConnStateMap.values());
      const connectedPeers = states.filter((s) => s.state === "connected");
      if (connectedPeers.length > 0) {
        const hasRelay = connectedPeers.some((s) => s.transport === "relay");
        $("tgVoiceStateBadge").textContent = hasRelay
          ? `🟢 Đã nối ${connectedPeers.length} máy (TURN)`
          : `🟢 Đã nối ${connectedPeers.length} máy (P2P)`;
      } else if (states.length > 0) {
        $("tgVoiceStateBadge").textContent = "🟡 Đang nối Voice xuyên mạng...";
      } else {
        $("tgVoiceStateBadge").textContent = "🟢 Đang mở Voice (chờ bạn vào)";
      }
    }
  }
  if ($("tgMicToggleBtn")) {
    $("tgMicToggleBtn").textContent = tgMicMuted ? "🔇 Mic: Tắt" : "🎤 Mic: Bật";
    $("tgMicToggleBtn").classList.toggle("btn-danger", tgMicMuted);
  }
  if ($("tgDeafenBtn")) {
    $("tgDeafenBtn").textContent = tgDeafened ? "🔇 Loa: Tắt" : "🔊 Loa: Bật";
  }
  tgUpdateAudioUnlockBanners();
  updateTogetherBadges();
}

function toggleVoiceMic() {
  if (!tgInVoice || !tgLocalStream) return;
  tgMicMuted = !tgMicMuted;
  tgLocalStream.getAudioTracks().forEach((t) => { t.enabled = !tgMicMuted; });
  updateVoiceControlsUI();
  if (tgRoomCode) {
    tgSyncMyMemberPresence({ muted: tgMicMuted });
  }
}

function toggleVoiceDeafen() {
  tgDeafened = !tgDeafened;
  tgRemoteAudios.forEach((audio) => {
    audio.muted = tgDeafened;
  });
  if (!tgDeafened) tgResumeAllRemoteVoiceAudios(false);
  updateVoiceControlsUI();
}

async function sendVoiceSignal(targetPeerId, type, data, connId = "") {
  if (!tgRoomCode) return;
  try {
    await fbDbRequest(`listen_rooms/${tgKeyOf(tgRoomCode)}/voice_signals/${encodeURIComponent(targetPeerId)}`, {
      method: "POST",
      body: {
        from: myDeviceId,
        sessionId: tgVoiceSessionId,
        type,
        data,
        connId,
        ts: Date.now()
      }
    }, false);
  } catch {}
}

async function flushPendingIceCandidates(peerId, pc) {
  const queueList = tgPendingIceMap.get(peerId);
  if (!queueList || !queueList.length) return;
  tgPendingIceMap.delete(peerId);
  for (const cand of queueList) {
    try {
      await pc.addIceCandidate(new RTCIceCandidate(cand));
    } catch {}
  }
}

function scheduleVoicePeerRecovery(peerId) {
  if (tgIceRestartTimers.has(peerId)) return;
  const timer = setTimeout(async () => {
    tgIceRestartTimers.delete(peerId);
    if (!tgInVoice || !tgRoomCode) return;
    const pc = tgPeerConns.get(peerId);
    if (!pc) return;
    const st = pc.iceConnectionState || pc.connectionState;
    if (st === "connected" || st === "completed") return;

    cleanupVoicePeer(peerId);
    if (myDeviceId < peerId) {
      await initiateVoiceOffer(peerId);
    } else {
      await sendVoiceSignal(peerId, "renegotiate", { reason: "ice_recovery" });
    }
  }, 4500);
  tgIceRestartTimers.set(peerId, timer);
}

async function initiateVoiceOffer(peerId) {
  if (!tgInVoice || !tgRoomCode) return;
  const pc = createOrGetVoicePeer(peerId);
  pc.tgConnId = pc.tgConnId || `${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 7)}`;
  // Quá 15 giây chưa nối được (mất offer/answer, ICE treo) thì tự thử lại
  setTimeout(() => {
    if (!tgInVoice || tgPeerConns.get(peerId) !== pc) return;
    if (pc.connectionState === "connected" || ["connected", "completed"].includes(pc.iceConnectionState)) return;
    cleanupVoicePeer(peerId);
    initiateVoiceOffer(peerId);
  }, 15000);
  try {
    tgPeerConnStateMap.set(peerId, { state: "connecting", transport: "" });
    updateVoiceControlsUI();
    const offer = await pc.createOffer({ offerToReceiveAudio: true });
    await pc.setLocalDescription(offer);
    await sendVoiceSignal(peerId, "offer", pc.localDescription.toJSON(), pc.tgConnId);
  } catch {}
}

function createOrGetVoicePeer(peerId) {
  if (tgPeerConns.has(peerId)) return tgPeerConns.get(peerId);
  const pc = new RTCPeerConnection({
    iceServers: tgIceServers,
    iceCandidatePoolSize: 4
  });
  tgPeerConnStateMap.set(peerId, { state: "connecting", transport: "" });

  if (tgLocalStream) {
    tgLocalStream.getTracks().forEach((track) => pc.addTrack(track, tgLocalStream));
  }
  pc.onicecandidate = (e) => {
    if (e.candidate) {
      sendVoiceSignal(peerId, "ice", e.candidate.toJSON(), pc.tgConnId);
    }
  };
  pc.ontrack = (e) => {
    const stream = (e.streams && e.streams[0]) ? e.streams[0] : new MediaStream([e.track]);
    if (!stream) return;
    let audioEl = tgRemoteAudios.get(peerId);
    if (!audioEl) {
      audioEl = document.createElement("audio");
      audioEl.autoplay = true;
      audioEl.playsInline = true;
      audioEl.setAttribute("playsinline", "");
      audioEl.setAttribute("webkit-playsinline", "");
      audioEl.controls = false;
      $("tgVoiceAudioPool")?.appendChild(audioEl);
      tgRemoteAudios.set(peerId, audioEl);
    }
    audioEl.srcObject = stream;
    audioEl.volume = tgVoiceVolume;
    audioEl.muted = tgDeafened;
    const playPromise = audioEl.play();
    if (playPromise && typeof playPromise.catch === "function") {
      playPromise.then(() => {
        tgVoiceAutoplayBlocked = false;
        tgUpdateAudioUnlockBanners();
      }).catch(() => {
        tgVoiceAutoplayBlocked = true;
        tgUpdateAudioUnlockBanners();
      });
    }
    setupSpeakingMeter(peerId, stream);
  };

  const handleStateUpdate = () => {
    const ice = pc.iceConnectionState;
    const conn = pc.connectionState;
    const cur = tgPeerConnStateMap.get(peerId) || { state: "connecting", transport: "" };

    if (conn === "connected" || ice === "connected" || ice === "completed") {
      cur.state = "connected";
      tgPeerConnStateMap.set(peerId, cur);
      if (tgIceRestartTimers.has(peerId)) {
        clearTimeout(tgIceRestartTimers.get(peerId));
        tgIceRestartTimers.delete(peerId);
      }
    } else if (conn === "failed" || ice === "failed") {
      cur.state = "failed";
      tgPeerConnStateMap.set(peerId, cur);
      scheduleVoicePeerRecovery(peerId);
    } else if (conn === "disconnected" || ice === "disconnected") {
      cur.state = "disconnected";
      tgPeerConnStateMap.set(peerId, cur);
      scheduleVoicePeerRecovery(peerId);
    } else if (conn === "closed") {
      cleanupVoicePeer(peerId);
      return;
    } else {
      cur.state = "connecting";
      tgPeerConnStateMap.set(peerId, cur);
    }
    updateVoiceControlsUI();
    renderTogetherRoomUI();
  };

  pc.oniceconnectionstatechange = handleStateUpdate;
  pc.onconnectionstatechange = handleStateUpdate;

  tgPeerConns.set(peerId, pc);
  return pc;
}

function cleanupVoicePeer(peerId) {
  if (tgIceRestartTimers.has(peerId)) {
    clearTimeout(tgIceRestartTimers.get(peerId));
    tgIceRestartTimers.delete(peerId);
  }
  const pc = tgPeerConns.get(peerId);
  if (pc) {
    try { pc.onicecandidate = null; pc.ontrack = null; pc.onconnectionstatechange = null; pc.oniceconnectionstatechange = null; pc.close(); } catch {}
    tgPeerConns.delete(peerId);
  }
  const el = tgRemoteAudios.get(peerId);
  if (el) {
    try { el.srcObject = null; el.remove(); } catch {}
    tgRemoteAudios.delete(peerId);
  }
  tgPendingIceMap.delete(peerId);
  tgPeerConnStateMap.delete(peerId);
  tgSpeakingMap.delete(peerId);
}

async function syncVoicePeersWithRoomMembers() {
  if (!tgInVoice || !tgRoomCode) return;
  const activeVoiceMembers = getActiveRoomMembers().filter((m) => m.inVoice && m.deviceId !== myDeviceId);
  const activeVoiceIds = new Set(activeVoiceMembers.map((m) => m.deviceId));

  for (const existingPeer of Array.from(tgPeerConns.keys())) {
    if (!activeVoiceIds.has(existingPeer)) {
      cleanupVoicePeer(existingPeer);
      tgPeerVoiceSessionMap.delete(existingPeer);
    }
  }

  for (const member of activeVoiceMembers) {
    const peerId = member.deviceId;
    const remoteSession = String(member.voiceSessionId || "");
    const prevSession = tgPeerVoiceSessionMap.get(peerId) || "";

    // Nếu đối phương thoát ra vào lại Voice (đổi phiên), dọn kết nối cũ để bắt tay lại ngay
    if (myDeviceId < peerId && remoteSession && prevSession && remoteSession !== prevSession) {
      cleanupVoicePeer(peerId);
    }
    if (remoteSession) tgPeerVoiceSessionMap.set(peerId, remoteSession);

    if (!tgPeerConns.has(peerId) && myDeviceId < peerId) {
      await initiateVoiceOffer(peerId);
    }
  }
  updateVoiceControlsUI();
}

async function pollVoiceSignals() {
  if (!tgInVoice || !tgRoomCode || tgVoicePollingNow) return;
  tgVoicePollingNow = true;
  try {
    const raw = await fbDbRequest(`listen_rooms/${tgKeyOf(tgRoomCode)}/voice_signals/${encodeURIComponent(myDeviceId)}`, {}, false);
    if (!raw || typeof raw !== "object") return;

    // Sắp xếp đúng thứ tự thời gian & ưu tiên offer/answer trước ice
    const typeRank = { renegotiate: 0, offer: 1, answer: 2, ice: 3 };
    const entries = Object.entries(raw).sort(([, a], [, b]) => {
      const ta = Number(a?.ts || 0);
      const tb = Number(b?.ts || 0);
      if (ta !== tb) return ta - tb;
      return (typeRank[a?.type] ?? 9) - (typeRank[b?.type] ?? 9);
    });

    for (const [sigId, sig] of entries) {
      if (tgProcessedSignals.has(sigId)) continue;
      tgProcessedSignals.add(sigId);

      // Xóa gói đã nhận ngay để hộp thư gọn
      fbDbRequest(`listen_rooms/${tgKeyOf(tgRoomCode)}/voice_signals/${encodeURIComponent(myDeviceId)}/${encodeURIComponent(sigId)}`, {
        method: "DELETE"
      }, false).catch(() => {});

      if (!sig || !sig.from || sig.from === myDeviceId) continue;
      // Bỏ qua tín hiệu quá cũ (> 60s)
      if (sig.ts && Math.abs(Date.now() - Number(sig.ts)) > 60000 && !tgServerClockSynced) {
        // Không lọc theo Date.now() nếu chưa biết lệch đồng hồ giữa 2 máy!
      }

      const peerId = sig.from;
      try {
        if (sig.type === "renegotiate") {
          if (myDeviceId < peerId) {
            cleanupVoicePeer(peerId);
            await initiateVoiceOffer(peerId);
          }
          continue;
        }

        const current = tgPeerConns.get(peerId);
        const connId = String(sig.connId || "");
        if (myDeviceId < peerId) {
          // Mình là bên gọi: bỏ answer/ice của lần kết nối cũ
          if (!current || (connId && connId !== current.tgConnId)) continue;
        } else if (connId && current?.tgConnId && connId !== current.tgConnId) {
          // Mình là bên nghe: bỏ tín hiệu cũ, gặp lần kết nối mới thì làm lại từ đầu
          if (connId < current.tgConnId) continue;
          cleanupVoicePeer(peerId);
        }

        if (sig.type === "offer" && sig.data) {
          let pc = tgPeerConns.get(peerId);
          // Nếu đang có kết nối cũ bị lỗi hoặc chưa ổn định (glare / reconnect), tạo mới sạch sẽ
          if (pc && (pc.signalingState !== "stable" || pc.connectionState === "failed" || pc.connectionState === "closed")) {
            cleanupVoicePeer(peerId);
            pc = null;
          }
          if (!pc) pc = createOrGetVoicePeer(peerId);
          pc.tgConnId = connId;
          await pc.setRemoteDescription(new RTCSessionDescription(sig.data));
          await flushPendingIceCandidates(peerId, pc);
          const ans = await pc.createAnswer();
          await pc.setLocalDescription(ans);
          await sendVoiceSignal(peerId, "answer", pc.localDescription.toJSON(), pc.tgConnId);
        } else if (sig.type === "answer" && sig.data) {
          const pc = tgPeerConns.get(peerId);
          if (pc && pc.signalingState === "have-local-offer") {
            await pc.setRemoteDescription(new RTCSessionDescription(sig.data));
            await flushPendingIceCandidates(peerId, pc);
          }
        } else if (sig.type === "ice" && sig.data) {
          const pc = createOrGetVoicePeer(peerId);
          pc.tgConnId = pc.tgConnId || connId;
          if (pc.remoteDescription && pc.remoteDescription.type) {
            await pc.addIceCandidate(new RTCIceCandidate(sig.data));
          } else {
            const list = tgPendingIceMap.get(peerId) || [];
            list.push(sig.data);
            tgPendingIceMap.set(peerId, list);
          }
        }
      } catch {}
    }
  } catch {}
  finally {
    tgVoicePollingNow = false;
  }
}

/* ---------- Khởi tạo sự kiện Listen Together ---------- */
function openTogetherModal() {
  ensureMyDeviceId();
  tgUnreadCount = 0;
  renderMyDeviceStrip("ready");
  $("togetherModal")?.classList.remove("hidden");
  updateTogetherBadges();
  scanSameWifiDevices();
  if (tgRoomCode) {
    renderTogetherRoomUI();
    updateWatchTogetherUI();
  }
  scheduleYtDockUpdate();
}

function closeTogetherModal() {
  $("togetherModal")?.classList.add("hidden");
  updateTogetherBadges();
  updateYtBoxVisibility();
}

/* ---------- Watch-Together YouTube Theater ---------- */
function scheduleYtDockUpdate() {
  if (tgYtDockRaf) cancelAnimationFrame(tgYtDockRaf);
  tgYtDockRaf = requestAnimationFrame(() => {
    tgYtDockRaf = 0;
    updateYtBoxVisibility();
  });
}

function updateWatchTogetherUI() {
  const stage = $("tgVideoStage");
  const view = $("tgRoomView");
  const toggleBtn = $("tgWatchToggleBtn");
  const expandBtn = $("tgVideoExpandBtn");
  const titleEl = $("tgVideoStatusTitle");
  const viewersEl = $("tgVideoViewerCount");

  if (stage) {
    stage.classList.toggle("hidden", !tgWatchTogetherOpen && window.innerWidth > 820);
    stage.classList.toggle("is-expanded", tgWatchTogetherOpen && tgVideoExpanded);
  }
  if (view) {
    view.classList.toggle("has-video", tgWatchTogetherOpen);
    view.classList.toggle("video-expanded", tgWatchTogetherOpen && tgVideoExpanded);
  }
  if (toggleBtn) {
    toggleBtn.classList.toggle("active", tgWatchTogetherOpen);
    toggleBtn.textContent = tgWatchTogetherOpen ? "📺 Đang xem" : "📺 Xem chung";
  }
  if (expandBtn) {
    expandBtn.textContent = tgVideoExpanded ? "↙ Thu nhỏ" : "⛶ Rạp phim";
  }

  const curTrack = queue[queueIndex] || tgRoomData?.playback?.track || null;
  if (titleEl) {
    titleEl.textContent = curTrack?.title ? `📺 ${curTrack.title}` : "📺 Xem chung YouTube";
  }
  if (viewersEl && tgRoomCode) {
    const cnt = Math.max(1, getActiveRoomMembers().length);
    viewersEl.textContent = `• Đồng bộ ${cnt} người`;
  }
  scheduleYtDockUpdate();
}

async function setWatchTogetherMode(enable, broadcast = true) {
  tgWatchTogetherOpen = Boolean(enable);
  if (!tgWatchTogetherOpen) {
    tgVideoExpanded = false;
    if (tgMobileRoomTab === "video" && window.innerWidth <= 820) {
      switchTogetherRoomTab("voice");
    }
    updateWatchTogetherUI();
    if (broadcast && tgRoomCode && tgCanControlMusic()) {
      publishRoomPlayback({ watchMode: "audio", position: getCurrentPlayerPositionSec(), isPlaying: wantsPlaying });
      postRoomSystemMessage(`🎧 ${tgMyDisplayName()} đã chuyển về chế độ Chỉ nghe nhạc.`);
    }
    return;
  }

  if (window.innerWidth <= 820) {
    switchTogetherRoomTab("video");
  }
  updateWatchTogetherUI();

  // Nếu có bài hát đang phát dạng audio-only, nâng cấp ngay sang YouTube Video iframe đúng giây hiện tại!
  const curTrack = queue[queueIndex] || tgRoomData?.playback?.track || null;
  if (curTrack && curTrack.id) {
    const curSec = getCurrentPlayerPositionSec();
    if (activePlayMode !== "iframe") {
      const idx = queue.findIndex((t) => t.id === curTrack.id);
      if (idx >= 0) queueIndex = idx;
      else {
        queue.unshift(curTrack);
        queueIndex = 0;
        writeLS(STORAGE.QUEUE, queue);
      }
      await loadAndPlayTrack(queue[queueIndex], true, true);
      if (curSec > 1.5) setTimeout(() => seekLocalPlayerTo(curSec), 850);
    }
    if (broadcast && tgRoomCode && tgCanControlMusic()) {
      publishRoomPlayback({ watchMode: "video", position: curSec, isPlaying: wantsPlaying || true });
      postRoomSystemMessage(`📺 ${tgMyDisplayName()} đã bật Xem chung màn hình YouTube!`);
    }
  } else if (broadcast && tgRoomCode && tgCanControlMusic()) {
    publishRoomPlayback({ watchMode: "video", isPlaying: false, position: 0 });
  }
  scheduleYtDockUpdate();
  setTimeout(scheduleYtDockUpdate, 280);
}

async function searchYouTubeQuickForTogether(query) {
  const q = String(query || "").trim();
  const resBox = $("tgYtQuickResults");
  if (!q || !resBox) return;

  // Nếu là link YouTube trực tiếp -> phát & xem chung ngay!
  const directId = extractYouTubeId(q);
  if (directId) {
    resBox.classList.add("hidden");
    resBox.innerHTML = "";
    const btn = $("tgYtQuickBtn");
    if (btn) btn.disabled = true;
    try {
      const meta = await fetchVideoMetaOembed(directId).catch(() => null);
      const track = {
        id: directId,
        title: meta?.title || `YouTube (${directId})`,
        author: meta?.author || "YouTube",
        thumb: `https://i.ytimg.com/vi/${directId}/hqdefault.jpg`,
        duration: 0
      };
      await playVideoInWatchTogether(track);
      if ($("tgYtQuickInput")) $("tgYtQuickInput").value = "";
    } finally {
      if (btn) btn.disabled = false;
    }
    return;
  }

  resBox.classList.remove("hidden");
  resBox.innerHTML = `<div class="muted small" style="padding:8px;">⏳ Đang tìm video YouTube cho "${esc(q)}"...</div>`;

  let items = [];
  // Ưu tiên YouTube Data API v3 nếu admin có gắn key
  if (settings.ytApiKey) {
    try {
      const url = `https://www.googleapis.com/youtube/v3/search?part=snippet&type=video&maxResults=6&q=${encodeURIComponent(q)}&key=${encodeURIComponent(settings.ytApiKey)}`;
      const data = await fetchJsonTimeout(url, 6000);
      if (Array.isArray(data?.items)) {
        items = data.items.map((it) => ({
          id: it.id?.videoId,
          title: it.snippet?.title || "YouTube",
          author: it.snippet?.channelTitle || "YouTube",
          thumb: it.snippet?.thumbnails?.medium?.url || `https://i.ytimg.com/vi/${it.id?.videoId}/hqdefault.jpg`,
          duration: 0
        })).filter((x) => x.id);
      }
    } catch {}
  }

  // Fallback Piped / Invidious nhanh
  if (!items.length) {
    const pipedPool = getRotatedPool(settings.pipedInstances || DEFAULT_PIPED);
    try {
      const hit = await racePool(pipedPool, async (base) => {
        const clean = base.replace(/\/+$/, "");
        const data = await fetchJsonTimeout(`${clean}/search?q=${encodeURIComponent(q)}&filter=videos`, 5500);
        const raw = Array.isArray(data?.items) ? data.items : [];
        const mapped = raw.map((it) => {
          const vid = extractYouTubeId(it.url || "");
          return vid ? {
            id: vid,
            title: it.title || "YouTube",
            author: it.uploaderName || "YouTube",
            thumb: it.thumbnail || `https://i.ytimg.com/vi/${vid}/hqdefault.jpg`,
            duration: Number(it.duration) || 0
          } : null;
        }).filter(Boolean).slice(0, 6);
        if (!mapped.length) throw new Error("empty");
        return mapped;
      }, 3);
      if (Array.isArray(hit)) items = hit;
    } catch {}
  }

  if (!items.length) {
    const invPool = getRotatedPool(settings.invidiousInstances || DEFAULT_INVIDIOUS);
    try {
      const hit = await racePool(invPool, async (base) => {
        const clean = base.replace(/\/+$/, "");
        const data = await fetchJsonTimeout(`${clean}/api/v1/search?q=${encodeURIComponent(q)}&type=video`, 5500);
        const raw = Array.isArray(data) ? data : [];
        const mapped = raw.map((it) => it.videoId ? {
          id: it.videoId,
          title: it.title || "YouTube",
          author: it.author || "YouTube",
          thumb: `https://i.ytimg.com/vi/${it.videoId}/hqdefault.jpg`,
          duration: Number(it.lengthSeconds) || 0
        } : null).filter(Boolean).slice(0, 6);
        if (!mapped.length) throw new Error("empty");
        return mapped;
      }, 3);
      if (Array.isArray(hit)) items = hit;
    } catch {}
  }

  if (!items.length) {
    resBox.innerHTML = `<div class="muted small" style="padding:8px;">Không tìm được video tự động — bạn có thể dán trực tiếp link YouTube (youtu.be/... hoặc youtube.com/watch?v=...).</div>`;
    return;
  }

  resBox.innerHTML = items.map((it, idx) => `
    <button class="tg-yt-res-item" data-tg-vid-idx="${idx}" type="button">
      <img src="${safeUrl(it.thumb)}" alt="" loading="lazy" />
      <div class="tg-yt-res-meta">
        <div class="tg-yt-res-title">${esc(it.title)}</div>
        <div class="tg-yt-res-sub">${esc(it.author)}${it.duration ? ` • ${fmtTime(it.duration)}` : ""}</div>
      </div>
    </button>
  `).join("");
  resBox.querySelectorAll("[data-tg-vid-idx]").forEach((el) => {
    el.addEventListener("click", () => {
      const track = items[Number(el.dataset.tgVidIdx)];
      if (!track) return;
      resBox.classList.add("hidden");
      resBox.innerHTML = "";
      playVideoInWatchTogether(track);
    });
  });
}

async function playVideoInWatchTogether(track) {
  if (!track || !track.id) return;
  if (tgRoomCode && !tgCanControlMusic()) {
    toast("Chủ phòng đang khóa quyền đổi video của thành viên.");
    return;
  }
  tgUnlockAudioForIOS();
  tgWatchTogetherOpen = true;
  if (window.innerWidth <= 820) switchTogetherRoomTab("video");

  const idx = queue.findIndex((t) => t.id === track.id);
  if (idx >= 0) queueIndex = idx;
  else {
    queue.unshift(track);
    queueIndex = 0;
    writeLS(STORAGE.QUEUE, queue);
  }
  updateWatchTogetherUI();
  await loadAndPlayTrack(queue[queueIndex], false, true);
  toast(`📺 Đang phát xem chung: ${track.title}`);
  scheduleYtDockUpdate();
  setTimeout(scheduleYtDockUpdate, 300);
}

function bindTogetherOtpInputs() {
  const digits = Array.from(document.querySelectorAll("#tgOtpGroup .otp-digit"));
  digits.forEach((inp, idx) => {
    inp.addEventListener("input", () => {
      const clean = inp.value.replace(/\D/g, "");
      if (clean.length > 1) {
        clean.slice(0, 6).split("").forEach((ch, k) => {
          if (digits[k]) digits[k].value = ch;
        });
        digits[Math.min(5, clean.length - 1)]?.focus();
        return;
      }
      inp.value = clean;
      if (clean && idx < digits.length - 1) digits[idx + 1].focus();
    });
    inp.addEventListener("keydown", (e) => {
      if (e.key === "Backspace" && !inp.value && idx > 0) {
        digits[idx - 1].focus();
      }
      if (e.key === "Enter") {
        $("tgJoinRoomBtn")?.click();
      }
    });
    inp.addEventListener("paste", (e) => {
      const pasted = (e.clipboardData?.getData("text") || "").replace(/\D/g, "").slice(0, 6);
      if (pasted.length) {
        e.preventDefault();
        pasted.split("").forEach((ch, k) => {
          if (digits[k]) digits[k].value = ch;
        });
        digits[Math.min(5, pasted.length - 1)]?.focus();
      }
    });
  });
}

function initListenTogetherSystem() {
  ensureMyDeviceId();
  renderMyDeviceStrip("ready");
  bindTogetherOtpInputs();

  // Cập nhật thông số kích thước & vị trí khung YouTube Xem chung khi xoay ngang/dọc điện thoại
  window.addEventListener("resize", () => {
    if (!$("togetherModal")?.classList.contains("hidden")) {
      renderMyDeviceStrip();
      updateWatchTogetherUI();
      scheduleYtDockUpdate();
    }
  });
  window.addEventListener("scroll", scheduleYtDockUpdate, { passive: true });
  $("tgRoomView")?.addEventListener("scroll", scheduleYtDockUpdate, { passive: true });
  $("tgVideoStage")?.addEventListener("scroll", scheduleYtDockUpdate, { passive: true });
  if (typeof ResizeObserver !== "undefined" && $("tgVideoSlot")) {
    tgVideoSlotObserver = new ResizeObserver(scheduleYtDockUpdate);
    tgVideoSlotObserver.observe($("tgVideoSlot"));
  }

  // Nút & form Xem chung màn hình YouTube trong phòng Voice
  $("tgWatchToggleBtn")?.addEventListener("click", () => {
    tgUnlockAudioForIOS();
    setWatchTogetherMode(!tgWatchTogetherOpen, true);
  });
  $("tgVideoHideBtn")?.addEventListener("click", () => {
    setWatchTogetherMode(false, false);
  });
  $("tgVideoExpandBtn")?.addEventListener("click", () => {
    tgVideoExpanded = !tgVideoExpanded;
    updateWatchTogetherUI();
    setTimeout(scheduleYtDockUpdate, 180);
  });
  $("tgYtQuickForm")?.addEventListener("submit", (e) => {
    e.preventDefault();
    const val = $("tgYtQuickInput")?.value.trim();
    if (!val) return;
    searchYouTubeQuickForTogether(val);
  });

  // Tab mobile Lobby (Mã 6 số / Cùng Wi-Fi)
  document.querySelectorAll("[data-lobby-tab]").forEach((btn) => {
    btn.addEventListener("click", () => switchTogetherLobbyTab(btn.dataset.lobbyTab));
  });
  // Tab mobile Room (Voice & Thành viên / Chat phòng)
  document.querySelectorAll("[data-room-tab]").forEach((btn) => {
    btn.addEventListener("click", () => switchTogetherRoomTab(btn.dataset.roomTab));
  });
  // Bộ lọc loại thiết bị trên Radar Wi-Fi
  document.querySelectorAll("[data-wifi-filter]").forEach((btn) => {
    btn.addEventListener("click", () => {
      tgWifiFilter = btn.dataset.wifiFilter || "all";
      document.querySelectorAll("[data-wifi-filter]").forEach((b) => {
        b.classList.toggle("active", b === btn);
      });
      renderWifiDevicesUI();
    });
  });

  $("navTogetherBtn")?.addEventListener("click", openTogetherModal);
  $("mwTogetherBtn")?.addEventListener("click", openTogetherModal);
  $("tgPillOpenBtn")?.addEventListener("click", openTogetherModal);
  $("tgPillMicBtn")?.addEventListener("click", toggleVoiceMic);
  $("tgCloseBtn")?.addEventListener("click", closeTogetherModal);
  $("togetherModal")?.addEventListener("click", (e) => {
    if (e.target === $("togetherModal")) closeTogetherModal();
  });

  bindRoomPinModal();
  $("tgCreateRoomBtn")?.addEventListener("click", () => {
    tgUnlockAudioForIOS();
    createTogetherRoom(true);
  });
  $("tgJoinRoomBtn")?.addEventListener("click", () => {
    tgUnlockAudioForIOS();
    const code = Array.from(document.querySelectorAll("#tgOtpGroup .otp-digit")).map((i) => i.value).join("");
    joinTogetherRoomByCode(code, "MÃ 6 CHỮ SỐ");
  });
  $("tgScanWifiBtn")?.addEventListener("click", () => {
    toast("📡 Đang quét lại các thiết bị cùng mạng Wi-Fi...");
    scanSameWifiDevices(true);
  });

  const onWifiClick = (e) => {
    const joinBtn = e.target.closest("[data-wifi-join]");
    if (joinBtn) {
      joinTogetherRoomByCode(
        joinBtn.dataset.wifiJoin,
        "CÙNG WI-FI",
        joinBtn.dataset.wifiName || "Cùng Wi-Fi",
        joinBtn.dataset.wifiIcon || "🎵"
      );
      return;
    }
    const pairBtn = e.target.closest("[data-wifi-pair]");
    if (pairBtn) {
      sendWifiPairInvite(pairBtn.dataset.wifiPair, pairBtn.dataset.wifiName || "bạn bè");
    }
  };
  $("tgWifiList")?.addEventListener("click", onWifiClick);
  $("tgRoomWifiQuick")?.addEventListener("click", onWifiClick);

  $("tgCopyCodeBtn")?.addEventListener("click", async () => {
    if (!tgRoomCode) return;
    const ok = await copyTextSafe(tgRoomCode);
    toast(ok ? `📋 Đã sao chép mã phòng: ${tgRoomCode}` : `Mã phòng của bạn: ${tgRoomCode}`);
  });
  $("tgLeaveRoomBtn")?.addEventListener("click", () => leaveTogetherRoom(false));
  $("tgAllowGuestCtrl")?.addEventListener("change", async () => {
    if (!tgRoomCode || !tgIsHost()) return;
    try {
      await fbDbRequest(`listen_rooms/${tgKeyOf(tgRoomCode)}`, {
        method: "PATCH",
        body: { allowGuestControl: $("tgAllowGuestCtrl").checked }
      }, false);
      toast($("tgAllowGuestCtrl").checked ? "Đã mở quyền đổi bài cho mọi người." : "Chỉ Chủ phòng mới được đổi bài.");
    } catch {}
  });

  $("tgPlayPauseBtn")?.addEventListener("click", () => {
    tgUnlockAudioForIOS();
    // Nếu máy khách đang bị Safari chặn tự phát nhạc, bấm ▶ luôn mở khóa & đồng bộ tiếng ngay (dù chủ phòng khóa quyền đổi bài)
    if (tgMusicAutoplayBlocked || (tgRoomData?.playback?.isPlaying && !tgIsLocallyActuallyPlaying())) {
      tgUnlockAndSyncMusic();
      return;
    }
    if (!tgCanControlMusic()) return toast("Chỉ Chủ phòng mới có quyền điều khiển nhạc.");
    togglePlayPause(false);
  });
  $("tgPrevBtn")?.addEventListener("click", () => {
    tgUnlockAudioForIOS();
    if (!tgCanControlMusic()) return toast("Chỉ Chủ phòng mới có quyền đổi bài.");
    playPrev();
  });
  $("tgNextBtn")?.addEventListener("click", () => {
    tgUnlockAudioForIOS();
    if (!tgCanControlMusic()) return toast("Chỉ Chủ phòng mới có quyền đổi bài.");
    playNext();
  });
  $("tgForceSyncBtn")?.addEventListener("click", () => {
    tgUnlockAndSyncMusic();
    fetchAndApplyRoomSnapshot(true);
  });
  $("tgMusicUnlockBtn")?.addEventListener("click", () => tgUnlockAndSyncMusic());
  $("tgVoiceUnlockBtn")?.addEventListener("click", () => {
    tgUnlockAudioForIOS();
    tgResumeAllRemoteVoiceAudios(true);
  });
  $("tgOpenPickerBtn")?.addEventListener("click", () => {
    closeTogetherModal();
    $("musicWidget")?.classList.remove("hidden");
    $("mwMiniBar")?.classList.add("hidden");
    $("mwFull")?.classList.remove("hidden");
    $("mwSearchInput")?.focus();
    toast("🎵 Tìm và bấm phát bất kỳ bài nào — cả phòng sẽ tự động nghe cùng bạn!");
  });
  $("tgSeekBar")?.addEventListener("input", () => {
    if (!tgCanControlMusic()) return;
    const dur = getCurrentPlayerDurationSec();
    if (!dur) return;
    const sec = (Number($("tgSeekBar").value) / 100) * dur;
    seekLocalPlayerTo(sec);
    togetherNotifySeek(sec);
  });

  $("tgVoiceJoinBtn")?.addEventListener("click", joinVoiceChat);
  $("tgVoiceLeaveBtn")?.addEventListener("click", () => leaveVoiceChat(false));
  $("tgVoiceReconnectBtn")?.addEventListener("click", reconnectAllVoicePeers);
  $("tgMicToggleBtn")?.addEventListener("click", toggleVoiceMic);
  $("tgDeafenBtn")?.addEventListener("click", toggleVoiceDeafen);
  $("tgVoiceVolume")?.addEventListener("input", () => {
    tgVoiceVolume = Number($("tgVoiceVolume").value) || 0.9;
    tgRemoteAudios.forEach((a) => { a.volume = tgVoiceVolume; });
  });

  $("tgChatForm")?.addEventListener("submit", async (e) => {
    e.preventDefault();
    const inp = $("tgChatInput");
    const val = inp.value.trim();
    if (!val) return;
    inp.value = "";
    await sendRoomChatMessage(val);
    inp.focus();
  });
  document.querySelectorAll(".react-chip").forEach((btn) => {
    btn.addEventListener("click", () => {
      if (tgRoomCode) sendRoomChatMessage(btn.dataset.react || "🎵");
    });
  });

  $("wifiInvDeclineBtn")?.addEventListener("click", async () => {
    $("wifiInviteModal")?.classList.add("hidden");
    tgPendingInvite = null;
    await clearMyWifiInvite();
  });
  $("wifiInvAcceptBtn")?.addEventListener("click", async () => {
    tgUnlockAudioForIOS();
    const inv = tgPendingInvite;
    $("wifiInviteModal")?.classList.add("hidden");
    tgPendingInvite = null;
    await clearMyWifiInvite();
    if (inv?.roomCode) {
      $("togetherModal")?.classList.remove("hidden");
      await joinTogetherRoomByCode(inv.roomCode, "CÙNG MẠNG WI-FI", inv.fromName || "Cùng Wi-Fi", inv.fromIcon || "🎵");
    }
  });

  setTimeout(() => {
    publishWifiPresence();
    checkIncomingWifiInvites();
  }, 1800);

  tgWifiPollTimer = setInterval(() => {
    if (!document.hidden) {
      publishWifiPresence();
      if (!$("togetherModal")?.classList.contains("hidden")) {
        scanSameWifiDevices();
      }
    }
  }, 15000);

  tgInvitePollTimer = setInterval(() => {
    if (!document.hidden) checkIncomingWifiInvites();
  }, 4500);

  // Tự khôi phục sự hiện diện & kết nối Voice ngay khi người dùng mở lại Safari/tab trên điện thoại
  const recoverRoomPresence = () => {
    if (!tgRoomCode || !myDeviceId) return;
    tgSyncMyMemberPresence();
    fetchAndApplyRoomSnapshot(false);
    if (tgInVoice) {
      if (!tgVoiceSignalEventSource) startVoiceSignalListeners();
      tgResumeAllRemoteVoiceAudios(false);
      pollVoiceSignals();
      syncVoicePeersWithRoomMembers();
    }
  };
  document.addEventListener("visibilitychange", () => {
    if (!document.hidden) recoverRoomPresence();
  });
  window.addEventListener("pageshow", recoverRoomPresence);
  window.addEventListener("online", recoverRoomPresence);

  window.addEventListener("beforeunload", () => {
    // Trên điện thoại (đặc biệt iOS Safari), KHÔNG xóa thành viên khi beforeunload vì Safari dễ kích hoạt lúc xin quyền Mic hoặc chuyển app
    const isMobile = tgGetMyDeviceProfile().category === "mobile";
    if (!isMobile && tgRoomCode && myDeviceId && typeof FB_DB === "string" && FB_DB) {
      try {
        fetch(`${FB_DB}/listen_rooms/${tgKeyOf(tgRoomCode)}/members/${encodeURIComponent(myDeviceId)}.json`, {
          method: "DELETE",
          keepalive: true
        });
      } catch {}
    }
    if (!isMobile && tgWifiHash && myDeviceId && typeof FB_DB === "string" && FB_DB) {
      try {
        fetch(`${FB_DB}/wifi_radar/${tgWifiHash}/${encodeURIComponent(myDeviceId)}.json`, {
          method: "DELETE",
          keepalive: true
        });
      } catch {}
    }
  });
}

/* =====================================================================
   HỆ THỐNG HIỆU ỨNG TRANG CHỦ (NOEL, TẾT, TRUNG THU, 4 MÙA, HALLOWEEN, SAO BĂNG)
   ===================================================================== */
const SEASON_META = {
  auto: { name: "Tự động", icon: "🗓️", desc: "Theo tháng" },
  none: { name: "Tắt hiệu ứng", icon: "🚫", desc: "Tối giản" },
  noel: { name: "Noel / Giáng Sinh", icon: "🎄", desc: "Tuyết rơi & đèn nháy" },
  tet: { name: "Tết Nguyên Đán", icon: "🧧", desc: "Hoa mai, đào & đèn lồng" },
  midautumn: { name: "Tết Trung Thu", icon: "🏮", desc: "Trăng rằm & đèn lồng" },
  spring: { name: "Mùa Xuân", icon: "🌸", desc: "Hoa anh đào bay" },
  summer: { name: "Mùa Hè / Hạ", icon: "☀️", desc: "Nắng vàng & bong bóng" },
  autumn: { name: "Mùa Thu", icon: "🍂", desc: "Lá phong rơi" },
  winter: { name: "Mùa Đông", icon: "❄️", desc: "Tuyết & băng giá" },
  halloween: { name: "Halloween", icon: "🎃", desc: "Dơi & đốm ma trơi" },
  meteor: { name: "Mưa Sao Băng", icon: "🌠", desc: "Sao băng neon" }
};

const FX_DEFAULTS = {
  enabled: true,
  season: "auto", // auto | none | noel | tet | midautumn | spring | summer | autumn | winter | halloween | meteor
  density: 1.0,
  speed: 1.0,
  themeTint: true,
  decor: true,
  cardFx: true,
  cardSkin: "none" // none | snowcap | frozen | hacker | lights | ac | tet | rgb
};

let fxPrefs = { ...FX_DEFAULTS };
let fxRafId = 0;
let fxParticles = [];
let fxMeteors = [];
let fxFireworks = [];
let fxActiveTheme = "none";
let fxResizeTimer = null;

function resolveAutoSeason(date = new Date()) {
  const m = date.getMonth(); // 0..11
  if (m === 11) return "noel";
  if (m === 0) return "tet";
  if (m === 1 || m === 2) return "spring";
  if (m >= 3 && m <= 6) return "summer";
  if (m === 7) return "autumn";
  if (m === 8) return "midautumn";
  if (m === 9) return "halloween";
  return "winter";
}

function getEffectiveSeason() {
  const chosen = fxPrefs.season || "auto";
  if (chosen === "auto") return resolveAutoSeason();
  return SEASON_META[chosen] ? chosen : "none";
}

/* ---- Chủ đề dùng chung cho mọi máy: Database system/theme ---- */
let themeSaveTimer = null;
let themeConfirmed = null; // bản đã lưu thành công trên Database

function normalizeTheme(data) {
  const out = { ...FX_DEFAULTS };
  if (data && typeof data === "object") {
    Object.keys(FX_DEFAULTS).forEach((k) => {
      if (typeof data[k] === typeof FX_DEFAULTS[k]) out[k] = data[k];
    });
  }
  return out;
}

// Nhận chủ đề từ Database (khi vào trang hoặc khi admin vừa đổi)
function applyRemoteTheme(data) {
  if (themeSaveTimer) return; // admin đang chỉnh dở, không ghi đè
  const next = normalizeTheme(data);
  themeConfirmed = next;
  writeLS(STORAGE.THEME, next);
  if (JSON.stringify(next) === JSON.stringify(fxPrefs)) return;
  fxPrefs = { ...next };
  applySeasonalFx();
}

function saveFxPrefs() {
  if (!isAdmin()) return;
  clearTimeout(themeSaveTimer);
  themeSaveTimer = setTimeout(async () => {
    themeSaveTimer = null;
    const payload = { ...fxPrefs };
    try {
      await fbDbRequest("system/theme", { method: "PUT", body: payload }, true);
      themeConfirmed = payload;
      writeLS(STORAGE.THEME, payload);
    } catch (err) {
      if (/permission/i.test(err.message)) toast("Database từ chối lưu chủ đề — kiểm tra Rules của nhánh system.");
      else if (err.status === 401 || err.message === "AUTH_REQUIRED") handleFbSessionExpired();
      else toast(formatFbWriteError(err));
      fxPrefs = normalizeTheme(themeConfirmed);
      applySeasonalFx();
    }
  }, 500);
}

function loadFxPrefs() {
  // applyRemoteTheme đã chạy trước đó nếu đọc được Database; nếu không thì dùng bản lưu tạm
  if (themeConfirmed) return;
  fxPrefs = normalizeTheme(readLS(STORAGE.THEME, null));
}

function stopSeasonCanvas() {
  if (fxRafId) {
    cancelAnimationFrame(fxRafId);
    fxRafId = 0;
  }
  const canvas = $("seasonFxCanvas");
  if (canvas) {
    const ctx = canvas.getContext("2d");
    if (ctx) ctx.clearRect(0, 0, canvas.width, canvas.height);
    canvas.classList.add("hidden");
  }
  fxParticles = [];
  fxMeteors = [];
}

function renderSeasonDecor(theme) {
  const layer = $("seasonDecorLayer");
  if (!layer) return;
  if (!fxPrefs.decor || theme === "none") {
    layer.innerHTML = "";
    layer.classList.add("hidden");
    return;
  }
  let html = "";
  if (theme === "noel") {
    const colors = ["#ef4444", "#22c55e", "#facc15", "#38bdf8", "#f472b6", "#fb923c"];
    const count = window.innerWidth <= 640 ? 12 : 24;
    const bulbs = Array.from({ length: count }, (_, i) => {
      const c = colors[i % colors.length];
      const dur = (1.35 + (i % 4) * 0.4).toFixed(2);
      const delay = ((i % 5) * 0.3).toFixed(2);
      const drop = i % 2 === 0 ? 4 : 11;
      return `<span class="season-light-bulb" style="--bulb-color:${c};--bulb-dur:${dur}s;--bulb-delay:-${delay}s;margin-top:${drop}px;"></span>`;
    }).join("");
    html = `
      <div class="season-wire-bar"></div>
      <div class="season-lights">${bulbs}</div>
      <span class="season-corner-emoji left-top" aria-hidden="true">🎄</span>
      <span class="season-corner-emoji right-top" aria-hidden="true">🎅</span>
      <div class="season-snow-ground"></div>
    `;
  } else if (theme === "tet") {
    html = `
      <div class="season-tet-couplet left"><span>Chúc</span><span>Mừng</span><span>Năm</span><span>Mới</span></div>
      <div class="season-tet-couplet right"><span>Vạn</span><span>Sự</span><span>Như</span><span>Ý</span></div>
      <span class="season-lantern" style="left:16px;--sway-dur:3.4s;">🏮</span>
      <span class="season-lantern" style="right:16px;--sway-dur:4.1s;--sway-delay:-1.2s;">🏮</span>
      <div class="season-tet-corners">
        <svg class="season-corner-bc" viewBox="0 0 60 60" aria-hidden="true">
          <rect x="6" y="6" width="48" height="48" rx="8" fill="#15803d" stroke="#14532d" stroke-width="2.5"/>
          <rect x="11" y="11" width="38" height="38" rx="4" fill="#22c55e" fill-opacity="0.32"/>
          <path d="M6,22 L54,22 M6,38 L54,38 M22,6 L22,54 M38,6 L38,54" stroke="#fde047" stroke-width="3"/>
          <circle cx="22" cy="22" r="2" fill="#fef9c3"/><circle cx="38" cy="38" r="2" fill="#fef9c3"/>
        </svg>
        <div class="season-corner-firecrackers" aria-hidden="true">
          <span class="sfc-string">🧨</span>
          <span class="sfc-glow"></span>
        </div>
      </div>
    `;
  } else if (theme === "midautumn") {
    html = `
      <div class="season-moon"><span class="moon-cloud c1"></span><span class="moon-cloud c2"></span></div>
      <span class="season-lantern" style="left:18px;--sway-dur:4.4s;">🏮</span>
      <span class="season-lantern" style="left:82px;top:64px;font-size:1.55rem;--sway-dur:3.5s;--sway-delay:-1.5s;">🏮</span>
      <span class="season-lantern" style="right:18px;top:172px;font-size:1.4rem;--sway-dur:4.8s;--sway-delay:-0.8s;">⭐</span>
    `;
  } else if (theme === "summer") {
    html = `<div class="season-sun-glow"></div><div class="season-sun-rays"></div>`;
  } else if (theme === "winter") {
    html = `<div class="season-aurora"></div><div class="season-frost-edge"></div>`;
  } else if (theme === "spring") {
    html = `<div class="season-spring-canopy"></div>`;
  } else if (theme === "autumn") {
    html = `<div class="season-autumn-haze"></div>`;
  } else if (theme === "halloween") {
    html = `
      <div class="season-blood-moon"></div>
      <span class="season-lantern" style="left:16px;--sway-dur:4.2s;">🎃</span>
      <span class="season-lantern" style="right:16px;--sway-dur:3.9s;--sway-delay:-0.9s;">🎃</span>
      <div class="season-spooky-fog"></div>
    `;
  } else if (theme === "meteor") {
    html = `<div class="season-nebula"></div>`;
  }

  layer.innerHTML = html;
  layer.classList.toggle("hidden", !html);
}

function createSeasonParticle(theme, w, h, randomY = true) {
  const rand = (a, b) => a + Math.random() * (b - a);
  const p = {
    x: rand(0, w),
    y: randomY ? rand(0, h) : rand(-60, -10),
    r: rand(2, 6),
    vx: rand(-0.45, 0.45),
    vy: rand(0.6, 1.8),
    rot: rand(0, Math.PI * 2),
    vrot: rand(-0.025, 0.025),
    phase: rand(0, Math.PI * 2),
    alpha: rand(0.45, 0.95),
    kind: 0,
    color: "#ffffff"
  };

  if (theme === "noel" || theme === "winter") {
    p.r = theme === "winter" ? rand(1.6, 4.8) : rand(2, 6.2);
    p.vy = rand(0.55, 1.75);
    p.vx = rand(-0.35, 0.5);
    p.kind = Math.random() < 0.28 ? 1 : 0; // 1: crystal snowflake
    p.color = theme === "winter" ? (Math.random() < 0.5 ? "#e0f2fe" : "#bae6fd") : "#ffffff";
  } else if (theme === "tet") {
    const pick = Math.random();
    if (pick < 0.48) {
      p.kind = 2; // Hoa mai (vàng)
      p.color = Math.random() < 0.5 ? "#fde047" : "#facc15";
      p.r = rand(4.5, 8.5);
    } else if (pick < 0.86) {
      p.kind = 2; // Hoa đào (hồng)
      p.color = Math.random() < 0.5 ? "#fda4af" : "#f472b6";
      p.r = rand(4.5, 8.5);
    } else {
      p.kind = 3; // Kim tuyến lấp lánh
      p.color = Math.random() < 0.5 ? "#fef08a" : "#fb7185";
      p.r = rand(2, 4);
    }
    p.vy = rand(0.55, 1.5);
    p.vx = rand(-0.6, 0.8);
  } else if (theme === "spring") {
    p.kind = 4; // Cánh hoa anh đào
    p.color = ["#fbcfe8", "#f9a8d4", "#f472b6", "#ffe4e6"][Math.floor(Math.random() * 4)];
    p.r = rand(4.5, 8.5);
    p.vx = rand(0.25, 1.0);
    p.vy = rand(0.55, 1.35);
  } else if (theme === "autumn") {
    p.kind = 5; // Lá phong / lá thu
    p.color = ["#f97316", "#ea580c", "#ef4444", "#f59e0b", "#d97706"][Math.floor(Math.random() * 5)];
    p.r = rand(6, 11);
    p.vx = rand(-0.4, 0.9);
    p.vy = rand(0.65, 1.55);
  } else if (theme === "summer") {
    p.y = randomY ? rand(0, h) : h + rand(10, 60);
    if (Math.random() < 0.55) {
      p.kind = 6; // Bong bóng biển bay lên
      p.color = "rgba(186, 230, 253, 0.7)";
      p.r = rand(5, 14);
      p.vy = -rand(0.45, 1.15);
    } else {
      p.kind = 3; // Hạt nắng vàng lơ lửng
      p.color = "#fde047";
      p.r = rand(1.8, 3.6);
      p.vy = -rand(0.18, 0.55);
    }
    p.vx = rand(-0.35, 0.35);
  } else if (theme === "midautumn") {
    if (Math.random() < 0.24) {
      p.kind = 7; // Đèn lồng bay lên
      p.y = randomY ? rand(h * 0.2, h) : h + rand(20, 90);
      p.r = rand(8, 15);
      p.vy = -rand(0.35, 0.85);
      p.vx = rand(-0.22, 0.22);
      p.color = Math.random() < 0.5 ? "#fb923c" : "#fbbf24";
    } else {
      p.kind = 3; // Sao trời lấp lánh
      p.r = rand(1.2, 3.1);
      p.vy = 0;
      p.vx = 0;
      p.color = Math.random() < 0.6 ? "#fef08a" : "#ffffff";
      p.alpha = rand(0.25, 0.9);
    }
  } else if (theme === "halloween") {
    if (Math.random() < 0.26) {
      p.kind = 8; // Dơi bay ngang
      p.x = randomY ? rand(0, w) : -30;
      p.y = rand(h * 0.08, h * 0.72);
      p.r = rand(8, 14);
      p.vx = rand(1.1, 2.5);
      p.vy = rand(-0.25, 0.25);
      p.color = "#1f1230";
    } else {
      p.kind = 3; // Đốm ma trơi tím/cam
      p.color = Math.random() < 0.5 ? "#c084fc" : "#fb923c";
      p.r = rand(2.5, 5.5);
      p.vy = -rand(0.25, 0.75);
      p.vx = rand(-0.35, 0.35);
    }
  } else if (theme === "meteor") {
    p.kind = 3; // Sao đêm lấp lánh
    p.r = rand(0.9, 2.4);
    p.vx = 0;
    p.vy = 0;
    p.color = Math.random() < 0.5 ? "#e0f2fe" : "#c7d2fe";
    p.alpha = rand(0.2, 0.85);
  }
  return p;
}

function drawSeasonParticle(ctx, p, timeSec) {
  ctx.save();
  ctx.globalAlpha = p.alpha;
  if (p.kind === 0) {
    // Tuyết tròn mềm có quầng sáng nhẹ
    ctx.fillStyle = p.color;
    ctx.shadowColor = "rgba(224,242,254,0.85)";
    ctx.shadowBlur = p.r > 4 ? 10 : 4;
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
    ctx.fill();
  } else if (p.kind === 1) {
    // Bông tuyết 6 cánh tinh xảo có nhánh nhỏ
    ctx.translate(p.x, p.y);
    ctx.rotate(p.rot);
    ctx.strokeStyle = p.color;
    ctx.shadowColor = "#bae6fd";
    ctx.shadowBlur = 8;
    ctx.lineWidth = 1.25;
    for (let i = 0; i < 6; i++) {
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(0, -p.r * 1.55);
      ctx.moveTo(0, -p.r * 0.9);
      ctx.lineTo(-p.r * 0.38, -p.r * 1.25);
      ctx.moveTo(0, -p.r * 0.9);
      ctx.lineTo(p.r * 0.38, -p.r * 1.25);
      ctx.stroke();
      ctx.rotate(Math.PI / 3);
    }
  } else if (p.kind === 2) {
    // Hoa mai / Hoa đào 5 cánh có nhụy rực
    ctx.translate(p.x, p.y);
    ctx.rotate(p.rot);
    ctx.scale(1, 0.72 + 0.28 * Math.abs(Math.cos(timeSec * 1.8 + p.phase)));
    ctx.fillStyle = p.color;
    ctx.shadowColor = p.color;
    ctx.shadowBlur = 6;
    for (let i = 0; i < 5; i++) {
      ctx.beginPath();
      ctx.ellipse(0, -p.r * 0.65, p.r * 0.44, p.r * 0.66, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.rotate((Math.PI * 2) / 5);
    }
    ctx.fillStyle = "#fef9c3";
    ctx.beginPath();
    ctx.arc(0, 0, p.r * 0.28, 0, Math.PI * 2);
    ctx.fill();
  } else if (p.kind === 3) {
    // Đốm sáng / sao lấp lánh
    const twinkle = 0.55 + 0.45 * Math.sin(timeSec * 2.4 + p.phase);
    ctx.globalAlpha = p.alpha * twinkle;
    ctx.fillStyle = p.color;
    ctx.shadowColor = p.color;
    ctx.shadowBlur = 12;
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
    ctx.fill();
  } else if (p.kind === 4) {
    // Cánh hoa anh đào xoay 3D nhẹ
    ctx.translate(p.x, p.y);
    ctx.rotate(p.rot);
    ctx.scale(0.55 + 0.45 * Math.abs(Math.sin(timeSec * 2.1 + p.phase)), 1);
    ctx.fillStyle = p.color;
    ctx.shadowColor = "rgba(244,114,182,0.5)";
    ctx.shadowBlur = 5;
    ctx.beginPath();
    ctx.ellipse(0, 0, p.r * 0.98, p.r * 0.52, 0.3, 0, Math.PI * 2);
    ctx.fill();
  } else if (p.kind === 5) {
    // Lá thu / lá phong xoay 3D trong gió
    ctx.translate(p.x, p.y);
    ctx.rotate(p.rot);
    ctx.scale(0.58 + 0.42 * Math.abs(Math.cos(timeSec * 1.6 + p.phase)), 1);
    ctx.fillStyle = p.color;
    ctx.beginPath();
    ctx.moveTo(0, -p.r * 1.1);
    ctx.lineTo(p.r * 0.35, -p.r * 0.35);
    ctx.lineTo(p.r * 1.05, -p.r * 0.25);
    ctx.lineTo(p.r * 0.45, p.r * 0.22);
    ctx.lineTo(p.r * 0.72, p.r * 0.85);
    ctx.lineTo(0, p.r * 0.5);
    ctx.lineTo(-p.r * 0.72, p.r * 0.85);
    ctx.lineTo(-p.r * 0.45, p.r * 0.22);
    ctx.lineTo(-p.r * 1.05, -p.r * 0.25);
    ctx.lineTo(-p.r * 0.35, -p.r * 0.35);
    ctx.closePath();
    ctx.fill();
  } else if (p.kind === 6) {
    // Bong bóng mùa hè ánh cầu vồng
    const grad = ctx.createRadialGradient(p.x - p.r * 0.3, p.y - p.r * 0.3, p.r * 0.1, p.x, p.y, p.r);
    grad.addColorStop(0, "rgba(255,255,255,0.45)");
    grad.addColorStop(0.7, "rgba(56,189,248,0.12)");
    grad.addColorStop(1, "rgba(192,132,252,0.35)");
    ctx.fillStyle = grad;
    ctx.strokeStyle = "rgba(186,230,253,0.8)";
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = "rgba(255,255,255,0.75)";
    ctx.beginPath();
    ctx.arc(p.x - p.r * 0.32, p.y - p.r * 0.32, Math.max(1.3, p.r * 0.22), 0, Math.PI * 2);
    ctx.fill();
  } else if (p.kind === 7) {
    // Đèn lồng Trung Thu bay
    ctx.translate(p.x, p.y);
    const sway = Math.sin(timeSec * 1.4 + p.phase) * 0.12;
    ctx.rotate(sway);
    ctx.shadowColor = "#fb923c";
    ctx.shadowBlur = 18;
    ctx.fillStyle = p.color;
    ctx.beginPath();
    ctx.ellipse(0, 0, p.r * 0.72, p.r * 0.9, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#fef08a";
    ctx.beginPath();
    ctx.ellipse(0, p.r * 0.12, p.r * 0.35, p.r * 0.4, 0, 0, Math.PI * 2);
    ctx.fill();
  } else if (p.kind === 8) {
    // Dơi Halloween
    const flap = Math.sin(timeSec * 9 + p.phase) * p.r * 0.5;
    ctx.translate(p.x, p.y);
    ctx.fillStyle = "#6d28d9";
    ctx.strokeStyle = "rgba(216,180,254,0.85)";
    ctx.lineWidth = 1.1;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.quadraticCurveTo(-p.r * 0.8, -p.r * 0.7 + flap, -p.r * 1.6, flap * 0.4);
    ctx.quadraticCurveTo(-p.r * 0.7, p.r * 0.4, 0, p.r * 0.28);
    ctx.quadraticCurveTo(p.r * 0.7, p.r * 0.4, p.r * 1.6, flap * 0.4);
    ctx.quadraticCurveTo(p.r * 0.8, -p.r * 0.7 + flap, 0, 0);
    ctx.fill();
    ctx.stroke();
  }
  ctx.restore();
}

function startSeasonCanvas(theme) {
  stopSeasonCanvas();
  if (!fxPrefs.enabled || theme === "none") return;
  if (!isAdmin() && window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return;

  const canvas = $("seasonFxCanvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  canvas.classList.remove("hidden");

  const resize = () => {
    const dpr = Math.min(window.devicePixelRatio || 1, window.innerWidth <= 640 ? 1.25 : 1.75);
    canvas.width = Math.floor(window.innerWidth * dpr);
    canvas.height = Math.floor(window.innerHeight * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  };
  resize();

  const isSmall = window.innerWidth <= 640;
  const baseCount = isSmall ? 26 : 54;
  const density = Math.max(0.3, Math.min(1.8, Number(fxPrefs.density) || 1));
  const targetCount = Math.max(10, Math.round(baseCount * density));

  fxParticles = Array.from({ length: targetCount }, () =>
    createSeasonParticle(theme, window.innerWidth, window.innerHeight, true)
  );
  fxMeteors = [];

  const tick = (now) => {
    if (!fxPrefs.enabled || fxActiveTheme !== theme) return;
    fxRafId = requestAnimationFrame(tick);
    if (document.hidden) return;

    const w = window.innerWidth;
    const h = window.innerHeight;
    const speed = Math.max(0.4, Math.min(2.2, Number(fxPrefs.speed) || 1));
    const timeSec = now * 0.001;

    ctx.clearRect(0, 0, w, h);

    // Mưa sao băng rực rỡ có đầu sao sáng
    if (theme === "meteor") {
      if (Math.random() < 0.06 * density * speed && fxMeteors.length < (isSmall ? 4 : 8)) {
        const mColors = ["#38bdf8", "#c084fc", "#f472b6", "#fde047"];
        fxMeteors.push({
          x: Math.random() * w * 1.15,
          y: -25,
          len: 95 + Math.random() * 120,
          vx: -(6.5 + Math.random() * 5.5) * speed,
          vy: (4.2 + Math.random() * 3.8) * speed,
          life: 1,
          color: mColors[Math.floor(Math.random() * mColors.length)]
        });
      }
      for (let i = fxMeteors.length - 1; i >= 0; i--) {
        const m = fxMeteors[i];
        m.x += m.vx;
        m.y += m.vy;
        m.life -= 0.014 * speed;
        const grad = ctx.createLinearGradient(m.x, m.y, m.x - m.vx * 16, m.y - m.vy * 16);
        grad.addColorStop(0, "#ffffff");
        grad.addColorStop(0.25, m.color);
        grad.addColorStop(1, "transparent");
        ctx.save();
        ctx.globalAlpha = Math.max(0, m.life);
        ctx.strokeStyle = grad;
        ctx.shadowColor = m.color;
        ctx.shadowBlur = 14;
        ctx.lineWidth = 2.8;
        ctx.beginPath();
        ctx.moveTo(m.x, m.y);
        ctx.lineTo(m.x - m.vx * (m.len / 10), m.y - m.vy * (m.len / 10));
        ctx.stroke();
        ctx.fillStyle = "#ffffff";
        ctx.beginPath();
        ctx.arc(m.x, m.y, 2.8, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
        if (m.life <= 0 || m.x < -140 || m.y > h + 140) fxMeteors.splice(i, 1);
      }
    }

    // Pháo hoa Tết bùng nổ rực rỡ trên nền trời
    if (theme === "tet") {
      if (Math.random() < 0.022 * density && fxFireworks.length < (isSmall ? 3 : 5)) {
        const palette = ["#fde047", "#fb7185", "#f97316", "#38bdf8", "#f472b6", "#4ade80"];
        const cx = w * (0.14 + Math.random() * 0.72);
        const cy = h * (0.12 + Math.random() * 0.38);
        const col = palette[Math.floor(Math.random() * palette.length)];
        const count = isSmall ? 18 : 28;
        const sparks = Array.from({ length: count }, (_, idx) => {
          const ang = (Math.PI * 2 * idx) / count + (Math.random() - 0.5) * 0.2;
          const spd = 1.4 + Math.random() * 2.8;
          return { x: cx, y: cy, vx: Math.cos(ang) * spd, vy: Math.sin(ang) * spd, r: 1.8 + Math.random() * 1.8 };
        });
        fxFireworks.push({ sparks, life: 1, color: col });
      }
      for (let i = fxFireworks.length - 1; i >= 0; i--) {
        const fw = fxFireworks[i];
        fw.life -= 0.016 * speed;
        ctx.save();
        ctx.fillStyle = fw.color;
        ctx.shadowColor = fw.color;
        ctx.shadowBlur = 12;
        ctx.globalAlpha = Math.max(0, fw.life);
        for (const sp of fw.sparks) {
          sp.x += sp.vx * speed;
          sp.y += sp.vy * speed;
          sp.vy += 0.04 * speed;
          sp.vx *= 0.985;
          ctx.beginPath();
          ctx.arc(sp.x, sp.y, Math.max(0, sp.r * fw.life), 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
        if (fw.life <= 0) fxFireworks.splice(i, 1);
      }
    }

    for (let i = 0; i < fxParticles.length; i++) {
      const p = fxParticles[i];
      if (p.vx || p.vy) {
        p.x += (p.vx + Math.sin(timeSec * 0.9 + p.phase) * 0.25) * speed;
        p.y += p.vy * speed;
        p.rot += p.vrot * speed;
      }
      drawSeasonParticle(ctx, p, timeSec);

      if (p.vy > 0 && p.y > h + 28) Object.assign(p, createSeasonParticle(theme, w, h, false));
      else if (p.vy < 0 && p.y < -36) Object.assign(p, createSeasonParticle(theme, w, h, false));
      if (p.x > w + 40) p.x = -25;
      else if (p.x < -40) p.x = w + 25;
    }

    // Xóa phần hạt đè lên ô script
    document.querySelectorAll("#scriptsGrid .script-card").forEach((card) => {
      const r = card.getBoundingClientRect();
      if (r.width && r.bottom > 0 && r.top < h) ctx.clearRect(r.left, r.top, r.width, r.height);
    });
  };
  fxRafId = requestAnimationFrame(tick);
}

function updateFxPanelUI() {
  const effective = getEffectiveSeason();
  const autoRes = resolveAutoSeason();
  const effMeta = SEASON_META[effective] || SEASON_META.none;
  const autoMeta = SEASON_META[autoRes] || SEASON_META.noel;

  if ($("navFxIcon")) $("navFxIcon").textContent = fxPrefs.enabled ? effMeta.icon : "✨";
  if ($("fxAutoSub")) $("fxAutoSub").textContent = `Hiện: ${autoMeta.icon} ${autoMeta.name.split(" ")[0]}`;
  if ($("fxMasterToggle")) $("fxMasterToggle").checked = Boolean(fxPrefs.enabled);
  if ($("fxDensityRange")) $("fxDensityRange").value = String(fxPrefs.density);
  if ($("fxDensityVal")) {
    const d = Number(fxPrefs.density);
    $("fxDensityVal").textContent = d <= 0.65 ? "Nhẹ" : d <= 1.25 ? "Vừa" : "Dày";
  }
  if ($("fxSpeedRange")) $("fxSpeedRange").value = String(fxPrefs.speed);
  if ($("fxSpeedVal")) $("fxSpeedVal").textContent = `${Number(fxPrefs.speed).toFixed(1)}x`;
  if ($("fxThemeTintToggle")) $("fxThemeTintToggle").checked = Boolean(fxPrefs.themeTint);
  if ($("fxDecorToggle")) $("fxDecorToggle").checked = Boolean(fxPrefs.decor);
  if ($("fxCardFxToggle")) $("fxCardFxToggle").checked = Boolean(fxPrefs.cardFx);

  document.querySelectorAll("#fxPresetGrid .fx-preset-card").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.season === (fxPrefs.season || "auto"));
  });
  document.querySelectorAll("#fxCardSkinGrid .fx-skin-chip").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.skin === (fxPrefs.cardSkin || "season"));
  });

  if ($("fxActiveStatus")) {
    const modeText = fxPrefs.season === "auto" ? `Tự động → ${effMeta.icon} ${effMeta.name}` : `${effMeta.icon} ${effMeta.name}`;
    $("fxActiveStatus").textContent = fxPrefs.enabled ? `Đang bật: ${modeText}` : "Đã tắt hiệu ứng rơi";
  }
}

function applySeasonalFx() {
  const effective = getEffectiveSeason();
  fxActiveTheme = effective;

  if (fxPrefs.themeTint && effective !== "none") {
    document.body.dataset.seasonTint = effective;
    document.documentElement.dataset.seasonTint = effective;
  } else {
    delete document.body.dataset.seasonTint;
    delete document.documentElement.dataset.seasonTint;
  }
  document.body.classList.toggle("no-card-fx", !fxPrefs.cardFx);

  renderSeasonDecor(effective);
  startSeasonCanvas(effective);
  if (Array.isArray(scripts) && scripts.length) renderScripts();
  updateFxPanelUI();
}

function initSeasonalFxSystem() {
  // Ghi lại chiều cao thanh menu để trang trí treo ngay bên dưới
  const nav = document.querySelector(".navbar");
  if (nav) {
    const setNavH = () => document.documentElement.style.setProperty("--nav-h", `${nav.offsetHeight}px`);
    setNavH();
    if (window.ResizeObserver) new ResizeObserver(setNavH).observe(nav);
  }
  loadFxPrefs();
  applySeasonalFx();

  const openPanel = () => {
    if (!isAdmin()) return;
    updateFxPanelUI();
    $("fxPanelModal")?.classList.remove("hidden");
    updateYtBoxVisibility();
  };
  const closePanel = () => {
    $("fxPanelModal")?.classList.add("hidden");
    scheduleYtDockUpdate();
  };

  $("navFxBtn")?.addEventListener("click", openPanel);
  $("fxCloseBtn")?.addEventListener("click", closePanel);
  $("fxPanelModal")?.addEventListener("click", (e) => {
    if (e.target === $("fxPanelModal")) closePanel();
  });

  $("fxMasterToggle")?.addEventListener("change", (e) => {
    fxPrefs.enabled = e.target.checked;
    saveFxPrefs();
    applySeasonalFx();
  });
  document.querySelectorAll("#fxPresetGrid .fx-preset-card").forEach((btn) => {
    btn.addEventListener("click", () => {
      fxPrefs.season = btn.dataset.season || "auto";
      if (fxPrefs.season === "none") fxPrefs.enabled = false;
      else fxPrefs.enabled = true;
      saveFxPrefs();
      applySeasonalFx();
      const m = SEASON_META[getEffectiveSeason()] || SEASON_META.none;
      toast(fxPrefs.enabled ? `${m.icon} Đã bật hiệu ứng: ${m.name}` : "Đã tắt hiệu ứng trang chủ");
    });
  });
  $("fxDensityRange")?.addEventListener("input", (e) => {
    fxPrefs.density = Number(e.target.value) || 1;
    saveFxPrefs();
    applySeasonalFx();
  });
  $("fxSpeedRange")?.addEventListener("input", (e) => {
    fxPrefs.speed = Number(e.target.value) || 1;
    saveFxPrefs();
    updateFxPanelUI();
  });
  $("fxThemeTintToggle")?.addEventListener("change", (e) => {
    fxPrefs.themeTint = e.target.checked;
    saveFxPrefs();
    applySeasonalFx();
  });
  $("fxDecorToggle")?.addEventListener("change", (e) => {
    fxPrefs.decor = e.target.checked;
    saveFxPrefs();
    renderSeasonDecor(fxActiveTheme);
  });
  $("fxCardFxToggle")?.addEventListener("change", (e) => {
    fxPrefs.cardFx = e.target.checked;
    saveFxPrefs();
    document.body.classList.toggle("no-card-fx", !fxPrefs.cardFx);
    renderScripts();
    toast(fxPrefs.cardFx ? "🔥 Đã bật hiệu ứng khung script & trang trí ô" : "Đã tắt hiệu ứng khung script");
  });
  document.querySelectorAll("#fxCardSkinGrid .fx-skin-chip").forEach((btn) => {
    btn.addEventListener("click", () => {
      fxPrefs.cardSkin = btn.dataset.skin || "season";
      if (fxPrefs.cardSkin !== "none") fxPrefs.cardFx = true;
      saveFxPrefs();
      document.body.classList.toggle("no-card-fx", !fxPrefs.cardFx);
      updateFxPanelUI();
      renderScripts();
      toast(`✨ Đã đổi hiệu ứng ô script: ${btn.textContent.trim()}`);
    });
  });
  $("fxResetBtn")?.addEventListener("click", () => {
    fxPrefs = { ...FX_DEFAULTS };
    saveFxPrefs();
    applySeasonalFx();
    toast("↺ Đã đặt lại hiệu ứng về mặc định");
  });

  window.addEventListener("resize", () => {
    if (fxResizeTimer) clearTimeout(fxResizeTimer);
    fxResizeTimer = setTimeout(() => {
      if (fxPrefs.enabled && fxActiveTheme !== "none") {
        renderSeasonDecor(fxActiveTheme);
        startSeasonCanvas(fxActiveTheme);
      }
    }, 220);
  });
}

(async function boot() {
  ensureMyDeviceId();
  bindEvents();
  initListenTogetherSystem();
  await initData();
  initSeasonalFxSystem();
  startIntroSequence(false);
})();
