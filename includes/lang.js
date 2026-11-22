(function () {
  var STORAGE_KEY = "wobkot_lang";
  var creditsBase = "Nathan Fargo, ufm42, nhk, Dr.Yenyen, AlAzif, ArabPixel, synacktiv, cow, idlesauce, jordy, ChendoChap, sonic-iso, SISTRo, m0zz, ItsJokerZz";

  var I18N = {
    en: {
      brandSub: "Console utility interface",
      payloadLabel: "Payload",
      themeLabel: "Theme",
      langLabel: "Lang",
      hostStatus: "HOST INTERFACE READY",
      heroTitle: "System <span>Console</span>",
      introText: "Wobkot exploit host interface for supported PS4 firmware. Runtime output and process messages will appear in the console below.",
      metaPlatform: "Platform",
      metaFirmware: "Firmware range",
      metaClock: "System clock",
      metaRate: "Success rate",
      resetBtn: "Reset",
      shortOk: "OK",
      shortFail: "FAIL",
      defaultSuccessMsg: "Exploit succeeded",
      defaultFailMsg: "Exploit failed",
      resetStatsMsg: "Success rate, success, and fail counters reset",
      termTitle: "EXECUTION LOG",
      termTag: "WOBKOT / SYSTEM",
      termFootLeft: "● Console output",
      termFootRight: "Keep this page open while running",
      footerText: "Credits: " + creditsBase,
      days: ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
      months: ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"]
    },
    id: {
      brandSub: "Antarmuka utilitas konsol",
      payloadLabel: "Payload",
      themeLabel: "Tema",
      langLabel: "Bahasa",
      hostStatus: "ANTARMUKA HOST SIAP",
      heroTitle: "Konsol <span>Sistem</span>",
      introText: "Antarmuka host exploit Wobkot untuk firmware PS4 yang didukung. Waktu eksekusi dan pesan proses akan muncul di konsol di bawah ini.",
      metaPlatform: "Platform",
      metaFirmware: "Rentang firmware",
      metaClock: "Jam sistem",
      metaRate: "Tingkat sukses",
      resetBtn: "Atur ulang",
      shortOk: "SUKSES",
      shortFail: "GAGAL",
      defaultSuccessMsg: "Exploit berhasil",
      defaultFailMsg: "Exploit gagal",
      resetStatsMsg: "Tingkat sukses, sukses, dan gagal direset",
      termTitle: "LOG EKSEKUSI",
      termTag: "WOBKOT / SISTEM",
      termFootLeft: "● Keluaran konsol",
      termFootRight: "Biarkan halaman ini tetap terbuka saat berjalan",
      footerText: "Kredit: " + creditsBase,
      days: ["Minggu", "Senin", "Selasa", "Rabu", "Kamis", "Jumat", "Sabtu"],
      months: ["Januari", "Februari", "Maret", "April", "Mei", "Juni", "Juli", "Agustus", "September", "Oktober", "November", "Desember"]
    }
  };

  var currentLang = "en";

  function resolveLang(lang) {
    return I18N[lang] ? lang : "en";
  }

  function getLang() {
    return currentLang;
  }

  function setLang(lang) {
    currentLang = resolveLang(lang);
    try {
      localStorage.setItem(STORAGE_KEY, currentLang);
    } catch (e) {}
    return currentLang;
  }

  function getSavedLang() {
    try {
      return localStorage.getItem(STORAGE_KEY);
    } catch (e) {
      return null;
    }
  }

  function getDict(lang) {
    return I18N[resolveLang(lang || currentLang)];
  }

  function formatDate(dateObj, lang) {
    var active = resolveLang(lang || currentLang);
    var d = I18N[active];
    var dayName = d.days[dateObj.getDay()];
    var monthName = d.months[dateObj.getMonth()];

    if (active === "id") {
      return dayName + ", " + dateObj.getDate() + " " + monthName + " " + dateObj.getFullYear();
    }
    return dayName + ", " + monthName + " " + dateObj.getDate() + ", " + dateObj.getFullYear();
  }

  window.WobkotLang = {
    I18N: I18N,
    getLang: getLang,
    setLang: setLang,
    getSavedLang: getSavedLang,
    getDict: getDict,
    formatDate: formatDate
  };
})();