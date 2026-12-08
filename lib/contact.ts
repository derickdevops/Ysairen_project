export type ContactInput = {
  name: string;
  email: string;
  subject: string;
  message: string;
  website: string;
  startedAt: number;
};
export type ContactErrors = Partial<Record<keyof ContactInput, string>>;

export function isAllowedOrigin(
  origin: string | null,
  host: string | null,
  configured?: string,
) {
  if (!origin) return true;
  try {
    const parsed = new URL(origin);
    if (parsed.protocol !== "http:" && parsed.protocol !== "https:")
      return false;
    return configured
      ? parsed.origin === new URL(configured).origin
      : parsed.host === host;
  } catch {
    return false;
  }
}

export function validateContact(value: unknown): {
  data?: ContactInput;
  errors: ContactErrors;
} {
  if (!value || typeof value !== "object" || Array.isArray(value))
    return { errors: { name: "Please complete the form." } };
  const input = value as Record<string, unknown>;
  const text = (key: string) =>
    typeof input[key] === "string" ? input[key].trim() : "";
  const data: ContactInput = {
    name: text("name"),
    email: text("email"),
    subject: text("subject"),
    message: text("message"),
    website: text("website"),
    startedAt: typeof input.startedAt === "number" ? input.startedAt : 0,
  };
  const errors: ContactErrors = {};
  if (
    data.name.length < 2 ||
    data.name.length > 100 ||
    /[\r\n]/.test(data.name)
  )
    errors.name = "Enter a name between 2 and 100 characters.";
  if (data.email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email))
    errors.email = "Enter a valid email address.";
  if (
    data.subject.length < 3 ||
    data.subject.length > 150 ||
    /[\r\n]/.test(data.subject)
  )
    errors.subject = "Enter a subject between 3 and 150 characters.";
  if (data.message.length < 20 || data.message.length > 5000)
    errors.message = "Enter a message between 20 and 5,000 characters.";
  return Object.keys(errors).length ? { errors } : { data, errors };
}

// One bounded, process-local limit for a single training container. No untrusted IP headers.
export function createLimiter(limit = 10, windowMs = 60_000) {
  let count = 0;
  let until = 0;
  return (now = Date.now()) => {
    if (now >= until) {
      count = 0;
      until = now + windowMs;
    }
    count += 1;
    return count <= limit;
  };
}
