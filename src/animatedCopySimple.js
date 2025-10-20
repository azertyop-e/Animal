// Importation des modules GSAP nécessaires
import gsap from "gsap"; // Librairie d'animation
import { SplitText } from "gsap/SplitText"; // Plugin pour diviser le texte en lignes/mots/caractères

/**
 * Classe pour animer le texte avec un effet de révélation ligne par ligne
 * Utilise un effet de clip-path pour révéler progressivement chaque ligne au scroll
 */
export default class AnimatedCopySimple {
  constructor() {
    // Sélection de tous les éléments avec l'attribut data-animated-copy-simple
    this.elements = document.querySelectorAll("[data-animated-copy-simple]");
    // Sélection de tous les conteneurs avec l'attribut data-animated-copy-simple-container
    this.containers = document.querySelectorAll(
      "[data-animated-copy-simple-container]"
    );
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
   * avec l'attribut data-animated-copy-simple
   */
  initEls() {
    this.elements.forEach((el) => {
      this.split(el);
    });
  }

  /**
   * Initialise l'animation pour tous les enfants des conteneurs
   * avec l'attribut data-animated-copy-simple-container
   */
  initContainers() {
    this.containers.forEach((container) => {
      const els = container.children;

      // Traite chaque enfant du conteneur
      Array.from(els).forEach((el) => {
        this.split(el);
      });
    });
  }

  /**
   * Méthode principale pour diviser le texte en lignes et créer l'animation de révélation
   * @param {HTMLElement} el - L'élément HTML contenant le texte à animer
   */
  split(el) {
    // Tableau pour stocker toutes les lignes créées
    const lines = [];

    // Divise le texte en lignes avec SplitText
    const split = new SplitText(el, {
      type: "lines", // Type de division : par lignes
      mask: "lines", // Masque les lignes pour éviter les débordements
      linesClass: "line++", // Classe CSS avec incrémentation automatique (line1, line2, etc.)
    });

    // Gestion de l'indentation du texte (text-indent CSS)
    const computedStyle = window.getComputedStyle(el);
    const textIndent = computedStyle.textIndent;

    // Si l'élément a une indentation, l'applique à la première ligne et la supprime de l'élément
    if (textIndent && textIndent !== "0px") {
      if (split.lines.length > 0) {
        // Applique l'indentation à la première ligne uniquement
        split.lines[0].style.paddingLeft = textIndent;
      }
      // Supprime l'indentation de l'élément parent pour éviter la duplication
      el.style.textIndent = "0";
    }

    // Ajoute toutes les lignes créées au tableau
    lines.push(...split.lines);

    // Traite chaque ligne pour créer l'effet d'animation
    lines.forEach((line) => {
      // Crée une copie (clone) de la ligne originale
      const clone = line.cloneNode(true);
      // Ajoute le clone après la ligne originale dans le DOM
      line.parentNode.appendChild(clone);

      // Positionne le clone exactement au-dessus de la ligne originale
      gsap.set(clone, { position: "absolute", top: 0, left: 0 });

      // Rend la ligne originale semi-transparente (effet de fond)
      gsap.set(line, {
        opacity: 0.4, // 40% d'opacité pour créer un effet de "fantôme"
      });

      // Anime le clone avec un effet de révélation de gauche à droite
      gsap.fromTo(
        clone,
        // État initial : complètement masqué par clipPath (100% coupé à droite)
        { clipPath: "inset(0 100% 0 0)" },
        {
          // État final : complètement visible (0% coupé)
          clipPath: "inset(0 0% 0 0)",
          // Configuration du ScrollTrigger pour cette animation
          scrollTrigger: {
            trigger: line, // L'élément qui déclenche l'animation
            start: "top 80%", // Animation commence quand le haut atteint 80% du viewport
            end: "top 60%", // Animation se termine quand le haut atteint 60% du viewport
            scrub: 1, // Animation liée au scroll avec lissage
            ease: "none", // Pas d'easing pour une révélation linéaire
          },
        }
      );
    });
  }
}
