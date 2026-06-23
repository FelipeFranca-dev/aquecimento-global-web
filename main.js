document.addEventListener("DOMContentLoaded", () => {
  // ========================
  // 1. Animação do valor de CO₂
  // ========================
  let co2Value = 420.00;
  const annualIncrease = 2.5;
  const increasePerSecond = annualIncrease / (365 * 24 * 60 * 60);
  const co2ValueElement = document.getElementById("co2-value");

  let lastTimestamp = null;

  function animate(timestamp) {
    if (!lastTimestamp) lastTimestamp = timestamp;
    const delta = (timestamp - lastTimestamp) / 1000;

    co2Value += increasePerSecond * delta;
    co2ValueElement.textContent = co2Value.toFixed(2);

    if (Math.floor(timestamp / 500) !== Math.floor(lastTimestamp / 500)) {
      co2ValueElement.classList.add("increase");
      setTimeout(() => {
        co2ValueElement.classList.remove("increase");
      }, 400);
    }

    lastTimestamp = timestamp;
    requestAnimationFrame(animate);
  }

  requestAnimationFrame(animate);

  // ========================
  // 2. Mostrar/ocultar explicação do "ppm"
  // ========================
  const ppmElement = document.getElementById("ppm-tooltip");
  const tooltipText = document.getElementById("co2-tooltip-text");

  ppmElement.addEventListener("click", () => {
    if (tooltipText.style.display === "none" || tooltipText.style.display === "") {
      tooltipText.style.display = "block";
    } else {
      tooltipText.style.display = "none";
    }
  });
      
});



