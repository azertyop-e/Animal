import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

// Enregistrer le plugin ScrollTrigger
gsap.registerPlugin(ScrollTrigger)

/**
 * Animation du hero pour le site "Le Chien"
 * Gère les animations d'entrée et les effets de parallaxe
 */
export default class HeroAnimation {
  constructor() {
    this.hero = document.querySelector('.hero')
    this.heroTitle = document.querySelector('.hero-title')
    this.heroSubtitle = document.querySelector('.hero-subtitle')
    this.divider = document.querySelector('.divider')
    this.heroImg = document.querySelector('.hero-img')
    this.heroOverlay = document.querySelector('.hero-overlay')
    
    this.init()
  }

  init() {
    if (!this.hero) return
    
    this.setInitialStates()
    this.createAnimations()
    this.setupParallax()
    this.setupScrollEffects()
    this.setupHoverEffects()
    this.setupSectionReveals()
    this.setupImageAnimations()
  }

  /**
   * Définit les états initiaux des éléments
   */
  setInitialStates() {
    // Masquer les éléments initialement
    gsap.set([this.heroTitle, this.heroSubtitle], {
      opacity: 0,
      y: 50
    })
    
    gsap.set(this.divider, {
      scaleX: 0,
      transformOrigin: 'left center'
    })
    
    gsap.set(this.heroImg, {
      scale: 1.1,
      filter: 'blur(2px)'
    })
    
    gsap.set(this.heroOverlay, {
      opacity: 0.3
    })
  }

  /**
   * Crée les animations d'entrée
   */
  createAnimations() {
    const tl = gsap.timeline({ delay: 0.5 })
    
    // Animation de l'image de fond
    tl.to(this.heroImg, {
      scale: 1,
      filter: 'blur(0px)',
      duration: 2,
      ease: 'power2.out'
    })
    .to(this.heroOverlay, {
      opacity: 0.4,
      duration: 1.5,
      ease: 'power2.out'
    }, '-=1.5')
    
    // Animation du titre
    tl.to(this.heroTitle, {
      opacity: 1,
      y: 0,
      duration: 1.2,
      ease: 'power3.out'
    }, '-=1')
    
    // Animation du divider
    tl.to(this.divider, {
      scaleX: 1,
      duration: 0.8,
      ease: 'power2.out'
    }, '-=0.5')
    
    // Animation du sous-titre
    tl.to(this.heroSubtitle, {
      opacity: 1,
      y: 0,
      duration: 1,
      ease: 'power2.out'
    }, '-=0.3')
  }

  /**
   * Configure les effets de parallaxe
   */
  setupParallax() {
    if (!this.heroImg) return
    
    // Parallaxe de l'image de fond
    gsap.to(this.heroImg, {
      yPercent: -20,
      ease: 'none',
      scrollTrigger: {
        trigger: this.hero,
        start: 'top bottom',
        end: 'bottom top',
        scrub: 1
      }
    })
    
    // Parallaxe du contenu
    gsap.to([this.heroTitle, this.heroSubtitle], {
      yPercent: -30,
      ease: 'none',
      scrollTrigger: {
        trigger: this.hero,
        start: 'top bottom',
        end: 'bottom top',
        scrub: 1
      }
    })
  }

  /**
   * Configure les effets de scroll
   */
  setupScrollEffects() {
    // Animation de sortie du hero
    gsap.to(this.hero, {
      opacity: 0,
      scale: 0.95,
      ease: 'power2.out',
      scrollTrigger: {
        trigger: this.hero,
        start: 'top top',
        end: 'bottom top',
        scrub: 1
      }
    })
    
    // Animation de la navigation
    const nav = document.querySelector('.site-nav')
    if (nav) {
      gsap.from(nav, {
        y: -100,
        opacity: 0,
        duration: 0.8,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: this.hero,
          start: 'top top',
          toggleActions: 'play none none reverse'
        }
      })
    }
  }

  /**
   * Animation de hover pour les éléments interactifs
   */
  setupHoverEffects() {
    const interactiveElements = document.querySelectorAll('.nav-link, .feature-item')
    
    interactiveElements.forEach(el => {
      el.addEventListener('mouseenter', () => {
        gsap.to(el, {
          scale: 1.05,
          duration: 0.3,
          ease: 'power2.out'
        })
      })
      
      el.addEventListener('mouseleave', () => {
        gsap.to(el, {
          scale: 1,
          duration: 0.3,
          ease: 'power2.out'
        })
      })
    })
  }

  /**
   * Animation de révélation des sections
   */
  setupSectionReveals() {
    const sections = document.querySelectorAll('.breed-section')
    
    sections.forEach(section => {
      gsap.from(section, {
        opacity: 0,
        y: 50,
        duration: 1.2,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: section,
          start: 'top 80%',
          end: 'bottom 20%',
          toggleActions: 'play none none reverse'
        }
      })
    })
  }

  /**
   * Animation des images au scroll
   */
  setupImageAnimations() {
    const images = document.querySelectorAll('.media-img')
    
    images.forEach(img => {
      const section = img.closest('.breed-section')
      if (!section) return
      
      gsap.from(img, {
        scale: 1.1,
        opacity: 0,
        y: 30,
        duration: 1.2,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: section,
          start: 'top 80%',
          end: 'bottom 20%',
          toggleActions: 'play none none reverse'
        }
      })
    })
  }

  /**
   * Détruit les animations (pour le nettoyage)
   */
  destroy() {
    ScrollTrigger.getAll().forEach(trigger => trigger.kill())
  }
}
