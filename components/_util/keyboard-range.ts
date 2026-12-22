import getMiniDecimal from '@rc-component/mini-decimal'

export function getKeyboardRangeValue(
  key: string,
  value: number,
  {
    min,
    max,
    step,
    points = [],
  }: {
    min: number
    max: number
    step: number
    points?: number[]
  },
) {
  const allowedPoints = points.filter((point) => point >= min && point <= max)
  switch (key) {
    case 'Home':
      return allowedPoints[0] ?? min
    case 'End':
      return allowedPoints[allowedPoints.length - 1] ?? max
    case 'ArrowRight':
    case 'ArrowUp':
      return allowedPoints.length
        ? (allowedPoints.find((point) => point > value) ?? value)
        : Math.min(max, getMiniDecimal(value).add(step).toNumber())
    case 'ArrowLeft':
    case 'ArrowDown':
      return allowedPoints.length
        ? (allowedPoints.filter((point) => point < value).pop() ?? value)
        : Math.max(min, getMiniDecimal(value).add(-step).toNumber())
    default:
      return undefined
  }
}
