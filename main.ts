/**
 * Microbit Radio Extension
 * micro:bit V2 + MakeCode Arcade
 */

//% color=#8A2BE2 icon="\uf1eb" block="micro:bit 無線"
namespace microbitRadio {

    /**
     * 無線グループを設定
     */
    //% block="無線グループを %group に設定"
    //% group.min=0 group.max=255
    //% weight=100
    export function setGroup(group: number): void {
        radio.setGroup(group)
    }

    /**
     * 文字列を送信
     */
    //% block="無線で文字列 %text を送信"
    //% weight=90
    export function sendText(text: string): void {
        radio.sendString(text)
    }

    /**
     * 数値を送信
     */
    //% block="無線で数値 %value を送信"
    //% weight=80
    export function sendNumber(value: number): void {
        radio.sendNumber(value)
    }

    /**
     * 文字列を受信したとき
     */
    //% block="無線で文字列を受信したとき"
    //% draggableParameters="reporter"
    //% weight=70
    export function onReceivedText(
        handler: (receivedText: string) => void
    ): void {
        radio.onReceivedString(function (receivedText: string) {
            handler(receivedText)
        })
    }

    /**
     * 数値を受信したとき
     */
    //% block="無線で数値を受信したとき"
    //% draggableParameters="reporter"
    //% weight=60
    export function onReceivedNumber(
        handler: (receivedNumber: number) => void
    ): void {
        radio.onReceivedNumber(function (receivedNumber: number) {
            handler(receivedNumber)
        })
    }

    /**
     * 送信出力を設定
     */
    //% block="無線の送信出力を %power に設定"
    //% power.min=0 power.max=7
    //% weight=50
    export function setPower(power: number): void {
        radio.setTransmitPower(power)
    }
}