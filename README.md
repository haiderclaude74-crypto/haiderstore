# متجر ألعابي وتطبيقاتي

## 1. رفع الموقع على GitHub
1. سوّي حساب على github.com ثم New repository، اسمه مثلاً my-store، وخليه Public.
2. اضغط "uploading an existing file" واسحب محتويات مجلد my-store (مو ملف الـ zip) ثم Commit changes.

## 2. ربطه بـ Vercel
1. ادخل vercel.com وسجل بحساب GitHub.
2. Add New ثم Project، اختر my-store ثم Deploy. خلي Framework Preset على Other.

## 3. إضافة لعبة أو تطبيق
1. بالمستودع: Releases ثم Create a new release، اكتب Tag مثل game1-v1.0.
2. اسحب ملف اللعبة (APK أو ZIP)، انتظر يكمل الرفع، ثم Publish release.
3. كليك يمين على اسم الملف ونسخ الرابط.
4. افتح apps.json من GitHub (أيقونة القلم)، وخلي الرابط بخانة "url"، وعدّل الاسم والوصف والحجم.
5. للأيقونة: ارفع الصورة بمجلد images واكتب "icon": "images/game1.png".
6. Commit changes، وVercel يحدّث الموقع وحده.

لإضافة عنصر جديد انسخ عنصر كامل من { إلى } وحط فارزة بين العناصر. "type" يكون game أو app.

## اللغتين
بملف apps.json الاسم والوصف يتكتبون هيج: { "ar": "عربي", "en": "English" }
