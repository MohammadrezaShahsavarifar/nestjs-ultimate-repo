# Best Practiceهای TypeScript، Node.js و NestJS

این فهرست راهنمای تصمیم‌گیری است، نه چک‌لیست مطلق. نیاز واقعی پروژه و مستند رسمی نسخهٔ مورد استفاده را ملاک قرار دهید.

## TypeScript

- در مرزهای بیرونی از `unknown` استفاده کنید و پس از validation به نوع دامنه تبدیل کنید؛ `any` و type assertion مشکل runtime را حل نمی‌کنند.
- `strict` را فعال نگه دارید، نوع بازگشتی APIهای مهم را روشن کنید و مدل ورودی را از مدل دامنه/پایگاه‌داده جدا کنید.
- برای حالت‌های محدود از discriminated union استفاده کنید و حالت‌های ناممکن را با exhaustive checking آشکار کنید.
- TypeScript در runtime نوع‌ها را حذف می‌کند؛ اعتبارسنجی ورودی HTTP، پیام صف و پیکربندی همچنان لازم است.

## Node.js

- I/O را ناهمگام نگه دارید؛ عملیات CPU-bound طولانی را روی event loop اجرا نکنید.
- خطای async را propagate و در مرز مناسب به پاسخ/log تبدیل کنید؛ stack و اطلاعات حساس را به client ندهید.
- برای streamها backpressure را رعایت کنید. برای shutdown، دریافت درخواست جدید را متوقف و منابع را با مهلت مشخص ببندید.
- timeout، limit اندازهٔ payload، محدودیت concurrency و کنترل فشار را متناسب با وابستگی‌ها تعریف کنید.

## NestJS و مرزبندی

- ماژول‌ها را حول قابلیت/دامنه ببندید. Controller نقش HTTP و تبدیل ورودی را دارد؛ منطق use case را در provider/service قرار دهید.
- از DI و tokenهای مشخص برای وابستگی‌ها استفاده کنید؛ provider سراسری یا چرخه‌ای را فقط با دلیل روشن به‌کار ببرید.
- از Pipe برای parse/validation، Guard برای authorization، Interceptor برای concernهای cross-cutting و Filter برای شکل‌دهی خطا استفاده کنید؛ مسئولیت‌ها را با هم مخلوط نکنید.
- تنظیمات را از یک منبع پیکربندی validateشده بخوانید. در محیط غیرتوسعه، secret اجباری باید خطای startup بدهد، نه مقدار پیش‌فرض قابل‌حدس.
- DTO پاسخ را نیز کنترل کنید تا فیلدهای داخلی entity یا secret ناخواسته serialize نشوند.
- برای endpointهای پایدار قرارداد OpenAPI و نسخه‌بندی/سازگاری را در نظر بگیرید.

## امنیت

- احراز هویت هویت را اثبات می‌کند؛ authorization بررسی می‌کند کاربر اجازهٔ این عملیات/منبع را دارد. کنترل دسترسی را در هر درخواست و در سطح منبع انجام دهید.
- JWT را با الگوریتم، issuer/audience، عمر و چرخش کلید مشخص اعتبارسنجی کنید. refresh token باید قابل ابطال/چرخش باشد و امن ذخیره شود.
- برای SQL از query parameterization یا ORM امن استفاده کنید؛ **string sanitizer جایگزین آن نیست**. فیلتر رشته‌ای به‌عنوان «جلوگیری از SQL injection» قابل اتکا نیست.
- HTML escaping وابسته به context خروجی است. حذف tagها، validation و encoding برای XSS کاربردهای یکسان ندارند؛ محتوای rich text به allowlist امن نیاز دارد.
- محدودیت نرخ، CORS، CSRF (برای cookie-based auth)، هدرهای امن، اندازهٔ درخواست، خطاهای عمومی و audit log را بر اساس threat model تنظیم کنید.
- secrets را در secret manager محیط اجرا نگه دارید؛ هیچ secret واقعی در Git، log یا پاسخ خطا قرار نگیرد.
- از [OWASP ASVS](https://owasp.org/www-project-application-security-verification-standard/) و [OWASP API Security Top 10](https://owasp.org/www-project-api-security/) برای threat review استفاده کنید.

## داده و API

- تغییر schema با migration نسخه‌بندی‌شده انجام شود؛ از synchronize خودکار schema در production اجتناب کنید.
- برای لیست بزرگ، pagination را در query پایگاه‌داده انجام دهید. Offset آسان است، اما برای مجموعه‌های بزرگ/در حال تغییر cursor pagination را ارزیابی کنید.
- transaction را برای invariantهای چندمرحله‌ای به‌کار ببرید؛ عملیات بیرونی را بی‌دلیل داخل transaction طولانی نگه ندارید.
- idempotency key، unique constraint و optimistic/pessimistic concurrency را بر اساس معنای عملیات طراحی کنید.
- API باید خطا، pagination، sort/filter و زمان‌بندی را به‌صورت صریح و پایدار تعریف کند.

## تست و عملیات

- unit برای منطق خالص، integration برای مرزهای پایگاه‌داده/صف، و e2e برای قرارداد HTTP استفاده کنید.
- تست باید رفتار قابل‌مشاهده را اثبات کند، نه جزئیات implementation را. دادهٔ تست ایزوله و cleanup قطعی داشته باشد.
- log ساختاریافته و قابل جست‌وجو، metricهای latency/error/saturation و traceهای هم‌بسته فراهم کنید؛ secret و PII را log نکنید.
- liveness را از readiness جدا کنید. health check نباید عملیات سنگین یا تغییر‌دهنده انجام دهد.
- deploy را با migration امن، rollback/forward strategy، graceful shutdown و بررسی dependencyها همراه کنید.

## منابع مرجع

- [TypeScript Handbook](https://www.typescriptlang.org/docs/handbook/intro.html)
- [Node.js Learn](https://nodejs.org/en/learn)
- [NestJS Documentation](https://docs.nestjs.com/)
- [OWASP Cheat Sheet Series](https://cheatsheetseries.owasp.org/)

تاریخ بازبینی این راهنما: 2026-12-11. این تاریخ به معنی بررسی تک‌تک نسخه‌های وابستگی در npm نیست؛ برای سیاست نسخه، [منابع و به‌روزرسانی](resources.md) را ببینید.
