import { Controller } from "@hotwired/stimulus"

// Connects to data-controller="date-placeholder"
// iOS Safariではinput[type="date"]が空のときplaceholderが表示されないため、
// 別要素(placeholder target)を重ねて代わりに表示する。
// type自体は常に"date"のままにして、1タップでネイティブの日付ピッカーが開けるようにする。
export default class extends Controller {
  static targets = [ "input", "placeholder" ]

  connect() {
    this.update()
  }

  update() {
    const isFocused = document.activeElement === this.inputTarget
    this.placeholderTarget.hidden = !!this.inputTarget.value || isFocused
  }
}
