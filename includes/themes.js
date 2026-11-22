(function () {
  var THEME_KEY = "wobkot_theme";
  var themeSelect = document.getElementById("theme-select");
  var metaThemeColor = document.querySelector('meta[name="theme-color"]');

  // Compact palette table: [id, name, bg, glow1, glow2, panel, panel2, line, muted, text, textSoft, accent, termBg, termHead, termText]
  var PALETTES = [
    ["1", "Default", "#080d18", "rgba(49,108,190,.22)", "rgba(34,211,196,.12)", "rgba(17,26,43,.82)", "rgba(12,20,35,.62)", "rgba(148,163,184,.15)", "#8290a8", "#e8eef9", "#93a1b8", "#42e8e0", "rgba(8,13,24,.92)", "rgba(20,31,50,.72)", "#c6d2e4"],
    ["2", "Linear Indigo", "#090a10", "rgba(99,102,241,.19)", "rgba(129,140,248,.10)", "rgba(17,19,32,.86)", "rgba(12,14,24,.70)", "rgba(99,102,241,.15)", "#8890ab", "#f1f3fa", "#b7bed6", "#6366f1", "rgba(7,8,14,.95)", "rgba(22,25,42,.80)", "#d1d6ea"],
    ["3", "Catppuccin Mauve", "#11111b", "rgba(203,166,247,.17)", "rgba(137,180,250,.11)", "rgba(30,30,46,.86)", "rgba(24,24,37,.72)", "rgba(203,166,247,.15)", "#9399b2", "#cdd6f4", "#bac2de", "#cba6f7", "rgba(15,15,24,.95)", "rgba(36,36,54,.82)", "#cdd6f4"],
    ["4", "Tokyo Night Blue", "#16161e", "rgba(122,162,247,.18)", "rgba(187,154,247,.11)", "rgba(26,27,38,.86)", "rgba(22,22,30,.72)", "rgba(122,162,247,.15)", "#787c99", "#c0caf5", "#a9b1d6", "#7aa2f7", "rgba(19,20,28,.95)", "rgba(31,35,53,.82)", "#c0caf5"],
    ["5", "Nord Frost", "#2e3440", "rgba(136,192,208,.18)", "rgba(129,161,193,.12)", "rgba(59,66,82,.86)", "rgba(46,52,64,.72)", "rgba(136,192,208,.15)", "#8d99ae", "#eceff4", "#d8dee9", "#88c0d0", "rgba(36,41,51,.95)", "rgba(67,76,94,.82)", "#e5e9f0"],
    ["6", "Tailwind Emerald", "#07100c", "rgba(52,211,153,.17)", "rgba(20,184,166,.10)", "rgba(13,27,21,.86)", "rgba(9,19,15,.70)", "rgba(52,211,153,.15)", "#7d968b", "#ecfdf5", "#b4d3c5", "#34d399", "rgba(6,13,10,.95)", "rgba(17,35,27,.80)", "#c9e3d7"],
    ["7", "Rose Pine", "#191724", "rgba(235,188,186,.16)", "rgba(196,167,231,.11)", "rgba(31,29,46,.86)", "rgba(25,23,36,.72)", "rgba(235,188,186,.15)", "#908caa", "#e0def4", "#c4c0e0", "#ebbcba", "rgba(22,20,32,.95)", "rgba(38,35,58,.82)", "#dcd9f0"],
    ["8", "Dracula Purple", "#181922", "rgba(189,147,249,.18)", "rgba(255,121,198,.10)", "rgba(34,36,48,.86)", "rgba(27,29,39,.72)", "rgba(189,147,249,.15)", "#8b92b2", "#f8f8f2", "#c4c8e0", "#bd93f9", "rgba(20,21,29,.95)", "rgba(40,42,54,.82)", "#e2e4f0"],
    ["9", "Vercel Slate", "#09090b", "rgba(148,163,184,.16)", "rgba(100,116,139,.10)", "rgba(18,18,22,.88)", "rgba(13,13,16,.72)", "rgba(148,163,184,.15)", "#868691", "#f4f4f6", "#b8b8c4", "#94a3b8", "rgba(8,8,10,.96)", "rgba(24,24,29,.82)", "#d4d4de"],
    ["10", "GitHub Primer Blue", "#0d1117", "rgba(88,166,255,.18)", "rgba(63,185,80,.09)", "rgba(22,27,34,.87)", "rgba(16,20,26,.72)", "rgba(88,166,255,.15)", "#8b949e", "#e6edf3", "#b1bac4", "#58a6ff", "rgba(10,13,18,.95)", "rgba(28,33,40,.82)", "#c9d1d9"],
    ["11", "Catppuccin Peach", "#11111b", "rgba(250,179,135,.16)", "rgba(243,139,168,.10)", "rgba(30,30,46,.86)", "rgba(24,24,37,.72)", "rgba(250,179,135,.15)", "#9399b2", "#cdd6f4", "#bac2de", "#fab387", "rgba(15,15,24,.95)", "rgba(36,36,54,.82)", "#cdd6f4"],
    ["12", "Gruvbox Warm", "#1d2021", "rgba(215,153,33,.17)", "rgba(214,93,14,.10)", "rgba(40,40,40,.87)", "rgba(32,32,32,.72)", "rgba(215,153,33,.15)", "#a89984", "#ebdbb2", "#d5c4a1", "#d79921", "rgba(24,26,27,.95)", "rgba(50,48,47,.82)", "#e2d2b0"],
    ["13", "Rose Pine Foam", "#191724", "rgba(156,207,216,.17)", "rgba(49,116,143,.14)", "rgba(31,29,46,.86)", "rgba(25,23,36,.72)", "rgba(156,207,216,.15)", "#908caa", "#e0def4", "#c4c0e0", "#9ccfd8", "rgba(22,20,32,.95)", "rgba(38,35,58,.82)", "#dcd9f0"],
    ["14", "One Dark Pro", "#1e222a", "rgba(97,175,239,.18)", "rgba(198,120,221,.10)", "rgba(33,37,43,.87)", "rgba(27,30,36,.72)", "rgba(97,175,239,.15)", "#8a919e", "#abb2bf", "#c2c8d4", "#61afef", "rgba(24,27,33,.95)", "rgba(40,44,52,.82)", "#c8ceda"],
    ["15", "Everforest Green", "#1e2326", "rgba(167,192,128,.17)", "rgba(127,187,179,.10)", "rgba(39,46,51,.87)", "rgba(32,38,42,.72)", "rgba(167,192,128,.15)", "#859289", "#d3c6aa", "#b8ad96", "#a7c080", "rgba(24,28,31,.95)", "rgba(46,56,60,.82)", "#ccc0a6"],
    ["16", "Stripe Purple", "#090b12", "rgba(139,92,246,.18)", "rgba(99,102,241,.11)", "rgba(17,20,33,.86)", "rgba(12,14,24,.70)", "rgba(139,92,246,.15)", "#878fa8", "#f0f2f8", "#b6bdd4", "#8b5cf6", "rgba(7,9,15,.95)", "rgba(22,26,43,.80)", "#cfd5e8"],
    ["17", "Figma Coral", "#0c0d12", "rgba(224,108,117,.17)", "rgba(209,154,102,.10)", "rgba(22,24,31,.86)", "rgba(15,17,23,.70)", "rgba(224,108,117,.15)", "#8c92a4", "#f2f3f7", "#b9becf", "#e06c75", "rgba(9,10,14,.95)", "rgba(28,31,40,.80)", "#d2d6e4"],
    ["18", "Solarized Dark Teal", "#071418", "rgba(42,161,152,.18)", "rgba(38,139,210,.10)", "rgba(12,30,36,.87)", "rgba(9,22,27,.72)", "rgba(42,161,152,.15)", "#7d989e", "#e6f1f2", "#afc6ca", "#2aa198", "rgba(6,16,20,.95)", "rgba(16,38,45,.82)", "#c7dcdf"],
    ["19", "Warm Amber UI", "#0e0c08", "rgba(229,169,60,.17)", "rgba(217,119,6,.10)", "rgba(25,22,15,.86)", "rgba(18,15,10,.70)", "rgba(229,169,60,.15)", "#998f7a", "#f4f0e6", "#c7c0b0", "#e5a93c", "rgba(10,9,6,.95)", "rgba(32,28,19,.80)", "#dfd9cb"],
    ["20", "Zinc Monolith", "#0a0b0e", "rgba(196,201,212,.16)", "rgba(138,148,166,.10)", "rgba(20,22,27,.87)", "rgba(14,16,20,.72)", "rgba(196,201,212,.15)", "#878f9e", "#f2f4f8", "#bcc2cf", "#c4c9d4", "rgba(8,9,12,.95)", "rgba(26,29,36,.82)", "#d6dce8"]
  ];

  var THEMES = PALETTES.map(function (p) {
    var acc = p[11];
    var isDefault = p[0] === "1";
    return {
      id: p[0],
      name: p[1],
      vars: {
        "--bg": p[2],
        "--bg-glow-1": p[3],
        "--bg-glow-2": p[4],
        "--panel": p[5],
        "--panel-2": p[6],
        "--line": p[7],
        "--muted": p[8],
        "--text": p[9],
        "--text-soft": p[10],
        "--accent": acc,
        "--accent-bg": isDefault ? "rgba(66,232,224,.09)" : "color-mix(in srgb, " + acc + " 11%, transparent)",
        "--accent-border": isDefault ? "rgba(66,232,224,.35)" : "color-mix(in srgb, " + acc + " 34%, transparent)",
        "--accent-glow": isDefault ? "rgba(66,232,224,.12)" : "color-mix(in srgb, " + acc + " 14%, transparent)",
        "--status-dot": "#63e6a5",
        "--success": "#63e6a5",
        "--fail": isDefault ? "#fb7185" : "#f4728e",
        "--term-bg": p[12],
        "--term-head": p[13],
        "--term-body": "linear-gradient(145deg, " + p[6] + ", rgba(6,8,13,.96))",
        "--term-text": p[14]
      }
    };
  });

  var THEME_MAP = {};
  THEMES.forEach(function (t) { THEME_MAP[t.id] = t; });

  if (themeSelect) {
    THEMES.forEach(function (t) {
      var opt = document.createElement("option");
      opt.value = t.id;
      opt.textContent = t.id + ". " + t.name;
      themeSelect.appendChild(opt);
    });
  }

  function applyTheme(themeId, persist) {
    var theme = THEME_MAP[String(themeId)] || THEMES[0];
    var style = document.documentElement.style;
    Object.keys(theme.vars).forEach(function (k) { style.setProperty(k, theme.vars[k]); });
    if (metaThemeColor) metaThemeColor.setAttribute("content", theme.vars["--bg"]);
    if (themeSelect) themeSelect.value = theme.id;
    window.wobkotTheme = Number(theme.id);
    window.wobkotThemeName = theme.name;
    if (persist !== false) {
      try { localStorage.setItem(THEME_KEY, theme.id); } catch (e) {}
    }
  }

  if (themeSelect) {
    themeSelect.addEventListener("change", function () { applyTheme(this.value, true); });
  }

  try {
    applyTheme(localStorage.getItem(THEME_KEY) || "1", false);
  } catch (e) {
    applyTheme("1", false);
  }
})();
