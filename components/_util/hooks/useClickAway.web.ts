import useEvent from 'rc-util/lib/hooks/useEvent'
import useId from 'rc-util/lib/hooks/useId'
import { useEffect } from 'react'
import type { ClickAwayRef } from './useClickAway'

// On web, DOM capture handles the interaction directly.
export const CustomSyntheticEvent = {
  stopPropagation() {},
  preventDefault() {},
  isPropagationStopped() {
    return false
  },
  emit() {},
}

export default function useClickAway(
  onClickAway: () => void,
  refs?: readonly ClickAwayRef[],
) {
  const id = useId()
  const onClick = useEvent((event: MouseEvent) => {
    const path = event.composedPath()
    const inside = refs
      ? refs.some(
          ({ current }) => current instanceof Node && path.includes(current),
        )
      : path.some(
          (target) =>
            target instanceof Element &&
            target.getAttribute('data-antd-click-away') === id,
        )
    if (!inside) {
      onClickAway()
    }
  })

  useEffect(() => {
    let mouseDown = false
    let dragged = false
    const onMouseDown = () => {
      mouseDown = true
      dragged = false
    }
    const onMouseMove = () => {
      if (mouseDown) {
        dragged = true
      }
    }
    const onMouseUp = () => {
      mouseDown = false
    }
    const listener = (event: MouseEvent) => {
      const wasDrag = dragged && event.detail !== 0
      dragged = false
      if (!wasDrag) {
        onClick(event)
      }
    }

    document.addEventListener('mousedown', onMouseDown, true)
    document.addEventListener('mousemove', onMouseMove, true)
    document.addEventListener('mouseup', onMouseUp, true)
    // React Native Web press handlers stop click propagation.
    document.addEventListener('click', listener, true)

    return () => {
      document.removeEventListener('mousedown', onMouseDown, true)
      document.removeEventListener('mousemove', onMouseMove, true)
      document.removeEventListener('mouseup', onMouseUp, true)
      document.removeEventListener('click', listener, true)
    }
  }, [onClick])

  return [CustomSyntheticEvent, { dataSet: { antdClickAway: id } }] as const
}
