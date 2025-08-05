import { setGeneratedCode } from '../state.js';
import { generatePythonCode } from '../generators/python.js';
import { generateJavascriptCode } from '../generators/javascript.js';
import { generateJavaCode } from '../generators/java.js';
import { generateCSharpCode } from '../generators/csharp.js';
import { generatePHPCode } from '../generators/php.js';
import { renderApp } from '../render.js';

export const initStep3 = (state) => {
    document.addEventListener('click', (e) => {
        // Code generieren
        if (e.target.matches('#generate-code-btn')) {
            let code = '';
            
            switch(state.config.language) {
                case 'python':
                    code = generatePythonCode(state.config);
                    break;
                case 'javascript':
                    code = generateJavascriptCode(state.config);
                    break;
                case 'java':
                    code = generateJavaCode(state.config);
                    break;
                case 'csharp':
                    code = generateCSharpCode(state.config);
                    break;
                case 'php':
                    code = generatePHPCode(state.config);
                    break;
                default:
                    code = '// Bitte wähle eine unterstützte Programmiersprache aus';
            }
            
            setGeneratedCode(state, code);
            renderApp(state);
        }
        
        // Code herunterladen
        if (e.target.matches('#download-code-btn') && state.generatedCode) {
            const blob = new Blob([state.generatedCode], { type: 'text/plain' });
            const url = URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            
            // Dateiendung basierend auf Sprache
            let extension = 'txt';
            if (state.config.language === 'python') extension = 'py';
            else if (state.config.language === 'javascript') extension = 'js';
            else if (state.config.language === 'java') extension = 'java';
            else if (state.config.language === 'csharp') extension = 'cs';
            else if (state.config.language === 'php') extension = 'php';
            
            a.download = `database_${state.config.database}_${state.config.language}.${extension}`;
            a.click();
        }
    });
};