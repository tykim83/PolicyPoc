// Replace / remove one item of a list without mutating it.
export const replaceAt = <T>(list: T[], index: number, item: T) => list.map((x, i) => (i === index ? item : x))
export const removeAt = <T>(list: T[], index: number) => list.filter((_, i) => i !== index)
