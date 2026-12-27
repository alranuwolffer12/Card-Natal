document.addEventListener("DOMContentLoaded", () => {
  const envelope = document.getElementById("envelope");
  const waxSeal = document.getElementById("wax-seal");
  const slider = document.getElementById("open-slider");
  const btnRefold = document.getElementById("btn-refold");
  const canvas = document.getElementById("snow");

  let opened = false;

  function openCard() {
    if (opened) return;
    opened = true;

    if (envelope) envelope.classList.add("opening");

    window.setTimeout(() => {
      document.body.classList.add("opened");
    }, 650);
  }

  function refoldCard() {
    opened = false;
    document.body.classList.remove("opened");

    if (envelope) envelope.classList.remove("opening");
    if (slider) slider.value = 0;

    if (waxSeal) {
      waxSeal.style.opacity = "1";
      waxSeal.style.transform = "translate(-50%, -50%)";
    }
  }

  if (waxSeal) waxSeal.addEventListener("click", openCard);
  if (envelope) envelope.addEventListener("click", openCard);

  if (slider) {
    slider.addEventListener("input", (e) => {
      const val = Number(e.target.value);

      if (waxSeal) {
        waxSeal.style.opacity = String(Math.max(0, 1 - val / 85));
        waxSeal.style.transform = `translate(-50%, -50%) scale(${1 + val / 220})`;
      }

      if (val >= 82) {
        openCard();
      }
    });
  }

  if (btnRefold) {
    btnRefold.addEventListener("click", refoldCard);
  }

  // Efek emoji Natal jatuh setelah surat terbuka
  if (!canvas) return;

  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  let width = (canvas.width = window.innerWidth);
  let height = (canvas.height = window.innerHeight);

  window.addEventListener("resize", () => {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  });

  const emojis = ["❄️", "✨", "🎄", "🎁", "⭐", "🔔"];
  const fallingItems = Array.from({ length: 28 }, () => ({
    emoji: emojis[Math.floor(Math.random() * emojis.length)],
    x: Math.random() * width,
    y: Math.random() * -height,
    size: Math.random() * 14 + 16,
    speed: Math.random() * 1.1 + 0.6,
    drift: Math.random() * Math.PI * 2,
    spin: (Math.random() - 0.5) * 0.02,
    angle: Math.random() * Math.PI * 2,
  }));

  function drawFallingEmojis() {
    ctx.clearRect(0, 0, width, height);

    if (opened) {
      for (const item of fallingItems) {
        ctx.save();
        ctx.translate(item.x, item.y);
        ctx.rotate(item.angle);
        ctx.font = `${item.size}px sans-serif`;
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.globalAlpha = 0.85;
        ctx.fillText(item.emoji, 0, 0);
        ctx.restore();

        item.y += item.speed;
        item.drift += 0.015;
        item.x += Math.sin(item.drift) * 0.5;
        item.angle += item.spin;

        if (item.y > height + 30) {
          item.y = -30;
          item.x = Math.random() * width;
          item.emoji = emojis[Math.floor(Math.random() * emojis.length)];
        }
      }
    }

    window.requestAnimationFrame(drawFallingEmojis);
  }

  drawFallingEmojis();
});