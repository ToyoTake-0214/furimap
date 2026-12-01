import { Controller } from "@hotwired/stimulus"

// Connects to data-controller="event-detail"
export default class extends Controller {
  static targets = [ "dialog", "content", "cardTemplate", "backButton", "detailTemplate", "favoriteButtons" ]

  connect() {
  }

  // マーカーが選ばれたら（map:select）、その地点の開催日一覧を表示する
  open(event) {
    this.showSchedules(event.detail.schedules);
  }

  // ✕ボタンでプレビューを閉じる
  close() {
    this.dialogTarget.close();
  }

  // ダイアログの外側（背景部分）をクリックしたら閉じる
  closeOnBackdrop(event) {
    if (event.target === this.dialogTarget) {
      this.dialogTarget.close();
    }
  }

  // 一覧に戻る
  back() {
    this.showSchedules(this.currentSchedules);
  }

  // 「2026-09-05」のような日付文字列を「2026年9月5日」の表示に変換する
  formatEventDate(dateString) {
    const [ year, month, day ] = dateString.split("-");
    return `${year}年${Number(month)}月${Number(day)}日`;
  }

  // 開催日カードを作る
  buildScheduleCard(schedule) {
    const card = this.cardTemplateTarget.content.cloneNode(true);

    const image = card.querySelector(".event-image");
    const name = card.querySelector(".event-name");
    const date = card.querySelector(".event-date");
    const time = card.querySelector(".event-time");
    const favoriteButtonSlot = card.querySelector(".favorite-button-slot");

    image.src = schedule.event.image_url;
    image.alt = schedule.event.name;

    name.textContent = schedule.event.name;
    date.textContent = this.formatEventDate(schedule.event_date);
    time.textContent = schedule.event.event_time;

    const originalButton = this.hasFavoriteButtonsTarget
      ? this.favoriteButtonsTarget.querySelector(`.favorite-button-event-${schedule.event.id}`)
      : null;

    if (originalButton) {
      favoriteButtonSlot.innerHTML = originalButton.outerHTML;
    }

    return card;
  }

  // 詳細カードを作る
  buildScheduleDetail(schedule) {
    const detail = this.detailTemplateTarget.content.cloneNode(true);

    const detail_image = detail.querySelector(".detail-image");
    const detail_name = detail.querySelector(".detail-name");
    const detail_date = detail.querySelector(".detail-date");
    const detail_time = detail.querySelector(".detail-time");
    const detail_address = detail.querySelector(".detail-address");
    const detail_description = detail.querySelector(".detail-description");
    const detail_store_count_wrapper = detail.querySelector(".detail-store-count-wrapper");
    const detail_store_count = detail.querySelector(".detail-store-count");
    const detail_url_wrapper = detail.querySelector(".detail-url-wrapper");
    const detail_url = detail.querySelector(".detail-url");
    const favoriteButtonSlot = detail.querySelector(".favorite-button-slot");

    detail_image.src = schedule.event.image_url;
    detail_image.alt = schedule.event.name;

    detail_name.textContent = schedule.event.name;
    detail_date.textContent = this.formatEventDate(schedule.event_date);
    detail_time.textContent = schedule.event.event_time;
    detail_address.textContent = schedule.event.address;
    detail_description.textContent = schedule.event.description;

    // 出店数・イベントURLの登録がない(null)場合、該当項目ごとに非表示にする
    if (schedule.event.store_count) {
      detail_store_count.textContent = schedule.event.store_count;
    } else {
      detail_store_count_wrapper.classList.add("hidden");
    }

    if (schedule.event.event_url) {
      detail_url.textContent = schedule.event.event_url;
      detail_url.href = schedule.event.event_url;
    } else {
      detail_url_wrapper.classList.add("hidden");
    }

    const originalButton = this.hasFavoriteButtonsTarget
      ? this.favoriteButtonsTarget.querySelector(`.favorite-button-event-${schedule.event.id}`)
      : null;

    if (originalButton) {
      favoriteButtonSlot.innerHTML = originalButton.outerHTML;
    }

    return detail;
  }

  // プレビューを表示
  showSchedules(schedules) {
    this.currentSchedules = schedules;
    this.backButtonTarget.classList.add("hidden");
    this.contentTarget.replaceChildren();

    if (schedules.length === 0) {
      const emptyMessage = document.createElement("p");
      emptyMessage.textContent = "次の開催をお待ちください";
      emptyMessage.classList.add("text-center", "text-base-content/60", "py-6");

      this.contentTarget.appendChild(emptyMessage);
      this.dialogTarget.showModal();

      return;
    }

    schedules.forEach((schedule) => {
      const card = this.buildScheduleCard(schedule);
      const viewDetailLinks = card.querySelectorAll(".view-detail-link");

      viewDetailLinks.forEach((element) => {
        element.addEventListener("click", () => {
          this.showScheduleDetail(schedule);
        });
      });

      this.contentTarget.appendChild(card);
    });

    this.dialogTarget.showModal();
  }

  // 詳細プレビューを表示
  showScheduleDetail(schedule) {
    const detail = this.buildScheduleDetail(schedule);

    this.backButtonTarget.classList.remove("hidden");
    this.contentTarget.replaceChildren(detail);
  }

}
