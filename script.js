function updateTimer() {
    const weddingDate = new Date("2026-01-01T00:00:00");
    const now = new Date();
    const diff = weddingDate - now;

    if (diff <= 0) {
        document.getElementById("timer").innerHTML = "Сегодня! 💍";
        return;
    }

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const mins = Math.floor((diff / (1000 * 60)) % 60);
    const secs = Math.floor((diff / 1000) % 60);

    document.getElementById("timer").innerHTML =
        days + " дн " + hours + " ч " + mins + " мин " + secs + " сек";
}

setInterval(updateTimer, 1000);
updateTimer();