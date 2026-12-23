const common = [
  "password",
  "passw0rd",
  "qwerty",
  "letmein",
  "welcome",
  "iloveyou",
  "admin",
  "monkey",
  "dragon",
  "sunshine",
  "princess",
  "football",
  "baseball",
  "abc123",
  "master",
  "shadow",
  "trustno1",
]

export type PasswordAdvice = {
  /** 0 is nothing yet, 1 weak, 2 good, 3 strong. */
  level: 0 | 1 | 2 | 3
  title: string
  next: string
}

/** True for runs like "aaaa", "1234" and "4321". */
function isRun(text: string) {
  if (text.length < 4) return false
  const steps = [...text]
    .slice(1)
    .map((letter, i) => letter.charCodeAt(0) - text.charCodeAt(i))
  return Math.abs(steps[0]!) <= 1 && steps.every((step) => step === steps[0])
}

/** Says how good a password is, and the one thing that would help most. */
export function judgePassword(value: string, least = 8): PasswordAdvice {
  const length = [...value].length
  if (!length) {
    return { level: 0, title: "", next: "Three random words work well" }
  }
  if (length < least) {
    const more = least - length
    return {
      level: 1,
      title: "Too short.",
      next: `Add ${more} more letter${more === 1 ? "" : "s"}`,
    }
  }
  const plain = value.toLowerCase()
  const known = common.find((word) => plain.includes(word))
  // What is left once the easy part is taken away.
  const rest = known ? plain.replace(known, "") : plain
  if (isRun(plain) || new Set(plain).size < 5 || (known && rest.length < 8)) {
    return {
      level: 1,
      title: "Easy to guess.",
      next: "Try three words that don't belong together",
    }
  }
  const kinds = [/[a-z]/, /[A-Z]/, /\d/, /[^a-zA-Z\d]/].filter((kind) =>
    kind.test(value)
  ).length
  if (length >= 15 || (length >= 12 && kinds >= 3)) {
    return { level: 3, title: "Strong.", next: "Nothing more to do" }
  }
  return {
    level: 2,
    title: "Good.",
    next: "One more word makes it strong",
  }
}
