import { gsap } from 'gsap'

/**
 * Animation de cursor personnalisée pour le site "Le Chien"
 * Cursor moderne avec effets de hover et animations fluides
 */
export default class CursorAnimation {
  constructor() {
    this.cursor = null
    this.cursorFollower = null
    this.isHovering = false
    this.init()
  }

  init() {
    this.createCursor()
    this.addEventListeners()
    this.animateIn()
  }

  /**
   * Création des éléments du cursor
   */
  createCursor() {
    // Cursor principal
    this.cursor = document.createElement('div')
    this.cursor.className = 'custom-cursor'
    this.cursor.innerHTML = '<div class="cursor-dot"></div>'
    
    // Cursor follower
    this.cursorFollower = document.createElement('div')
    this.cursorFollower.className = 'cursor-follower'
    
    // Ajout au DOM
    document.body.appendChild(this.cursor)
    document.body.appendChild(this.cursorFollower)
    
    // Masquer le cursor par défaut
    document.body.style.cursor = 'none'
  }

  /**
   * Ajout des événements
   */
  addEventListeners() {
    // Suivi de la souris
    document.addEventListener('mousemove', (e) => {
      this.updatePosition(e.clientX, e.clientY)
    })

    // Éléments interactifs
    const interactiveElements = document.querySelectorAll(
      'a, button, .nav-link, .feature-item, .stat-card, .media-4x3, .hero-title, .section-title'
    )
    
    interactiveElements.forEach(el => {
      el.addEventListener('mouseenter', () => this.onHover())
      el.addEventListener('mouseleave', () => this.onLeave())
    })

    // Gestion de la visibilité
    document.addEventListener('mouseleave', () => this.hide())
    document.addEventListener('mouseenter', () => this.show())
  }

  /**
   * Mise à jour de la position du cursor
   */
  updatePosition(x, y) {
    gsap.to(this.cursor, {
      x: x,
      y: y,
      duration: 0.1,
      ease: 'power2.out'
    })
    
    gsap.to(this.cursorFollower, {
      x: x,
      y: y,
      duration: 0.3,
      ease: 'power2.out'
    })
  }

  /**
   * Effet de hover
   */
  onHover() {
    this.isHovering = true
    gsap.to(this.cursor, {
      scale: 0.5,
      duration: 0.3,
      ease: 'power2.out'
    })
    
    gsap.to(this.cursorFollower, {
      scale: 2,
      duration: 0.3,
      ease: 'power2.out'
    })
  }

  /**
   * Fin de l'effet de hover
   */
  onLeave() {
    this.isHovering = false
    gsap.to(this.cursor, {
      scale: 1,
      duration: 0.3,
      ease: 'power2.out'
    })
    
    gsap.to(this.cursorFollower, {
      scale: 1,
      duration: 0.3,
      ease: 'power2.out'
    })
  }

  /**
   * Affichage du cursor
   */
  show() {
    gsap.to([this.cursor, this.cursorFollower], {
      opacity: 1,
      duration: 0.3,
      ease: 'power2.out'
    })
  }

  /**
   * Masquage du cursor
   */
  hide() {
    gsap.to([this.cursor, this.cursorFollower], {
      opacity: 0,
      duration: 0.3,
      ease: 'power2.out'
    })
  }

  /**
   * Animation d'entrée
   */
  animateIn() {
    gsap.from([this.cursor, this.cursorFollower], {
      scale: 0,
      duration: 0.5,
      ease: 'back.out(1.7)',
      delay: 0.5
    })
  }
}
