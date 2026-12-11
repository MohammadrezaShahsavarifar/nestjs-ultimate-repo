# نقشهٔ راه یادگیری

این برنامه به‌جای آموزش همه‌چیز در یک پروژه، مفاهیم را از ساده به پیچیده پیش می‌برد. برای هر مرحله یک خروجی کوچک بسازید، تست کنید و trade-offها را یادداشت کنید.

## پیش‌نیازها

- کار با خط فرمان، Git، HTTP و JSON.
- آشنایی ابتدایی با JavaScript و async/await.
- نصب نسخهٔ پشتیبانی‌شدهٔ Node.js و npm؛ نسخه‌های فعال را از [صفحهٔ انتشار Node.js](https://nodejs.org/en/about/previous-releases) بررسی کنید.

## مرحلهٔ ۱: TypeScript و JavaScript مدرن

مطالعه: type inference، `unknown` در مرز ورودی، union/narrowing، generics، utility types، ماژول‌ها، Promise، event loop و مدیریت خطا.

**تمرین:** یک کتابخانهٔ کوچک بدون framework برای اعتبارسنجی ورودی و صفحه‌بندی بنویسید. API عمومی را type-safe کنید و ورودی نامعتبر را با خطای روشن رد کنید.

## مرحلهٔ ۲: مبانی Node.js و HTTP

مطالعه: چرخهٔ درخواست، I/O ناهمگام، stream و backpressure، متغیرهای محیطی، graceful shutdown، logging، process signals و محدودیت‌های CPU-bound work.

**تمرین:** یک HTTP API کوچک بسازید که health/readiness را جدا کند، خطاها را استاندارد برگرداند و به SIGTERM پاسخ درست بدهد.

## مرحلهٔ ۳: NestJS و ساخت API

مطالعه به‌ترتیب: module/provider/controller، dependency injection، DTO و validation، exception filter، pipe، guard، interceptor، middleware، configuration و OpenAPI.

**تمرین:** CRUD یک منبع با DTOهای ورودی/خروجی، pagination، validation و تست واحد و HTTP integration بنویسید. لایهٔ controller را نازک نگه دارید.

## مرحلهٔ ۴: داده و تست

مطالعه: مدل‌سازی رابطه‌ها، migration، transaction، index، idempotency، تست با پایگاه‌دادهٔ واقعی یا test container و تفکیک unit/integration/e2e.

**تمرین:** migration و queryهای صفحه‌بندی‌شده برای دادهٔ حجیم اضافه کنید. از برگرداندن کل مجموعه و صفحه‌بندی در حافظه پرهیز کنید.

## مرحلهٔ ۵: معماری و مرزهای دامنه

با [راهنمای معماری](architecture/README.md) شروع کنید؛ ابتدا Modular Monolith، سپس در صورت نیاز Clean/Hexagonal یا Vertical Slice. برای DDD، زبان مشترک و مرزهای bounded context را بر ابزار مقدم بدانید.

**تمرین:** یک قابلیت را طوری طراحی کنید که وابستگی به ORM یا transport در لایهٔ دامنه نشت نکند. تصمیم و هزینهٔ آن را ثبت کنید.

## مرحلهٔ ۶: System Design و تولید

مطالعه: نیازمندی‌های functional/non-functional، ظرفیت، cache، صف، retry/backoff، timeout، circuit breaker، observability، امنیت و deployment.

**تمرین:** طراحی یک سامانهٔ رزرو یا سفارش را با نمودار جریان، مدل داده، APIها، failure modeها و طرح مانیتورینگ مستند کنید. سپس فقط bottleneck اندازه‌گیری‌شده را بهینه کنید.

## معیار پایان هر مرحله

- هدف و محدودیت مثال مستند است.
- ورودی‌ها validate می‌شوند و خطاها قرارداد مشخص دارند.
- رفتار اصلی و موارد مرزی تست شده‌اند.
- انتخاب معماری از نیاز ناشی می‌شود و trade-off آن توضیح داده شده است.
- منابع و نسخه‌ها به سند رسمی پیوند دارند.
