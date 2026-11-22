const logger = {
  verbose: true, // enable for debug logs

  init() {
    this.console = document.getElementById('console');
  },
  info(msg) {
    this.log('[+]', `${msg}`);
  },
  error(msg) {
    this.log('[-]', `${msg}`);
  },
  debug(msg) {
    if (this.verbose) this.log('[*]', `${msg}`);
  },
  log(prefix, msg) {
    if (!this.console) return;

    this.console.append(`${prefix} ${String(msg).replace(/\n/g, `\n${prefix} `)}\n`);
    this.console.scrollTop = this.console.scrollHeight;
  },
};

window.onerror = function (message, source, line, column, error) {
  let msg = message;

  if (error && error.stack) {
    msg += `\n${error.stack}`;
  } else {
    msg += `\n@${source}:${line}:${column}`;
  }

  logger.error(msg);
  return true;
};

window.onunhandledrejection = function (event) {
  const err = event.reason;

  let msg = err && err.message ? err.message : String(err);

  if (err && err.stack) {
    msg += `\n${err.stack}`;
  }

  logger.error(msg);
  window.wobkotExploitFail('Exploit failed, shutdown your console then try again !!');
  return false;
};

const SESSION_GUARD_KEY = 'wobkot_main_executed_v1';

function hasRunInSession() {
  if (window.__WOBKOT_SKIP_MAIN_JS__ || window.__WOBKOT_MAIN_RAN__) {
    return true;
  }

  try {
    return window.sessionStorage && window.sessionStorage.getItem(SESSION_GUARD_KEY) === '1';
  } catch (_) {
    return false;
  }
}

function markRunInSession() {
  window.__WOBKOT_MAIN_RAN__ = true;

  try {
    if (window.sessionStorage) {
      window.sessionStorage.setItem(SESSION_GUARD_KEY, '1');
    }
  } catch (_) {
  }
}

function load_script(src) {
  return new Promise((resolve, reject) => {
    const script = document.createElement('script');
    script.src = src;
    script.onload = resolve;
    script.onerror = () => {
      reject(new Error(`Failed to load script: ${src}`));
    };
    document.head.appendChild(script);
  });
}

async function load_file(src) {
  const res = await fetch(src);

  if (!res.ok) {
    throw new Error(`HTTP ${res.status}: ${src}`);
  }

  const buf = await res.arrayBuffer();
  return new Uint8Array(buf);
}

async function main() {
  if (hasRunInSession()) {
    logger.debug('main.js skipped: already executed in this browser session.');
    return;
  }

  markRunInSession();

  await load_script('src/misc.js');

  version.init();

  switch (version.console) {
    case 4:
      await load_script('src/ps4/impl.js');
      break;
    case 5:
      await load_script('src/ps5/impl.js');
      break;
    default:
      throw new Error(`Unsupported console ${version.console}`);
  }

  await load_script('src/userland.js');
  await userland_main();

  // Check if system is already jailbroken via setuid(0) ROP call (syscall 0x17 = 23)
  const setuid_fn = new NativeFunction(0x17, "number");
  const setuid_res = setuid_fn.invoke(0);
  logger.info(`Early jailbreak check (setuid 0) returned: ${setuid_res}`);

  if (setuid_res === 0) {
    logger.info("System is ALREADY jailbroken! Skipping kernel exploit chain to prevent Kernel Panic.");
    return;
  }

  await load_script('src/kernel.js');
  await kernel_main();
}

logger.init();
main();
