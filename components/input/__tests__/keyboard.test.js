import React, { act } from 'react'
import { DeviceEventEmitter, Keyboard, Platform, TextInput } from 'react-native'
import renderer from 'react-test-renderer'
import Input from '../Input'

describe('Input on Android keyboard changes', () => {
  const originalOS = Platform.OS
  let tree
  let phone
  let password
  let focused
  let phoneRef
  let passwordRef

  beforeEach(() => {
    Platform.OS = 'android'
    jest.useFakeTimers()
    jest.spyOn(Keyboard, 'dismiss').mockImplementation(() => {})
    phoneRef = React.createRef()
    passwordRef = React.createRef()
    act(() => {
      tree = renderer.create(
        <>
          <Input ref={phoneRef} keyboardType="number-pad" maxLength={11} />
          <Input ref={passwordRef} type="password" />
        </>,
      )
    })
    ;[phone, password] = tree.root.findAllByType(TextInput)
    phoneRef.current.isFocused = () => focused === phone
    passwordRef.current.isFocused = () => focused === password
    phoneRef.current.blur = jest.fn()
    passwordRef.current.blur = jest.fn()
    focused = phone
    act(() => phone.props.onFocus({}))
    act(() => DeviceEventEmitter.emit('keyboardDidShow', {}))
  })

  afterEach(() => {
    act(() => tree.unmount())
    jest.restoreAllMocks()
    jest.useRealTimers()
    Platform.OS = originalOS
  })

  function focusPassword() {
    focused = password
    phone.props.onBlur({})
    password.props.onFocus({})
  }

  it.each([true, false])(
    'ignores a late hide (focus committed: %s)',
    (committed) => {
      if (committed) {
        act(focusPassword)
      }
      act(() => {
        if (!committed) {
          focusPassword()
        }
        DeviceEventEmitter.emit('keyboardDidHide', {})
      })
      expect(Keyboard.dismiss).not.toHaveBeenCalled()
      expect(passwordRef.current.blur).not.toHaveBeenCalled()
      expect(password.props.secureTextEntry).toBe(true)
    },
  )

  it('releases secure entry when the password keyboard itself hides', () => {
    act(focusPassword)
    act(() => DeviceEventEmitter.emit('keyboardDidShow', {}))
    act(() => DeviceEventEmitter.emit('keyboardDidHide', {}))
    expect(passwordRef.current.blur).toHaveBeenCalledTimes(1)
    expect(password.props.secureTextEntry).toBe(false)
  })

  it('does not dismiss the next field when the password blurs', () => {
    act(focusPassword)
    focused = phone
    act(() => {
      password.props.onBlur({})
      phone.props.onFocus({})
    })
    expect(Keyboard.dismiss).not.toHaveBeenCalled()
    expect(password.props.secureTextEntry).toBe(false)
  })
})
