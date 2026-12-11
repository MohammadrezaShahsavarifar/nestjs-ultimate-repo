# معماری نرم‌افزار در پروژه‌های NestJS

معماری خوب هزینهٔ تغییر را کم می‌کند. ابتدا مسئله، تیم، بار، نیازهای امنیتی و عمر سیستم را بفهمید؛ microservices و لایه‌های بیشتر خودبه‌خود کیفیت ایجاد نمی‌کنند.

## گزینه‌ها و زمان استفاده

| رویکرد | ایده | زمانی مناسب است | هزینه/ریسک |
|---|---|---|---|
| Modular Monolith | یک deployable با ماژول‌های دامنه‌ای و مرزهای روشن | انتخاب پیش‌فرض برای بیشتر محصول‌های آغازین | مرزها با گذشت زمان ممکن است شل شوند |
| Layered | جداسازی presentation، application، domain و infrastructure | سیستم با جریان‌های قابل‌ردیابی و تیم کوچک | تغییر یک feature ممکن است در چند لایه پخش شود |
| Clean / Hexagonal | دامنه و use case مستقل از framework/DB؛ adapterها در مرز | منطق دامنه مهم، تست‌پذیری و تعویض adapter ارزشمند است | abstraction زیاد و mapping تکراری |
| Vertical Slice | هر feature مسیر end-to-end و handler/قرارداد خودش را دارد | تغییرات featureمحور و تیم‌های مستقل | duplication کنترل‌نشده بین sliceها |
| DDD | مدل و زبان مشترک حول bounded context و invariantها | دامنه پیچیده و قواعد تجاری پرتغییر | مدل‌سازی پرهزینه در CRUD ساده |
| Microservices | سرویس‌های deploy و دادهٔ مستقل با ارتباط شبکه‌ای | نیاز اثبات‌شده به استقلال تیم/مقیاس/deploy | latency، consistency، observability و عملیات دشوارتر |

## مرزهای پیشنهادی برای Modular Monolith

```text
src/
  main.ts
  app.module.ts
  modules/
    orders/
      api/                 controller, DTO, transport mapping
      application/         use case, ports
      domain/              entities, value objects, domain rules
      infrastructure/      ORM, queues, external adapters
    identity/
  shared/                  فقط primitiveهای واقعاً مشترک
```

این ساختار الگوی پیشنهادی آموزشی است، نه وضعیت فعلی ریپازیتوری. برای CRUD کوچک لازم نیست چهار پوشه به‌ازای هر feature بسازید. مرز را در جایی اضافه کنید که تغییرات مستقل، قاعدهٔ دامنه یا نیاز تست آن را توجیه کند.

## قواعد وابستگی

- Controller به application/use case وابسته باشد، نه اینکه منطق دامنه را پیاده کند.
- Domain به NestJS، HTTP، ORM و SDK بیرونی وابسته نباشد.
- Application نیاز را با port/interface بیان کند؛ Infrastructure آن را پیاده کند.
- وابستگی به ماژول دیگر از API عمومی آن عبور کند؛ دسترسی مستقیم به جداول/پوشه‌های داخلی مرز را دور می‌زند.
- `shared` را به محل انباشتن کد بی‌مالک تبدیل نکنید.

## تصمیم‌گیری و ثبت

برای تغییر معماری، پرسش را دقیق بنویسید، گزینه‌ها و trade-offها را مقایسه کنید، تصمیم و پیامد آن را ثبت کنید. ADR کوتاه می‌تواند شامل وضعیت، زمینه، تصمیم، گزینه‌های ردشده و پیامدها باشد. معماری را با نمودار C4 یا sequence diagram فقط تا جایی مستند کنید که سؤال مشخصی را پاسخ دهد.

**قاعدهٔ عملی:** ابتدا modular monolith، یک process و یک datastore را درست طراحی کنید. سرویس جدا، event sourcing، CQRS یا cache را وقتی اضافه کنید که نیاز و مدل عملیاتی آن روشن باشد.
