# Validation Guidelines

## Form Validation Rules

- Always validate all inputs before submission
- Always show inline errors below each field
- Always validate on blur **and** on submit
- Always show clear error messages — not just red borders
- Always validate: required fields, email format, min/max length, number ranges
- Always disable the submit button while submitting
- Always show success feedback after submission
- Always sanitize inputs against XSS
- Always add `// TODO: Add server-side validation here` comments

---

## Error Handling

- Always handle API errors gracefully — never let unhandled rejections crash the UI
- Always show user-friendly error messages — never expose raw server errors
- Always log errors to the console (or error tracking service) in development
- Always provide a retry action when a recoverable error occurs
- Use typed `ApiError` from `app/services/api.service.ts` for all HTTP errors

---

## Input Sanitization

Never render untrusted content as raw HTML. If `dangerouslySetInnerHTML` is ever needed:

```tsx
// TODO: Sanitize with DOMPurify before using dangerouslySetInnerHTML
import DOMPurify from 'dompurify';
const clean = DOMPurify.sanitize(rawHtml);
```

---

## Validation Pattern Example

```tsx
const [error, setError] = useState<string | null>(null);

function handleBlur(value: string): void {
  if (!value.trim()) {
    setError('This field is required.');
    return;
  }
  setError(null);
}

// TODO: Add server-side validation here
```
