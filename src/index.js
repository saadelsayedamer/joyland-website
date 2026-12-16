const MAINTENANCE_HTML = `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="theme-color" content="#17152b">
  <title>Joy Land | Back Soon</title>
  <style>
    *{box-sizing:border-box}body{margin:0;min-height:100vh;display:grid;place-items:center;padding:24px;background:radial-gradient(circle at 15% 15%,#42346b 0,transparent 35%),radial-gradient(circle at 85% 80%,#155d76 0,transparent 34%),#17152b;color:#fff;font-family:Arial,sans-serif;text-align:center}
    main{width:min(100%,620px);padding:48px 28px;border:1px solid #ffffff24;border-radius:28px;background:#ffffff0d;box-shadow:0 24px 80px #0005;backdrop-filter:blur(10px)}
    .logo{font-size:clamp(34px,8vw,56px);font-weight:900;letter-spacing:-2px}.star{color:#ffd84d}
    .balloons{font-size:48px;margin:24px 0 12px;letter-spacing:10px}
    h1{font-size:clamp(30px,6vw,46px);margin:12px 0;color:#fff}
    p{font-size:17px;line-height:1.8;color:#e8e5f2;margin:12px auto;max-width:470px}
    .tag{display:inline-block;margin-top:22px;padding:10px 18px;border:1px solid #ffffff40;border-radius:999px;color:#ffe58a;font-size:13px;letter-spacing:1.5px;text-transform:uppercase}
    .arabic{margin-top:30px;padding-top:24px;border-top:1px solid #ffffff24;font-family:Arial,sans-serif}
  </style>
</head>
<body>
  <main>
    <div class="logo">Joy Land<span class="star"> ★</span></div>
    <div class="balloons" aria-hidden="true">🎈 🎡 🎉</div>
    <h1>We’ll Be Back Soon!</h1>
    <p>We’re making some exciting improvements to bring you even more fun. Our website will be back shortly.</p>
    <div class="tag">Under Maintenance</div>
    <div class="arabic" lang="ar" dir="rtl">
      <h1>سنعود قريباً!</h1>
      <p>نعمل حالياً على تطوير موقعنا لنقدم لكم تجربة أكثر متعة. سنعود إليكم قريباً، شكراً لصبركم ❤️</p>
    </div>
  </main>
</body>
</html>`;

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    // Keep the site in maintenance mode, but allow the favicon static asset through.
    if (url.pathname === "/favicon.png") {
      return env.ASSETS.fetch(request);
    }

    return new Response(MAINTENANCE_HTML, {
      status: 503,
      headers: {
        "content-type": "text/html; charset=UTF-8",
        "cache-control": "no-store, no-cache, must-revalidate, max-age=0",
        "retry-after": "3600"
      }
    });
  }
};
