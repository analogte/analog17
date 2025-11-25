// Culture Page Module
// Handles Thai phrase book and cultural information

let currentPhraseIndex = 0;

/**
 * Initialize culture page features
 */
function initCulturePage() {
    // Check if culture page elements exist
    const hasPhraseCard = document.querySelector('.phrase-card');
    const hasAccordion = document.querySelectorAll('.accordion-button').length > 0;

    if (!hasPhraseCard && !hasAccordion) return;

    if (hasPhraseCard) {
        initPhraseBook();
    }

    if (hasAccordion) {
        initCulturalTips();
    }

    console.log('✓ Culture page initialized');
}

/**
 * Initialize Thai phrase book
 */
function initPhraseBook() {
    const thaiText = document.getElementById('thai-text');
    const romanText = document.getElementById('roman-text');
    const englishText = document.getElementById('english-text');
    const nextBtn = document.getElementById('next-phrase');
    const prevBtn = document.getElementById('prev-phrase');
    const playBtn = document.getElementById('play-audio');

    if (!thaiText) return;

    // Get phrases from data loader
    const thaiPhrases = getPhrases();

    if (thaiPhrases.length === 0) {
        console.warn('No Thai phrases loaded');
        return;
    }

    // Display current phrase
    function displayPhrase() {
        const phrase = thaiPhrases[currentPhraseIndex];
        
        // Fade out
        thaiText.style.opacity = '0';
        romanText.style.opacity = '0';
        englishText.style.opacity = '0';

        setTimeout(() => {
            thaiText.textContent = phrase.thai;
            romanText.textContent = phrase.roman;
            englishText.textContent = phrase.english;

            // Fade in
            thaiText.style.opacity = '1';
            romanText.style.opacity = '1';
            englishText.style.opacity = '1';
        }, 300);
    }

    // Next phrase
    if (nextBtn) {
        nextBtn.addEventListener('click', () => {
            currentPhraseIndex = (currentPhraseIndex + 1) % thaiPhrases.length;
            displayPhrase();
        });
    }

    // Previous phrase
    if (prevBtn) {
        prevBtn.addEventListener('click', () => {
            currentPhraseIndex = (currentPhraseIndex - 1 + thaiPhrases.length) % thaiPhrases.length;
            displayPhrase();
        });
    }

    // Play audio (simulated)
    if (playBtn) {
        playBtn.addEventListener('click', () => {
            const icon = playBtn.querySelector('i');
            if (icon) {
                icon.className = 'fas fa-volume-up fa-beat';
            }

            const phrase = thaiPhrases[currentPhraseIndex];
            showNotification(`🔊 Playing: ${phrase.roman}`, 'info');

            // Try to use Web Speech API if available
            if ('speechSynthesis' in window) {
                const utterance = new SpeechSynthesisUtterance(phrase.thai);
                utterance.lang = 'th-TH';
                utterance.rate = 0.8;
                window.speechSynthesis.speak(utterance);
            }

            setTimeout(() => {
                if (icon) {
                    icon.className = 'fas fa-volume-up';
                }
            }, 1000);
        });
    }

    // Initialize with first phrase
    displayPhrase();
}

/**
 * Initialize cultural tips accordion
 */
function initCulturalTips() {
    const accordionButtons = document.querySelectorAll('.accordion-button');
    
    accordionButtons.forEach(button => {
        button.addEventListener('click', function() {
            const content = this.nextElementSibling;
            const icon = this.querySelector('.accordion-icon');
            
            // Toggle content
            if (content.style.maxHeight) {
                content.style.maxHeight = null;
                if (icon) icon.style.transform = 'rotate(0deg)';
            } else {
                content.style.maxHeight = content.scrollHeight + 'px';
                if (icon) icon.style.transform = 'rotate(180deg)';
            }
        });
    });
}
