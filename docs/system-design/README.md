# System Design برای Backend

System design مجموعه‌ای از trade-offهای مشخص است، نه انتخاب buzzwordها. برای هر طرح، نیازمندی، ظرفیت، failure mode، هزینه و روش اندازه‌گیری را ثبت کنید.

## ۱. نیازمندی‌ها را روشن کنید

- **Functional:** کاربر چه عملی انجام می‌دهد؟ قرارداد موفقیت/خطا چیست؟
- **Non-functional:** latency صدکی، throughput، availability، دوام داده، امنیت، retention و هزینه چه هدفی دارند؟
- حجم فعلی و رشد، اندازهٔ payload، الگوی خواندن/نوشتن، burst، منطقهٔ جغرافیایی و نیاز سازگاری را تخمین بزنید.
- فرضیه‌ها و unknownها را از واقعیت جدا کنید؛ اعداد فرضی را با load test و telemetry جایگزین کنید.

## ۲. API و جریان داده

درخواست، مجوز، validation، use case، transaction، side effect و پاسخ را رسم کنید. مرزهای sync/async، مالکیت داده و قراردادهای بیرونی را مشخص کنید. برای تکرار درخواست و timeout، رفتار idempotency و retry را تعیین کنید.

## ۳. انتخاب ذخیره‌سازی

- رابطه‌ها و invariantهای تراکنشی را برای relational DB بسنجید؛ دسترسی و scale لازم را برای datastore دیگر مستند کنید.
- index را بر اساس query واقعی و `EXPLAIN` طراحی کنید؛ index هزینهٔ write و storage دارد.
- consistency لازم را مشخص کنید. replication، sharding و چندمنطقه‌ای را پیش از نیاز عملیاتی اضافه نکنید.
- migration سازگار با نسخهٔ قبلی را با الگوی expand/contract و مسیر rollback/forward طراحی کنید.

## ۴. Cache و کار async

- Cache فقط با مالکیت داده، TTL، invalidation و رفتار هنگام stale/error روشن اضافه شود.
- Queue برای کار پس‌زمینه، burst و decoupling مفید است؛ delivery، ordering، duplicate، poison message و dead-letter را تعیین کنید.
- برای انتشار رویداد هم‌زمان با DB، transactional outbox را در نظر بگیرید؛ consumer باید idempotent باشد.
- retry محدود با exponential backoff و jitter باشد؛ خطای دائمی را بی‌پایان retry نکنید.

## ۵. تاب‌آوری و امنیت

- timeout برای هر وابستگی شبکه؛ retry فقط برای عملیات امن؛ circuit breaker و bulkhead بر اساس failure isolation.
- rate limit، quota، payload limit و backpressure از اشباع سرویس جلوگیری می‌کنند.
- احراز هویت، authorization، tenant boundary، مدیریت secret، encryption و audit بر اساس threat model طراحی شوند.
- graceful degradation و رفتار هنگام از دسترس نبودن cache، DB یا provider بیرونی را تعریف کنید.

## ۶. Observability و عملیات

- log ساختاریافته، correlation/trace ID، metricهای RED (Rate, Errors, Duration) و saturation.
- برای SLO، error budget و alert قابل اقدام تعریف کنید؛ alert بر اساس symptom مهم است، نه هر exception.
- readiness/liveness، shutdown، deployment strategy، migration و incident runbook را مشخص کنید.
- load test، soak test و fault injection را قبل از نتیجه‌گیری دربارهٔ ظرفیت انجام دهید.

## قالب تمرین طراحی

1. مسئله و actorها:
2. نیازهای functional و SLO:
3. برآورد بار و فرض‌ها:
4. API و مدل داده:
5. معماری و جریان اصلی:
6. consistency، idempotency و failure mode:
7. امنیت و observability:
8. trade-off، هزینه و طرح تکامل:

برای منبع تکمیلی، [Google SRE Book](https://sre.google/sre-book/table-of-contents/) و [AWS Well-Architected Framework](https://docs.aws.amazon.com/wellarchitected/latest/framework/welcome.html) را با توجه به محیط مقصد مطالعه کنید؛ توصیه‌های یک vendor را قانون جهان‌شمول فرض نکنید.
