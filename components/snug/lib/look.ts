/**
 * The three looks. Put data-look on the page or any part of it, or use the
 * look setting of a single component. The nearest one wins.
 */
export type Look = "raised" | "soft" | "plain"

export const looks: Look[] = ["raised", "soft", "plain"]

/**
 * The five shapes of a field. Put data-field on the page or any part of it, or
 * use the field setting of a single one. The nearest one wins.
 */
export type FieldShape =
  "inside" | "outlined" | "floating" | "underlined" | "row"

export const fieldShapes: FieldShape[] = [
  "inside",
  "outlined",
  "floating",
  "underlined",
  "row",
]

/** How tall fields are. Put data-field-size on the page, or set a single one. */
export type FieldSize = "regular" | "small"

export const fieldSizes: FieldSize[] = ["regular", "small"]
