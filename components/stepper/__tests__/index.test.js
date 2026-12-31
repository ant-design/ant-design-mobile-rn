import React from 'react'
import { TextInput } from 'react-native'
import { fireEvent, render } from '@testing-library/react-native'
import Stepper from '../index'

describe('Stepper', () => {
  it.each(['', '-'])(
    'clamps the fallback value to min when input cannot be parsed (%p)',
    (text) => {
      const onChange = jest.fn()
      const { UNSAFE_getByType } = render(
        React.createElement(Stepper, {
          min: 10,
          max: 50,
          value: 20,
          onChange,
        }),
      )
      const input = UNSAFE_getByType(TextInput)

      fireEvent(input, 'focus')
      fireEvent.changeText(input, text)
      fireEvent(input, 'blur')

      expect(onChange).toHaveBeenCalledWith(10, 20)
    },
  )
})
