# Pagination نمونه در این ریپازیتوری

`@Paginate()` همراه `PaginationInterceptor` نمونه‌ای آموزشی برای صفحه‌بندی **آرایهٔ موجود در حافظه** است. این پیاده‌سازی کل آرایه را می‌گیرد و سپس برش می‌دهد؛ برای دادهٔ واقعی و بزرگ، صفحه‌بندی باید در query پایگاه‌داده انجام شود.

نمونهٔ ثبت سراسری در برنامهٔ NestJS:

```typescript
import { Module } from '@nestjs/common';
import { APP_INTERCEPTOR } from '@nestjs/core';
import { PaginationInterceptor } from './packages/core/interceptors/pagination.interceptor';

@Module({
  providers: [{ provide: APP_INTERCEPTOR, useClass: PaginationInterceptor }],
})
export class AppModule {}
```

کنترلرهای integration در `test/integration/paginate.integration.spec.ts` حالت پیش‌فرض، پارامتر سفارشی و خروجی غیرآرایه‌ای را نشان می‌دهند. برای دیتابیس، `page/limit` را validate و محدود کنید، `skip/take` یا cursor را در query به‌کار ببرید و count را فقط در صورت نیاز محاسبه کنید.