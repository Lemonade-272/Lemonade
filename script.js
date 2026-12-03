document.addEventListener("DOMContentLoaded", () => {
  // ==========================================
  // DATA FOTO RASI BINTANG (foto1.jpg - foto6.jpg)
  // ==========================================
  const starMemories = [
    {
      image: "assets/foto1.jpg",
      caption: "Bintang #1: Terima kasih sudah selalu jadi alasan senyumku setiap hari 💜"
    },
    {
      image: "assets/foto2.jpg",
      caption: "Bintang #2: Setiap momen bareng kamu selalu jadi kenangan favoritku ✨"
    },
    {
      image: "assets/foto3.jpg",
      caption: "Bintang #3: Semoga di umur yang baru ini semua impian kamu tercapai 🌷"
    },
    {
      image: "assets/foto4.jpg",
      caption: "Bintang #4: Tetaplah kuat menjalani hari 🫶"
    },
    {
      image: "assets/foto5.jpg",
      caption: "Bintang #5: Aku selalu ada di samping kamu, hari ini dan seterusnya 💫"
    },
    {
      image: "assets/foto6.jpg",
      caption: "Bintang #6: Selamat ulang tahun sekali lagi, orang kesayanganku! 🎂💜"
    }
  ];

  // ==========================================
  // DATA 6 FOTO CREDIT SCENE (BERBEDA DARI RASI BINTANG)
  // Taruh file credit1.jpg - credit6.jpg di folder assets/
  // ==========================================
  const creditMemories = [
    {
      role: "",
      image: "assets/credit1.jpg",
      note: ""
    },
    {
      role: "",
      image: "assets/credit2.jpg",
      note: ""
    },
    {
      role: "",
      image: "assets/credit3.jpg",
      note: ""
    },
    {
      role: "",
      image: "assets/credit4.jpg",
      note: ""
    },
    {
      role: "",
      image: "assets/credit5.jpg",
      note: ""
    },
    {
      role: "",
      image: "assets/credit6.jpg",
      note: ""
    }
  ];

  const mainBirthdayLetter = `Happy birthday, my love. ❤️

On this special day, I want to tell you something that perhaps I don't always say enough. You are one of the most important people in my life, and I honestly don't know how to describe how much your presence means to me.

You are someone who changed me in ways I never expected. Because of you, I learned to become a better person, to understand things differently, to be more thoughtful, and to see life from another perspective. You made me realize that sometimes, meeting the right person can change the way we see ourselves and the world around us. And for that, I will always be grateful to have you in my life.

I love how caring you are, how you always pay attention to the little things, and how you show your love in your own ways. I know you have such a big heart, even though sometimes you can be a little stubborn. I know you can get sad easily, and sometimes even the smallest things can bring tears to your eyes. But I hope you never feel that you have to hide those feelings from me. You don't always have to be strong. It's okay to be sensitive, it's okay to cry, and it's okay to have difficult days.

I also admire how independent you are. You have your own strength, your own way of dealing with things, and your own determination to keep moving forward. There are so many things about you that I admire, even the little things you might not notice about yourself.

But on this special day, I also want to take a moment to apologize to you.

I'm sorry for being stubborn sometimes, for letting my ego get in the way, and for not always listening or understanding you the way I should. I'm sorry for the times when my behavior made you upset, when my words or actions made you feel disappointed, and when instead of making you happy, I became the reason behind your sadness or frustration.

I'm sorry that I haven't always been able to give you the happiness you deserve. I know there have been times when I've made you upset, annoyed you, or made you question things that should never have made you feel uncertain. And most importantly, I'm truly sorry for lying to you before. I understand that honesty is one of the most important things in a relationship, and I realize that my lie may have hurt your trust in me. I won't try to justify what I did or make excuses for it. I know saying sorry cannot simply erase what happened, but I want you to know that I genuinely regret it.

I don't want my apologies to become just words that I repeat whenever I make a mistake. I want them to become something you can actually see through my actions. I want to learn to be more honest, more understanding, less stubborn, and more considerate of your feelings. I know I cannot change everything overnight, but I want to keep working on myself because you deserve someone who doesn't just say they love you, but also shows it through their actions.

I also want you to know that you are not just someone I love. You are someone I look forward to building a future with. You have become one of my reasons to keep improving myself, one of the people I want to make proud, and someone I want to share the beautiful parts of life with.

I don't see you as just a part of my present. Somehow, when I think about my future, your presence is always there. You have become one of my destinations, someone I want to walk towards, someone I want to grow with, and someone I hope to share countless memories with.

I hope this new chapter of your life brings you more happiness, more opportunities, and countless reasons to smile. I hope all the dreams you've been keeping in your heart come true. I hope you achieve everything you've been working so hard for, and I hope life gives you the kindness that you have always given to the people around you.

Please don't ever lose the beautiful parts of yourself. Keep being independent, keep being caring, keep being the person with a big heart that I fell in love with. And whenever life gets difficult, I hope you remember that you don't have to figure everything out by yourself.

Thank you for being part of my life. Thank you for loving me, caring about me, being patient with me, and becoming such an important part of my journey. Thank you for changing me into someone who wants to be better, not because I have to, but because I genuinely want to become someone worthy of the future I dream of.

I may not always be perfect, and I know I still have so much to learn. But one thing I want you to know is that my feelings for you are sincere, and I want to keep growing into someone who can love you better.

Happy birthday, my favorite person. I hope your days are filled with happiness, your heart is always surrounded by love, and you never forget how special you are to me.

If life is a long journey, then I hope we get to walk through many more chapters together. I hope someday we can look back at everything we've been through, smile, and realize that all the little moments, challenges, and memories were part of the beautiful story we built together.

Once again, happy birthday, my love. You deserve so much happiness, and I hope I can be one of the reasons behind your smiles.

I love you, and I'm grateful that it's you. ❤️
`;

  // ==========================================
  // INISIALISASI ELEMEN
  // ==========================================
  const envelope = document.getElementById("envelope");
  const stageEnvelope = document.getElementById("stage-envelope");
  const stageCake = document.getElementById("stage-cake");
  const stageSky = document.getElementById("stage-sky");
  const stageCredits = document.getElementById("stage-credits");

  const gimmickModal = document.getElementById("gimmick-modal");
  const btnYes = document.getElementById("btn-yes");
  const btnNo = document.getElementById("btn-no");
  const gimmickQuestion = document.getElementById("gimmick-question");

  const flame = document.getElementById("flame");
  const smoke = document.getElementById("smoke");
  const btnMic = document.getElementById("btn-mic");
  const btnToSky = document.getElementById("btn-to-sky");
  const blowMeterFill = document.getElementById("blow-meter-fill");
  const blowHint = document.getElementById("blow-hint");

  const bgMusic = document.getElementById("bg-music");
  const musicToggle = document.getElementById("music-toggle");
  const musicStatus = document.getElementById("music-status");

  const starNodes = document.querySelectorAll(".star-node");
  const skyInstruction = document.getElementById("sky-instruction");
  const polaroidCard = document.getElementById("polaroid-card");
  const polaroidImg = document.getElementById("polaroid-img");
  const photoLabel = document.getElementById("photo-label");
  const polaroidCaption = document.getElementById("polaroid-caption");
  const starCountEl = document.getElementById("star-count");
  const scrollDownCue = document.getElementById("scroll-down-cue");
  const finalLetter = document.getElementById("final-letter");

  const btnToCredits = document.getElementById("btn-to-credits");
  const creditsTrack = document.getElementById("credits-track");
  const sideHeartsContainer = document.getElementById("side-hearts-container");
  const btnReplayCredits = document.getElementById("btn-replay-credits");
  const btnBackSky = document.getElementById("btn-back-sky");

  let noHoverCount = 0;
  let candleBlown = false;
  let blowProgress = 0;
  let micStream = null;
  let micInitialized = false;
  let letterUnlocked = false;
  let sideHeartsInterval = null;
  const visitedStars = new Set();

  // ==========================================
  // 1. KLIK AMPLOP -> PUTAR LAGU & BUKA GIMMICK
  // ==========================================
  function playFallbackBirthdayMelody() {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const notes = [
      [261.6, 0.25], [261.6, 0.25], [293.7, 0.5], [261.6, 0.5], [349.2, 0.5], [329.6, 0.9],
      [261.6, 0.25], [261.6, 0.25], [293.7, 0.5], [261.6, 0.5], [392.0, 0.5], [349.2, 0.9]
    ];
    let time = ctx.currentTime;
    notes.forEach(([freq, dur]) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(freq, time);
      gain.gain.setValueAtTime(0.14, time);
      gain.gain.exponentialRampToValueAtTime(0.001, time + dur);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(time);
      osc.stop(time + dur);
      time += dur + 0.05;
    });
  }

  function startBirthdayMusic() {
    if (musicToggle) musicToggle.classList.remove("hidden");
    if (bgMusic) {
      bgMusic.play().then(() => {
        if (musicStatus) musicStatus.textContent = "Jeda Lagu";
      }).catch(() => {
        if (musicStatus) musicStatus.textContent = "Putar Lagu";
        playFallbackBirthdayMelody();
      });
    }
  }

  if (envelope) {
    envelope.addEventListener("click", () => {
      const innerEnvelope = envelope.querySelector(".envelope");
      if (innerEnvelope) innerEnvelope.classList.add("open");

      startBirthdayMusic();

      setTimeout(() => {
        if (gimmickModal) gimmickModal.classList.remove("hidden");
      }, 550);
    });
  }

  if (musicToggle && bgMusic && musicStatus) {
    musicToggle.addEventListener("click", () => {
      if (bgMusic.paused) {
        bgMusic.play().then(() => {
          musicStatus.textContent = "Jeda Lagu";
        }).catch(() => {
          playFallbackBirthdayMelody();
        });
      } else {
        bgMusic.pause();
        musicStatus.textContent = "Putar Lagu";
      }
    });
  }

  // ==========================================
  // 2. GIMMICK TOMBOL MENGHINDAR ("NGGAK")
  // ==========================================
  const funnyTexts = [
    "Yakin nggak? 😜",
    "Eits, meleset! 🏃‍♂️",
    "Tombol ini rusak, klik yang ungu aja 💜",
    "Nggak bisa diklik wlee 😝",
    "Udah nyerah aja, klik Sayang Banget!"
  ];

  function dodgeButton() {
    if (!btnNo) return;
    noHoverCount++;
    const randomX = Math.floor(Math.random() * 180) - 90;
    const randomY = Math.floor(Math.random() * 140) - 70;
    btnNo.style.transform = `translate(${randomX}px, ${randomY}px)`;
    if (gimmickQuestion) {
      gimmickQuestion.innerHTML = funnyTexts[noHoverCount % funnyTexts.length];
    }
  }

  if (btnNo) {
    btnNo.addEventListener("mouseover", dodgeButton);
    btnNo.addEventListener("touchstart", (e) => {
      e.preventDefault();
      dodgeButton();
    }, { passive: false });
  }

  if (btnYes) {
    btnYes.addEventListener("click", () => {
      if (gimmickModal) gimmickModal.classList.add("hidden");
      if (stageEnvelope) stageEnvelope.classList.add("hidden");
      if (stageCake) stageCake.classList.remove("hidden");
      activateMicrophone();
    });
  }

  // ==========================================
  // 3. TIUP LILIN HANYA VIA MIKROFON
  // ==========================================
  function updateBlowMeter(delta) {
    if (candleBlown) return;
    blowProgress = Math.min(100, Math.max(0, blowProgress + delta));
    if (blowMeterFill) blowMeterFill.style.width = `${blowProgress}%`;

    if (flame) {
      if (delta > 0) {
        flame.classList.add("blowing");
      } else {
        flame.classList.remove("blowing");
      }
    }

    if (blowProgress >= 100) {
      extinguishCandle();
    }
  }

  function extinguishCandle() {
    if (candleBlown) return;
    candleBlown = true;

    if (micStream) {
      micStream.getTracks().forEach((track) => track.stop());
    }

    if (flame) flame.classList.add("out");
    if (smoke) smoke.classList.add("rise");
    if (btnMic) btnMic.classList.add("hidden");
    if (blowHint) blowHint.textContent = "Yeay! Lilinnya berhasil ditiup 🎉";
    if (btnToSky) btnToSky.classList.remove("hidden");
    launchConfetti();
  }

  async function activateMicrophone() {
    if (micInitialized || candleBlown) return;
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      if (blowHint) blowHint.textContent = "Browser kamu tidak mendukung akses mikrofon.";
      return;
    }

    try {
      micStream = await navigator.mediaDevices.getUserMedia({ audio: true });
      micInitialized = true;

      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      const audioCtx = new AudioCtx();
      const source = audioCtx.createMediaStreamSource(micStream);
      const analyser = audioCtx.createAnalyser();
      analyser.fftSize = 256;
      source.connect(analyser);

      const timeData = new Uint8Array(analyser.fftSize);

      if (btnMic) {
        btnMic.textContent = "Mic Aktif 🎙️ Tiup Sekarang!";
        btnMic.disabled = true;
      }
      if (blowHint) blowHint.textContent = "Tiup ke arah mikrofon HP / laptop kamu sekarang! 🌬️";

      function listenBlow() {
        if (candleBlown) return;
        analyser.getByteTimeDomainData(timeData);

        let sumSquares = 0;
        for (let i = 0; i < timeData.length; i++) {
          const normalized = (timeData[i] - 128) / 128;
          sumSquares += normalized * normalized;
        }
        const rms = Math.sqrt(sumSquares / timeData.length);

        if (rms > 0.075) {
          updateBlowMeter(3.5);
        } else {
          updateBlowMeter(-0.4);
        }

        requestAnimationFrame(listenBlow);
      }

      listenBlow();
    } catch (err) {
      if (blowHint) blowHint.textContent = "Izinkan akses mikrofon di browser lalu klik tombol di bawah ya!";
    }
  }

  if (btnMic) {
    btnMic.addEventListener("click", activateMicrophone);
  }

  // Pindah ke Tahap 3 (Langit Malam)
  if (btnToSky) {
    btnToSky.addEventListener("click", () => {
      if (stageCake) stageCake.classList.add("hidden");
      document.body.classList.add("night-mode");
      if (stageSky) stageSky.classList.remove("hidden");
    });
  }

  // ==========================================
  // 4. INTERAKSI 6 BINTANG -> POLAROID -> UNLOCK SURAT
  // ==========================================
  starNodes.forEach((star) => {
    star.addEventListener("click", () => {
      const idx = Number(star.dataset.index);
      const data = starMemories[idx];
      if (!data) return;

      star.classList.add("visited");
      visitedStars.add(idx);
      if (starCountEl) starCountEl.textContent = visitedStars.size;

      const line = document.getElementById(`line-${idx + 1}`);
      if (line) line.classList.add("lit");

      if (polaroidCard) polaroidCard.classList.remove("hidden");
      if (polaroidImg) {
        polaroidImg.style.display = "block";
        if (polaroidImg.nextElementSibling) {
          polaroidImg.nextElementSibling.style.display = "none";
        }
        polaroidImg.src = data.image;
      }
      if (photoLabel) photoLabel.textContent = idx + 1;
      if (polaroidCaption) polaroidCaption.textContent = data.caption;

      if (visitedStars.size === 6 && !letterUnlocked) {
        letterUnlocked = true;
        launchConfetti();

        if (skyInstruction) {
          skyInstruction.innerHTML = "Keenam bintang sudah terhubung menjadi hati! 💜";
        }
        if (scrollDownCue) scrollDownCue.classList.remove("hidden");
        if (finalLetter) {
          finalLetter.classList.remove("hidden");
          typeWriter(mainBirthdayLetter, "typewriter-text", 26);
        }
      }
    });
  });

  function typeWriter(text, elementId, speed) {
    const el = document.getElementById(elementId);
    if (!el) return;
    el.textContent = "";
    let i = 0;
    function type() {
      if (i < text.length) {
        el.textContent += text.charAt(i);
        i++;
        setTimeout(type, speed);
      }
    }
    type();
  }

  // ==========================================
  // 5. CREDIT SCENE 6 FOTO LOOPING + POPUP HATI SAMPING
  // ==========================================
  function createCreditSetFragment() {
    const fragment = document.createDocumentFragment();

    creditMemories.forEach((item, index) => {
      const card = document.createElement("div");
      card.className = "credit-card";
      card.innerHTML = `
        <div class="credit-role">${item.role}</div>
        <div class="credit-photo-box">
          <img src="${item.image}" alt="${item.role}" onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';" />
          <div class="fallback-box">
            <span>🎞️ Wadah Credit <strong>${index + 1}</strong></span>
            <small>Taruh credit${index + 1}.jpg di assets/</small>
          </div>
        </div>
        <p class="credit-note">${item.note}</p>
      `;
      fragment.appendChild(card);
    });

    const endBanner = document.createElement("div");
    endBanner.className = "credit-ending-banner";
    endBanner.innerHTML = `
      <h3>Happy Birthday Once Again! 🎂💜</h3>
      <p>Made with love, just for you ✨</p>
    `;
    fragment.appendChild(endBanner);

    return fragment;
  }

  function renderCredits() {
    if (!creditsTrack) return;
    creditsTrack.innerHTML = "";
    // Duplikasi 2 set identik agar animasi looping berjalan mulus terus-menerus
    creditsTrack.appendChild(createCreditSetFragment());
    creditsTrack.appendChild(createCreditSetFragment());
  }

  function restartCreditAnimation() {
    if (!creditsTrack) return;
    creditsTrack.style.animation = "none";
    void creditsTrack.offsetWidth;
    creditsTrack.style.animation = "creditRoll 38s linear infinite";
  }

  function spawnSideHeart() {
    if (!sideHeartsContainer) return;
    const hearts = ["💜", "💖", "💗", "💕", "🩷"];
    const heart = document.createElement("span");
    heart.className = "side-popup-heart";
    heart.textContent = hearts[Math.floor(Math.random() * hearts.length)];

    // Muncul hanya di tepi kiri (2% - 9%) atau tepi kanan (2% - 9%), tidak masuk ke tengah
    const isLeft = Math.random() < 0.5;
    const edgeOffset = (Math.random() * 7 + 2).toFixed(1);
    if (isLeft) {
      heart.style.left = `${edgeOffset}%`;
    } else {
      heart.style.right = `${edgeOffset}%`;
    }

    heart.style.bottom = `${Math.floor(Math.random() * 45) + 8}%`;
    heart.style.fontSize = `${(Math.random() * 0.5 + 1.1).toFixed(2)}rem`;
    heart.style.setProperty("--dur", `${(Math.random() * 1.2 + 2.6).toFixed(1)}s`);

    sideHeartsContainer.appendChild(heart);
    setTimeout(() => {
      heart.remove();
    }, 3900);
  }

  function startSideHearts() {
    stopSideHearts();
    spawnSideHeart();
    sideHeartsInterval = setInterval(spawnSideHeart, 550);
  }

  function stopSideHearts() {
    if (sideHeartsInterval) {
      clearInterval(sideHeartsInterval);
      sideHeartsInterval = null;
    }
    if (sideHeartsContainer) {
      sideHeartsContainer.innerHTML = "";
    }
  }

  if (btnToCredits) {
    btnToCredits.addEventListener("click", () => {
      renderCredits();
      if (stageSky) stageSky.classList.add("hidden");
      if (stageCredits) stageCredits.classList.remove("hidden");
      restartCreditAnimation();
      startSideHearts();
      launchConfetti();
    });
  }

  if (btnReplayCredits) {
    btnReplayCredits.addEventListener("click", () => {
      restartCreditAnimation();
    });
  }

  if (btnBackSky) {
    btnBackSky.addEventListener("click", () => {
      stopSideHearts();
      if (stageCredits) stageCredits.classList.add("hidden");
      if (stageSky) stageSky.classList.remove("hidden");
      window.scrollTo({ top: document.body.scrollHeight, behavior: "smooth" });
    });
  }

  // ==========================================
  // 6. EFEK KONFETI CANVAS
  // ==========================================
  const canvas = document.getElementById("confetti-canvas");
  const ctx = canvas ? canvas.getContext("2d") : null;
  let confettiPieces = [];

  function resizeCanvas() {
    if (!canvas) return;
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }
  window.addEventListener("resize", resizeCanvas);
  resizeCanvas();

  function launchConfetti() {
    if (!canvas || !ctx) return;
    const colors = ["#c084fc", "#e879f9", "#fde047", "#ffffff", "#a855f7"];
    for (let i = 0; i < 90; i++) {
      confettiPieces.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height - canvas.height,
        size: Math.random() * 8 + 4,
        color: colors[Math.floor(Math.random() * colors.length)],
        speedY: Math.random() * 3 + 2,
        speedX: Math.random() * 2 - 1,
        rotation: Math.random() * 360
      });
    }
    animateConfetti();
  }

  function animateConfetti() {
    if (!canvas || !ctx) return;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    confettiPieces.forEach((p, index) => {
      p.y += p.speedY;
      p.x += p.speedX;
      p.rotation += 4;

      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate((p.rotation * Math.PI) / 180);
      ctx.fillStyle = p.color;
      ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.6);
      ctx.restore();

      if (p.y > canvas.height) {
        confettiPieces.splice(index, 1);
      }
    });

    if (confettiPieces.length > 0) {
      requestAnimationFrame(animateConfetti);
    }
  }
});