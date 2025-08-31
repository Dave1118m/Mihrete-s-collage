// ===== MAIN JAVASCRIPT FILE =====

document.addEventListener("DOMContentLoaded", () => {
  // Initialize all functionality
  initializeNavigation()
  initializeThemeToggle()
  initializeForms()
  initializeCourseFilters()
  initializeEventRegistration()
  initializeScrollEffects()
})

// ===== NAVIGATION FUNCTIONALITY =====
function initializeNavigation() {
  const hamburger = document.getElementById("hamburger")
  const navMenu = document.querySelector(".nav-menu")

  if (hamburger && navMenu) {
    hamburger.addEventListener("click", () => {
      hamburger.classList.toggle("active")
      navMenu.classList.toggle("active")
    })

    // Close menu when clicking on a link
    const navLinks = document.querySelectorAll(".nav-link")
    navLinks.forEach((link) => {
      link.addEventListener("click", () => {
        hamburger.classList.remove("active")
        navMenu.classList.remove("active")
      })
    })

    // Close menu when clicking outside
    document.addEventListener("click", (event) => {
      if (!hamburger.contains(event.target) && !navMenu.contains(event.target)) {
        hamburger.classList.remove("active")
        navMenu.classList.remove("active")
      }
    })
  }
}

// ===== THEME TOGGLE FUNCTIONALITY =====
function initializeThemeToggle() {
  const themeToggle = document.getElementById("themeToggle")
  const body = document.body

  // Check for saved theme preference or default to light mode
  const currentTheme = localStorage.getItem("theme") || "light"
  body.setAttribute("data-theme", currentTheme)
  updateThemeToggleIcon(currentTheme)

  if (themeToggle) {
    themeToggle.addEventListener("click", () => {
      const currentTheme = body.getAttribute("data-theme")
      const newTheme = currentTheme === "dark" ? "light" : "dark"

      body.setAttribute("data-theme", newTheme)
      localStorage.setItem("theme", newTheme)
      updateThemeToggleIcon(newTheme)
    })
  }
}

function updateThemeToggleIcon(theme) {
  const themeToggle = document.getElementById("themeToggle")
  if (themeToggle) {
    themeToggle.textContent = theme === "dark" ? "☀️" : "🌙"
  }
}

// ===== FORM HANDLING =====
function initializeForms() {
  // Contact Form
  const contactForm = document.getElementById("contactForm")
  if (contactForm) {
    contactForm.addEventListener("submit", handleContactForm)
  }

  // Inquiry Form
  const inquiryForm = document.getElementById("inquiryForm")
  if (inquiryForm) {
    inquiryForm.addEventListener("submit", handleInquiryForm)
  }

  // Registration Form
  const registrationForm = document.getElementById("registrationForm")
  if (registrationForm) {
    registrationForm.addEventListener("submit", handleRegistrationForm)
  }
}

function handleContactForm(event) {
  event.preventDefault()

  const formData = new FormData(event.target)
  const data = Object.fromEntries(formData)

  // Validate form
  if (validateContactForm(data)) {
    // Simulate form submission
    showNotification("Message sent successfully! We will get back to you soon.", "success")
    event.target.reset()
  }
}

function handleInquiryForm(event) {
  event.preventDefault()

  const formData = new FormData(event.target)
  const data = Object.fromEntries(formData)

  // Validate form
  if (validateInquiryForm(data)) {
    // Simulate form submission
    showNotification("Inquiry submitted successfully! Our admissions team will contact you soon.", "success")
    event.target.reset()
  }
}

function handleRegistrationForm(event) {
  event.preventDefault()

  const formData = new FormData(event.target)
  const data = Object.fromEntries(formData)

  // Validate form
  if (validateRegistrationForm(data)) {
    // Simulate form submission
    showNotification("Registration successful! You will receive a confirmation email shortly.", "success")
    closeModal()
    event.target.reset()
  }
}

// ===== FORM VALIDATION =====
function validateContactForm(data) {
  const errors = []

  if (!data.name || data.name.trim().length < 2) {
    errors.push("Name must be at least 2 characters long")
  }

  if (!data.email || !isValidEmail(data.email)) {
    errors.push("Please enter a valid email address")
  }

  if (!data.subject) {
    errors.push("Please select a subject")
  }

  if (!data.message || data.message.trim().length < 10) {
    errors.push("Message must be at least 10 characters long")
  }

  if (errors.length > 0) {
    showNotification(errors.join("\n"), "error")
    return false
  }

  return true
}

function validateInquiryForm(data) {
  const errors = []

  if (!data.firstName || data.firstName.trim().length < 2) {
    errors.push("First name is required")
  }

  if (!data.lastName || data.lastName.trim().length < 2) {
    errors.push("Last name is required")
  }

  if (!data.email || !isValidEmail(data.email)) {
    errors.push("Please enter a valid email address")
  }

  if (!data.phone || data.phone.trim().length < 10) {
    errors.push("Please enter a valid phone number")
  }

  if (!data.program) {
    errors.push("Please select a program")
  }

  if (errors.length > 0) {
    showNotification(errors.join("\n"), "error")
    return false
  }

  return true
}

function validateRegistrationForm(data) {
  const errors = []

  if (!data.studentName || data.studentName.trim().length < 2) {
    errors.push("Full name is required")
  }

  if (!data.studentEmail || !isValidEmail(data.studentEmail)) {
    errors.push("Please enter a valid email address")
  }

  if (!data.studentPhone || data.studentPhone.trim().length < 10) {
    errors.push("Please enter a valid phone number")
  }

  if (errors.length > 0) {
    showNotification(errors.join("\n"), "error")
    return false
  }

  return true
}

function isValidEmail(email) {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  return emailRegex.test(email)
}

// ===== COURSE FILTERS =====
function initializeCourseFilters() {
  const filterButtons = document.querySelectorAll(".filter-btn")
  const courseCards = document.querySelectorAll(".course-card")

  filterButtons.forEach((button) => {
    button.addEventListener("click", function () {
      const filter = this.getAttribute("data-filter")

      // Update active button
      filterButtons.forEach((btn) => btn.classList.remove("active"))
      this.classList.add("active")

      // Filter courses
      courseCards.forEach((card) => {
        const category = card.getAttribute("data-category")

        if (filter === "all" || category === filter) {
          card.style.display = "block"
          card.style.animation = "fadeIn 0.5s ease-in-out"
        } else {
          card.style.display = "none"
        }
      })
    })
  })
}

// ===== EVENT REGISTRATION MODAL =====
function initializeEventRegistration() {
  const registerButtons = document.querySelectorAll(".event-register")
  const modal = document.getElementById("registrationModal")
  const closeBtn = document.querySelector(".modal-close")
  const cancelBtn = document.querySelector(".modal-cancel")
  const eventNameInput = document.getElementById("eventName")

  registerButtons.forEach((button) => {
    button.addEventListener("click", function () {
      const eventCard = this.closest(".event-card")
      const eventTitle = eventCard.querySelector("h3").textContent

      if (eventNameInput) {
        eventNameInput.value = eventTitle
      }

      openModal()
    })
  })

  if (closeBtn) {
    closeBtn.addEventListener("click", closeModal)
  }

  if (cancelBtn) {
    cancelBtn.addEventListener("click", closeModal)
  }

  // Close modal when clicking outside
  if (modal) {
    modal.addEventListener("click", (event) => {
      if (event.target === modal) {
        closeModal()
      }
    })
  }
}

function openModal() {
  const modal = document.getElementById("registrationModal")
  if (modal) {
    modal.classList.add("active")
    document.body.style.overflow = "hidden"
  }
}

function closeModal() {
  const modal = document.getElementById("registrationModal")
  if (modal) {
    modal.classList.remove("active")
    document.body.style.overflow = "auto"
  }
}

// ===== SCROLL EFFECTS =====
function initializeScrollEffects() {
  // Smooth scrolling for anchor links
  const anchorLinks = document.querySelectorAll('a[href^="#"]')
  anchorLinks.forEach((link) => {
    link.addEventListener("click", function (event) {
      event.preventDefault()
      const targetId = this.getAttribute("href").substring(1)
      const targetElement = document.getElementById(targetId)

      if (targetElement) {
        targetElement.scrollIntoView({
          behavior: "smooth",
          block: "start",
        })
      }
    })
  })

  // Add scroll-to-top functionality
  createScrollToTopButton()
}

function createScrollToTopButton() {
  const scrollButton = document.createElement("button")
  scrollButton.innerHTML = "↑"
  scrollButton.className = "scroll-to-top"
  scrollButton.style.cssText = `
        position: fixed;
        bottom: 20px;
        right: 20px;
        width: 50px;
        height: 50px;
        border-radius: 50%;
        background-color: var(--primary-color);
        color: white;
        border: none;
        font-size: 20px;
        cursor: pointer;
        opacity: 0;
        visibility: hidden;
        transition: all 0.3s ease;
        z-index: 1000;
    `

  document.body.appendChild(scrollButton)

  // Show/hide button based on scroll position
  window.addEventListener("scroll", () => {
    if (window.pageYOffset > 300) {
      scrollButton.style.opacity = "1"
      scrollButton.style.visibility = "visible"
    } else {
      scrollButton.style.opacity = "0"
      scrollButton.style.visibility = "hidden"
    }
  })

  // Scroll to top when clicked
  scrollButton.addEventListener("click", () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    })
  })
}

// ===== NOTIFICATION SYSTEM =====
function showNotification(message, type = "info") {
  // Remove existing notifications
  const existingNotifications = document.querySelectorAll(".notification")
  existingNotifications.forEach((notification) => notification.remove())

  // Create notification element
  const notification = document.createElement("div")
  notification.className = `notification notification-${type}`
  notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 1rem 1.5rem;
        border-radius: 8px;
        color: white;
        font-weight: 500;
        z-index: 2000;
        max-width: 400px;
        word-wrap: break-word;
        box-shadow: var(--shadow-lg);
        animation: slideIn 0.3s ease-out;
    `

  // Set background color based on type
  const colors = {
    success: "#10b981",
    error: "#ef4444",
    warning: "#f59e0b",
    info: "#3b82f6",
  }
  notification.style.backgroundColor = colors[type] || colors.info

  // Set message
  notification.textContent = message

  // Add to page
  document.body.appendChild(notification)

  // Auto remove after 5 seconds
  setTimeout(() => {
    notification.style.animation = "slideOut 0.3s ease-in"
    setTimeout(() => {
      if (notification.parentNode) {
        notification.remove()
      }
    }, 300)
  }, 5000)

  // Add click to dismiss
  notification.addEventListener("click", function () {
    this.style.animation = "slideOut 0.3s ease-in"
    setTimeout(() => {
      if (this.parentNode) {
        this.remove()
      }
    }, 300)
  })
}

// ===== UTILITY FUNCTIONS =====
function debounce(func, wait) {
  let timeout
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout)
      func(...args)
    }
    clearTimeout(timeout)
    timeout = setTimeout(later, wait)
  }
}

function throttle(func, limit) {
  let inThrottle
  return function () {
    const args = arguments
    
    if (!inThrottle) {
      func.apply(this, args)
      inThrottle = true
      setTimeout(() => (inThrottle = false), limit)
    }
  }
}

// ===== CSS ANIMATIONS =====
const style = document.createElement("style")
style.textContent = `
    @keyframes fadeIn {
        from { opacity: 0; transform: translateY(20px); }
        to { opacity: 1; transform: translateY(0); }
    }

    @keyframes slideIn {
        from { transform: translateX(100%); opacity: 0; }
        to { transform: translateX(0); opacity: 1; }
    }

    @keyframes slideOut {
        from { transform: translateX(0); opacity: 1; }
        to { transform: translateX(100%); opacity: 0; }
    }

    .scroll-to-top:hover {
        background-color: var(--secondary-color) !important;
        transform: translateY(-2px);
    }
`
document.head.appendChild(style)
