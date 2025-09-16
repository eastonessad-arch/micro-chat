basic.showLeds(`
    . . . . .
    . # . # .
    . . . . .
    # . . # .
    . # # . .
    `)
basic.showString("6")
radio.setGroup(1)
basic.showString("7")
music.play(music.stringPlayable("- - - E - - - - ", 120), music.PlaybackMode.UntilDone)
led.plotBarGraph(
3,
9
)
for (let index = 0; index < 4; index++) {
    led.plot(1, 2)
}
