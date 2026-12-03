input.onButtonPressed(Button.A, function () {
    for (let index = 0; index < 4; index++) {
        for (let i = 0; i <= ij_MAX; i++) {
            pins.digitalWritePin(PinNo[i], 1)
            basic.pause(50)
        }
        for (let i = 0; i <= ij_MAX; i++) {
            pins.digitalWritePin(PinNo[i], 0)
            basic.pause(20)
        }
    }
})
input.onButtonPressed(Button.B, function () {
    for (let index = 0; index < 4; index++) {
        for (let i = 0; i <= ij_MAX; i++) {
            j = ij_MAX - i
            pins.digitalWritePin(PinNo[j], 1)
            basic.pause(50)
        }
        for (let i = 0; i <= ij_MAX; i++) {
            pins.digitalWritePin(PinNo[j], 0)
            basic.pause(50)
        }
    }
})
let j = 0
let ij_MAX = 0
let PinNo: number[] = []
PinNo = [
DigitalPin.P0,
DigitalPin.P1,
DigitalPin.P2,
DigitalPin.P8,
DigitalPin.P13,
DigitalPin.P14,
DigitalPin.P15,
DigitalPin.P16
]
let A_On = 0
let B_On = 0
ij_MAX = 7
basic.forever(function () {
	
})
