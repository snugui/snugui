export type Country = {
  id: string
  name: string
  code: string
  /** How the numbers are grouped when written down. */
  groups: number[]
  /** The fewest numbers after the country. */
  least: number
  example: string
}

/** The ones we know well. This only checks the length, not the number. */
const known: Country[] = [
  // Shares its code with Canada. A number that fits both is more often from here.
  {
    id: "US",
    name: "United States",
    code: "1",
    groups: [3, 3, 4],
    least: 10,
    example: "2015550123",
  },
  {
    id: "AU",
    name: "Australia",
    code: "61",
    groups: [3, 3, 3],
    least: 9,
    example: "412345678",
  },
  {
    id: "BR",
    name: "Brazil",
    code: "55",
    groups: [2, 5, 4],
    least: 10,
    example: "11912345678",
  },
  {
    id: "CA",
    name: "Canada",
    code: "1",
    groups: [3, 3, 4],
    least: 10,
    example: "4165550123",
  },
  {
    id: "CN",
    name: "China",
    code: "86",
    groups: [3, 4, 4],
    least: 11,
    example: "13812345678",
  },
  {
    id: "FR",
    name: "France",
    code: "33",
    groups: [1, 2, 2, 2, 2],
    least: 9,
    example: "612345678",
  },
  {
    id: "DE",
    name: "Germany",
    code: "49",
    groups: [3, 4, 4],
    least: 7,
    example: "15112345678",
  },
  {
    id: "IN",
    name: "India",
    code: "91",
    groups: [5, 5],
    least: 10,
    example: "9812345678",
  },
  {
    id: "IE",
    name: "Ireland",
    code: "353",
    groups: [2, 3, 4],
    least: 7,
    example: "851234567",
  },
  {
    id: "IT",
    name: "Italy",
    code: "39",
    groups: [3, 3, 4],
    least: 8,
    example: "3123456789",
  },
  {
    id: "JP",
    name: "Japan",
    code: "81",
    groups: [2, 4, 4],
    least: 9,
    example: "9012345678",
  },
  {
    id: "MX",
    name: "Mexico",
    code: "52",
    groups: [2, 4, 4],
    least: 10,
    example: "5512345678",
  },
  {
    id: "NL",
    name: "Netherlands",
    code: "31",
    groups: [1, 4, 4],
    least: 9,
    example: "612345678",
  },
  {
    id: "PT",
    name: "Portugal",
    code: "351",
    groups: [3, 3, 3],
    least: 9,
    example: "912345678",
  },
  {
    id: "SG",
    name: "Singapore",
    code: "65",
    groups: [4, 4],
    least: 8,
    example: "81234567",
  },
  {
    id: "ES",
    name: "Spain",
    code: "34",
    groups: [3, 3, 3],
    least: 9,
    example: "612345678",
  },
  {
    id: "SE",
    name: "Sweden",
    code: "46",
    groups: [2, 3, 2, 2],
    least: 7,
    example: "701234567",
  },
  {
    id: "CH",
    name: "Switzerland",
    code: "41",
    groups: [2, 3, 2, 2],
    least: 9,
    example: "781234567",
  },
  {
    id: "AE",
    name: "United Arab Emirates",
    code: "971",
    groups: [2, 3, 4],
    least: 8,
    example: "501234567",
  },
  {
    id: "GB",
    name: "United Kingdom",
    code: "44",
    groups: [4, 6],
    least: 9,
    example: "7400123456",
  },
]

/** All others, with their code. When two share one, the larger goes first. */
const others = `
  PL48 AT43 BE32 DK45 NO47 FI358 GR30 CZ420 HU36 RO40 BG359 HR385 SI386
  SK421 RS381 UA380 RU7 KZ7 TR90 IL972 SA966 EG20 ZA27 NG234 KE254 MA212
  AR54 CL56 CO57 PE51 KR82 TW886 HK852 MY60 ID62 TH66 VN84 PH63 PK92 BD880
  LK94 NP977 NZ64 IS354 LU352 LT370 LV371 EE372 MT356 CY357 AF93 AL355
  DZ213 AS1684 AD376 AO244 AI1264 AG1268 AM374 AW297 AZ994 BS1242 BH973
  BB1246 BY375 BZ501 BJ229 BM1441 BT975 BO591 BA387 BW267 VG1284 BN673
  BF226 BI257 KH855 CM237 CV238 KY1345 CF236 TD235 KM269 CG242 CD243 CK682
  CR506 CI225 CU53 CW599 DJ253 DM1767 DO1809 EC593 SV503 GQ240 ER291 SZ268
  ET251 FK500 FO298 FJ679 GF594 PF689 GA241 GM220 GE995 GH233 GI350 GL299
  GD1473 GP590 GU1671 GT502 GN224 GW245 GY592 HT509 HN504 IR98 IQ964
  JM1876 JO962 KI686 XK383 KW965 KG996 LA856 LB961 LS266 LR231 LY218 LI423
  MO853 MG261 MW265 MV960 ML223 MH692 MQ596 MR222 MU230 FM691 MD373 MC377
  MN976 ME382 MS1664 MZ258 MM95 NA264 NR674 NC687 NI505 NE227 NU683 NF672
  KP850 MK389 MP1670 OM968 PW680 PS970 PA507 PG675 PY595 PR1787 QA974
  RE262 RW250 WS685 SM378 ST239 SN221 SC248 SL232 SX1721 SB677 SO252 SS211
  SH290 KN1869 LC1758 PM508 VC1784 SD249 SR597 SY963 TJ992 TZ255 TL670
  TG228 TK690 TO676 TT1868 TN216 TM993 TC1649 TV688 VI1340 UG256 UY598
  UZ998 VU678 VE58 WF681 YE967 ZM260 ZW263
`

export const countries: Country[] = [
  ...known,
  ...others
    .trim()
    .split(/\s+/)
    .map((one) => ({
      id: one.slice(0, 2),
      name: one.slice(0, 2),
      code: one.slice(2),
      groups: [3, 3, 3, 3],
      least: 6,
      example: "",
    })),
]

export function groupPhone(digits: string, groups: number[]) {
  const parts: string[] = []
  let at = 0
  for (const size of groups) {
    if (at >= digits.length) break
    parts.push(digits.slice(at, at + size))
    at += size
  }
  if (at < digits.length) parts.push(digits.slice(at))
  // "101 234 5678", and not a lonely 8 at the end.
  if (digits.length === 10 && parts.length === 4)
    parts.splice(2, 2, digits.slice(6))
  return parts.join(" ")
}

/** Here the 0 in front is a part of the number, also from abroad. */
const keepsZero = ["IT", "SM", "VA", "CI", "GA", "CG"]

/** At home people write "07400 …" or "1 415 …". With the country, that goes. */
export const dropHome = (digits: string, { id, code }: Country) =>
  code === "1"
    ? digits.replace(/^1/, "")
    : keepsZero.includes(id)
      ? digits
      : digits.replace(/^0+/, "")

/** "+351912…" becomes Portugal and the rest. */
export function splitPhone(value: string, preferred: string) {
  const own =
    countries.find((one) => one.id === preferred) ??
    countries.find((one) => one.id === "US")!
  if (!value.trim().startsWith("+")) {
    return { country: own, digits: value.replace(/\D/g, "") }
  }
  const digits = value.replace(/\D/g, "")
  const found = countryOf(digits, own)
  return found
    ? { country: found, digits: digits.slice(found.code.length) }
    : { country: own, digits }
}

/** Where a full number is from. Nothing while the code isn't complete yet. */
export const countryOf = (digits: string, own: Country) =>
  // Canada and the United States share a code, so the picked one goes first.
  [own, ...countries]
    .filter((one) => digits.startsWith(one.code))
    .toSorted((a, b) => b.code.length - a.code.length)[0]
