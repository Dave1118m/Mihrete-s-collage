// ===== HELPER FUNCTIONS =====

// Date formatting utilities
const DateUtils = {
  formatDate: (date, format = "MM/DD/YYYY") => {
    const d = new Date(date)
    const month = String(d.getMonth() + 1).padStart(2, "0")
    const day = String(d.getDate()).padStart(2, "0")
    const year = d.getFullYear()

    switch (format) {
      case "MM/DD/YYYY":
        return `${month}/${day}/${year}`
      case "DD/MM/YYYY":
        return `${day}/${month}/${year}`
      case "YYYY-MM-DD":
        return `${year}-${month}-${day}`
      case "Month DD, YYYY":
        const monthNames = [
          "January",
          "February",
          "March",
          "April",
          "May",
          "June",
          "July",
          "August",
          "September",
          "October",
          "November",
          "December",
        ]
        return `${monthNames[d.getMonth()]} ${day}, ${year}`
      default:
        return `${month}/${day}/${year}`
    }
  },

  getTimeAgo: (date) => {
    const now = new Date()
    const past = new Date(date)
    const diffInSeconds = Math.floor((now - past) / 1000)

    if (diffInSeconds < 60) return "Just now"
    if (diffInSeconds < 3600) return `${Math.floor(diffInSeconds / 60)} minutes ago`
    if (diffInSeconds < 86400) return `${Math.floor(diffInSeconds / 3600)} hours ago`
    if (diffInSeconds < 2592000) return `${Math.floor(diffInSeconds / 86400)} days ago`
    if (diffInSeconds < 31536000) return `${Math.floor(diffInSeconds / 2592000)} months ago`
    return `${Math.floor(diffInSeconds / 31536000)} years ago`
  },

  isValidDate: (dateString) => {
    const date = new Date(dateString)
    return date instanceof Date && !isNaN(date)
  },
}

// String utilities
const StringUtils = {
  capitalize: (str) => str.charAt(0).toUpperCase() + str.slice(1).toLowerCase(),

  titleCase: (str) => str.replace(/\w\S*/g, (txt) => txt.charAt(0).toUpperCase() + txt.substr(1).toLowerCase()),

  slugify: (str) =>
    str
      .toLowerCase()
      .trim()
      .replace(/[^\w\s-]/g, "")
      .replace(/[\s_-]+/g, "-")
      .replace(/^-+|-+$/g, ""),

  truncate: (str, length, suffix = "...") => {
    if (str.length <= length) return str
    return str.substring(0, length) + suffix
  },

  stripHtml: (html) => {
    const tmp = document.createElement("div")
    tmp.innerHTML = html
    return tmp.textContent || tmp.innerText || ""
  },
}

// DOM utilities
const DOMUtils = {
  createElement: (tag, attributes = {}, content = "") => {
    const element = document.createElement(tag)

    Object.keys(attributes).forEach((key) => {
      if (key === "className") {
        element.className = attributes[key]
      } else if (key === "innerHTML") {
        element.innerHTML = attributes[key]
      } else {
        element.setAttribute(key, attributes[key])
      }
    })

    if (content) {
      element.textContent = content
    }

    return element
  },

  getElementPosition: (element) => {
    const rect = element.getBoundingClientRect()
    return {
      top: rect.top + window.pageYOffset,
      left: rect.left + window.pageXOffset,
      width: rect.width,
      height: rect.height,
    }
  },

  isElementInViewport: (element) => {
    const rect = element.getBoundingClientRect()
    return (
      rect.top >= 0 &&
      rect.left >= 0 &&
      rect.bottom <= (window.innerHeight || document.documentElement.clientHeight) &&
      rect.right <= (window.innerWidth || document.documentElement.clientWidth)
    )
  },

  smoothScrollTo: function (element, duration = 1000) {
    const targetPosition = this.getElementPosition(element).top
    const startPosition = window.pageYOffset
    const distance = targetPosition - startPosition
    let startTime = null

    function animation(currentTime) {
      if (startTime === null) startTime = currentTime
      const timeElapsed = currentTime - startTime
      const run = easeInOutQuad(timeElapsed, startPosition, distance, duration)
      window.scrollTo(0, run)
      if (timeElapsed < duration) requestAnimationFrame(animation)
    }

    function easeInOutQuad(t, b, c, d) {
      t /= d / 2
      if (t < 1) return (c / 2) * t * t + b
      t--
      return (-c / 2) * (t * (t - 2) - 1) + b
    }

    requestAnimationFrame(animation)
  },
}

// Animation utilities
const AnimationUtils = {
  fadeIn: (element, duration = 300) => {
    element.style.opacity = "0"
    element.style.display = "block"

    let start = null
    function animate(timestamp) {
      if (!start) start = timestamp
      const progress = timestamp - start
      const opacity = Math.min(progress / duration, 1)

      element.style.opacity = opacity

      if (progress < duration) {
        requestAnimationFrame(animate)
      }
    }

    requestAnimationFrame(animate)
  },

  fadeOut: (element, duration = 300) => {
    let start = null
    const initialOpacity = Number.parseFloat(getComputedStyle(element).opacity)

    function animate(timestamp) {
      if (!start) start = timestamp
      const progress = timestamp - start
      const opacity = Math.max(initialOpacity - progress / duration, 0)

      element.style.opacity = opacity

      if (progress < duration) {
        requestAnimationFrame(animate)
      } else {
        element.style.display = "none"
      }
    }

    requestAnimationFrame(animate)
  },

  slideDown: (element, duration = 300) => {
    element.style.height = "0"
    element.style.overflow = "hidden"
    element.style.display = "block"

    const targetHeight = element.scrollHeight
    let start = null

    function animate(timestamp) {
      if (!start) start = timestamp
      const progress = timestamp - start
      const height = Math.min((progress / duration) * targetHeight, targetHeight)

      element.style.height = height + "px"

      if (progress < duration) {
        requestAnimationFrame(animate)
      } else {
        element.style.height = "auto"
        element.style.overflow = "visible"
      }
    }

    requestAnimationFrame(animate)
  },

  slideUp: (element, duration = 300) => {
    const initialHeight = element.offsetHeight
    element.style.height = initialHeight + "px"
    element.style.overflow = "hidden"

    let start = null

    function animate(timestamp) {
      if (!start) start = timestamp
      const progress = timestamp - start
      const height = Math.max(initialHeight - (progress / duration) * initialHeight, 0)

      element.style.height = height + "px"

      if (progress < duration) {
        requestAnimationFrame(animate)
      } else {
        element.style.display = "none"
        element.style.height = "auto"
        element.style.overflow = "visible"
      }
    }

    requestAnimationFrame(animate)
  },
}

// Storage utilities
const StorageUtils = {
  set: (key, value, type = "localStorage") => {
    try {
      const storage = type === "sessionStorage" ? sessionStorage : localStorage
      storage.setItem(key, JSON.stringify(value))
      return true
    } catch (error) {
      console.error("Storage error:", error)
      return false
    }
  },

  get: (key, defaultValue = null, type = "localStorage") => {
    try {
      const storage = type === "sessionStorage" ? sessionStorage : localStorage
      const item = storage.getItem(key)
      return item ? JSON.parse(item) : defaultValue
    } catch (error) {
      console.error("Storage error:", error)
      return defaultValue
    }
  },

  remove: (key, type = "localStorage") => {
    try {
      const storage = type === "sessionStorage" ? sessionStorage : localStorage
      storage.removeItem(key)
      return true
    } catch (error) {
      console.error("Storage error:", error)
      return false
    }
  },

  clear: (type = "localStorage") => {
    try {
      const storage = type === "sessionStorage" ? sessionStorage : localStorage
      storage.clear()
      return true
    } catch (error) {
      console.error("Storage error:", error)
      return false
    }
  },
}

// Form utilities
const FormUtils = {
  serialize: (form) => {
    const formData = new FormData(form)
    const data = {}

    for (const [key, value] of formData.entries()) {
      if (data[key]) {
        if (Array.isArray(data[key])) {
          data[key].push(value)
        } else {
          data[key] = [data[key], value]
        }
      } else {
        data[key] = value
      }
    }

    return data
  },

  validate: function (form, rules) {
    const errors = {}
    const data = this.serialize(form)

    Object.keys(rules).forEach((field) => {
      const rule = rules[field]
      const value = data[field]

      if (rule.required && (!value || value.trim() === "")) {
        errors[field] = rule.message || `${field} is required`
      } else if (value && rule.pattern && !rule.pattern.test(value)) {
        errors[field] = rule.message || `${field} is invalid`
      } else if (value && rule.minLength && value.length < rule.minLength) {
        errors[field] = rule.message || `${field} must be at least ${rule.minLength} characters`
      } else if (value && rule.maxLength && value.length > rule.maxLength) {
        errors[field] = rule.message || `${field} must be no more than ${rule.maxLength} characters`
      }
    })

    return {
      isValid: Object.keys(errors).length === 0,
      errors: errors,
      data: data,
    }
  },

  showErrors: (form, errors) => {
    // Clear existing errors
    const existingErrors = form.querySelectorAll(".field-error")
    existingErrors.forEach((error) => error.remove())

    // Show new errors
    Object.keys(errors).forEach((field) => {
      const input = form.querySelector(`[name="${field}"]`)
      if (input) {
        const errorElement = DOMUtils.createElement(
          "div",
          {
            className: "field-error",
            style: "color: #ef4444; font-size: 0.875rem; margin-top: 0.25rem;",
          },
          errors[field],
        )

        input.parentNode.appendChild(errorElement)
        input.style.borderColor = "#ef4444"
      }
    })
  },

  clearErrors: (form) => {
    const errors = form.querySelectorAll(".field-error")
    errors.forEach((error) => error.remove())

    const inputs = form.querySelectorAll("input, select, textarea")
    inputs.forEach((input) => {
      input.style.borderColor = ""
    })
  },
}

// URL utilities
const URLUtils = {
  getParams: () => {
    const params = {}
    const urlParams = new URLSearchParams(window.location.search)

    for (const [key, value] of urlParams.entries()) {
      params[key] = value
    }

    return params
  },

  setParam: (key, value) => {
    const url = new URL(window.location)
    url.searchParams.set(key, value)
    window.history.pushState({}, "", url)
  },

  removeParam: (key) => {
    const url = new URL(window.location)
    url.searchParams.delete(key)
    window.history.pushState({}, "", url)
  },

  buildQuery: (params) =>
    Object.keys(params)
      .map((key) => `${encodeURIComponent(key)}=${encodeURIComponent(params[key])}`)
      .join("&"),
}

// Device detection utilities
const DeviceUtils = {
  isMobile: () => /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent),

  isTablet: () =>
    /iPad|Android|webOS|iPhone|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent) &&
    window.innerWidth >= 768,

  isDesktop: function () {
    return !this.isMobile() && !this.isTablet()
  },

  getScreenSize: () => {
    const width = window.innerWidth

    if (width < 480) return "mobile"
    if (width < 768) return "mobile-large"
    if (width < 1024) return "tablet"
    if (width < 1200) return "desktop"
    return "desktop-large"
  },
}

// Export utilities for use in other files
window.DateUtils = DateUtils
window.StringUtils = StringUtils
window.DOMUtils = DOMUtils
window.AnimationUtils = AnimationUtils
window.StorageUtils = StorageUtils
window.FormUtils = FormUtils
window.URLUtils = URLUtils
window.DeviceUtils = DeviceUtils
