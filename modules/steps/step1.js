import { updateConfig } from '../state.js';
import { renderApp } from '../render.js';

export const initStep1 = (state) => {
    document.addEventListener('click', (e) => {
        // Datenbankauswahl
        if (e.target.closest('.db-card')) {
            const dbCard = e.target.closest('.db-card');
            const dbType = dbCard.dataset.db;
            updateConfig(state, { database: dbType });
            renderApp(state);
        }
        
        // Sprachauswahl
        if (e.target.closest('.lang-card')) {
            const langCard = e.target.closest('.lang-card');
            const langType = langCard.dataset.lang;
            updateConfig(state, { language: langType });
            renderApp(state);
        }
    });
    
    // Framework-Auswahl
    document.addEventListener('change', (e) => {
        if (e.target.matches('#framework-select')) {
            updateConfig(state, { framework: e.target.value });
        }
        
        if (e.target.matches('#project-type-select')) {
            updateConfig(state, { projectType: e.target.value });
        }
    });
};