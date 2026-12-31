# AI usage

**Tool:** Claude

## Prompt 1: the project

The assignment page was attached as a screenshot. The prompts, as written:

> أنت خبير جدا في البرمجة عندي مشروع بدي احله وفهمني اياه واحكيلي كم بياخد وقت

> طيب يلا ابدا اعملي اياه

> هلا م بعرف شي انا عن المشروع بعتلك السكرين تبع المطلوب وانت اعمل الي بريحك بس انا بفضل ايفون

**Output:** the source code in this repository: 20 screens, shared components, navigation and sample data.
A clear example of the output is `src/components/MessageBubble.js`, used in screens 8, 12 and 20.

**Fixes made by the AI after testing its first version**

- The media viewer showed a black page. The image height is now measured with `onLayout`.
- Text inside a wrapped bubble was aligned to the right. `justifyContent` was removed from the bubble content.
- Accent colors were hard to read in dark mode. Each accent now has a lighter dark-mode color.

## Prompt 2: a new accent color

**Prompt I used:**

> أنت خبير في التصميم ضيفلي لون احمر مع الالوان في شاشة Chat Appearance واشرحلي الكود

**Output I received:** one new line for the `accents` list, with an explanation of each color:

```js
{ id: 'red', name: 'Red', accent: '#D32F2F', darkAccent: '#FF6B66', bubble: '#FFE0DE', tick: '#D32F2F', darkBubble: '#7F3535', wallpaper: '#EBD3D1' },
```

**Where I used it:** `src/context/SettingsContext.js`. The red circle appears on the Chat Appearance screen.

**What I changed and why:** I changed `bubble` from `#FFE0DE` to `#FFD1CC`. I compared both in the preview and felt the darker shade suited the design better.
