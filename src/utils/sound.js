// A short 3-note chime played with the Web Audio API — no external audio file needed.
export function playCompletionChime() {
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext
    if (!AudioCtx) return
    const ctx = new AudioCtx()
    const now = ctx.currentTime
    const notes = [880, 1108.73, 1318.51] // A5, C#6, E6 — bright little chime

    notes.forEach((freq, i) => {
      const start = now + i * 0.16
      const osc = ctx.createOscillator()
      const gain = ctx.createGain()
      osc.type = 'sine'
      osc.frequency.value = freq
      gain.gain.setValueAtTime(0.0001, start)
      gain.gain.exponentialRampToValueAtTime(0.25, start + 0.02)
      gain.gain.exponentialRampToValueAtTime(0.0001, start + 0.35)
      osc.connect(gain).connect(ctx.destination)
      osc.start(start)
      osc.stop(start + 0.4)
    })

    setTimeout(() => ctx.close(), 900)
  } catch {
    // Web Audio unavailable — fail silently, the on-screen message still shows.
  }
}
