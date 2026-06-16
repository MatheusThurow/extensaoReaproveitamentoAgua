const menuButton = document.querySelector("[data-menu-button]");
const menu = document.querySelector("[data-menu]");
const calculator = document.querySelector("[data-calculator]");
const result = document.querySelector("[data-result]");

function formatLiters(value) {
  return new Intl.NumberFormat("pt-BR", {
    maximumFractionDigits: 0
  }).format(value);
}

function updateCalculation() {
  if (!calculator || !result) return;

  const data = new FormData(calculator);
  const area = Number(data.get("area"));
  const rain = Number(data.get("rain"));
  const efficiency = Number(data.get("efficiency"));
  const liters = Math.max(0, area * rain * efficiency);

  result.textContent = `Potencial: ${formatLiters(liters)} litros por mês.`;
}

if (menuButton && menu) {
  menuButton.addEventListener("click", () => {
    const isOpen = menu.classList.toggle("is-open");
    menuButton.setAttribute("aria-expanded", String(isOpen));
  });

  menu.addEventListener("click", (event) => {
    if (event.target instanceof HTMLAnchorElement) {
      menu.classList.remove("is-open");
      menuButton.setAttribute("aria-expanded", "false");
    }
  });
}

calculator?.addEventListener("input", updateCalculation);
updateCalculation();
