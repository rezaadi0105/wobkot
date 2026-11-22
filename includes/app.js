(function () {
  var langApi = window.WobkotLang || {};
  var langSelect = document.getElementById("lang-select");
  var payloadSelect = document.getElementById("payload-select");
  var timeNode = document.getElementById("system-time");
  var dateNode = document.getElementById("system-date");
  var ratePctNode = document.getElementById("rate-pct");
  var okCountNode = document.getElementById("ok-count");
  var failCountNode = document.getElementById("fail-count");
  var rateBarFillNode = document.getElementById("rate-bar-fill");
  var resetStatsBtn = document.getElementById("reset-stats-btn");
  var consoleNode = document.getElementById("console");

  var STATS_KEY = "wobkot_stats";
  var stats = { success: 0, fail: 0 };
  var PAYLOAD_PATHS = {
    goldhen: "src/ps4/goldhen.bin",
    nexhen: "src/ps4/nexhen.bin"
  };

  function dict() {
    if (typeof langApi.getDict === "function") return langApi.getDict();
    return {
      defaultSuccessMsg: "Exploit succeeded",
      defaultFailMsg: "Exploit failed",
      resetStatsMsg: "Success rate, success, and fail counters reset",
      days: ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
      months: ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"]
    };
  }

  function loadStats() {
    try {
      var saved = JSON.parse(localStorage.getItem(STATS_KEY) || "null");
      if (saved && typeof saved.success === "number" && typeof saved.fail === "number") {
        stats.success = Math.max(0, Math.floor(saved.success));
        stats.fail = Math.max(0, Math.floor(saved.fail));
      }
    } catch (e) {}
  }

  function saveStats() {
    try { localStorage.setItem(STATS_KEY, JSON.stringify(stats)); } catch (e) {}
  }

  function ratePct() {
    var total = stats.success + stats.fail;
    return total ? Number(((stats.success / total) * 100).toFixed(1)) : 0;
  }

  function renderStats() {
    var r = ratePct();
    if (okCountNode) okCountNode.textContent = String(stats.success);
    if (failCountNode) failCountNode.textContent = String(stats.fail);
    if (ratePctNode) ratePctNode.textContent = r.toFixed(1) + "%";
    if (rateBarFillNode) rateBarFillNode.style.width = r + "%";
  }

  function logLine(tag, text) {
    if (!consoleNode) return;
    var d = new Date();
    var pad = function (n) { return String(n).padStart(2, "0"); };
    var stamp = pad(d.getHours()) + ":" + pad(d.getMinutes()) + ":" + pad(d.getSeconds());
    var cur = consoleNode.textContent || "";
    var sep = cur.length > 0 && !cur.endsWith("\n") ? "\n" : "";
    consoleNode.textContent = cur + sep + "[" + stamp + "] " + tag + " " + text + " (" + ratePct().toFixed(1) + "%)";
    consoleNode.scrollTop = consoleNode.scrollHeight;
  }

  function record(type, msg) {
    if (type === "ok") { stats.success += 1; saveStats(); renderStats(); logLine("[SUCCESS]", msg || dict().defaultSuccessMsg); }
    else if (type === "fail") { stats.fail += 1; saveStats(); renderStats(); logLine("[FAILED]", msg || dict().defaultFailMsg); }
    else { stats.success = 0; stats.fail = 0; saveStats(); renderStats(); logLine("[RESET]", msg || dict().resetStatsMsg); }
    return { success: stats.success, fail: stats.fail, rate: ratePct() };
  }

  window.wobkotExploitSuccess = function (m) { return record("ok", m); };
  window.wobkotExploitFail = function (m) { return record("fail", m); };
  window.wobkotResetStats = function (m) { return record("reset", m); };

  if (resetStatsBtn) {
    resetStatsBtn.addEventListener("click", function () { window.wobkotResetStats(); });
  }

  function currentPayload() {
    var v = payloadSelect ? payloadSelect.value : "goldhen";
    return PAYLOAD_PATHS[v] ? v : "goldhen";
  }

  function setPayload(key, persist) {
    var k = PAYLOAD_PATHS[key] ? key : "goldhen";
    if (payloadSelect) payloadSelect.value = k;
    window.wobkotPayload = k;
    window.wobkotPayloadPath = PAYLOAD_PATHS[k];
    if (persist !== false) {
      try { localStorage.setItem("wobkot_payload", k); } catch (e) {}
    }
  }

  window.getSelectedPayloadPath = function () { return PAYLOAD_PATHS[currentPayload()]; };

  if (payloadSelect) {
    payloadSelect.addEventListener("change", function () { setPayload(this.value, true); });
  }

  function tickClock() {
    var now = new Date();
    var pad = function (n) { return String(n).padStart(2, "0"); };
    var activeLang = typeof langApi.getLang === "function" ? langApi.getLang() : "en";
    var d = dict();

    if (timeNode) timeNode.textContent = pad(now.getHours()) + ":" + pad(now.getMinutes()) + ":" + pad(now.getSeconds());
    if (dateNode) {
      if (typeof langApi.formatDate === "function") {
        dateNode.textContent = langApi.formatDate(now, activeLang);
      } else {
        var dayName = d.days[now.getDay()];
        var monthName = d.months[now.getMonth()];
        dateNode.textContent = activeLang === "id"
          ? dayName + ", " + now.getDate() + " " + monthName + " " + now.getFullYear()
          : dayName + ", " + monthName + " " + now.getDate() + ", " + now.getFullYear();
      }
    }
  }

  function applyLang(lang) {
    var activeLang = typeof langApi.setLang === "function" ? langApi.setLang(lang) : "en";
    document.documentElement.setAttribute("lang", activeLang);
    if (langSelect) langSelect.value = activeLang;
    var d = dict();

    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      var k = el.getAttribute("data-i18n");
      if (d[k]) el.textContent = d[k];
    });
    document.querySelectorAll("[data-i18n-html]").forEach(function (el) {
      var k = el.getAttribute("data-i18n-html");
      if (d[k]) el.innerHTML = d[k];
    });
    renderStats();
    tickClock();
  }

  if (langSelect) {
    langSelect.addEventListener("change", function () { applyLang(this.value); });
  }

  loadStats();
  try { setPayload(localStorage.getItem("wobkot_payload") || "goldhen", false); } catch (e) { setPayload("goldhen", false); }

  var savedLang = typeof langApi.getSavedLang === "function" ? langApi.getSavedLang() : null;
  if (savedLang) {
    applyLang(savedLang);
  } else {
    renderStats();
    tickClock();
  }

  window.setInterval(tickClock, 1000);
})();