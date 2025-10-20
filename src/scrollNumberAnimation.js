import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

// Enregistrer le plugin ScrollTrigger
gsap.registerPlugin(ScrollTrigger)

/**
 * Animation de défilement pour les numéros de section
 * Crée un effet de compteur animé qui s'active au scroll
 */
export default class ScrollNumberAnimation {
  constructor() {
    this.sectionNumbers = document.querySelectorAll('.section-number')
    this.navLinks = document.querySelectorAll('.nav-link')
    
    this.init()
  }

  init() {
    if (!this.sectionNumbers.length) return
    
    this.setupNumberAnimations()
    this.setupNavHighlighting()
    this.setupCounterEffect()
    this.enableAdvancedAnimations()
  }

  /**
   * Configure les animations des numéros de section
   */
  setupNumberAnimations() {
    this.sectionNumbers.forEach((number, index) => {
      gsap.from(number, {
        scale: 0.8,
        opacity: 0,
        duration: 0.8,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: number.closest('.breed-section'),
          start: 'top 80%',
          end: 'bottom 20%',
          toggleActions: 'play none none reverse'
        }
      })

      // Animation de hover au survol
      number.addEventListener('mouseenter', () => {
        gsap.to(number, {
          scale: 1.05,
          duration: 0.2,
          ease: 'power2.out'
        })
      })

      number.addEventListener('mouseleave', () => {
        gsap.to(number, {
          scale: 1,
          duration: 0.2,
          ease: 'power2.out'
        })
      })
    })
  }

  /**
   * Configure la mise en surbrillance des liens de navigation
   */
  setupNavHighlighting() {
    this.navLinks.forEach((link, index) => {
      const targetSection = document.querySelector(link.getAttribute('href'))
      if (!targetSection) return

      // Animation de la section correspondante
      ScrollTrigger.create({
        trigger: targetSection,
        start: 'top 60%',
        end: 'bottom 40%',
        onEnter: () => {
          gsap.to(link, {
            color: '#f59e0b',
            scale: 1.1,
            duration: 0.3,
            ease: 'power2.out'
          })
        },
        onLeave: () => {
          gsap.to(link, {
            color: '#737373',
            scale: 1,
            duration: 0.3,
            ease: 'power2.out'
          })
        },
        onEnterBack: () => {
          gsap.to(link, {
            color: '#f59e0b',
            scale: 1.1,
            duration: 0.3,
            ease: 'power2.out'
          })
        },
        onLeaveBack: () => {
          gsap.to(link, {
            color: '#737373',
            scale: 1,
            duration: 0.3,
            ease: 'power2.out'
          })
        }
      })
    })
  }

  /**
   * Crée un effet de compteur animé pour les numéros
   */
  setupCounterEffect() {
    this.sectionNumbers.forEach((number, index) => {
      const targetNumber = parseInt(number.textContent)
      
      gsap.from(number, {
        textContent: "00",
        duration: 1.2,
        ease: 'power2.out',
        snap: { textContent: 1 },
        onUpdate: function() {
          const currentValue = Math.round(this.targets()[0].textContent)
          this.targets()[0].textContent = currentValue < 10 ? `0${currentValue}` : currentValue.toString()
        },
        scrollTrigger: {
          trigger: number.closest('.breed-section'),
          start: 'top 80%',
          end: 'bottom 20%',
          toggleActions: 'play none none reverse'
        }
      })
    })
  }

  /**
   * Animation de mouvement subtil pour les numéros
   */
  setupMovementEffect() {
    this.sectionNumbers.forEach((number, index) => {
      gsap.to(number, {
        y: -5,
        duration: 2,
        ease: 'none',
        scrollTrigger: {
          trigger: number.closest('.breed-section'),
          start: 'top bottom',
          end: 'bottom top',
          scrub: 1
        }
      })
    })
  }

  /**
   * Effet de blur et focus pour les numéros
   */
  setupBlurEffect() {
    this.sectionNumbers.forEach((number, index) => {
      ScrollTrigger.create({
        trigger: number.closest('.breed-section'),
        start: 'top 80%',
        end: 'bottom 20%',
        onEnter: () => {
          gsap.to(number, {
            filter: 'blur(0px)',
            opacity: 1,
            duration: 0.4,
            ease: 'power2.out'
          })
        },
        onLeave: () => {
          gsap.to(number, {
            filter: 'blur(1px)',
            opacity: 0.8,
            duration: 0.4,
            ease: 'power2.out'
          })
        },
        onEnterBack: () => {
          gsap.to(number, {
            filter: 'blur(0px)',
            opacity: 1,
            duration: 0.4,
            ease: 'power2.out'
          })
        },
        onLeaveBack: () => {
          gsap.to(number, {
            filter: 'blur(1px)',
            opacity: 0.8,
            duration: 0.4,
            ease: 'power2.out'
          })
        }
      })
    })
  }

  /**
   * Animation de couleur progressive
   */
  setupColorAnimation() {
    this.sectionNumbers.forEach((number, index) => {
      ScrollTrigger.create({
        trigger: number.closest('.breed-section'),
        start: 'top 80%',
        end: 'bottom 20%',
        onEnter: () => {
          gsap.to(number, {
            color: '#f59e0b',
            textShadow: '0 0 15px rgba(245, 158, 11, 0.4)',
            duration: 0.5,
            ease: 'power2.out'
          })
        },
        onLeave: () => {
          gsap.to(number, {
            color: '#e5e5e5',
            textShadow: 'none',
            duration: 0.5,
            ease: 'power2.out'
          })
        },
        onEnterBack: () => {
          gsap.to(number, {
            color: '#f59e0b',
            textShadow: '0 0 15px rgba(245, 158, 11, 0.4)',
            duration: 0.5,
            ease: 'power2.out'
          })
        },
        onLeaveBack: () => {
          gsap.to(number, {
            color: '#e5e5e5',
            textShadow: 'none',
            duration: 0.5,
            ease: 'power2.out'
          })
        }
      })
    })
  }

  /**
   * Active toutes les animations
   */
  enableAdvancedAnimations() {
    this.setupMovementEffect()
    this.setupBlurEffect()
    this.setupColorAnimation()
  }

  /**
   * Détruit les animations (pour le nettoyage)
   */
  destroy() {
    ScrollTrigger.getAll().forEach(trigger => {
      if (trigger.trigger && trigger.trigger.closest('.breed-section')) {
        trigger.kill()
      }
    })
  }
}
