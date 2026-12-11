# راهنمای Sanitize در این ریپازیتوری

کدهای `Sanitize`, `SanitizeInterceptor` و `SanitizeUtils` نمونه‌های آزمایشی‌اند و نباید به‌عنوان لایهٔ امنیتی عمومی یا آمادهٔ production تلقی شوند. `Sanitize` برای پاکسازی ورودی‌ها به‌طور پیش‌فرض ثبت نشده است؛ بررسی کنید interceptor واقعاً به برنامه متصل باشد.

## استفادهٔ نمونه

```typescript
@Post('articles')
@Sanitize({ fields: ['title', 'content'] })
createArticle(@Body() dto: CreateArticleDto) {
  return this.articlesService.create(dto);
}
```

برای استفاده، interceptor باید در ماژول یا bootstrap ثبت شود. نمونه‌های تست در `test/integration/sanitize.integration.spec.ts` و `test/unit/sanitize.utils.spec.ts` هستند.

## محدودیت‌های مهم

- Sanitization جایگزین DTO validation، authorization یا output encoding نیست.
- برای SQL از parameterized query/ORM استفاده کنید؛ هیچ پاکسازی رشته‌ای نمی‌تواند SQL injection را به‌طور قابل اتکا متوقف کند.
- برای محتوای HTML، encoding را متناسب با context خروجی انجام دهید یا از sanitizer معتبر با allowlist استفاده کنید. پاک کردن tagها تضمین امنیت نیست.
- متن ورودی را بی‌دلیل تغییر ندهید؛ sanitation می‌تواند دادهٔ معتبر را خراب کند. قانون محصول و محل مصرف خروجی را مشخص کنید.
- قبل از استفادهٔ production، رفتار روی آرایه، objectهای تو‌در‌تو، null، ورودی نامعتبر و performance را بررسی و تست کنید.