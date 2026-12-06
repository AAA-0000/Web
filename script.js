document.addEventListener("DOMContentLoaded", () => {
  const SETTINGS_PASS = "samz123";
  const DEFAULT_AVATAR = "avatar.jpg";

  const defaultSettings = {
    name: "SAMZ",
    bio: "Web Developer, Telegram Bot Creator & Digital Builder.",
    theme: "dark",
    avatar: DEFAULT_AVATAR
  };

  const saved = JSON.parse(localStorage.getItem("samzProfileSettings") || "null") || defaultSettings;
  const activeAvatar = saved.avatar || DEFAULT_AVATAR;

  // Terapkan tema
  if (saved.theme === "light") {
    document.body.classList.add("light-theme");
  } else {
    document.body.classList.remove("light-theme");
  }

  // Terapkan data ke halaman utama
  const displayName = document.getElementById("display-name");
  const displayBio = document.getElementById("display-bio");
  const displayAvatar = document.getElementById("display-avatar");

  if (displayName) displayName.textContent = saved.name || defaultSettings.name;
  if (displayBio) displayBio.textContent = saved.bio || defaultSettings.bio;
  if (displayAvatar) displayAvatar.src = activeAvatar;

  // Tombol salin alamat BTC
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

  // Kunci password & form edit profil di halaman Settings
  const lockScreen = document.getElementById("lock-screen");
  const settingsPanel = document.getElementById("settings-panel");
  const unlockForm = document.getElementById("unlock-form");
  const inputPassword = document.getElementById("input-password");
  const lockError = document.getElementById("lock-error");
  const lockBtn = document.getElementById("lock-btn");

  const settingsForm = document.querySelector(".settings-form");
  const inputName = document.getElementById("input-name");
  const inputBio = document.getElementById("input-bio");
  const inputTheme = document.getElementById("input-theme");
  const inputAvatarFile = document.getElementById("input-avatar-file");
  const previewAvatar = document.getElementById("preview-avatar");
  const resetBtn = document.getElementById("reset-btn");

  if (unlockForm && lockScreen && settingsPanel) {
    const isUnlocked = sessionStorage.getItem("samzSettingsUnlocked") === "true";
    if (isUnlocked) {
      lockScreen.style.display = "none";
      settingsPanel.style.display = "block";
    }

    unlockForm.addEventListener("submit", (e) => {
      e.preventDefault();
      if (inputPassword.value === SETTINGS_PASS) {
        sessionStorage.setItem("samzSettingsUnlocked", "true");
        lockScreen.style.display = "none";
        settingsPanel.style.display = "block";
        lockError.textContent = "";
      } else {
        lockError.textContent = "Password salah. Coba lagi.";
        inputPassword.value = "";
        inputPassword.focus();
      }
    });

    if (lockBtn) {
      lockBtn.addEventListener("click", () => {
        sessionStorage.removeItem("samzSettingsUnlocked");
        settingsPanel.style.display = "none";
        lockScreen.style.display = "block";
        inputPassword.value = "";
      });
    }
  }

  if (settingsForm) {
    let tempAvatar = activeAvatar;

    if (inputName) inputName.value = saved.name || defaultSettings.name;
    if (inputBio) inputBio.value = saved.bio || defaultSettings.bio;
    if (inputTheme) inputTheme.value = saved.theme || defaultSettings.theme;
    if (previewAvatar) previewAvatar.src = tempAvatar;

    if (inputAvatarFile) {
      inputAvatarFile.addEventListener("change", () => {
        const file = inputAvatarFile.files && inputAvatarFile.files[0];
        if (!file) return;

        const reader = new FileReader();
        reader.onload = () => {
          tempAvatar = reader.result;
          if (previewAvatar) previewAvatar.src = tempAvatar;
        };
        reader.readAsDataURL(file);
      });
    }

    settingsForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const updated = {
        name: (inputName && inputName.value.trim()) || defaultSettings.name,
        bio: (inputBio && inputBio.value.trim()) || defaultSettings.bio,
        theme: (inputTheme && inputTheme.value) || defaultSettings.theme,
        avatar: tempAvatar || DEFAULT_AVATAR
      };

      try {
        localStorage.setItem("samzProfileSettings", JSON.stringify(updated));
        alert("Profil dan pengaturan berhasil disimpan.");
        window.location.href = "index.html";
      } catch (err) {
        alert("Ukuran foto terlalu besar untuk disimpan di browser. Coba pilih foto yang lebih kecil.");
      }
    });

    if (resetBtn) {
      resetBtn.addEventListener("click", () => {
        localStorage.removeItem("samzProfileSettings");
        alert("Profil dikembalikan ke default.");
        window.location.reload();
      });
    }
  }
});
