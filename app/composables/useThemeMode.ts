import { computed, onMounted, watch } from "vue"

type ThemeMode = "light" | "dark"

export function useThemeMode() {
  const theme = useState<ThemeMode>("theme-mode", () => "dark")
  const initialized = useState<boolean>("theme-mode-initialized", () => false)

  useHead(() => ({
    htmlAttrs: {
      "data-theme": theme.value,
    },
  }))

  if (import.meta.client) {
    onMounted(() => {
      if (initialized.value) {
        return
      }

      initialized.value = true

      const savedTheme = window.localStorage.getItem("rast-theme-mode")

      if (savedTheme === "light" || savedTheme === "dark") {
        theme.value = savedTheme
        return
      }

      theme.value = window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light"
    })

    watch(theme, (value) => {
      window.localStorage.setItem("rast-theme-mode", value)
    })
  }

  const isDark = computed(() => theme.value === "dark")

  function toggleTheme() {
    theme.value = isDark.value ? "light" : "dark"
  }

  return {
    theme,
    isDark,
    toggleTheme,
  }
}
