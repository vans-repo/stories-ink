/** Server-only settings. Read at request time so Vercel env changes apply without a rebuild. */
const read = (key: string): string | undefined => {
  const v = process.env[key] ?? ((import.meta.env ?? {}) as Record<string, string | undefined>)[key];
  return v && v.trim() ? v.trim() : undefined;
};

export const env = {
  get turnstileSecret() { return read('TURNSTILE_SECRET_KEY'); },
  get resendKey() { return read('RESEND_API_KEY'); },
  get emailFrom() { return read('EMAIL_FROM'); },
  get teamEmails() { return (read('TEAM_EMAIL') ?? '').split(',').map((s) => s.trim()).filter(Boolean); },
  get sheetId() { return read('GOOGLE_SHEET_ID'); },
  get googleEmail() { return read('GOOGLE_SERVICE_ACCOUNT_EMAIL'); },
  get googleKey() { return read('GOOGLE_PRIVATE_KEY')?.replace(/\\n/g, '\n'); },
  get kitKey() { return read('KIT_API_KEY'); },
  get kitNewsletterForm() { return read('KIT_NEWSLETTER_FORM_ID'); },
  get kitFreeStoryForm() { return read('KIT_FREE_STORY_FORM_ID'); },
};
