import { Controller } from "@hotwired/stimulus"

// Connects to data-controller="event-detail"
export default class extends Controller {
  static targets = [ "dialog", "content", "cardTemplate", "backButton", "detailTemplate", "favoriteButtons" ]

  connect() {
  }

}
