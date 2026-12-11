# منابع رسمی و به‌روزرسانی

## مرجع‌ها

- [TypeScript Handbook](https://www.typescriptlang.org/docs/handbook/intro.html) و [TypeScript Releases](https://github.com/microsoft/TypeScript/releases)
- [Node.js releases](https://nodejs.org/en/about/previous-releases) و [Node.js API docs](https://nodejs.org/api/)
- [NestJS Documentation](https://docs.nestjs.com/) و [NestJS Releases](https://github.com/nestjs/nest/releases)
- [npm CLI documentation](https://docs.npmjs.com/cli/) و [npm audit](https://docs.npmjs.com/cli/commands/npm-audit)
- [OWASP Cheat Sheet Series](https://cheatsheetseries.owasp.org/)، [API Security](https://owasp.org/www-project-api-security/) و [ASVS](https://owasp.org/www-project-application-security-verification-standard/)

## چطور نسخه را بررسی کنیم

1. برای runtime از Node.js Active/Maintenance LTS مناسب deployment استفاده کنید.
2. نسخه‌های پشتیبانی‌شده و breaking change را در changelog رسمی framework و کتابخانه بخوانید.
3. سازگاری Node.js، NestJS، TypeScript، adapter، ORM و تست را بررسی کنید؛ صرفاً جدیدترین بودن کافی نیست.
4. ارتقا را در branch انجام دهید، migration/changelog را بخوانید، تست و build را اجرا و lockfile را بازبینی کنید.
5. `npm audit` را بررسی کنید، اما پیشنهاد ارتقای خودکار را بدون ارزیابی سازگاری اعمال نکنید.

**سیاست این مخزن:** از range و lockfile هماهنگ استفاده کنید، ارتقاهای وابستگی را با منبع و تاریخ ثبت کنید، و هیچ نسخه‌ای را بدون بررسی زنده «آخرین» معرفی نکنید. تاریخ بازبینی سندها در هر صفحه آمده باشد. پیوندها به مستندات زنده‌اند و ممکن است بعداً تغییر کنند.
