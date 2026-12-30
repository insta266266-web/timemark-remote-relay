export const ICON_SVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 108 108">
  <rect width="108" height="108" rx="24" fill="#0F172A"/>
  <path fill="#10B981" d="M34 34h10l4-6h12l4 6h10c4.42 0 8 3.58 8 8v26c0 4.42-3.58 8-8 8H34c-4.42 0-8-3.58-8-8V42c0-4.42 3.58-8 8-8z"/>
  <circle cx="54" cy="55" r="12" fill="#0F172A"/>
  <circle cx="54" cy="55" r="7" fill="#38BDF8"/>
  <circle cx="71" cy="44" r="2.5" fill="#FFFFFF"/>
</svg>`;

export const MANIFEST_JSON = JSON.stringify({
  name: "تايم مارك عن بُعد",
  short_name: "تايم مارك",
  description: "التقاط واستلام صور تايم مارك بسرعة عن بُعد عبر المتصفح",
  start_url: "/",
  display: "standalone",
  background_color: "#0F172A",
  theme_color: "#0F172A",
  dir: "rtl",
  lang: "ar",
  icons: [
    { src: "/icon.svg", sizes: "any", type: "image/svg+xml", purpose: "any maskable" }
  ]
}, null, 2);

export const APP_HTML = `<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=1, user-scalable=no, viewport-fit=cover" />
  <meta name="theme-color" content="#0F172A" />
  <meta name="apple-mobile-web-app-capable" content="yes" />
  <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent" />
  <meta name="apple-mobile-web-app-title" content="تايم مارك" />
  <title>تايم مارك عن بُعد</title>
  <link rel="icon" type="image/svg+xml" href="/icon.svg" />
  <link rel="apple-touch-icon" href="/icon.svg" />
  <link rel="manifest" href="/manifest.json" />
  <style>
    :root {
      --bg: #0F172A;
      --card: #1E293B;
      --input: #0B1220;
      --border: #334155;
      --emerald: #10B981;
      --emerald-hover: #059669;
      --sky: #38BDF8;
      --amber: #FBBF24;
      --red: #EF4444;
      --red-soft: #F87171;
      --text: #F8FAFC;
      --text-sec: #94A3B8;
      --text-muted: #64748B;
    }
    * { box-sizing: border-box; -webkit-tap-highlight-color: transparent; }
    html, body {
      margin: 0;
      padding: 0;
      height: 100%;
      background: var(--bg);
      color: var(--text);
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Noto Sans Arabic", Tahoma, Arial, sans-serif;
    }
    body {
      display: flex;
      justify-content: center;
      min-height: 100dvh;
    }
    .app {
      width: 100%;
      max-width: 560px;
      min-height: 100dvh;
      display: flex;
      flex-direction: column;
      padding: max(14px, env(safe-area-inset-top)) 14px max(14px, env(safe-area-inset-bottom));
      gap: 10px;
    }
    .hidden { display: none !important; }

    /* Setup screen */
    .setup-wrap {
      flex: 1;
      display: flex;
      flex-direction: column;
      justify-content: center;
      gap: 16px;
      padding: 12px 4px;
    }
    .brand {
      display: flex;
      flex-direction: column;
      align-items: center;
      text-align: center;
      gap: 10px;
    }
    .brand img { width: 72px; height: 72px; border-radius: 18px; }
    .brand h1 { margin: 0; font-size: 23px; font-weight: 800; }
    .brand p { margin: 0; color: var(--text-sec); font-size: 13.5px; line-height: 1.5; }
    .card {
      background: var(--card);
      border: 1px solid var(--border);
      border-radius: 16px;
      padding: 14px;
    }
    label.field-label {
      display: block;
      font-size: 14px;
      font-weight: 700;
      margin-bottom: 8px;
    }
    input[type="text"] {
      width: 100%;
      height: 50px;
      background: var(--input);
      border: 1px solid var(--border);
      border-radius: 14px;
      color: var(--text);
      font-size: 16px;
      padding: 0 14px;
      direction: ltr;
      text-align: left;
      outline: none;
    }
    input[type="text"]:focus { border-color: var(--emerald); }
    .check-row {
      display: flex;
      align-items: center;
      gap: 10px;
      margin-top: 14px;
      font-size: 13.5px;
      color: var(--text);
      cursor: pointer;
      user-select: none;
    }
    .check-row input { width: 18px; height: 18px; accent-color: var(--emerald); margin: 0; }
    .hint {
      margin: 10px 0 0;
      font-size: 12.5px;
      color: var(--text-muted);
      line-height: 1.5;
    }
    .btn-primary {
      width: 100%;
      min-height: 56px;
      border: none;
      border-radius: 16px;
      background: var(--emerald);
      color: #fff;
      font-size: 17px;
      font-weight: 800;
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 10px;
      transition: transform 0.08s ease, background 0.15s ease, opacity 0.15s ease;
    }
    .btn-primary:active { transform: scale(0.985); background: var(--emerald-hover); }
    .btn-primary:disabled { opacity: 0.65; cursor: not-allowed; }
    .btn-stop {
      min-height: 64px;
      padding: 0 18px;
      border: none;
      border-radius: 18px;
      background: var(--red);
      color: #fff;
      font-size: 15px;
      font-weight: 800;
      cursor: pointer;
      flex-shrink: 0;
    }
    .btn-secondary {
      border: 1px solid var(--border);
      background: var(--input);
      color: var(--text);
      border-radius: 11px;
      padding: 9px 12px;
      font-size: 13px;
      font-weight: 700;
      cursor: pointer;
      text-decoration: none;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 6px;
    }
    .btn-secondary:active { background: #172336; }

    /* Main control screen */
    .topbar {
      display: flex;
      align-items: center;
      gap: 10px;
      min-height: 40px;
    }
    .dot {
      width: 12px;
      height: 12px;
      border-radius: 50%;
      background: var(--amber);
      flex-shrink: 0;
      box-shadow: 0 0 0 3px rgba(251, 191, 36, 0.18);
    }
    .dot.green { background: var(--emerald); box-shadow: 0 0 0 3px rgba(16, 185, 129, 0.22); }
    .dot.red { background: var(--red); box-shadow: 0 0 0 3px rgba(239, 68, 68, 0.22); }
    .conn-text {
      flex: 1;
      font-size: 15px;
      font-weight: 700;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }
    .icon-btn {
      width: 38px;
      height: 38px;
      border-radius: 12px;
      border: 1px solid transparent;
      background: transparent;
      color: var(--text-sec);
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
    }
    .icon-btn:hover, .icon-btn:active { background: var(--card); border-color: var(--border); }

    .preview-card {
      flex: 1;
      min-height: 210px;
      background: var(--card);
      border: 1px solid var(--border);
      border-radius: 18px;
      padding: 6px;
      position: relative;
      display: flex;
      align-items: center;
      justify-content: center;
      overflow: hidden;
    }
    .preview-card img {
      max-width: 100%;
      max-height: 50dvh;
      width: 100%;
      height: 100%;
      object-fit: contain;
      border-radius: 12px;
      cursor: zoom-in;
    }
    .empty-state {
      text-align: center;
      color: var(--text-sec);
      font-size: 14.5px;
      line-height: 1.7;
      padding: 20px;
    }
    .badge-saved {
      position: absolute;
      bottom: 12px;
      right: 12px;
      background: rgba(11, 18, 32, 0.88);
      border: 1px solid var(--border);
      color: var(--emerald);
      font-size: 12px;
      font-weight: 700;
      padding: 5px 10px;
      border-radius: 10px;
      backdrop-filter: blur(6px);
    }
    .actions-row {
      display: flex;
      gap: 8px;
      align-items: center;
    }
    .actions-row .btn-secondary { flex: 1; }
    .auto-toggle {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      font-size: 12.5px;
      color: var(--text-sec);
      background: var(--card);
      border: 1px solid var(--border);
      border-radius: 11px;
      padding: 8px 11px;
      cursor: pointer;
      user-select: none;
    }
    .auto-toggle input { accent-color: var(--emerald); width: 15px; height: 15px; margin: 0; }

    .history-strip {
      display: flex;
      gap: 7px;
      overflow-x: auto;
      padding: 2px 0;
      scrollbar-width: none;
    }
    .history-strip::-webkit-scrollbar { display: none; }
    .thumb {
      width: 52px;
      height: 52px;
      flex-shrink: 0;
      border-radius: 11px;
      object-fit: cover;
      border: 2px solid var(--border);
      background: var(--input);
      cursor: pointer;
    }
    .thumb.active { border-color: var(--emerald); }

    /* Compact controls card (Count, Interval, Camera Facing) */
    .controls-card {
      background: var(--card);
      border: 1px solid var(--border);
      border-radius: 16px;
      padding: 10px;
      display: flex;
      flex-direction: column;
      gap: 8px;
    }
    .steppers-row {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 8px;
    }
    .stepper {
      background: var(--input);
      border: 1px solid var(--border);
      border-radius: 12px;
      display: flex;
      align-items: center;
      padding: 3px;
    }
    .step-btn {
      width: 34px;
      height: 34px;
      border: none;
      background: transparent;
      color: var(--text);
      font-size: 21px;
      font-weight: 700;
      border-radius: 9px;
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
    }
    .step-btn.plus { color: var(--emerald); }
    .step-btn:active { background: var(--card); }
    .step-info {
      flex: 1;
      text-align: center;
      line-height: 1.25;
    }
    .step-label { display: block; font-size: 10.5px; color: var(--text-muted); }
    .step-val { display: block; font-size: 15px; font-weight: 800; color: var(--text); }

    .cam-row {
      display: grid;
      grid-template-columns: 1fr 1fr auto;
      gap: 7px;
    }
    .cam-btn {
      height: 38px;
      border-radius: 10px;
      border: 1px solid var(--border);
      background: var(--input);
      color: var(--text-sec);
      font-size: 13px;
      font-weight: 700;
      cursor: pointer;
      padding: 0 10px;
      white-space: nowrap;
    }
    .cam-btn.active {
      background: var(--emerald);
      border-color: var(--emerald);
      color: #fff;
    }
    .cam-btn.switch {
      color: var(--sky);
    }
    .cam-btn:disabled { opacity: 0.55; cursor: not-allowed; }

    .status-row {
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 8px;
      min-height: 22px;
      font-size: 13px;
      color: var(--text-sec);
      text-align: center;
      line-height: 1.45;
    }
    .spinner {
      width: 15px;
      height: 15px;
      border: 2.5px solid rgba(16, 185, 129, 0.25);
      border-top-color: var(--emerald);
      border-radius: 50%;
      animation: spin 0.8s linear infinite;
      flex-shrink: 0;
    }
    @keyframes spin { to { transform: rotate(360deg); } }

    .capture-row {
      display: flex;
      gap: 8px;
      align-items: stretch;
    }
    .btn-capture {
      flex: 1;
      min-height: 64px;
      font-size: 18px;
      border-radius: 18px;
    }

    /* Fullscreen viewer */
    .lightbox {
      position: fixed;
      inset: 0;
      background: rgba(2, 6, 23, 0.94);
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      padding: 16px;
      z-index: 50;
      gap: 12px;
    }
    .lightbox img {
      max-width: 100%;
      max-height: calc(100dvh - 110px);
      object-fit: contain;
      border-radius: 10px;
    }
    .lightbox-bar {
      display: flex;
      gap: 10px;
      width: 100%;
      max-width: 420px;
    }
    .lightbox-bar > * { flex: 1; }
    .err-text { color: var(--red-soft); }
    .ok-text { color: var(--emerald); }
    .info-text { color: var(--sky); }
    .warn-text { color: var(--amber); }
  </style>
</head>
<body>
  <div class="app">

    <!-- Settings / One-time setup screen -->
    <section id="setupScreen" class="setup-wrap hidden">
      <div class="brand">
        <img src="/icon.svg" alt="تايم مارك عن بُعد" />
        <h1>تايم مارك عن بُعد</h1>
        <p>أدخل نفس كلمة السر الثابتة الموجودة على هاتف البيت مرة واحدة فقط، وتقدر تعدّل خيار السرعة بأي وقت.</p>
      </div>
      <div class="card">
        <label class="field-label" for="passwordInput">كلمة السر الثابتة</label>
        <input id="passwordInput" type="text" placeholder="مثال: myhome2026" autocomplete="off" autocapitalize="none" spellcheck="false" />
        <label class="check-row">
          <input id="compressChk" type="checkbox" checked />
          <span>ضغط خفيف للسرعة (موصى به — تصل الصورة بسرعة)</span>
        </label>
        <p class="hint">التشفير يعمل بالكامل داخل متصفحك (AES-256-GCM) وتُحفظ الإعدادات محلياً.</p>
        <p id="setupErr" class="hint err-text hidden"></p>
      </div>
      <button id="saveSetupBtn" class="btn-primary" type="button">حفظ والعودة للتحكم</button>
    </section>

    <!-- Main controller screen -->
    <section id="mainScreen" class="hidden" style="display:flex;flex-direction:column;flex:1;gap:10px;">
      <header class="topbar">
        <span id="connDot" class="dot"></span>
        <span id="connText" class="conn-text">جاري الاتصال بهاتف البيت...</span>
        <button id="settingsBtn" class="icon-btn" type="button" title="الإعدادات" aria-label="الإعدادات">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
            <path d="M19.14,12.94c0.04,-0.3 0.06,-0.61 0.06,-0.94s-0.02,-0.64 -0.07,-0.94l2.03,-1.58c0.18,-0.14 0.23,-0.41 0.12,-0.61l-1.92,-3.32c-0.12,-0.22 -0.37,-0.29 -0.59,-0.22l-2.39,0.96c-0.5,-0.38 -1.03,-0.7 -1.62,-0.94L14.4,2.81c-0.04,-0.24 -0.24,-0.41 -0.48,-0.41h-3.84c-0.24,0 -0.43,0.17 -0.47,0.41L9.25,5.35C8.66,5.59 8.12,5.92 7.63,6.29L5.24,5.33c-0.22,-0.08 -0.47,0 -0.59,0.22L2.74,8.87C2.62,9.08 2.66,9.34 2.86,9.48l2.03,1.58C4.84,11.36 4.8,11.69 4.8,12s0.02,0.64 0.07,0.94l-2.03,1.58c-0.18,0.14 -0.23,0.41 -0.12,0.61l1.92,3.32c0.12,0.22 0.37,0.29 0.59,0.22l2.39,-0.96c0.5,0.38 1.03,0.7 1.62,0.94l0.36,2.54c0.05,0.24 0.24,0.41 0.48,0.41h3.84c0.24,0 0.44,-0.17 0.47,-0.41l0.36,-2.54c0.59,-0.24 1.13,-0.56 1.62,-0.94l2.39,0.96c0.22,0.08 0.47,0 0.59,-0.22l1.92,-3.32c0.12,-0.22 0.07,-0.47 -0.12,-0.61L19.14,12.94zM12,15.6c-1.98,0 -3.6,-1.62 -3.6,-3.6s1.62,-3.6 3.6,-3.6 3.6,1.62 3.6,3.6S13.98,15.6 12,15.6z"/>
          </svg>
        </button>
      </header>

      <div class="preview-card">
        <img id="previewImg" class="hidden" alt="آخر صورة مستلمة" />
        <div id="emptyState" class="empty-state">اضغط الزر بالأسفل<br />لتوصلك الصور من تايم مارك فوراً</div>
        <span id="savedBadge" class="badge-saved hidden">جاهزة ✓</span>
      </div>

      <div id="actionsRow" class="actions-row hidden">
        <a id="downloadBtn" class="btn-secondary" download="timemark.jpg">تحميل الصورة</a>
        <label class="auto-toggle">
          <input id="autoDownloadChk" type="checkbox" />
          <span>تحميل تلقائي</span>
        </label>
      </div>

      <div id="historyStrip" class="history-strip hidden"></div>

      <!-- Synced settings card (count, interval, camera facing) -->
      <div class="controls-card">
        <div class="steppers-row">
          <div class="stepper">
            <button id="countMinus" class="step-btn" type="button" aria-label="تقليل العدد">−</button>
            <div class="step-info">
              <span class="step-label">عدد الصور</span>
              <span id="countVal" class="step-val">1</span>
            </div>
            <button id="countPlus" class="step-btn plus" type="button" aria-label="زيادة العدد">+</button>
          </div>
          <div class="stepper">
            <button id="intervalMinus" class="step-btn" type="button" aria-label="تقليل الفاصل">−</button>
            <div class="step-info">
              <span class="step-label">كل كم ثانية</span>
              <span id="intervalVal" class="step-val">5 ث</span>
            </div>
            <button id="intervalPlus" class="step-btn plus" type="button" aria-label="زيادة الفاصل">+</button>
          </div>
        </div>
        <div class="cam-row">
          <button id="camBackBtn" class="cam-btn" type="button">كاميرا خلفية</button>
          <button id="camFrontBtn" class="cam-btn" type="button">كاميرا أمامية</button>
          <button id="camSwitchBtn" class="cam-btn switch" type="button">تبديل الآن</button>
        </div>
      </div>

      <div class="status-row">
        <span id="statusSpinner" class="spinner hidden"></span>
        <span id="statusText">جاهز</span>
      </div>

      <div class="capture-row">
        <button id="captureBtn" class="btn-primary btn-capture" type="button">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
            <path d="M9 2L7.17 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2h-3.17L15 2H9zm3 15c-2.76 0-5-2.24-5-5s2.24-5 5-5 5 2.24 5 5-2.24 5-5 5z"/>
            <circle cx="12" cy="12" r="3"/>
          </svg>
          <span id="captureBtnLabel">التقط صورة وإرسالها</span>
        </button>
        <button id="stopBtn" class="btn-stop hidden" type="button">إيقاف</button>
      </div>
    </section>
  </div>

  <!-- Fullscreen viewer -->
  <div id="lightbox" class="lightbox hidden">
    <img id="lightboxImg" alt="معاينة الصورة" />
    <div class="lightbox-bar">
      <a id="lightboxDownload" class="btn-secondary" download="timemark.jpg">تحميل الصورة</a>
      <button id="lightboxClose" class="btn-secondary" type="button">إغلاق</button>
    </div>
  </div>

  <script>
    (() => {
      const STORAGE_PW_KEY = "tmr_password";
      const STORAGE_AUTODL_KEY = "tmr_autodl";
      const STORAGE_COUNT_KEY = "tmr_count";
      const STORAGE_INTERVAL_KEY = "tmr_interval";
      const STORAGE_FACING_KEY = "tmr_facing";
      const STORAGE_COMPRESS_KEY = "tmr_compress";
      const HEARTBEAT_MS = 20000;
      const ZOMBIE_MS = 70000;
      const DB_NAME = "timemark_remote_web";
      const DB_STORE = "photos";
      const MAX_HISTORY = 16;

      const $ = (id) => document.getElementById(id);
      const setupScreen = $("setupScreen");
      const mainScreen = $("mainScreen");
      const passwordInput = $("passwordInput");
      const compressChk = $("compressChk");
      const setupErr = $("setupErr");
      const saveSetupBtn = $("saveSetupBtn");
      const connDot = $("connDot");
      const connText = $("connText");
      const settingsBtn = $("settingsBtn");
      const previewImg = $("previewImg");
      const emptyState = $("emptyState");
      const savedBadge = $("savedBadge");
      const actionsRow = $("actionsRow");
      const downloadBtn = $("downloadBtn");
      const autoDownloadChk = $("autoDownloadChk");
      const historyStrip = $("historyStrip");
      const countMinus = $("countMinus");
      const countPlus = $("countPlus");
      const countVal = $("countVal");
      const intervalMinus = $("intervalMinus");
      const intervalPlus = $("intervalPlus");
      const intervalVal = $("intervalVal");
      const camBackBtn = $("camBackBtn");
      const camFrontBtn = $("camFrontBtn");
      const camSwitchBtn = $("camSwitchBtn");
      const statusSpinner = $("statusSpinner");
      const statusText = $("statusText");
      const captureBtn = $("captureBtn");
      const captureBtnLabel = $("captureBtnLabel");
      const stopBtn = $("stopBtn");
      const lightbox = $("lightbox");
      const lightboxImg = $("lightboxImg");
      const lightboxDownload = $("lightboxDownload");
      const lightboxClose = $("lightboxClose");

      let password = "";
      let roomId = "";
      let aesKey = null;
      let ws = null;
      let socketConnected = false;
      let homeOnline = false;
      let busy = false;
      let activeRequestId = "";
      let lastRxMs = 0;
      let heartbeatTimer = null;
      let reconnectTimer = null;
      let reconnectAttempt = 0;
      let captureTimer = null;
      let stopped = false;

      let burstCount = Math.max(1, Math.min(20, parseInt(localStorage.getItem(STORAGE_COUNT_KEY) || "1", 10) || 1));
      let burstIntervalSec = Math.max(1, Math.min(120, parseInt(localStorage.getItem(STORAGE_INTERVAL_KEY) || "5", 10) || 5));
      let selectedFacing = localStorage.getItem(STORAGE_FACING_KEY) || "keep";
      let fastCompress = localStorage.getItem(STORAGE_COMPRESS_KEY) !== "0"; // default ON

      let currentBlobUrl = null;
      let currentFileName = "timemark.jpg";
      let historyItems = [];

      const textEnc = new TextEncoder();
      const textDec = new TextDecoder();

      function renderControls() {
        countVal.textContent = String(burstCount);
        intervalVal.textContent = burstIntervalSec + " ث";
        if (burstCount === 1) captureBtnLabel.textContent = "التقط صورة وإرسالها";
        else if (burstCount === 2) captureBtnLabel.textContent = "التقط صورتين وإرسالها";
        else if (burstCount <= 10) captureBtnLabel.textContent = "التقط " + burstCount + " صور وإرسالها";
        else captureBtnLabel.textContent = "التقط " + burstCount + " صورة وإرسالها";

        camBackBtn.classList.toggle("active", selectedFacing === "back");
        camFrontBtn.classList.toggle("active", selectedFacing === "front");
      }

      function bufToHex(buf) {
        return Array.from(new Uint8Array(buf)).map((b) => b.toString(16).padStart(2, "0")).join("");
      }

      function bytesToBase64(bytes) {
        let bin = "";
        const chunk = 0x8000;
        for (let i = 0; i < bytes.length; i += chunk) {
          bin += String.fromCharCode.apply(null, bytes.subarray(i, i + chunk));
        }
        return btoa(bin);
      }

      function base64ToBytes(b64) {
        const bin = atob(b64);
        const out = new Uint8Array(bin.length);
        for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
        return out;
      }

      async function sha256(str) {
        return new Uint8Array(await crypto.subtle.digest("SHA-256", textEnc.encode(str)));
      }

      async function initCrypto(pw) {
        const roomBytes = await sha256("room:" + pw.trim());
        const keyBytes = await sha256("key:" + pw.trim());
        roomId = bufToHex(roomBytes);
        aesKey = await crypto.subtle.importKey("raw", keyBytes, { name: "AES-GCM" }, false, ["encrypt", "decrypt"]);
      }

      async function encryptJson(obj) {
        const iv = crypto.getRandomValues(new Uint8Array(12));
        const ct = new Uint8Array(await crypto.subtle.encrypt(
          { name: "AES-GCM", iv, tagLength: 128 },
          aesKey,
          textEnc.encode(JSON.stringify(obj))
        ));
        const out = new Uint8Array(iv.length + ct.length);
        out.set(iv, 0);
        out.set(ct, iv.length);
        return JSON.stringify({ type: "enc", payload: bytesToBase64(out) });
      }

      async function decryptTextFromBase64(b64) {
        try {
          const payload = base64ToBytes(b64);
          if (payload.length <= 28) return null;
          const pt = await crypto.subtle.decrypt(
            { name: "AES-GCM", iv: payload.subarray(0, 12), tagLength: 128 },
            aesKey,
            payload.subarray(12)
          );
          return textDec.decode(pt);
        } catch (_) {
          return null;
        }
      }

      async function decryptPhotoFrame(arrayBuf) {
        try {
          const payload = new Uint8Array(arrayBuf);
          if (payload.length <= 28) return null;
          const ptBuf = await crypto.subtle.decrypt(
            { name: "AES-GCM", iv: payload.subarray(0, 12), tagLength: 128 },
            aesKey,
            payload.subarray(12)
          );
          const pt = new Uint8Array(ptBuf);
          if (pt.length < 8) return null;
          const view = new DataView(pt.buffer, pt.byteOffset, pt.byteLength);
          const metaLen = view.getUint32(0, false);
          if (metaLen <= 0 || metaLen > 16384 || 4 + metaLen >= pt.length) return null;
          const meta = JSON.parse(textDec.decode(pt.subarray(4, 4 + metaLen)));
          return {
            requestId: meta.id || "",
            timestamp: meta.ts || Date.now(),
            fileName: meta.name || ("timemark_" + Date.now() + ".jpg"),
            index: meta.index || 1,
            total: meta.total || 1,
            jpegBytes: pt.slice(4 + metaLen)
          };
        } catch (_) {
          return null;
        }
      }

      function newReqId() {
        return (crypto.randomUUID && crypto.randomUUID()) || ("web-" + Date.now() + "-" + Math.random().toString(16).slice(2));
      }

      function openDb() {
        return new Promise((resolve) => {
          if (!window.indexedDB) return resolve(null);
          try {
            const req = indexedDB.open(DB_NAME, 1);
            req.onupgradeneeded = () => {
              const db = req.result;
              if (!db.objectStoreNames.contains(DB_STORE)) db.createObjectStore(DB_STORE, { keyPath: "id" });
            };
            req.onsuccess = () => resolve(req.result);
            req.onerror = () => resolve(null);
          } catch (_) { resolve(null); }
        });
      }

      async function savePhotoToDb(record) {
        const db = await openDb();
        if (!db) return;
        try {
          const tx = db.transaction(DB_STORE, "readwrite");
          const store = tx.objectStore(DB_STORE);
          store.put(record);
          const allReq = store.getAll();
          allReq.onsuccess = () => {
            const all = (allReq.result || []).sort((a, b) => b.ts - a.ts);
            if (all.length > MAX_HISTORY) {
              for (const old of all.slice(MAX_HISTORY)) store.delete(old.id);
            }
          };
        } catch (_) {}
      }

      async function loadPhotosFromDb() {
        const db = await openDb();
        if (!db) return [];
        return new Promise((resolve) => {
          try {
            const tx = db.transaction(DB_STORE, "readonly");
            const req = tx.objectStore(DB_STORE).getAll();
            req.onsuccess = () => resolve((req.result || []).sort((a, b) => b.ts - a.ts).slice(0, MAX_HISTORY));
            req.onerror = () => resolve([]);
          } catch (_) { resolve([]); }
        });
      }

      function setStatus(text, tone = "", showSpinner = false) {
        statusText.textContent = text;
        statusText.className = tone ? tone + "-text" : "";
        statusSpinner.classList.toggle("hidden", !showSpinner);
      }

      function setBusy(isBusy, showStop = false) {
        busy = isBusy;
        captureBtn.disabled = isBusy;
        camSwitchBtn.disabled = isBusy;
        statusSpinner.classList.toggle("hidden", !isBusy);
        stopBtn.classList.toggle("hidden", !(isBusy && showStop));
      }

      function resetIdleTimeout() {
        const ms = Math.max(50000, burstIntervalSec * 1000 + 45000);
        if (captureTimer) clearTimeout(captureTimer);
        captureTimer = setTimeout(() => {
          if (busy) {
            setBusy(false);
            setStatus("انتهى الوقت — تأكد أن هاتف البيت متصل بالإنترنت", "warn", false);
          }
        }, ms);
      }

      function updateConnBadge() {
        if (socketConnected && homeOnline) {
          connDot.className = "dot green";
          connText.textContent = "هاتف البيت متصل وجاهز ✓";
        } else if (socketConnected) {
          connDot.className = "dot";
          connText.textContent = "متصل بالسيرفر — هاتف البيت غير متصل";
        } else {
          connDot.className = "dot red";
          connText.textContent = "جاري إعادة الاتصال...";
        }
      }

      function showPhoto(item, isFresh = false) {
        currentBlobUrl = item.url;
        currentFileName = item.name || "timemark.jpg";
        previewImg.src = item.url;
        previewImg.classList.remove("hidden");
        emptyState.classList.add("hidden");
        downloadBtn.href = item.url;
        downloadBtn.download = currentFileName;
        actionsRow.classList.remove("hidden");
        if (isFresh) {
          const kb = Math.round(item.size / 1024);
          savedBadge.textContent = item.total > 1
            ? "صورة " + item.index + "/" + item.total + " ✓ (" + kb + " KB)"
            : "جاهزة ✓ (" + kb + " KB)";
          savedBadge.classList.remove("hidden");
        } else {
          savedBadge.classList.add("hidden");
        }
        renderHistory(item.id);
      }

      function renderHistory(activeId) {
        if (historyItems.length === 0) {
          historyStrip.classList.add("hidden");
          return;
        }
        historyStrip.classList.remove("hidden");
        historyStrip.innerHTML = "";
        for (const item of historyItems) {
          const img = document.createElement("img");
          img.src = item.url;
          img.className = "thumb" + (item.id === activeId ? " active" : "");
          img.alt = item.name;
          img.onclick = () => showPhoto(item, false);
          historyStrip.appendChild(img);
        }
      }

      function triggerDownload(url, name) {
        const a = document.createElement("a");
        a.href = url;
        a.download = name || "timemark.jpg";
        document.body.appendChild(a);
        a.click();
        a.remove();
      }

      function getWsUrl() {
        const proto = location.protocol === "https:" ? "wss:" : "ws:";
        return proto + "//" + location.host + "/ws?room=" + roomId + "&role=work";
      }

      function clearTimers() {
        if (heartbeatTimer) { clearInterval(heartbeatTimer); heartbeatTimer = null; }
        if (reconnectTimer) { clearTimeout(reconnectTimer); reconnectTimer = null; }
      }

      function disconnect() {
        stopped = true;
        clearTimers();
        if (ws) { try { ws.close(1000, "stopped"); } catch (_) {} ws = null; }
        socketConnected = false;
        homeOnline = false;
      }

      function scheduleReconnect() {
        if (stopped) return;
        reconnectAttempt++;
        const delay = reconnectAttempt === 1 ? 1000 : reconnectAttempt === 2 ? 2000 : reconnectAttempt === 3 ? 3000 : reconnectAttempt === 4 ? 5000 : 8000;
        if (reconnectTimer) clearTimeout(reconnectTimer);
        reconnectTimer = setTimeout(connectWs, delay);
      }

      function connectWs() {
        if (stopped || !roomId) return;
        clearTimers();
        if (ws) { try { ws.close(); } catch (_) {} ws = null; }
        updateConnBadge();

        let socket;
        try {
          socket = new WebSocket(getWsUrl());
          socket.binaryType = "arraybuffer";
        } catch (_) {
          scheduleReconnect();
          return;
        }
        ws = socket;

        socket.onopen = () => {
          if (socket !== ws || stopped) { try { socket.close(); } catch (_) {} return; }
          reconnectAttempt = 0;
          socketConnected = true;
          lastRxMs = Date.now();
          try { socket.send(JSON.stringify({ type: "register", room: roomId, role: "work" })); } catch (_) {}
          updateConnBadge();

          heartbeatTimer = setInterval(() => {
            if (stopped || socket !== ws) return;
            if (lastRxMs > 0 && Date.now() - lastRxMs > ZOMBIE_MS) {
              try { socket.close(); } catch (_) {}
              return;
            }
            if (socket.readyState === WebSocket.OPEN) {
              try { socket.send('{"type":"ping"}'); } catch (_) {}
            }
          }, HEARTBEAT_MS);
        };

        socket.onmessage = async (ev) => {
          if (socket !== ws) return;
          lastRxMs = Date.now();

          if (ev.data instanceof ArrayBuffer) {
            const photo = await decryptPhotoFrame(ev.data);
            if (!photo) {
              clearTimeout(captureTimer);
              setBusy(false);
              setStatus("وصلت بيانات لكن تعذّر فك التشفير — تأكد من تطابق كلمة السر", "err", false);
              return;
            }
            handlePhoto(photo);
            return;
          }

          let outer = null;
          try { outer = JSON.parse(ev.data); } catch (_) { return; }
          if (!outer || !outer.type) return;

          if (outer.type === "registered" || outer.type === "presence") {
            const wasOnline = homeOnline;
            homeOnline = !!outer.homeOnline;
            updateConnBadge();
            if (homeOnline && !wasOnline && aesKey) {
              encryptJson({ cmd: "ping_home", id: newReqId(), ts: Date.now() })
                .then((pkt) => { if (socket.readyState === WebSocket.OPEN) socket.send(pkt); })
                .catch(() => {});
            }
            return;
          }
          if (outer.type === "peer_offline") {
            homeOnline = false;
            clearTimeout(captureTimer);
            setBusy(false);
            setStatus("هاتف البيت غير متصل حالياً", "err", false);
            updateConnBadge();
            return;
          }
          if (outer.type === "pong") return;

          if (outer.type === "enc" && outer.payload) {
            const dec = await decryptTextFromBase64(outer.payload);
            if (!dec) return;
            let inner = null;
            try { inner = JSON.parse(dec); } catch (_) { return; }
            if (inner.cmd === "pong_home") {
              const code = Number(inner.code || 0);
              const ver = inner.ver || "قديمة";
              if (code >= 7) {
                connText.textContent = "هاتف البيت متصل وجاهز ✓ (v" + ver + ")";
              } else {
                connText.textContent = "هاتف البيت متصل (نسخة قديمة!)";
                setStatus("⚠️ حدّث تطبيق هاتف البيت إلى v1.0.7 لتفعيل الصور المتعددة وتبديل الكاميرا", "warn", false);
              }
            } else if (inner.cmd === "status") {
              const st = inner.stage || "";
              if (st === "done" || st === "cancelled" || st.startsWith("camera_switched:")) {
                clearTimeout(captureTimer);
                setBusy(false);
                setStatus(inner.msg || "تم ✓", "ok", false);
                if (st === "camera_switched:front") {
                  selectedFacing = "front";
                  localStorage.setItem(STORAGE_FACING_KEY, selectedFacing);
                  renderControls();
                } else if (st === "camera_switched:back") {
                  selectedFacing = "back";
                  localStorage.setItem(STORAGE_FACING_KEY, selectedFacing);
                  renderControls();
                }
              } else {
                if (busy) resetIdleTimeout();
                setStatus(inner.msg || "جاري التنفيذ...", "info", busy);
              }
            } else if (inner.cmd === "error") {
              clearTimeout(captureTimer);
              setBusy(false);
              setStatus(inner.msg || "تعذّر التقاط الصورة", "err", false);
            }
          }
        };

        socket.onclose = () => {
          if (socket !== ws) return;
          socketConnected = false;
          homeOnline = false;
          if (heartbeatTimer) { clearInterval(heartbeatTimer); heartbeatTimer = null; }
          updateConnBadge();
          scheduleReconnect();
        };

        socket.onerror = () => {
          try { socket.close(); } catch (_) {}
        };
      }

      function handlePhoto(photo) {
        const isLast = photo.index >= photo.total;
        if (isLast) {
          clearTimeout(captureTimer);
          setBusy(false);
        } else {
          resetIdleTimeout();
        }

        const blob = new Blob([photo.jpegBytes], { type: "image/jpeg" });
        const url = URL.createObjectURL(blob);
        const item = {
          id: photo.requestId || ("p-" + Date.now() + "-" + photo.index),
          name: photo.fileName,
          ts: photo.timestamp || Date.now(),
          size: photo.jpegBytes.byteLength,
          index: photo.index,
          total: photo.total,
          url
        };

        historyItems.unshift(item);
        if (historyItems.length > MAX_HISTORY) {
          const removed = historyItems.pop();
          try { URL.revokeObjectURL(removed.url); } catch (_) {}
        }

        showPhoto(item, true);
        const kb = Math.round(item.size / 1024);
        if (photo.total > 1 && !isLast) {
          setStatus("تم استلام " + photo.index + " من " + photo.total + " (" + kb + " KB) — انتظار التالية...", "info", true);
        } else if (photo.total > 1) {
          setStatus("تم استلام كل الصور (" + photo.index + "/" + photo.total + ") ✓", "ok", false);
        } else {
          setStatus("تم استلام الصورة بنجاح ✓ (" + kb + " KB)", "ok", false);
        }
        savePhotoToDb({ id: item.id, name: item.name, ts: item.ts, size: item.size, blob });

        if (autoDownloadChk.checked) {
          triggerDownload(url, item.name);
        }
      }

      async function requestCapture() {
        if (busy) return;
        if (!ws || ws.readyState !== WebSocket.OPEN) {
          setStatus("جاري الاتصال... حاول بعد لحظة", "warn", false);
          return;
        }
        try {
          const id = newReqId();
          const pkt = await encryptJson({
            cmd: "capture",
            id,
            count: burstCount,
            intervalSec: burstIntervalSec,
            compress: fastCompress,
            facing: selectedFacing,
            ts: Date.now()
          });
          ws.send(pkt);
          activeRequestId = id;
          setBusy(true, burstCount > 1);
          savedBadge.classList.add("hidden");
          setStatus(
            burstCount === 1
              ? "تم إرسال الأمر لهاتف البيت..."
              : "تم إرسال أمر (" + burstCount + " صور، كل " + burstIntervalSec + " ث)...",
            "info",
            true
          );
          resetIdleTimeout();
        } catch (_) {
          setStatus("تعذّر إرسال الأمر — تحقق من الاتصال", "err", false);
        }
      }

      async function requestSwitchCamera() {
        if (busy) return;
        if (!ws || ws.readyState !== WebSocket.OPEN) {
          setStatus("جاري الاتصال... حاول بعد لحظة", "warn", false);
          return;
        }
        try {
          const pkt = await encryptJson({
            cmd: "switch_camera",
            id: newReqId(),
            facing: "toggle",
            ts: Date.now()
          });
          ws.send(pkt);
          setBusy(true, false);
          setStatus("جاري تبديل الكاميرا على هاتف البيت...", "info", true);
          resetIdleTimeout();
        } catch (_) {
          setStatus("تعذّر إرسال أمر التبديل", "err", false);
        }
      }

      async function requestStop() {
        if (!ws || ws.readyState !== WebSocket.OPEN) return;
        try {
          const pkt = await encryptJson({ cmd: "stop", id: activeRequestId, ts: Date.now() });
          ws.send(pkt);
          setStatus("جاري إيقاف السلسلة...", "warn", true);
        } catch (_) {}
      }

      function openSetup(prefill = "") {
        disconnect();
        mainScreen.classList.add("hidden");
        setupScreen.classList.remove("hidden");
        passwordInput.value = prefill;
        compressChk.checked = fastCompress;
        setupErr.classList.add("hidden");
      }

      async function startMain(pw) {
        password = pw.trim();
        await initCrypto(password);
        setupScreen.classList.add("hidden");
        mainScreen.classList.remove("hidden");
        renderControls();
        stopped = false;
        connectWs();
      }

      countMinus.onclick = () => {
        if (burstCount > 1) {
          burstCount--;
          localStorage.setItem(STORAGE_COUNT_KEY, String(burstCount));
          renderControls();
        }
      };
      countPlus.onclick = () => {
        if (burstCount < 20) {
          burstCount++;
          localStorage.setItem(STORAGE_COUNT_KEY, String(burstCount));
          renderControls();
        }
      };
      intervalMinus.onclick = () => {
        const step = burstIntervalSec > 15 ? 5 : 1;
        burstIntervalSec = Math.max(1, burstIntervalSec - step);
        localStorage.setItem(STORAGE_INTERVAL_KEY, String(burstIntervalSec));
        renderControls();
      };
      intervalPlus.onclick = () => {
        const step = burstIntervalSec >= 15 ? 5 : 1;
        burstIntervalSec = Math.min(120, burstIntervalSec + step);
        localStorage.setItem(STORAGE_INTERVAL_KEY, String(burstIntervalSec));
        renderControls();
      };
      camBackBtn.onclick = () => {
        selectedFacing = "back";
        localStorage.setItem(STORAGE_FACING_KEY, selectedFacing);
        renderControls();
      };
      camFrontBtn.onclick = () => {
        selectedFacing = "front";
        localStorage.setItem(STORAGE_FACING_KEY, selectedFacing);
        renderControls();
      };
      camSwitchBtn.onclick = requestSwitchCamera;

      saveSetupBtn.onclick = async () => {
        const pw = passwordInput.value.trim();
        if (pw.length < 4) {
          setupErr.textContent = "أدخل نفس كلمة سر هاتف البيت (4 أحرف أو أرقام على الأقل)";
          setupErr.classList.remove("hidden");
          return;
        }
        fastCompress = compressChk.checked;
        localStorage.setItem(STORAGE_PW_KEY, pw);
        localStorage.setItem(STORAGE_COMPRESS_KEY, fastCompress ? "1" : "0");
        await startMain(pw);
      };

      passwordInput.addEventListener("keydown", (e) => {
        if (e.key === "Enter") saveSetupBtn.click();
      });

      settingsBtn.onclick = () => openSetup(password);
      captureBtn.onclick = requestCapture;
      stopBtn.onclick = requestStop;

      autoDownloadChk.checked = localStorage.getItem(STORAGE_AUTODL_KEY) === "1";
      autoDownloadChk.onchange = () => {
        localStorage.setItem(STORAGE_AUTODL_KEY, autoDownloadChk.checked ? "1" : "0");
      };

      previewImg.onclick = () => {
        if (!currentBlobUrl) return;
        lightboxImg.src = currentBlobUrl;
        lightboxDownload.href = currentBlobUrl;
        lightboxDownload.download = currentFileName;
        lightbox.classList.remove("hidden");
      };
      lightboxClose.onclick = () => lightbox.classList.add("hidden");
      lightbox.onclick = (e) => { if (e.target === lightbox) lightbox.classList.add("hidden"); };

      document.addEventListener("visibilitychange", () => {
        if (!document.hidden && !stopped && roomId && (!ws || ws.readyState === WebSocket.CLOSED)) {
          connectWs();
        }
      });

      (async () => {
        if (!window.crypto || !crypto.subtle) {
          setupScreen.classList.remove("hidden");
          setupErr.textContent = "يرجى فتح الموقع عبر رابط https:// لتفعيل التشفير.";
          setupErr.classList.remove("hidden");
          saveSetupBtn.disabled = true;
          return;
        }

        const savedPhotos = await loadPhotosFromDb();
        if (savedPhotos.length > 0) {
          historyItems = savedPhotos.map((rec) => ({
            id: rec.id,
            name: rec.name,
            ts: rec.ts,
            size: rec.size || (rec.blob ? rec.blob.size : 0),
            index: 1,
            total: 1,
            url: URL.createObjectURL(rec.blob)
          }));
          showPhoto(historyItems[0], false);
        }

        const savedPw = localStorage.getItem(STORAGE_PW_KEY) || "";
        if (savedPw.length >= 4) {
          await startMain(savedPw);
        } else {
          openSetup("");
        }
      })();
    })();
  </script>
</body>
</html>`;
