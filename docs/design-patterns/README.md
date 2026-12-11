# Design Patternهای کاربردی

الگوها زبان مشترک‌اند، نه هدف. الگو را وقتی به‌کار ببرید که مسئلهٔ تکرارشونده‌ای وجود دارد؛ ساده‌ترین پیاده‌سازی خوانا اغلب بهترین انتخاب است.

| الگو | کاربرد | نمونه در NestJS/Backend | هزینه یا هشدار |
|---|---|---|---|
| Dependency Injection | جایگزینی و آزمون وابستگی | provider، token و constructor injection | ماژول global و چرخهٔ وابستگی پنهان |
| Strategy | انتخاب الگوریتم/سیاست قابل تعویض | providerهای قیمت‌گذاری یا ارسال با token | abstraction بی‌نیاز برای دو branch ساده |
| Adapter | تطبیق SDK/DB با قرارداد داخلی | port در application و adapter در infrastructure | mapping و لایهٔ اضافی |
| Repository | پنهان‌کردن persistence از دامنه | interface برای نیاز query/write | generic repository اغلب قابلیت DB را پنهان می‌کند |
| Factory | ساخت شیء با invariant یا انتخاب نوع | factory برای aggregate یا provider dynamic | factory اضافی برای constructor ساده |
| Decorator | افزودن metadata/رفتار جانبی | route decorator یا interceptor NestJS | metadata ممکن است رفتار را پنهان کند |
| Chain of Responsibility | عبور از زنجیرهٔ پردازش | middleware، guard، pipe، interceptor | ترتیب اجرا و side effectها باید روشن باشد |
| Observer / Pub-Sub | انتشار رویداد به چند مصرف‌کننده | domain event، event emitter، message broker | ترتیب، duplicate، retry و consistency |
| Command | نمایش عملیات تغییردهنده | use case/command handler | CQRS کامل را با صرفاً نام‌گذاری Command اشتباه نگیرید |
| CQRS | مدل خواندن جدا از نوشتن | query handler و command handler | eventual consistency و complexity؛ برای CRUD ساده نادرست |
| Unit of Work | تراکنش چند تغییر مرتبط | transaction manager یا ORM transaction | مرز تراکنش و اثر بیرونی باید کنترل شود |
| Specification | قاعدهٔ قابل ترکیب/بازاستفاده | predicateهای دامنه‌ای | ساخت DSL عمومی برای شرط ساده |
| Outbox | انتشار قابل‌اعتماد رویداد پس از commit | جدول outbox و publisher/consumer idempotent | نیازمند پاکسازی، retry و مانیتورینگ |

## NestJS در عمل

- NestJS خود از DI، decorator و pipeline پردازش درخواست استفاده می‌کند.
- `Guard` برای دسترسی، `Pipe` برای تبدیل/اعتبارسنجی، `Interceptor` برای cross-cutting behavior و `Filter` برای مدیریت خطاست؛ این‌ها را برای منطق تجاری خاص تحمیل نکنید.
- برای Strategy، از abstraction معنادار دامنه و injection token مشخص استفاده کنید؛ برای یک شرط ساده، `if` خواناتر است.
- Repository به معنی wrapper یک‌به‌یک روی هر ORM method نیست. قرارداد را از use case و query واقعی استخراج کنید.
- Event-driven design به معنی «هر تابع event شود» نیست. ابتدا consistency، retry، idempotency، ordering و نیاز عملیاتی را روشن کنید.

## تمرین

یک محاسبهٔ shipping را با شرط‌های مستقیم بسازید، سپس چند الگوریتم مستقل اضافه کنید. وقتی انتخاب سیاست تغییرپذیر شد، Strategy را پیاده‌سازی کنید و تست هر سیاست و انتخاب آن را بنویسید. تفاوت پیچیدگی و قابلیت تغییر را مقایسه کنید.
