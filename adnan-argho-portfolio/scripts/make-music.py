"""Original background loop for the portfolio: "Dhankhet Beat" (116 BPM, D minor).

Everything is synthesised here, with no samples. Run: python scripts/make-music.py
Needs numpy, scipy and imageio-ffmpeg. Writes public/audio/dhankhet-beat.mp3.
"""
import subprocess
import sys
from pathlib import Path

import imageio_ffmpeg
import numpy as np
from scipy.signal import butter, sosfilt

SR = 44100
BPM = 116
STEP = 60 / BPM / 4  # one 16th note, in seconds
BARS = 32
N = round(BARS * 16 * STEP * SR)
PAD = SR // 2  # copied to both ends, so MP3 encoder padding never reaches the loop points
rng = np.random.default_rng(7)

hz = lambda m: 440 * 2 ** ((m - 69) / 12)
time = lambda sec: np.arange(int(sec * SR)) / SR


def filt(x, kind, f, order=2):
    return sosfilt(butter(order, f, kind, fs=SR, output="sos"), x)


class Track:
    """A stereo stem. Notes past the end wrap to the start, which keeps the loop seamless."""

    def __init__(self):
        self.a = np.zeros((2, N))

    def add(self, x, bar, step, gain=1.0, pan=0.0):
        i = (round((bar * 16 + step) * STEP * SR) + np.arange(len(x))) % N
        angle = (pan + 1) * np.pi / 4
        self.a[0, i] += x * gain * np.cos(angle)
        self.a[1, i] += x * gain * np.sin(angle)


# ── Instruments ────────────────────────────────────────────────
def kick():
    t = time(0.42)
    body = np.sin(2 * np.pi * (48 * t + 105 * 0.035 * (1 - np.exp(-t / 0.035)))) * np.exp(-t / 0.13)
    click = filt(rng.standard_normal(len(t)), "high", 2500) * np.exp(-t / 0.004) * 0.25
    return np.tanh(1.6 * body) + click


def stomp():
    t = time(0.5)
    out = np.zeros(len(t))
    for d in (0, 0.009, 0.021):  # several feet, never exactly together
        s = int(d * SR)
        tt = t[: len(t) - s]
        out[s:] += np.sin(2 * np.pi * (62 * tt + 2.6 * (1 - np.exp(-tt / 0.03)))) * np.exp(-tt / 0.11)
    return np.tanh(out * 0.8) + filt(rng.standard_normal(len(t)), "band", [120, 700]) * np.exp(-t / 0.05) * 0.8


def clap():
    t = time(0.3)
    env = sum((t >= d) * np.exp(-np.clip(t - d, 0, None) / w) for d, w in [(0, 0.006), (0.011, 0.006), (0.021, 0.007), (0.031, 0.065)])
    return filt(rng.standard_normal(len(t)), "band", [900, 4200]) * env


def hat(length):
    t = time(length * 5)
    return filt(rng.standard_normal(len(t)), "high", 7500) * np.exp(-t / length)


def dhol(high):
    t = time(0.3)
    f0, bend, dec = (235, 90, 0.06) if high else (92, 70, 0.14)
    ph = 2 * np.pi * (f0 * t + bend * 0.02 * (1 - np.exp(-t / 0.02)))
    x = np.sin(ph) + 0.45 * np.sin(1.59 * ph) * np.exp(-t / 0.04) + 0.25 * np.sin(2.14 * ph) * np.exp(-t / 0.03)
    slap = filt(rng.standard_normal(len(t)), "band", [1200, 5000]) * np.exp(-t / 0.009)
    return x * np.exp(-t / dec) + slap * (0.7 if high else 0.25)


def pluck(m, sec=0.9):
    """Dotara-like string: harmonics that each die at their own rate."""
    t, f = time(sec), hz(m)
    x = np.zeros(len(t))
    for k in range(1, 16):
        fk = f * k * np.sqrt(1 + 0.00025 * k * k)
        if fk > 12000:
            break
        x += np.sin(np.pi * k * 0.17) / k**0.85 * np.sin(2 * np.pi * fk * t) * np.exp(-t * (3.2 + 1.5 * k))
    return x * np.minimum(1, t / 0.0015) * np.minimum(1, (sec - t) / 0.03)


def saw(f, t, phase=0.0):
    x = np.zeros(len(t))
    for k in range(1, min(40, int(9000 / np.max(f))) + 1):
        x += np.sin(2 * np.pi * k * (np.cumsum(np.broadcast_to(f, t.shape)) / SR + phase)) / k
    return x * 0.6


def bass(m, sec):
    t, f = time(sec), hz(m)
    x = 0.55 * filt(saw(f, t), "low", 520) + 0.75 * np.sin(2 * np.pi * f * t)
    return np.tanh(1.5 * x) * np.minimum(1, t / 0.004) * np.minimum(1, (sec - t) / 0.03) * np.exp(-t / 0.9)


def pad(m, sec):
    t = time(sec)
    x = sum(saw(hz(m) * 2 ** (c / 1200), t, rng.random()) for c in (-8, 0, 7))
    return filt(x, "low", 1500) * np.minimum(1, t / 0.12) * np.minimum(1, (sec - t) / 0.25) / 3


def choir(m, sec, vowel=((560, 1.0), (900, 0.7), (2500, 0.22))):
    """A small crowd singing "oh": detuned voices through vowel formants."""
    t = time(sec + 0.12)
    src = np.zeros(len(t))
    for _ in range(5):
        glide = -0.9 * np.exp(-t / 0.035)
        vib = 0.13 * np.sin(2 * np.pi * (5 + rng.random()) * t + rng.random() * 6) * np.minimum(1, t / 0.3)
        src += saw(hz(m + glide + vib + rng.normal(0, 0.09)), t, rng.random())
    x = sum(g * filt(src, "band", [f * 0.8, f * 1.25], 1) for f, g in vowel)
    return x * np.minimum(1, t / 0.03) * np.clip((sec + 0.12 - t) / 0.12, 0, 1) / 3


def hey():
    v = ((620, 1.0), (1750, 0.75), (2600, 0.35))
    x = sum(choir(m, 0.2, v) for m in (57, 62, 69))
    return x + filt(rng.standard_normal(len(x)), "band", [1200, 3500]) * np.exp(-np.arange(len(x)) / SR / 0.05) * 0.18


# ── Song ───────────────────────────────────────────────────────
CHORDS = [(38, [62, 65, 69]), (41, [60, 65, 69]), (36, [60, 64, 67]), (43, [59, 62, 67])]  # Dm F C G
RIFF = [  # (step, note), one bar per chord
    [(0, 74), (3, 69), (6, 72), (8, 74), (10, 77), (12, 74), (14, 72)],
    [(0, 72), (3, 69), (6, 65), (8, 69), (10, 72), (12, 77), (14, 76)],
    [(0, 76), (3, 72), (6, 67), (8, 72), (10, 74), (12, 76), (14, 72)],
    [(0, 74), (3, 71), (6, 67), (8, 71), (10, 74), (12, 71), (14, 67)],
]
HOOK = [  # (bar, step, note, length)
    (0, 0, 69, 3), (0, 3, 72, 3), (0, 6, 74, 6), (0, 12, 72, 2), (0, 14, 69, 2),
    (1, 0, 72, 6), (1, 6, 69, 4), (1, 10, 67, 2), (1, 12, 65, 4),
    (2, 0, 67, 3), (2, 3, 69, 3), (2, 6, 72, 4), (2, 10, 76, 6),
    (3, 0, 74, 8), (3, 8, 71, 4),
    (4, 0, 69, 3), (4, 3, 72, 3), (4, 6, 74, 6), (4, 12, 77, 4),
    (5, 0, 76, 3), (5, 3, 72, 5), (5, 8, 69, 4), (5, 12, 72, 4),
    (6, 0, 79, 6), (6, 6, 76, 4), (6, 10, 72, 6),
    (7, 0, 74, 12),
]
drums, perc, low, strings, pads, voice = (Track() for _ in range(6))
K, S, C, HH, OH, DL, DH, HEY = kick(), stomp(), clap(), hat(0.025), hat(0.09), dhol(False), dhol(True), hey()
duck = np.ones(N)


def hit_kick(bar, step, gain=1.0):
    drums.add(K, bar, step, gain)
    i = round((bar * 16 + step) * STEP * SR)
    w = np.arange(int(0.22 * SR))
    idx = (i + w) % N
    duck[idx] = np.minimum(duck[idx], 1 - 0.55 * np.exp(-w / SR / 0.075))


for bar in range(BARS):
    root, chord = CHORDS[bar % 4]
    calm, build = 16 <= bar < 20, 20 <= bar < 24
    full = 8 <= bar < 16 or bar >= 24
    fill = bar % 8 == 7

    if not calm:
        for s in (0, 3, 8) if build else (0, 3, 8, 11):
            hit_kick(bar, s, 1.0 if s in (0, 8) else 0.7)
    for s in (0, 8):
        drums.add(S, bar, s, 0.45 if calm else 0.75)
    for s in (4, 12):
        for pan in (-0.5, 0.45):
            drums.add(clap(), bar, s, 0.55 if calm else 0.85, pan)
    if build:
        for s in range(0, 16, 4 if bar < 22 else 2 if bar < 23 else 1):
            drums.add(C, bar, s, 0.25 + 0.4 * ((bar - 20) * 16 + s) / 64)

    if full:
        for s in range(0, 16, 2):
            perc.add(OH if s % 4 == 2 else HH, bar, s, 0.32 if s % 4 == 2 else 0.22, 0.25)
        for s, h, g in [(0, 0, 1), (3, 1, 0.7), (6, 1, 0.9), (7, 1, 0.45), (8, 0, 0.8), (10, 1, 0.8), (13, 1, 0.55), (14, 1, 0.95)]:
            perc.add(DH if h else DL, bar, s, 0.42 * g, -0.3)
    if fill and not build:
        for s in (12, 13, 14, 15):
            perc.add(DH, bar, s, 0.35 + 0.07 * (s - 12), 0.3)

    if not calm:
        for s, l, up in [(0, 2.6, 0), (3, 2.6, 0), (6, 1.8, 12), (8, 2.6, 0), (11, 2.6, 0), (14, 1.8, 7)]:
            low.add(bass(root + up, l * STEP), bar, s, 0.8)
    for m in chord:
        pads.add(pad(m, 16.5 * STEP), bar, 0, 0.5 if calm or build else 0.34, rng.uniform(-0.6, 0.6))

    for s, m in RIFF[bar % 4]:
        accent = 1.0 if s in (0, 6, 12) else 0.72
        strings.add(pluck(m), bar, s + rng.normal(0, 0.03), 0.75 * accent, -0.25)
        if full:
            strings.add(pluck(m - 12), bar, s, 0.45 * accent, 0.35)

    if full or bar in (3, 7):
        voice.add(HEY, bar, 12 if bar % 2 else 4, 0.5)

for start in (8, 24):
    for b, s, m, l in HOOK:
        voice.add(choir(m, l * STEP), start + b, s, 1.0, 0.1)
        voice.add(choir(m - 12, l * STEP), start + b, s, 0.75, -0.25)
        if start == 24:
            strings.add(pluck(m + 12), start + b, s, 0.4, 0.4)
t = time(8 * 16 * STEP / 2)  # riser into the last section
pads.add(filt(rng.standard_normal(len(t)), "band", [1500, 7000]) * (t / t[-1]) ** 3, 20, 0, 0.13)

# ── Mix ────────────────────────────────────────────────────────
rt = time(1.6)
room = np.stack([filt(rng.standard_normal(len(rt)), "band", [250, 6500]) * np.exp(-rt / 0.32) for _ in range(2)])
room /= np.sqrt((room**2).sum(axis=1, keepdims=True))


def reverb(x):  # circular convolution: the tail also wraps round the loop
    return np.fft.irfft(np.fft.rfft(x) * np.fft.rfft(room, N), N)


def level(x, rms):
    return x * rms / np.sqrt((x**2).mean())


stems = {
    "drums": (level(drums.a, 0.125), 0.10),
    "perc": (level(perc.a, 0.040), 0.12),
    "bass": (level(low.a, 0.090) * duck, 0.0),
    "strings": (level(strings.a, 0.060), 0.22),
    "pads": (level(pads.a, 0.030) * duck, 0.25),
    "voice": (level(voice.a, 0.062) * (0.4 + 0.6 * duck), 0.30),
}
mix = sum(x + send * reverb(x) for x, send in stems.values())
spec = np.fft.rfft(mix)
spec[:, np.fft.rfftfreq(N, 1 / SR) < 32] = 0
mix = np.tanh(1.5 * np.fft.irfft(spec, N))
mix *= 0.89 / np.abs(mix).max()

if __name__ == "__main__":
    out = Path(sys.argv[1] if len(sys.argv) > 1 else Path(__file__).parent.parent / "public/audio/dhankhet-beat.mp3")
    pcm = np.concatenate([mix[:, -PAD:], mix, mix[:, :PAD]], axis=1)
    subprocess.run(
        [imageio_ffmpeg.get_ffmpeg_exe(), "-y", "-loglevel", "error", "-f", "f32le", "-ar", str(SR), "-ac", "2", "-i", "-",
         "-c:a", "libmp3lame", "-b:a", "128k", "-metadata", "title=Dhankhet Beat", str(out)],
        input=pcm.T.astype("<f4").tobytes(), check=True)
    print(f"{out.name}: {out.stat().st_size // 1024} KB, loop {N / SR:.6f}s from {PAD / SR}s")
