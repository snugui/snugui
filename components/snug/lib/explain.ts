/** The words of an error when it has some, or your own. */
export function explain(
  error: unknown,
  otherwise = "That didn't work. Try again."
) {
  // "Failed to fetch" is a TypeError. Its words are for you, not for people.
  if (error instanceof TypeError) console.error(error)
  if (!(error instanceof Error) || error instanceof TypeError) return otherwise
  // A redirect in a server action arrives as an error, but all went well.
  const sent =
    "digest" in error && `${error.digest}`.startsWith("NEXT_REDIRECT")
  return sent ? "" : error.message || otherwise
}

export const isEmail = (text: string) => /^\S+@\S+\.\S+$/.test(text.trim())
