import type { FC, ReactNode } from 'react'
import React, { memo, useMemo, useState } from 'react'
import {
  LayoutChangeEvent,
  LayoutRectangle,
  Platform,
  StyleProp,
  ViewProps,
  ViewStyle,
} from 'react-native'
import { Gesture, GestureDetector } from 'react-native-gesture-handler'
import Animated, {
  SharedValue,
  useAnimatedStyle,
  useDerivedValue,
} from 'react-native-reanimated'
import { SliderStyle } from './style'
import { ThumbIcon } from './thumb-icon'
import { ThumbPopover } from './thumb-popover'

const accessibilityActions = [{ name: 'increment' }, { name: 'decrement' }]

export type ThumbProps = {
  offset: SharedValue<number>
  getValueByPosition: (position: number) => number
  disabled: boolean
  isSliding: boolean
  onDrag: (changeX: number) => void
  onSlidingStart: () => void
  onSlidingComplete: () => void
  icon?: ReactNode
  popover: boolean | ((value: number) => ReactNode)
  residentPopover: boolean
  style?: StyleProp<ViewStyle>
  styles: Partial<SliderStyle>
  accessibilityLabel: string
  valueRange: { min: number; max: number; now: number }
  onAdjust: (key: string) => boolean
}

const Thumb: FC<ThumbProps> = (props) => {
  const {
    offset,
    getValueByPosition,
    disabled,
    isSliding,
    icon,
    onDrag,
    onSlidingStart,
    onSlidingComplete,
    popover,
    residentPopover,
    style,
    styles,
    accessibilityLabel,
    valueRange: { min, max, now },
    onAdjust,
  } = props

  const [thumbLayout, setThumbLayout] = useState<LayoutRectangle | undefined>()
  const handleLayout = (e: LayoutChangeEvent) => {
    setThumbLayout(e.nativeEvent.layout)
  }
  const translateX = useDerivedValue(() => {
    return offset.value - (thumbLayout?.width || 0) / 2
  }, [offset, thumbLayout])

  const animatedStyles = useAnimatedStyle(() => {
    return {
      transform: [
        {
          translateX: translateX.value,
        },
      ],
    }
  }, [translateX])

  const gesture = useMemo(
    () =>
      Gesture.Pan()
        .enabled(!disabled)
        .runOnJS(true)
        .onStart(onSlidingStart)
        .onChange((e) => onDrag(e.changeX))
        .onEnd(onSlidingComplete),
    [disabled, onDrag, onSlidingComplete, onSlidingStart],
  )

  const thumbElement = icon ? icon : <ThumbIcon />
  const tabIndex = disabled ? -1 : 0
  const web = Platform.OS === 'web'
  const ios = Platform.OS === 'ios'
  const adjustable = !web && !disabled

  const onKeyDown = (event: React.KeyboardEvent) => {
    if (onAdjust(event.key)) {
      event.preventDefault()
    }
  }
  const onAccessibilityAction: ViewProps['onAccessibilityAction'] = ({
    nativeEvent: { actionName },
  }) => {
    if (actionName === 'increment' || actionName === 'decrement') {
      onAdjust(actionName === 'increment' ? 'ArrowUp' : 'ArrowDown')
    }
  }

  return (
    <GestureDetector gesture={gesture}>
      <Animated.View
        accessible={ios || !disabled}
        accessibilityLabel={accessibilityLabel}
        accessibilityRole={web ? undefined : 'adjustable'}
        role={web ? 'slider' : undefined}
        tabIndex={tabIndex}
        aria-disabled={disabled}
        aria-valuemin={min}
        aria-valuemax={max}
        aria-valuenow={now}
        aria-valuetext={
          ios || (!web && !Number.isInteger(now)) ? String(now) : undefined
        }
        accessibilityActions={adjustable ? accessibilityActions : undefined}
        onAccessibilityAction={adjustable ? onAccessibilityAction : undefined}
        {...(web && { onKeyDown })}
        onStartShouldSetResponder={() => true}
        style={[styles.thumb, animatedStyles, style]}
        onLayout={handleLayout}>
        <ThumbPopover
          offset={offset}
          getValueByPosition={getValueByPosition}
          isSliding={isSliding}
          popover={popover}
          residentPopover={residentPopover}>
          {thumbElement}
        </ThumbPopover>
      </Animated.View>
    </GestureDetector>
  )
}

export default memo(Thumb)
