/** The words of an error when it has some, or your own. */
export const explain = (
  error: unknown,
  otherwise = "That didn't work. Try again."
) => (error instanceof Error && error.message ? error.message : otherwise)

export const isEmail = (text: string) => /^\S+@\S+\.\S+$/.test(text.trim())
