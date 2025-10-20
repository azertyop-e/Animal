// Importation des modules GSAP nécessaires
import gsap from "gsap"; // Librairie d'animation
import { SplitText } from "gsap/SplitText"; // Plugin pour diviser le texte en mots/caractères
import { ScrollTrigger } from "gsap/ScrollTrigger"; // Plugin pour déclencher des animations au scroll

/**
 * Classe pour animer le texte avec des changements de couleur en fonction du scroll
 * Le texte passe d'une couleur initiale à une couleur d'accent puis à une couleur finale
 */
export default class AnimatedCopy {
  constructor() {
    // Sélection de tous les éléments avec l'attribut data-animated-copy
    this.elements = document.querySelectorAll("[data-animated-copy]");
    // Sélection de tous les conteneurs avec l'attribut data-animated-copy-container
    this.containers = document.querySelectorAll(
      "[data-animated-copy-container]"
    );
    // Tableau pour stocker toutes les instances de ScrollTrigger créées
    this.scrollTriggers = [];
    // Initialisation de la classe
    this.init();
  }

  /**
   * Méthode d'initialisation principale
   * Lance l'animation pour les éléments directs et les conteneurs
   */
  init() {
    this.initEls();
    this.initContainers();
  }

  /**
   * Initialise l'animation pour tous les éléments directs
   * avec l'attribut data-animated-copy
   */
  initEls() {
    this.elements.forEach((el) => {
      this.animate(el);
    });
  }

  /**
   * Initialise l'animation pour tous les enfants des conteneurs
   * avec l'attribut data-animated-copy-container
   */
  initContainers() {
    this.containers.forEach((container) => {
      const els = container.children;

      // Anime chaque enfant du conteneur
      Array.from(els).forEach((el) => {
        this.animate(el);
      });
    });
  }

  /**
   * Méthode principale pour animer un élément de texte
   * @param {HTMLElement} el - L'élément HTML contenant le texte à animer
   */
  animate(el) {
    // Récupère les couleurs depuis data-attributes ou utilise les défauts
    const colorInitial = el.dataset.colorInitial || "#dddddd"; // Couleur de départ (gris clair)
    const colorAccent = el.dataset.colorAccent || "#f59e0b"; // Couleur d'accent (orange/ambre)
    const colorFinal = el.dataset.colorFinal || "#000000"; // Couleur finale (noir)

    // Première étape : divise le texte en mots
    const wordSplit = new SplitText(el, {
      type: "words",
      wordsClass: "word", // Classe CSS appliquée à chaque mot
    });

    // Deuxième étape : divise chaque mot en caractères individuels
    const charSplit = new SplitText(wordSplit.words, {
      type: "chars",
      charsClass: "char", // Classe CSS appliquée à chaque caractère
    });

    // Récupère tous les caractères créés
    const allChars = charSplit.chars;

    // Variables pour le suivi du scroll et des animations
    let lastScrollProgress = 0; // Progression précédente du scroll pour détecter la direction
    const colorTransitionTimers = new Map(); // Map pour gérer les timers de transition
    const completedChars = new Set(); // Set des caractères ayant terminé leur animation

    // Applique la couleur initiale à tous les caractères
    gsap.set(allChars, { color: colorInitial });

    /**
     * Fonction pour planifier la transition d'un caractère vers sa couleur finale
     * Utilise un délai pour créer l'effet de "traînée" après le passage en couleur d'accent
     * @param {HTMLElement} char - Le caractère à animer
     * @param {number} index - L'index du caractère dans le tableau
     */
    const scheduleFinalTransition = (char, index) => {
      // Annule le timer existant s'il y en a un pour ce caractère
      if (colorTransitionTimers.has(index)) {
        clearTimeout(colorTransitionTimers.get(index));
      }

      // Crée un nouveau timer pour la transition vers la couleur finale
      const timer = setTimeout(() => {
        // Vérifie que le caractère n'a pas déjà terminé son animation
        if (!completedChars.has(index)) {
          // Anime la transition vers la couleur finale
          gsap.to(char, {
            duration: 0.1, // Animation rapide (100ms)
            ease: "none", // Pas d'easing pour une transition linéaire
            color: colorFinal,
            onComplete: () => {
              // Marque le caractère comme terminé
              completedChars.add(index);
            },
          });
        }
        // Supprime le timer de la Map
        colorTransitionTimers.delete(index);
      }, 100); // Délai de 100ms pour créer l'effet de traînée

      // Stocke le timer dans la Map
      colorTransitionTimers.set(index, timer);
    };

    // Configuration du ScrollTrigger pour déclencher l'animation au scroll
    const st = ScrollTrigger.create({
      trigger: el, // L'élément qui déclenche l'animation
      start: "top 90%", // Animation commence quand le haut de l'élément atteint 80% de la hauteur viewport
      end: "top 60%", // Animation se termine quand le haut de l'élément atteint 20% de la hauteur viewport
      scrub: 1, // Animation liée au scroll (valeur = vitesse de lissage)
      onUpdate: (self) => {
        // Récupère la progression du scroll (0 à 1)
        const progress = self.progress;
        const totalChars = allChars.length;
        // Détermine la direction du scroll en comparant avec la progression précédente
        const isScrollingDown = progress >= lastScrollProgress;
        // Calcule l'index du caractère actuel basé sur la progression
        const currentCharIndex = Math.floor(progress * totalChars);

        // Parcourt tous les caractères pour appliquer les animations
        allChars.forEach((char, index) => {
          // Gestion du scroll vers le haut : remet les caractères à leur état initial
          if (!isScrollingDown && index >= currentCharIndex) {
            // Annule les timers de transition en cours
            if (colorTransitionTimers.has(index)) {
              clearTimeout(colorTransitionTimers.get(index));
              colorTransitionTimers.delete(index);
            }
            // Retire le caractère de la liste des caractères terminés
            completedChars.delete(index);
            // Remet immédiatement la couleur initiale
            gsap.set(char, { color: colorInitial });
            return;
          }

          // Si le caractère a déjà terminé son animation, on l'ignore
          if (completedChars.has(index)) {
            return;
          }

          // Applique les couleurs selon la progression du scroll
          if (index <= currentCharIndex) {
            // Le caractère est dans la zone active : applique la couleur d'accent
            gsap.set(char, { color: colorAccent });
            // Planifie la transition vers la couleur finale si pas déjà fait
            if (!colorTransitionTimers.has(index)) {
              scheduleFinalTransition(char, index);
            }
          } else {
            // Le caractère n'est pas encore atteint : garde la couleur initiale
            gsap.set(char, { color: colorInitial });
          }
        });

        // Sauvegarde la progression pour la prochaine frame
        lastScrollProgress = progress;
      },
    });

    // Ajoute ce ScrollTrigger à la liste pour pouvoir le nettoyer plus tard
    this.scrollTriggers.push(st);
  }

  /**
   * Méthode pour nettoyer toutes les animations et libérer les ressources
   * Utile quand on veut détruire l'instance ou changer de page
   */
  destroy() {
    // Tue tous les ScrollTriggers créés pour éviter les fuites mémoire
    this.scrollTriggers.forEach((st) => st.kill());
    // Vide le tableau des ScrollTriggers
    this.scrollTriggers = [];
  }
}
