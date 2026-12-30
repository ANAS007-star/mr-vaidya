// MR. VAIDYA — True Hands-Free Voice AI Assistant for Blind & Low-Vision Users
// Fixes:
// 1. ZERO competing getUserMedia() lock alongside SpeechRecognition on Windows!
// 2. Soft WebAudio chime beep: HIGH beep = "Your turn, speak now", LOW beep = "Heard you, thinking!"
// 3. Auto-silence detection (~2.2s pause) submits automatically — blind users don't need to hunt a button!
// 4. Instant barge-in: tapping Listen / Alt+V immediately cuts off MR. VAIDYA's voice.
// 5. Clicking "Allow Mic" immediately grants AND starts listening (never repeats nagging messages).

window.MediVoiceAI = (function () {
  class VoiceAssistant {
    constructor(api) {
      this.api = api;
      this.drawer = document.getElementById("voiceDrawer");
      this.transcriptEl = document.getElementById("voiceTranscript");
      this.statusEl = document.getElementById("voiceStatusText");
      this.orbEl = document.getElementById("voiceOrb");
      this.micBtn = document.getElementById("btnVoiceMicToggle");
      this.textInput = document.getElementById("voiceTextInput");
      this.srAnnouncer = document.getElementById("srAnnouncer");

      this.lang = "en-IN";
      this.SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition || null;
      this.recognition = null;
      this.isListening = false;
      this.isSpeaking = false;
      this.micGranted = false;
      this.lastSpoken = "";
      this.autoStage = null;
      this.highContrast = false;
      this.speakTimer = null;
      this.silenceTimer = null;
      this.startTimer = null;
      this.capturedText = "";
      this.turnCommitted = false;
      this.mediaRecorder = null;
      this.audioChunks = [];
      this.recorderStream = null;
      this.isRecordingBlob = false;

      this.bindUI();
      if ("speechSynthesis" in window) {
        window.speechSynthesis.getVoices();
      }
    }

    // Gentle synthesized cue chime (no external audio files needed!)
    playChime(freq = 660, durationMs = 130) {
      try {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (!AudioCtx) return;
        const ctx = new AudioCtx();
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = "sine";
        osc.frequency.value = freq;
        gain.gain.setValueAtTime(0.08, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + durationMs / 1000);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start();
        osc.stop(ctx.currentTime + durationMs / 1000);
        setTimeout(() => { try { ctx.close(); } catch (_) {} }, durationMs + 100);
      } catch (_) {}
    }

    bindUI() {
      document.getElementById("voiceFab").addEventListener("click", () => this.open());
      document.getElementById("btnToggleVoiceTop").addEventListener("click", () => {
        if (this.drawer.hidden) this.open();
        else this.close();
      });
      document.getElementById("btnCloseVoiceDrawer").addEventListener("click", () => this.close());

      document.getElementById("btnStartAutonomousHero").addEventListener("click", () => {
        this.open();
        this.startAutonomousFlow();
      });

      document.getElementById("btnVoiceAutoRun").addEventListener("click", () => this.startAutonomousFlow());

      // Main Listen button: ALWAYS barges in (cuts AI speech!) and listens immediately
      document.getElementById("btnVoiceMicToggle").addEventListener("click", async (e) => {
        e.preventDefault();
        if (this.isListening) {
          this.commitCapturedSpeech();
        } else {
          this.stopSpeaking();
          const ok = await this.ensureMicPermission();
          if (ok) this.startListening();
        }
      });

      // Allow Mic button: once granted, goes straight into listening (no repetitive nag!)
      const permBtn = document.getElementById("btnVoicePerm");
      if (permBtn) {
        permBtn.addEventListener("click", async (e) => {
          e.preventDefault();
          this.stopSpeaking();
          const ok = await this.ensureMicPermission();
          if (ok) this.startListening();
        });
      }

      const doneBtn = document.getElementById("btnVoiceDoneSend");
      if (doneBtn) {
        doneBtn.addEventListener("click", (e) => {
          e.preventDefault();
          this.commitCapturedSpeech();
        });
      }

      const replayBtn = document.getElementById("btnVoiceReplay");
      if (replayBtn) {
        replayBtn.addEventListener("click", (e) => {
          e.preventDefault();
          this.stopListening(false);
          if (this.lastSpoken) this.speak(this.lastSpoken);
          else this.speak("Namaste! Tap Listen Now and tell me your problem after the beep.");
        });
      }

      document.getElementById("btnVoiceStopSpeak").addEventListener("click", (e) => {
        e.preventDefault();
        this.autoStage = null;
        this.stopSpeaking();
        this.stopListening(false);
        this.setStatus("Stopped — tap Listen Now anytime");
      });

      const langBtn = document.getElementById("btnToggleVoiceLang");
      if (langBtn) {
        langBtn.addEventListener("click", () => {
          this.lang = this.lang === "en-IN" ? "hi-IN" : "en-IN";
          langBtn.textContent = this.lang === "en-IN" ? "EN-IN" : "HI-IN";
          this.stopListening(false);
          this.speak(this.lang === "hi-IN" ? "Hindi on. Beep ke baad apni dikkat batayein." : "Indian English on. Speak after the beep.");
        });
      }

      document.getElementById("btnToggleContrast").addEventListener("click", () => {
        this.highContrast = !this.highContrast;
        document.body.classList.toggle("high-contrast", this.highContrast);
        this.speak(this.highContrast ? "High contrast mode on." : "Standard mode on.");
      });

      document.querySelectorAll("#voiceTapCmds [data-vcmd]").forEach((btn) => {
        btn.addEventListener("click", (e) => {
          e.preventDefault();
          this.autoStage = null;
          this.stopListening(false);
          this.stopSpeaking();
          this.handleUserInput(btn.dataset.vcmd);
        });
      });

      document.getElementById("voiceTextForm").addEventListener("submit", (e) => {
        e.preventDefault();
        const val = this.textInput.value.trim();
        if (!val) return;
        this.textInput.value = "";
        this.stopListening(false);
        this.stopSpeaking();
        this.handleUserInput(val);
      });

      // Accessible shortcut Alt+V: opens Voice AI and immediately listens (interrupts AI!)
      document.addEventListener("keydown", (e) => {
        if (e.altKey && (e.key === "v" || e.key === "V")) {
          e.preventDefault();
          this.open();
          this.stopSpeaking();
          this.startListening();
        }
      });
    }

    async ensureMicPermission() {
      if (this.micGranted) return true;
      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
        this.micGranted = true;
        return true;
      }
      try {
        this.setStatus("Requesting mic permission…");
        const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
        // Release immediately BEFORE SpeechRecognition opens (prevents Windows mic lock!)
        stream.getTracks().forEach((tr) => tr.stop());
        this.micGranted = true;
        const permBtn = document.getElementById("btnVoicePerm");
        if (permBtn) {
          permBtn.textContent = "✓ Mic Ready";
          permBtn.classList.add("primary");
        }
        return true;
      } catch (_) {
        this.micGranted = false;
        this.setStatus("Mic blocked — allow in browser bar");
        this.addMsg("ai", "Microphone permission was blocked. Click the lock icon beside the URL and set Microphone to Allow.");
        return false;
      }
    }

    open() {
      this.drawer.hidden = false;
      this.announce("MR. VAIDYA Voice AI opened.");
    }

    close() {
      this.drawer.hidden = true;
      this.autoStage = null;
      this.stopListening(false);
      this.stopSpeaking();
    }

    setStatus(msg) {
      if (this.statusEl) this.statusEl.textContent = msg;
    }

    announce(text) {
      if (!this.srAnnouncer) return;
      this.srAnnouncer.textContent = "";
      setTimeout(() => { this.srAnnouncer.textContent = text; }, 35);
    }

    addMsg(role, text) {
      const div = document.createElement("div");
      div.className = `vmsg ${role}`;
      const safe = String(text).replace(/</g, "&lt;").replace(/>/g, "&gt;");
      div.innerHTML = `<strong>${role === "ai" ? "MR. VAIDYA:" : "You:"}</strong> ${safe}`;
      this.transcriptEl.appendChild(div);
      this.transcriptEl.scrollTop = this.transcriptEl.scrollHeight;
    }

    pickBestVoice() {
      if (!("speechSynthesis" in window)) return null;
      const voices = window.speechSynthesis.getVoices() || [];
      if (this.lang === "hi-IN") {
        return voices.find((v) => v.lang.toLowerCase().includes("hi-in")) || voices.find((v) => v.lang.toLowerCase().startsWith("hi")) || null;
      }
      return voices.find((v) => v.lang.toLowerCase().includes("en-in"))
        || voices.find((v) => v.lang.toLowerCase().startsWith("en-"))
        || null;
    }

    speak(text, onDone) {
      this.lastSpoken = text;
      this.announce(text);
      this.addMsg("ai", text);

      if (!("speechSynthesis" in window)) {
        if (onDone) setTimeout(onDone, 250);
        return;
      }

      if (this.speakTimer) clearTimeout(this.speakTimer);
      try { window.speechSynthesis.cancel(); } catch (_) {}

      this.speakTimer = setTimeout(() => {
        const utter = new SpeechSynthesisUtterance(text);
        utter.lang = this.lang;
        utter.rate = 1.0;
        const chosen = this.pickBestVoice();
        if (chosen) utter.voice = chosen;

        utter.onstart = () => {
          this.isSpeaking = true;
          this.orbEl.classList.add("speaking");
          this.setStatus(this.lang === "hi-IN" ? "MR. VAIDYA bol raha hai…" : "MR. VAIDYA speaking… (tap Listen to interrupt)");
        };

        const finish = () => {
          this.isSpeaking = false;
          this.orbEl.classList.remove("speaking");
          if (!this.isListening) this.setStatus("Ready — tap Listen Now");
          if (onDone) onDone();
        };

        utter.onend = finish;
        utter.onerror = finish;
        try {
          window.speechSynthesis.speak(utter);
        } catch (_) {
          finish();
        }
      }, 100);
    }

    stopSpeaking() {
      if (this.speakTimer) clearTimeout(this.speakTimer);
      if (this.startTimer) clearTimeout(this.startTimer);
      this.isSpeaking = false;
      if ("speechSynthesis" in window) {
        try { window.speechSynthesis.cancel(); } catch (_) {}
      }
      this.orbEl.classList.remove("speaking");
    }

    startListening() {
      // If Live Gemini AI key is connected OR browser SpeechRecognition hit network error before,
      // use DIRECT MediaRecorder -> Gemini Audio Transcription (works on Brave/Chrome/Edge/Firefox!)
      if (window.LiveGeminiAI && LiveGeminiAI.hasKey() && window.MediaRecorder) {
        this.startDirectAudioRecording();
        return;
      }

      if (!this.SpeechRec) {
        this.setStatus("Use Chrome or Edge for live mic");
        this.addMsg("ai", "Live Speech-to-Text works best in Google Chrome or Microsoft Edge. You can also type below.");
        return;
      }

      this.stopSpeaking();
      if (this.silenceTimer) clearTimeout(this.silenceTimer);
      if (this.startTimer) clearTimeout(this.startTimer);

      if (this.recognition) {
        try { this.recognition.onend = null; this.recognition.abort(); } catch (_) {}
        this.recognition = null;
      }

      this.capturedText = "";
      this.turnCommitted = false;
      this.mediaRecorder = null;
      this.audioChunks = [];
      this.recorderStream = null;
      this.isRecordingBlob = false;

      // Single exclusive mic owner: SpeechRecognition ONLY (zero competing getUserMedia stream!)
      const rec = new this.SpeechRec();
      rec.lang = this.lang;
      rec.continuous = true;
      rec.interimResults = true;
      rec.maxAlternatives = 1;
      this.recognition = rec;

      rec.onstart = () => {
        this.isListening = true;
        this.playChime(740, 120); // crisp "YOUR TURN" beep!
        this.orbEl.classList.remove("speaking");
        this.orbEl.classList.add("listening");
        this.micBtn.classList.add("listening");
        this.micBtn.textContent = "⏹ Finish Speaking";
        const bar = document.getElementById("voiceMeterBar");
        const fill = document.getElementById("voiceMeterFill");
        const lbl = document.getElementById("voiceMeterLabel");
        if (bar) bar.hidden = false;
        if (lbl) lbl.textContent = "Listening carefully…";
        if (fill) fill.style.width = "100%";
        this.setStatus(this.lang === "hi-IN" ? "● Sun raha hoon… boliye" : "● Listening… speak now (auto-sends after pause)");
      };

      rec.onresult = (event) => {
        let finalStr = "";
        let interim = "";
        for (let i = 0; i < event.results.length; i++) {
          const t = event.results[i][0].transcript;
          if (event.results[i].isFinal) finalStr += t + " ";
          else interim += t;
        }
        const combined = (finalStr + interim).trim();
        if (combined) {
          this.capturedText = combined;
          this.textInput.value = combined;
          this.setStatus(`Hearing: "${combined.slice(-40)}"`);
          // Auto-submit after 2.2 seconds of silence — effortless for blind users!
          if (this.silenceTimer) clearTimeout(this.silenceTimer);
          this.silenceTimer = setTimeout(() => {
            if (this.isListening && !this.turnCommitted && this.capturedText.trim()) {
              this.commitCapturedSpeech();
            }
          }, 2200);
        }
      };

      // Fallback cleanly to Direct MediaRecorder if browser SpeechRecognition throws "network" error!
      rec.onerror = (event) => {
        const code = event?.error || "unknown";
        this.resetMicUI();
        if (code === "not-allowed" || code === "service-not-allowed") {
          this.addMsg("ai", "Microphone blocked by browser. Click the lock icon beside the URL and choose Allow Microphone.");
          this.setStatus("Mic blocked");
        } else if (code === "network") {
          if (window.LiveGeminiAI && LiveGeminiAI.hasKey() && window.MediaRecorder) {
            this.startDirectAudioRecording();
            return;
          }
          this.addMsg("ai", "Your browser blocked built-in Speech-to-Text ('network' error — common on Brave/Edge/HTTP). Fix: Click ✨ Live AI at the top and paste a free Gemini key — then MR. VAIDYA records your voice directly with MediaRecorder!");
          this.setStatus("Connect ✨ Live AI for direct mic");
        } else if (code === "no-speech") {
          this.setStatus("Didn't hear words — tap Listen Now & speak closer");
        } else if (code !== "aborted") {
          this.setStatus(`Mic stopped (${code})`);
        }
      };

      rec.onend = () => {
        if (!this.turnCommitted && this.capturedText.trim()) {
          this.commitCapturedSpeech();
        } else {
          this.resetMicUI();
        }
      };

      // Small pause ensures speaker output has completely stopped before mic opens
      this.startTimer = setTimeout(() => {
        try {
          rec.start();
        } catch (_) {
          this.resetMicUI();
          this.setStatus("Tap Listen Now again");
        }
      }, 280);
    }

    async startDirectAudioRecording() {
      try {
        this.stopSpeaking();
        const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
        this.recorderStream = stream;
        this.audioChunks = [];
        const mimeType = MediaRecorder.isTypeSupported("audio/webm;codecs=opus")
          ? "audio/webm;codecs=opus"
          : (MediaRecorder.isTypeSupported("audio/webm") ? "audio/webm" : "audio/ogg");
        const mr = new MediaRecorder(stream, { mimeType });
        this.mediaRecorder = mr;
        this.isRecordingBlob = true;
        this.isListening = true;
        this.playChime(740, 120);
        this.orbEl.classList.add("listening");
        this.micBtn.classList.add("listening");
        this.micBtn.textContent = "⏹ Stop & Send Voice";
        const bar = document.getElementById("voiceMeterBar");
        const lbl = document.getElementById("voiceMeterLabel");
        const fill = document.getElementById("voiceMeterFill");
        if (bar) bar.hidden = false;
        if (lbl) lbl.textContent = "Recording (Direct AI)…";
        if (fill) fill.style.width = "100%";
        this.setStatus("● Recording directly… tap Stop & Send when done");

        mr.ondataavailable = (e) => {
          if (e.data && e.data.size > 0) this.audioChunks.push(e.data);
        };

        mr.onstop = async () => {
          const blob = new Blob(this.audioChunks, { type: mr.mimeType || "audio/webm" });
          if (this.recorderStream) {
            this.recorderStream.getTracks().forEach((tr) => tr.stop());
            this.recorderStream = null;
          }
          this.isRecordingBlob = false;
          this.resetMicUI();
          if (blob.size < 400) {
            this.setStatus("Recording too short — try again");
            return;
          }
          this.setStatus("Transcribing your voice with Gemini AI…");
          this.playChime(520, 110);
          const base64 = await new Promise((resolve) => {
            const reader = new FileReader();
            reader.onloadend = () => resolve(String(reader.result || "").split(",")[1] || "");
            reader.readAsDataURL(blob);
          });
          const cleanMime = (mr.mimeType || "audio/webm").split(";")[0];
          const res = await LiveGeminiAI.transcribeAudio(base64, cleanMime, this.lang);
          if (res.ok && res.text) {
            this.handleUserInput(res.text);
          } else {
            this.addMsg("ai", res.error || "Could not transcribe audio.");
            this.setStatus("Try speaking again");
          }
        };

        mr.start();
      } catch (_) {
        this.isRecordingBlob = false;
        this.resetMicUI();
        this.addMsg("ai", "Could not access microphone. Allow Microphone permission in browser address bar.");
      }
    }

    commitCapturedSpeech() {
      if (this.isRecordingBlob && this.mediaRecorder && this.mediaRecorder.state === "recording") {
        this.mediaRecorder.stop();
        return;
      }
      if (this.turnCommitted) return;
      this.turnCommitted = true;
      if (this.silenceTimer) clearTimeout(this.silenceTimer);
      const txt = (this.capturedText || this.textInput.value || "").trim();
      this.stopListening(false);
      if (txt) {
        this.playChime(520, 110); // gentle "RECEIVED" beep
        this.capturedText = "";
        this.textInput.value = "";
        this.handleUserInput(txt);
      } else {
        this.setStatus("No words captured — tap Listen Now and speak after the beep");
      }
    }

    stopListening(commitIfAny = false) {
      if (this.isRecordingBlob && this.mediaRecorder && this.mediaRecorder.state === "recording") {
        if (!commitIfAny) {
          this.audioChunks = [];
          this.mediaRecorder.onstop = () => {
            if (this.recorderStream) { this.recorderStream.getTracks().forEach((t) => t.stop()); this.recorderStream = null; }
            this.isRecordingBlob = false;
            this.resetMicUI();
          };
        }
        this.mediaRecorder.stop();
        return;
      }
      if (this.silenceTimer) clearTimeout(this.silenceTimer);
      if (this.startTimer) clearTimeout(this.startTimer);
      if (commitIfAny && this.capturedText.trim()) {
        this.commitCapturedSpeech();
        return;
      }
      if (this.recognition) {
        try {
          this.recognition.onend = null;
          this.recognition.abort();
        } catch (_) {}
        this.recognition = null;
      }
      this.resetMicUI();
    }

    resetMicUI() {
      this.isListening = false;
      this.orbEl.classList.remove("listening");
      this.micBtn.classList.remove("listening");
      this.micBtn.textContent = "🎙️ Listen Now";
      const bar = document.getElementById("voiceMeterBar");
      if (bar) bar.hidden = true;
      if (!this.isSpeaking) {
        this.setStatus("Ready — tap Listen Now");
      }
    }

    // ---------- Short Crisp Autonomous Blind Flow ----------
    startAutonomousFlow() {
      this.stopListening(false);
      this.stopSpeaking();
      this.autoStage = "symptoms";
      this.api.goToStep(1);
      // Short prompt so user starts speaking right away instead of waiting through a long speech!
      const msg = this.lang === "hi-IN"
        ? "Namaste. Beep ke baad apni dikkat boliye."
        : "Namaste. Speak your problem after the beep.";
      this.speak(msg, async () => {
        if (this.autoStage === "symptoms") {
          const ok = await this.ensureMicPermission();
          if (ok) this.startListening();
        }
      });
    }

    handleUserInput(rawText) {
      const lower = rawText.toLowerCase();
      this.addMsg("user", rawText);

      if (["stop", "quiet", "silence", "chup", "band karo"].some((k) => lower === k)) {
        this.autoStage = null;
        this.stopSpeaking();
        this.stopListening(false);
        return;
      }

      // Autonomous stages
      if (this.autoStage === "symptoms") {
        this.api.setSymptomsText(rawText);
        const det = this.api.detectAndFocus();
        this.autoStage = "severity";
        this.speak(
          this.lang === "hi-IN"
            ? `${det.condition.shortName} note kar liya. Kitni dikkat hai, 1 se 10 mein?`
            : `Noted ${det.condition.shortName}. How severe from 1 to 10?`,
          () => { if (this.autoStage === "severity") this.startListening(); }
        );
        return;
      }

      if (this.autoStage === "severity") {
        const sev = this.parseSeverity(lower);
        this.api.setSeverity(sev);
        this.autoStage = "done";
        this.speak(
          this.lang === "hi-IN"
            ? `Severity ${sev} out of 10. Pre-report bana raha hoon.`
            : `Set severity ${sev} out of 10. Preparing your full pre-report now.`,
          () => {
            this.api.runHomeCheckNow(() => setTimeout(() => this.readSection("diagnosis"), 550));
          }
        );
        return;
      }

      // Direct quick commands
      if (lower.includes("diagnosis") || lower.includes("summary") || lower.includes("result") || lower.includes("jankari")) { this.ensureAnalysisThenRead("diagnosis"); return; }
      if (lower.includes("question") || lower.includes("sawaal") || lower.includes("checklist") || lower.includes("ask doctor")) { this.ensureAnalysisThenRead("questions"); return; }
      if (lower.includes("doctor") || lower.includes("hospital") || lower.includes("nearby") || lower.includes("aspataal")) { this.ensureAnalysisThenRead("doctors"); return; }
      if (lower.includes("medicine") || lower.includes("dawa") || lower.includes("dawai") || lower.includes("tablet")) { this.ensureAnalysisThenRead("medicines"); return; }
      if (lower.includes("diet") || lower.includes("food") || lower.includes("khana")) { this.ensureAnalysisThenRead("diet"); return; }
      if (lower.includes("precaution") || lower.includes("avoid") || lower.includes("care") || lower.includes("savdhani")) { this.ensureAnalysisThenRead("precautions"); return; }
      if (lower.includes("product") || lower.includes("brand")) { this.ensureAnalysisThenRead("products"); return; }
      if (lower.includes("restart") || lower.includes("new case")) { this.api.resetAll(); this.startAutonomousFlow(); return; }

      // Real-time Live Gemini conversational response when connected!
      if (window.LiveGeminiAI && LiveGeminiAI.hasKey()) {
        this.setStatus("Thinking with Live Gemini AI…");
        const ctx = this.api.hasAnalysis() ? this.api.getReadableText("diagnosis") : "";
        LiveGeminiAI.chatReply({ userMessage: rawText, contextSummary: ctx, lang: this.lang }).then((reply) => {
          if (reply) this.speak(reply);
          else this.runFallbackSpokenProblem(rawText, lower);
        });
        return;
      }

      this.runFallbackSpokenProblem(rawText, lower);
    }

    runFallbackSpokenProblem(rawText, lower) {
      this.api.setSymptomsText(rawText);
      const sevMaybe = this.parseSeverity(lower, true);
      if (sevMaybe != null) this.api.setSeverity(sevMaybe);
      const det = this.api.detectAndFocus();
      this.speak(`Analyzing ${det.condition.shortName} for you.`, () => {
        this.api.runHomeCheckNow(() => setTimeout(() => this.readSection("diagnosis"), 550));
      });
    }

    ensureAnalysisThenRead(section) {
      if (!this.api.hasAnalysis()) {
        this.api.runHomeCheckNow(() => setTimeout(() => this.readSection(section), 450));
        return;
      }
      this.readSection(section);
    }

    parseSeverity(lower, optional = false) {
      const numMatch = lower.match(/\b(10|[1-9])\b/);
      if (numMatch) return Number(numMatch[1]);
      if (lower.includes("severe") || lower.includes("bahut") || lower.includes("zyada") || lower.includes("high")) return 8;
      if (lower.includes("moderate") || lower.includes("medium") || lower.includes("theek")) return 5;
      if (lower.includes("mild") || lower.includes("kam") || lower.includes("halka") || lower.includes("light")) return 2;
      return optional ? null : 5;
    }

    readSection(section) {
      const text = this.api.getReadableText(section);
      if (!text) return;
      this.api.focusTabForSection(section);
      this.speak(text);
    }
  }

  return { VoiceAssistant };
})();
