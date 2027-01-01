import React from 'react'
import { TextInput, TouchableHighlight } from 'react-native'
import { fireEvent, render } from '@testing-library/react-native'
import Stepper from '../index'

describe('Stepper', () => {
  it('updates the focused input text when plus is pressed', () => {
    function ControlledStepper() {
      const [value, setValue] = React.useState(5)
      return React.createElement(Stepper, { value, onChange: setValue })
    }

    const { UNSAFE_getByType, UNSAFE_getAllByType } = render(
      React.createElement(ControlledStepper),
    )
    const input = UNSAFE_getByType(TextInput)
    const plus = UNSAFE_getAllByType(TouchableHighlight)[1]

    fireEvent(input, 'focus')
    expect(input.props.value).toBe('5')

    fireEvent.press(plus)
    expect(input.props.value).toBe('6')

    fireEvent.press(plus)
    expect(input.props.value).toBe('7')
  })

  it('continues typing from the updated value after plus while focused', () => {
    function ControlledStepper() {
      const [value, setValue] = React.useState(5)
      return React.createElement(Stepper, { value, onChange: setValue })
    }

    const { UNSAFE_getByType, UNSAFE_getAllByType } = render(
      React.createElement(ControlledStepper),
    )
    const input = UNSAFE_getByType(TextInput)
    const plus = UNSAFE_getAllByType(TouchableHighlight)[1]

    fireEvent(input, 'focus')
    fireEvent.press(plus)
    expect(input.props.value).toBe('6')

    fireEvent.changeText(input, '60')
    expect(input.props.value).toBe('60')
  })
})
