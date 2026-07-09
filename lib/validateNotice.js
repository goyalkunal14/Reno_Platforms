const CATEGORIES = ["EXAM", "EVENT", "GENERAL"];
const PRIORITIES = ["NORMAL", "URGENT"];

// Runs on the server inside the API routes. Returns { errors, data }.
// `data` only contains fields worth trusting; `errors` is a map of
// field -> message. If errors is non-empty, the caller should 400.
export function validateNotice(body) {
  const errors = {};

  const title = typeof body.title === "string" ? body.title.trim() : "";
  if (!title) errors.title = "Title is required.";

  const noticeBody = typeof body.body === "string" ? body.body.trim() : "";
  if (!noticeBody) errors.body = "Body is required.";

  const category = CATEGORIES.includes(body.category) ? body.category : null;
  if (!category) errors.category = "Category must be Exam, Event, or General.";

  const priority = PRIORITIES.includes(body.priority) ? body.priority : null;
  if (!priority) errors.priority = "Priority must be Normal or Urgent.";

  const parsedDate = new Date(body.publishDate);
  const validDate = body.publishDate && !isNaN(parsedDate.getTime());
  if (!validDate) errors.publishDate = "Publish date must be a valid date.";

  // Optional field: only accept a plain string URL, never anything else.
  const image =
    typeof body.image === "string" && body.image.trim() ? body.image.trim() : null;

  return {
    errors,
    data: {
      title,
      body: noticeBody,
      category,
      priority,
      publishDate: validDate ? parsedDate : null,
      image,
    },
  };
}
