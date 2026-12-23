# Adnan Eram Argho — Portfolio

আধুনিক, ডার্ক-লাক্সারি থিমের ব্যক্তিগত পোর্টফোলিও ওয়েবসাইট (বাংলা + English)।

**Stack:** Next.js 16 (App Router) · TypeScript · Tailwind CSS 4 · shadcn/ui · Framer Motion · Prisma · React Hook Form + Zod

## কী কী আছে

- Preloader + custom cursor সহ প্রিমিয়াম ইন্টারঅ্যাকশন
- Hero, About (কাউন্ট-আপ স্ট্যাট), Tech Stack, Projects (৬টি প্রজেক্ট), Journey টাইমলাইন
- Contact ফর্ম — ভ্যালিডেশন (Zod) + spam থেকে বাঁচাতে honeypot
- মেসেজ ডেটাবেসে সেভ হয় (Prisma — লোকালে SQLite, প্রোডাকশনে Supabase Postgres)

## লোকালে চালানো

```bash
npm install
npx prisma db push
npm run dev
```

তারপর ব্রাউজারে খুলুন: http://localhost:3000

## ডিপ্লয়

লোকাল সেটআপ, Supabase ডেটাবেস ও Vercel-এ পাবলিশ করার **সম্পূর্ণ ধাপে ধাপে গাইড: [SETUP.md](./SETUP.md)**

## প্রজেক্ট স্ট্রাকচার

```
src/
  app/            → পেজ, লেআউট, globals.css, API route
  components/
    portfolio/    → পোর্টফোলিও-নির্দিষ্ট সব কম্পোনেন্ট
    ui/           → shadcn/ui বেস কম্পোনেন্ট
  lib/
    data.ts       → সব পোর্টফোলিও কনটেন্ট (নাম, প্রজেক্ট, টাইমলাইন...)
    db.ts         → Prisma client
prisma/
  schema.prisma   → Message মডেল (contact ফর্মের মেসেজ)
public/           → ইমেজ, ফেভিকন
```

কনটেন্ট বদলাতে চাইলে মূলত `src/lib/data.ts` আর কম্পোনেন্টগুলো এডিট করলেই হবে।

---

© Adnan Eram Argho · arghoadnaneram@gmail.com
