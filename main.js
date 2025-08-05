import { initState, setCurrentStep } from './modules/state.js';
import { renderApp } from './modules/render.js';
import { initStep1 } from './modules/steps/step1.js';
import { initStep2 } from './modules/steps/step2.js';
import { initStep3 } from './modules/steps/step3.js';

// Initialisierung
document.addEventListener('DOMContentLoaded', () => {
    const state = initState();
    
    // UI rendern
    renderApp(state);
    
    // Schritt-Controller initialisieren
    initStep1(state);
    initStep2(state);
    initStep3(state);
    
    // Event-Listener für Navigation
    document.addEventListener('click', (e) => {
        if (e.target.closest('[data-step]')) {
            const step = parseInt(e.target.closest('[data-step]').dataset.step);
            setCurrentStep(state, step);
            renderApp(state);
        }
        
        if (e.target.matches('#prev-btn')) {
            setCurrentStep(state, Math.max(1, state.currentStep - 1));
            renderApp(state);
        }
        
        if (e.target.matches('#next-btn')) {
            setCurrentStep(state, Math.min(3, state.currentStep + 1));
            renderApp(state);
        }
    });
    
    // Lucide Icons aktivieren
    lucide.createIcons();
});