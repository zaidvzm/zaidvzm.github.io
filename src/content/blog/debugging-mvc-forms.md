---
title: A checklist for debugging ASP.NET MVC form posts
summary: Sample post. What to check when a model arrives empty in your controller.
date: 2026-12-13
tags: [ASP.NET MVC, C#]
---

*This is sample content. Rewrite it in your own words or delete it.*

When a controller action receives an empty model, check these in order:

1. **Field names** match the model's property names, including prefixes.
2. **Public setters** exist on every property you expect to bind.
3. **Content type** matches what you send. JSON and form data bind differently.
4. **Disabled inputs** are not posted at all.

```csharp
[HttpPost]
[ValidateAntiForgeryToken]
public ActionResult Save(EnrollmentModel model)
{
    if (!ModelState.IsValid) return View(model);
    // ...
    return RedirectToAction("Index");
}
```
