 const timeEl = document.getElementById("time");
    const ampmEl = document.getElementById("ampm");
    const dateEl = document.getElementById("date");
    const daysEls = document.querySelectorAll(".day");

    function updateClock() {
      const now = new Date();

      let hours = now.getHours();
      const minutes = now.getMinutes();
      const seconds = now.getSeconds();
      const ampm = hours >= 12 ? "PM" : "AM";

      // Convert to 12-hour format
      hours = hours % 12 || 12;

      const formattedTime = `${String(hours).padStart(2, "0")}:${String(
        minutes
      ).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;

      timeEl.innerHTML = `${formattedTime} <span class="ampm">${ampm}</span>`;

      // Date formatting
      const options = { year: "numeric", month: "long", day: "numeric" };
      dateEl.textContent = now.toLocaleDateString(undefined, options);

      // Highlight current day
      const currentDay = now.getDay();
      daysEls.forEach((el, i) => {
        el.classList.toggle("active", i === currentDay);
      });
    }

    // Initial call and 1-second updates
    updateClock();
    setInterval(updateClock, 1000);