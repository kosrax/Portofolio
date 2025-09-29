// Mobile Navigation Toggle
document.addEventListener("DOMContentLoaded", () => {
  const mobileMenu = document.getElementById("mobile-menu")
  const navMenu = document.getElementById("nav-menu")

  if (mobileMenu && navMenu) {
    mobileMenu.addEventListener("click", () => {
      mobileMenu.classList.toggle("active")
      navMenu.classList.toggle("active")
    })

    // Close mobile menu when clicking on a link
    document.querySelectorAll(".nav-link").forEach((link) => {
      link.addEventListener("click", () => {
        mobileMenu.classList.remove("active")
        navMenu.classList.remove("active")
      })
    })
  }

  // Active nav link update using Intersection Observer
  const navLinks = document.querySelectorAll(".nav-link")
  const sections = document.querySelectorAll("section[id]")

  if (navLinks.length > 0 && sections.length > 0) {
    const sectionObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const id = entry.target.getAttribute("id")
          const navLink = document.querySelector(`.nav-link[href="#${id}"]`)
          if (entry.isIntersecting) {
            navLinks.forEach((link) => link.classList.remove("active"))
            if (navLink) navLink.classList.add("active")
          }
        })
      },
      {
        root: null,
        rootMargin: "-70px 0px -30% 0px", // Adjusted root margin to account for navbar height
        threshold: 0.3, // Reduced threshold for better section detection
      },
    )

    sections.forEach((section) => sectionObserver.observe(section))
  }



  // Initialize animations
  initializeAnimations()

  // Initialize typing animation
  const heroTitle = document.querySelector(".hero-title")
  if (heroTitle) {
    const originalText = heroTitle.textContent
    typeWriter(heroTitle, originalText, 80)
  }

  // Initialize theme toggle
  createThemeToggle()

  // Performance optimization: Lazy load images
  const images = document.querySelectorAll('img[src*="placeholder.svg"]')

  if (images.length > 0) {
    const imageObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const img = entry.target
          img.style.opacity = "0"
          img.style.transition = "opacity 0.3s ease"

          // Simulate image loading
          setTimeout(() => {
            img.style.opacity = "1"
          }, 200)

          imageObserver.unobserve(img)
        }
      })
    })

    images.forEach((img) => imageObserver.observe(img))
  }

  console.log("Portfolio website loaded successfully! 🚀")
})

// Email validation helper
function isValidEmail(email) {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  return emailRegex.test(email)
}

// Notification system
function showNotification(message, type = "info") {
  // Remove existing notifications
  const existingNotification = document.querySelector(".notification")
  if (existingNotification) {
    existingNotification.remove()
  }

  // Create notification element
  const notification = document.createElement("div")
  notification.className = `notification notification-${type}`
  notification.innerHTML = `
        <div class="notification-content">
            <span class="notification-message">${message}</span>
            <button class="notification-close">&times;</button>
        </div>
    `

  // Add styles
  notification.style.cssText = `
        position: fixed;
        top: 90px;
        right: 20px;
        background-color: ${type === "success" ? "#10b981" : type === "error" ? "#e53e3e" : "#f1f5f9"};
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 0.5rem;
        box-shadow: 0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1);
        z-index: 1001;
        transform: translateX(100%);
        transition: transform 0.3s ease;
        max-width: 400px;
    `

  const notificationContent = notification.querySelector(".notification-content")
  notificationContent.style.cssText = `
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 1rem;
    `

  const closeButton = notification.querySelector(".notification-close")
  closeButton.style.cssText = `
        background: none;
        border: none;
        color: white;
        font-size: 1.5rem;
        cursor: pointer;
        padding: 0;
        line-height: 1;
    `

  // Add to DOM
  document.body.appendChild(notification)

  // Animate in
  setTimeout(() => {
    notification.style.transform = "translateX(0)"
  }, 100)

  // Auto remove after 5 seconds
  const autoRemove = setTimeout(() => {
    removeNotification(notification)
  }, 5000)

  // Close button functionality
  closeButton.addEventListener("click", () => {
    clearTimeout(autoRemove)
    removeNotification(notification)
  })
}

function removeNotification(notification) {
  notification.style.transform = "translateX(100%)"
  setTimeout(() => {
    if (notification.parentNode) {
      notification.parentNode.removeChild(notification)
    }
  }, 300)
}

function initializeAnimations() {
  // Intersection Observer for animations
  const observerOptions = {
    threshold: 0.1,
    rootMargin: "0px 0px -50px 0px",
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = "1"
        entry.target.style.transform = "translateY(0)"
      }
    })
  }, observerOptions)

  const animatedElements = document.querySelectorAll(".project-card, .timeline-item, .skill-category")

  animatedElements.forEach((el) => {
    el.style.opacity = "0"
    el.style.transform = "translateY(20px)"
    el.style.transition = "opacity 0.6s ease, transform 0.6s ease"
    observer.observe(el)
  })
}

// Typing animation for hero title
function typeWriter(element, text, speed = 100) {
  let i = 0
  element.innerHTML = ""

  function type() {
    if (i < text.length) {
      element.innerHTML += text.charAt(i)
      i++
      setTimeout(type, speed)
    }
  }

  type()
}

// Theme toggle functionality
function createThemeToggle() {
  const themeToggle = document.createElement("button")
  themeToggle.innerHTML = "🌙"
  themeToggle.className = "theme-toggle"
  themeToggle.style.cssText = `
        position: fixed;
        bottom: 20px;
        right: 20px;
        width: 50px;
        height: 50px;
        border-radius: 50%;
        border: none;
        background-color: #1e293b;
        color: #f8fafc;
        font-size: 1.5rem;
        cursor: pointer;
        box-shadow: 0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1);
        z-index: 1000;
        transition: all 0.3s ease;
    `

  themeToggle.addEventListener("click", () => {
    document.body.classList.toggle("light-theme")
    themeToggle.innerHTML = document.body.classList.contains("light-theme") ? "☀️" : "🌙"
  })

  document.body.appendChild(themeToggle)
}

// Keyboard navigation support
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    const mobileMenu = document.getElementById("mobile-menu")
    const navMenu = document.getElementById("nav-menu")

    // Close mobile menu if open
    if (navMenu && navMenu.classList.contains("active")) {
      if (mobileMenu) mobileMenu.classList.remove("active")
      navMenu.classList.remove("active")
    }

    // Remove any notifications
    const notification = document.querySelector(".notification")
    if (notification) {
      removeNotification(notification)
    }
  }
})
