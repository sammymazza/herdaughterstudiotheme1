class AnnouncementCountdown extends HTMLElement {
  connectedCallback() {
    this.targetDate = this.resolveTargetDate();
    this.tick();
    this.interval = setInterval(() => this.tick(), 1000);
  }

  disconnectedCallback() {
    clearInterval(this.interval);
  }

  resolveTargetDate() {
    const dateStr = this.dataset.targetDate;
    const timeStr = this.dataset.targetTime || '12:00';
    const [hours, minutes] = timeStr.split(':').map(Number);

    if (dateStr) {
      const d = new Date(`${dateStr}T${timeStr}:00`);
      return d;
    }

    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    tomorrow.setHours(hours, minutes, 0, 0);
    return tomorrow;
  }

  tick() {
    const diff = this.targetDate - Date.now();

    if (diff <= 0) {
      this.textContent = this.dataset.expiredText || '';
      clearInterval(this.interval);
      return;
    }

    const days = Math.floor(diff / 86400000);
    const hours = Math.floor((diff % 86400000) / 3600000);
    const minutes = Math.floor((diff % 3600000) / 60000);
    const seconds = Math.floor((diff % 60000) / 1000);
    const pad = (n) => String(n).padStart(2, '0');

    this.textContent = days > 0
      ? `${days}d ${pad(hours)}h ${pad(minutes)}m ${pad(seconds)}s`
      : `${pad(hours)}:${pad(minutes)}:${pad(seconds)}`;
  }
}

customElements.define('announcement-countdown', AnnouncementCountdown);
