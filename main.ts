joystickbit.onButtonEvent(joystickbit.JoystickBitPin.P14, joystickbit.ButtonType.down, function () {
    radio.sendNumber(7)
    basic.showString("e")
    joystickbit.Vibration_Motor(100)
})
joystickbit.onButtonEvent(joystickbit.JoystickBitPin.P15, joystickbit.ButtonType.down, function () {
    radio.sendNumber(8)
    basic.showString("f")
    joystickbit.Vibration_Motor(100)
})
joystickbit.onButtonEvent(joystickbit.JoystickBitPin.P13, joystickbit.ButtonType.down, function () {
    radio.sendNumber(6)
    basic.showString("d")
    joystickbit.Vibration_Motor(100)
})
joystickbit.onButtonEvent(joystickbit.JoystickBitPin.P12, joystickbit.ButtonType.down, function () {
    radio.sendNumber(5)
    basic.showString("c")
    joystickbit.Vibration_Motor(100)
})
joystickbit.initJoystickBit()
basic.showIcon(IconNames.Heart)
music.startMelody(music.builtInMelody(Melodies.BaDing), MelodyOptions.Once)
radio.setGroup(99)
basic.forever(function () {
    if (joystickbit.getRockerValue(joystickbit.rockerType.Y) < 250 && (joystickbit.getRockerValue(joystickbit.rockerType.X) > 400 && joystickbit.getRockerValue(joystickbit.rockerType.X) < 600)) {
        radio.sendNumber(1)
        joystickbit.Vibration_Motor(100)
    }
    if (joystickbit.getRockerValue(joystickbit.rockerType.Y) > 750 && (joystickbit.getRockerValue(joystickbit.rockerType.X) > 400 && joystickbit.getRockerValue(joystickbit.rockerType.X) < 600)) {
        radio.sendNumber(2)
        joystickbit.Vibration_Motor(100)
    }
    if (joystickbit.getRockerValue(joystickbit.rockerType.X) > 750 && (joystickbit.getRockerValue(joystickbit.rockerType.Y) > 400 && joystickbit.getRockerValue(joystickbit.rockerType.Y) < 600)) {
        radio.sendNumber(3)
        joystickbit.Vibration_Motor(100)
    }
    if (joystickbit.getRockerValue(joystickbit.rockerType.X) < 250 && (joystickbit.getRockerValue(joystickbit.rockerType.Y) > 400 && joystickbit.getRockerValue(joystickbit.rockerType.Y) < 600)) {
        radio.sendNumber(4)
        joystickbit.Vibration_Motor(100)
    }
    if (!(joystickbit.getButton(joystickbit.JoystickBitPin.P12)) && !(joystickbit.getButton(joystickbit.JoystickBitPin.P15)) && (!(joystickbit.getButton(joystickbit.JoystickBitPin.P12)) && !(joystickbit.getButton(joystickbit.JoystickBitPin.P15)))) {
        if (joystickbit.getRockerValue(joystickbit.rockerType.Y) > 400 && joystickbit.getRockerValue(joystickbit.rockerType.Y) < 600 && (joystickbit.getRockerValue(joystickbit.rockerType.X) > 400 && joystickbit.getRockerValue(joystickbit.rockerType.X) < 600)) {
            radio.sendNumber(0)
        }
    }
})
xgo.init_xgo_serial(SerialPin.P1, SerialPin.P2)
xgo.execution_action(xgo.action_enum.Default_posture)
basic.showIcon(IconNames.Happy)

// Gå fremover med knapp A
input.onButtonPressed(Button.A, function () {
    xgo.move_xgo(xgo.direction_enum.Forward, 50)
    basic.pause(1000)
    xgo.execution_action(xgo.action_enum.Default_posture)
})

// Gå bakover med knapp B
input.onButtonPressed(Button.B, function () {
    xgo.move_xgo(xgo.direction_enum.Backward, 50)
    basic.pause(1000)
    xgo.execution_action(xgo.action_enum.Default_posture)
})

// Gå til venstre med A+B
input.onButtonPressed(Button.AB, function () {
    xgo.move_xgo(xgo.direction_enum.Left, 50)
    basic.pause(1000)
    xgo.execution_action(xgo.action_enum.Default_posture)
})

// Rist micro:bit for å gå til høyre
input.onGesture(Gesture.Shake, function () {
    xgo.move_xgo(xgo.direction_enum.Right, 50)
    basic.pause(1000)
    xgo.execution_action(xgo.action_enum.Default_posture)
})