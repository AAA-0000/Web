document.addEventListener("DOMContentLoaded", () => {
  const defaultSettings = {
    name: "SAMZ",
    bio: "Web Developer, Telegram Bot Creator & Digital Builder.",
    theme: "dark"
  };

  const saved = JSON.parse(localStorage.getItem("samzProfileSettings") || "null") || defaultSettings;

  // Terapkan tema
  if (saved.theme === "light") {
    document.body.classList.add("light-theme");
  }

  // Perbarui teks di halaman utama
  const displayName = document.getElementById("display-name");
  const displayBio = document.getElementById("display-bio");
  if (displayName) displayName.textContent = saved.name;
  if (displayBio) displayBio.textContent = saved.bio;

  // Fitur tombol salin alamat BTC
  const copyBtn = document.getElementById("copy-btc-btn");
  const btcAddressEl = document.getElementById("btc-address");
  const copyStatus = document.getElementById("copy-status");

  if (copyBtn && btcAddressEl) {
    copyBtn.addEventListener("click", async () => {
      const address = btcAddressEl.textContent.trim();
      try {
        await navigator.clipboard.writeText(address);
        copyStatus.textContent = "Alamat BTC berhasil disalin ke clipboard.";
        copyBtn.textContent = "Tersalin";
        setTimeout(() => {
          copyBtn.textContent = "Salin";
          copyStatus.textContent = "";
        }, 2500);
      } catch (err) {
        copyStatus.textContent = "Gagal menyalin otomatis. Silakan salin manual.";
      }
    });
  }

  // Logika halaman Settings
  const settingsForm = document.querySelector(".settings-form");
  const inputName = document.getElementById("input-name");
  const inputBio = document.getElementById("input-bio");
  const inputTheme = document.getElementById("input-theme");
  const resetBtn = document.getElementById("reset-btn");

  if (settingsForm) {
    inputName.value = saved.name;
    inputBio.value = saved.bio;
    inputTheme.value = saved.theme;

    settingsForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const updated = {
        name: inputName.value.trim() || defaultSettings.name,
        bio: inputBio.value.trim() || defaultSettings.bio,
        theme: inputTheme.value
      };
      localStorage.setItem("samzProfileSettings", JSON.stringify(updated));
      alert("Pengaturan berhasil disimpan.");
      window.location.href = "index.html";
    });

    if (resetBtn) {
      resetBtn.addEventListener("click", () => {
        localStorage.removeItem("samzProfileSettings");
        alert("Pengaturan dikembalikan ke bawaan.");
        window.location.reload();
      });
    }
  }
});
