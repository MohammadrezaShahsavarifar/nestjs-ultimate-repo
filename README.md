# NestJS Ultimate Repository

یک مسیر یادگیری و مرجع عملی برای ساخت backend با **TypeScript، Node.js و NestJS**؛ از اصول زبان و طراحی API تا معماری، امنیت، تست و طراحی سیستم. هدف، حفظ یک نمونهٔ قابل‌فهم و توسعه‌پذیر است، نه انباشتن الگوها و ابزارها بدون نیاز واقعی.

> **وضعیت پروژه:** این ریپازیتوری در حال توسعه است. کدهای `packages/` نمونه‌های آموزشی‌اند و به‌تنهایی یک اپلیکیشن آمادهٔ استقرار یا کتابخانهٔ منتشرشده نیستند. پیش از استفادهٔ production، راهنمای best practices و محدودیت هر ماژول را بخوانید؛ به‌ویژه تنظیمات امنیت و احراز هویت را بازبینی کنید.

## شروع سریع

```bash
git clone https://github.com/MohammadrezaShahsavarifar/nestjs-ultimate-repo.git
cd nestjs-ultimate-repo
npm install
npm test
```

کدهای فعلی، مجموعه‌ای از ماژول‌های NestJS و تست‌ها هستند؛ این مخزن هنوز یک برنامهٔ مستقل با `main.ts`، تنظیمات کامل build و زیرساخت اجرا نیست. برای تمرین، هر مبحث را در یک اپلیکیشن NestJS جداگانه پیاده‌سازی کنید یا یک سناریو را با ساختار مستقل به `examples/` اضافه کنید.

ماژول auth به `JWT_SECRET` و `JWT_REFRESH_SECRET` نیاز دارد و هنگام نبودن آن‌ها عمداً startup را fail می‌کند. در برنامهٔ مصرف‌کننده، `ConfigModule.forRoot()` را در ماژول ریشه ثبت کنید؛ secretهای تصادفی قوی را از secret manager بدهید و هرگز secret واقعی را در مخزن قرار ندهید. `JWT_REFRESH_TOKEN_TTL_SECONDS` اختیاری و بر حسب ثانیه است.

## مسیر یادگیری

1. [نقشهٔ راه یادگیری](docs/learning-path.md) — پیش‌نیازها، ترتیب مطالعه و خروجی هر مرحله.
2. [نقشهٔ ریپازیتوری](docs/repository-map.md) — پوشه‌ها، قراردادها و وضعیت نمونه‌های موجود.
3. [اصول و best practiceها](docs/best-practices.md) — TypeScript، Node.js، NestJS، امنیت و کیفیت.
4. [معماری نرم‌افزار](docs/architecture/README.md) — Modular Monolith، Layered، Clean/Hexagonal، Vertical Slice و DDD.
5. [System Design](docs/system-design/README.md) — از نیازمندی تا داده، مقیاس‌پذیری، تاب‌آوری و observability.
6. [Design Patternها](docs/design-patterns/README.md) — الگوهای کاربردی، نمونهٔ استفاده و هزینه‌های هرکدام.
7. [منابع رسمی و سیاست به‌روزرسانی](docs/resources.md) — مرجع قابل اتکا برای نسخه‌ها و تغییرات.

## نمونه‌های کد موجود

- `packages/core`: decorator، guard، interceptor، pagination و sanitation.
- `packages/auth`: ساختار اولیهٔ احراز هویت و DTOها؛ **نیازمند بازبینی امنیتی پیش از استفادهٔ واقعی**.
- `packages/database/ORM/typeOrm`: نمونهٔ entity و ماژول TypeORM.
- `test/`: تست‌های واحد و integration.
- `docs/`: راهنمای قابلیت‌های موجود و مطالب آموزشی.

## مشارکت

برای هر قابلیت آموزشی، یک مثال کوچک و قابل‌اجرا، تست متناسب، محدودیت‌ها و منابع رسمی را اضافه کنید. نسخه‌ها را از منابع رسمی بررسی کنید و در مستندات تاریخ بازبینی را ثبت کنید؛ از ادعای «آخرین نسخه» بدون بررسی منبع خودداری کنید. جزئیات در [راهنمای مشارکت و نقشهٔ ساختار](docs/repository-map.md) آمده است.

## مجوز

این پروژه تحت مجوز MIT منتشر شده است.
