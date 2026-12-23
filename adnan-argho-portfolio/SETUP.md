# GitHub Pages-এ পাবলিশ করা

`main` branch-এ push হলেই `.github/workflows/pages.yml` সাইট build করে পাবলিশ করে।

## একবারই করতে হবে

1. GitHub repo → **Settings → Pages → Build and deployment → Source** → **GitHub Actions** সিলেক্ট করুন।
2. `main`-এ push বা merge করুন। **Actions** tab-এ সবুজ টিক এলে সাইট live।

## Contact form-এর মেসেজ inbox-এ আনা

1. https://web3forms.com -এ নিজের email দিয়ে free access key নিন।
2. `src/lib/data.ts` ফাইলে বসান: `export const WEB3FORMS_KEY = "আপনার-key";`
3. push করুন, তারপর live সাইট থেকে নিজে একটা মেসেজ পাঠিয়ে দেখুন।

Key খালি থাকলে form visitor-এর নিজের mail app খুলে দেয়।

## Background music

গানটা original, `scripts/make-music.py` দিয়ে বানানো, তাই copyright নেই। বদলাতে চাইলে script-টা এডিট করে `python scripts/make-music.py` চালান। Tempo বা দৈর্ঘ্য বদলালে script যে loop সময় দেখায় সেটা `src/components/portfolio/music-player.tsx`-এর `loopLength`-এ বসান।

## Live-এর মতো করে লোকালে build

```powershell
$env:NEXT_PUBLIC_BASE_PATH="/portfolio"; npm run build
```

ফলাফল `out/` ফোল্ডারে। Repo-র নাম বদলালে workflow-এর `NEXT_PUBLIC_BASE_PATH` আর `src/app/layout.tsx`-এর URL-ও বদলান।
