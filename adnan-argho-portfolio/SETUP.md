# 🚀 পোর্টফোলিও — লোকালে চালানো ও Vercel-এ পাবলিশ করার সম্পূর্ণ গাইড

এই গাইড শেষ করলে আপনি:
1. নিজের কম্পিউটারে সাইটটি চালাতে পারবেন
2. ফ্রিতে Vercel-এ পাবলিশ করে দুনিয়াকে দেখাতে পারবেন (যেমন: `your-name.vercel.app`)

---

## ধাপ ১ — একবারের জন্য দরকারি সফটওয়্যার

| সফটওয়্যার | কোথায় পাবেন | কেন দরকার |
|---|---|---|
| **Node.js 22 LTS** | [nodejs.org](https://nodejs.org) | সাইট চালানোর ইঞ্জিন (Next.js 16-এর জন্য Node 20.9+ লাগবেই) |
| **Git** | [git-scm.com](https://git-scm.com) | কোড GitHub-এ পাঠানোর জন্য |
| **GitHub অ্যাকাউন্ট** | [github.com](https://github.com) | কোড রাখার জায়গা |
| **Vercel অ্যাকাউন্ট** | [vercel.com](https://vercel.com) — GitHub দিয়েই লগইন করুন | ফ্রি হোস্টিং |
| **Supabase অ্যাকাউন্ট** | [supabase.com](https://supabase.com) — GitHub দিয়েই লগইন করুন | ফ্রি ক্লাউড ডেটাবেস (contact ফর্মের মেসেজ রাখার জন্য) |

✅ চেক: টার্মিনালে (VS Code-এর Terminal বা CMD/PowerShell) লিখুন —

```bash
node -v    # v20.9 বা তার উপরে দেখালেই ঠিক আছে (v22 হলে সবচেয়ে ভালো)
git --version
```

---

## ধাপ ২ — প্রজেক্ট লোকালে চালানো

zip ফাইলটি extract করুন, তারপর ভেতরের `adnan-argho-portfolio` ফোল্ডারটি VS Code-এ খুলে টার্মিনালে চালান:

```bash
npm install
```
> প্রথমবার ২–৫ মিনিট লাগতে পারে (ইন্টারনেট স্পিড অনুযায়ী)। এটি সব প্যাকেজ নামিয়ে দেবে + Prisma নিজেই সেটআপ হবে।

```bash
npx prisma db push
```
> লোকাল ডেটাবেস (`prisma/dev.db`) তৈরি হবে — contact ফর্মের মেসেজ এখানেই জমা হবে।

```bash
npm run dev
```
> ব্রাউজারে খুলুন: **http://localhost:3000** 🎉

কাজ শেষে টার্মিনালে `Ctrl + C` চাপলে সার্ভার বন্ধ হবে।

---

## ⚠️ ধাপ ৩ — জরুরি কথা: Vercel-এ SQLite চলে না

Vercel-এর সার্ভার **read-only** — ওখানে কোনো ফাইল লেখা যায় না। তাই লোকাল SQLite ডেটাবেস সেখানে কাজ করবে না, contact ফর্ম **"Something went wrong"** এরর দেখাবে।

**সমাধান:** ফ্রি **Supabase Postgres** ডেটাবেস — অনলাইনে থাকে, সব জায়গা থেকে চলে। (আপনি তো Supabase-ই জানেন 😄)

### Supabase সেটআপ (৫ মিনিট)

1. [supabase.com](https://supabase.com) → **New project**
   - Name: `portfolio` (বা যেকোনো নাম)
   - Database Password: একটা শক্ত পাসওয়ার্ড দিন → **সেভ করে রাখুন**, পরে লাগবে**
   - Region: **Southeast Asia (Singapore)** — বাংলাদেশ থেকে সবচেয়ে দ্রুত
2. Project তৈরি হলে: **Project Settings → Database → Connection string → URI** ট্যাব
   - `postgresql://postgres.xxxxxxxx:YOUR_PASSWORD@aws-0-ap-southeast-1.pooler.supabase.com:6543/postgres` — এটা কপি করুন
   - `YOUR_PASSWORD` জায়গায় ধাপ ১-এর পাসওয়ার্ড বসান
   - শেষে এই দুটো প্যারামিটার যোগ করুন: `?pgbouncer=true&connection_limit=1`
3. এবার কোডে ২টা ছোট বদল:

   **ফাইল ১: `prisma/schema.prisma`** — ৬ নম্বর লাইনে `sqlite` থেকে `postgresql`:

   ```prisma
   datasource db {
     provider = "postgresql"   // আগে ছিল: "sqlite"
     url      = env("DATABASE_URL")
   }
   ```

   **ফাইল ২: `.env`** — DATABASE_URL-এর জায়গায় Supabase-এর URL:

   ```env
   DATABASE_URL="postgresql://postgres.xxxxxxxx:আপনারপাসওয়ার্ড@aws-0-ap-southeast-1.pooler.supabase.com:6543/postgres?pgbouncer=true&connection_limit=1"
   ```

4. টেবিল তৈরি করুন:

   ```bash
   npx prisma db push
   ```

5. **টেস্ট করুন:** `npm run dev` দিয়ে সাইট চালিয়ে contact ফর্মে একটা মেসেজ পাঠান → Supabase ড্যাশবোর্ডে **Table Editor → message** টেবিলে মেসেজটা এসেছে কিনা দেখুন। এলে ✅ কনফার্মড!

> এরপর থেকে লোকাল আর লাইভ সাইট — দুই জায়গা থেকেই একই Supabase ডেটাবেসে মেসেজ জমা হবে।

---

## ধাপ ৪ — কোড GitHub-এ পাঠানো

1. GitHub-এ নতুন repo বানান: **New repository** → নাম: `adnan-argho-portfolio` → Public → **Create** (আর কিছু টিক দেবেন না)
2. প্রজেক্ট ফোল্ডারের টার্মিনালে:

```bash
git init
git add .
git commit -m "My portfolio website"
git branch -M main
git remote add origin https://github.com/আপনার-ইউজারনেম/adnan-argho-portfolio.git
git push -u origin main
```

> নোট: `.env` ফাইলে পাসওয়ার্ড আছে, কিন্তু `.gitignore`-এ বাদ দেওয়া থাকায় সেটা **কখনোই GitHub-এ যাবে না** — এটাই নিয়ম।

---

## ধাপ ৫ — Vercel-এ পাবলিশ (ফাইনাল!)

1. [vercel.com](https://vercel.com) → **Continue with GitHub** দিয়ে লগইন
2. **Add New → Project** → আপনার `adnan-argho-portfolio` repo **Import** করুন
3. Framework Preset: **Next.js** (নিজে থেকেই ধরা পড়বে)
4. **Environment Variables** সেকশনে যান এবং যোগ করুন:
   - Key: `DATABASE_URL`
   - Value: ধাপ ৩-এর Supabase Postgres URL (পুরোটা, `?pgbouncer=true&connection_limit=1` সহ)
   - Environments: **Production, Preview, Development** — তিনটোই টিক দিন
5. **Deploy** চাপুন → ১–২ মিনিট অপেক্ষা করুন 🎊

সাইট লাইভ: **https://adnan-argho-portfolio.vercel.app** (বা আপনার নাম অনুযায়ী)

### লাইভ সাইট টেস্ট করুন
- সব সেকশন ঠিকঠাক দেখাচ্ছে কিনা
- Contact ফর্মে নিজে একটা মেসেজ পাঠান → Supabase → **Table Editor → message**-তে এসেছে কিনা দেখুন ✅

---

## ধাপ ৬ — পরে কোনো কিছু বদলালে

কোড এডিট করে শুধু push করুন — Vercel **নিজে থেকেই** আবার ডিপ্লয় করে নেবে:

```bash
git add .
git commit -m "কী বদলালো তা লিখুন"
git push
```

---

## ঐচ্ছিক — নিজের ডোমেইন

`argho.me` টাইপ ডোমেইন কিনে নিতে পারেন (Namecheap / Porkbun থেকে, বছরে ~$১০)। তারপর:
Vercel → আপনার Project → **Settings → Domains → Add** → ডোমেইন দিন → Vercel যে DNS রেকর্ড দেখাবে সেটা ডোমেইন কেনার সাইটে গিয়ে বসিয়ে দিন। ব্যস, হয়ে গেল।

---

## 🔧 সমস্যা হলে (Troubleshooting)

| সমস্যা | সমাধান |
|---|---|
| `npm install`-এ error | Node ভার্সন চেক করুন (`node -v` → 20.9+ লাগবে), ইন্টারনেট চেক করুন, আবার চালান |
| `prisma: command not found` | আগে `npm install` চালান, তারপর `npx prisma db push` |
| লোকালে contact ফর্ম কাজ করছে না | `npx prisma db push` চালালেন কিনা দেখুন |
| Vercel-এ ফর্মে "Something went wrong" | Vercel → Settings → Environment Variables-এ `DATABASE_URL` ঠিকমতো দিয়েছেন কিনা দেখুন; দিলে project-টা **Redeploy** করুন |
| Supabase project বন্ধ হয়ে গেছে | ফ্রি প্ল্যানে ৭ দিন কেউ ব্যবহার না করলে project **pause** হয় — Supabase ড্যাশবোর্ডে গিয়ে **Restore** চাপলেই আবার চালু |
| Build fail | Vercel-এর ড্যাশবোর্ডে **Build Logs** পড়ুন — কোন লাইনে আটকেছে পরিষ্কার লেখা থাকবে |

---

**সংক্ষেপে পুরো ফ্লো:** `npm install` → `prisma db push` → `npm run dev` (লোকাল) | Supabase URL নিয়ে schema+env বদল → `git push` → Vercel-এ Import + `DATABASE_URL` → Deploy 🚀
