export const money = (value: number) => new Intl.NumberFormat('uk-UA').format(value) + ' ₴'
