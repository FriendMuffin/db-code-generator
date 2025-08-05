import { 
    databases, 
    languages, 
    projectTypes,
    dataTypes
} from './state.js';

export const renderApp = (state) => {
    renderProgressSteps(state);
    renderStepContent(state);
    renderNavigation(state);
    lucide.createIcons();
};

const renderProgressSteps = (state) => {
    const container = document.getElementById('progress-steps');
    container.innerHTML = `
        <div class="flex items-center space-x-8">
            ${[1, 2, 3].map(step => `
                <div class="flex items-center">
                    <div data-step="${step}" class="step-indicator ${
                        state.currentStep === step
                            ? 'bg-blue-500 text-white'
                            : state.currentStep > step
                            ? 'bg-green-500 text-white'
                            : 'bg-gray-200 text-gray-600'
                    }">
                        ${step}
                    </div>
                    <div class="step-label">
                        ${step === 1 ? 'Konfiguration' : 
                          step === 2 ? 'Tabellen' : 'Code'}
                    </div>
                    ${step < 3 ? `<i data-lucide="chevron-right" class="ml-4 text-gray-400" width="20" height="20"></i>` : ''}
                </div>
            `).join('')}
        </div>
    `;
};

const renderStepContent = (state) => {
    const container = document.getElementById('step-container');
    
    switch(state.currentStep) {
        case 1:
            container.innerHTML = renderStep1(state);
            break;
        case 2:
            container.innerHTML = renderStep2(state);
            break;
        case 3:
            container.innerHTML = renderStep3(state);
            break;
    }
};

const renderNavigation = (state) => {
    const container = document.getElementById('step-container');
    container.insertAdjacentHTML('beforeend', `
        <div class="flex justify-between mt-8 pt-6 border-t">
            <button id="prev-btn" class="px-6 py-2 border border-gray-300 rounded-lg ${
                state.currentStep === 1 ? 'opacity-50 cursor-not-allowed' : 'hover:bg-gray-50'
            }">
                Zurück
            </button>
            
            ${state.currentStep < 3 ? `
                <button id="next-btn" class="px-6 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600">
                    Weiter
                </button>
            ` : ''}
        </div>
    `);
};

// Schritt 1 Rendering
const renderStep1 = (state) => {
    return `
        <div class="space-y-6">
            <h2 class="text-2xl font-bold mb-4">Schritt 1: Grundkonfiguration</h2>
            
            <div>
                <label class="block text-sm font-medium mb-2">Datenbanktyp</label>
                <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
                    ${Object.entries(databases).map(([key, db]) => `
                        <div class="db-card p-4 border-2 rounded-lg cursor-pointer transition-all ${
                            state.config.database === key
                                ? 'border-blue-500 bg-blue-50'
                                : 'border-gray-200 hover:border-gray-300'
                        }" data-db="${key}">
                            <div class="font-semibold">${db.name}</div>
                            <div class="text-sm text-gray-600">${db.desc}</div>
                        </div>
                    `).join('')}
                </div>
            </div>

            <div>
                <label class="block text-sm font-medium mb-2">Programmiersprache</label>
                <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
                    ${Object.entries(languages).map(([key, lang]) => `
                        <div class="lang-card p-4 border-2 rounded-lg cursor-pointer transition-all ${
                            state.config.language === key
                                ? 'border-blue-500 bg-blue-50'
                                : 'border-gray-200 hover:border-gray-300'
                        }" data-lang="${key}">
                            <div class="font-semibold">${lang.name}</div>
                            <div class="text-sm text-gray-600">
                                Frameworks: ${lang.frameworks.join(', ')}
                            </div>
                        </div>
                    `).join('')}
                </div>
            </div>

            ${state.config.language ? `
                <div>
                    <label class="block text-sm font-medium mb-2">Framework/ORM</label>
                    <select id="framework-select" class="w-full p-3 border border-gray-300 rounded-lg">
                        <option value="">Framework wählen...</option>
                        ${languages[state.config.language].frameworks.map(fw => `
                            <option value="${fw}" ${state.config.framework === fw ? 'selected' : ''}>${fw}</option>
                        `).join('')}
                    </select>
                </div>
            ` : ''}

            <div>
                <label class="block text-sm font-medium mb-2">Projekttyp</label>
                <select id="project-type-select" class="w-full p-3 border border-gray-300 rounded-lg">
                    <option value="">Projekttyp wählen...</option>
                    ${Object.entries(projectTypes).map(([key, desc]) => `
                        <option value="${key}" ${state.config.projectType === key ? 'selected' : ''}>${desc}</option>
                    `).join('')}
                </select>
            </div>
        </div>
    `;
};

// Schritt 2 Rendering
const renderStep2 = (state) => {
    return `
        <div class="space-y-6">
            <div class="flex justify-between items-center">
                <h2 class="text-2xl font-bold">Schritt 2: Tabellen/Models</h2>
                <button id="add-table-btn" class="flex items-center gap-2 px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600">
                    <i data-lucide="plus" width="20" height="20"></i>
                    Tabelle hinzufügen
                </button>
            </div>

            ${state.config.tables.length === 0 ? `
                <div class="text-center py-8 text-gray-500">
                    Noch keine Tabellen definiert. Klicke auf "Tabelle hinzufügen" um zu starten.
                </div>
            ` : ''}

            ${state.config.tables.map(table => `
                <div class="border border-gray-200 rounded-lg p-4">
                    <div class="flex items-center gap-3 mb-4">
                        <button data-table="${table.id}" class="toggle-table-btn text-gray-500 hover:text-gray-700">
                            ${state.expandedTables[table.id] ? 
                                '<i data-lucide="chevron-down" width="20" height="20"></i>' : 
                                '<i data-lucide="chevron-right" width="20" height="20"></i>'}
                        </button>
                        <input type="text" placeholder="Tabellenname (z.B. users, products)"
                            value="${table.name}" data-table="${table.id}" class="table-name-input flex-1 p-2 border border-gray-300 rounded">
                        <button data-table="${table.id}" class="delete-table-btn text-red-500 hover:text-red-700">
                            <i data-lucide="trash-2" width="20" height="20"></i>
                        </button>
                    </div>

                    ${state.expandedTables[table.id] ? `
                        <div class="ml-6 space-y-3">
                            <div class="flex justify-between items-center">
                                <h4 class="font-medium">Felder</h4>
                                <button data-table="${table.id}" class="add-field-btn text-blue-500 hover:text-blue-700 text-sm">
                                    + Feld hinzufügen
                                </button>
                            </div>

                            ${table.fields.map(field => `
                                <div class="grid grid-cols-12 gap-2 items-center p-2 bg-gray-50 rounded">
                                    <input type="text" placeholder="Feldname"
                                        value="${field.name}" data-table="${table.id}" data-field="${field.id}" 
                                        class="field-name-input col-span-3 p-1 border border-gray-300 rounded text-sm"
                                        ${field.primary ? 'disabled' : ''}>
                                    
                                    <select data-table="${table.id}" data-field="${field.id}" 
                                        class="field-type-select col-span-2 p-1 border border-gray-300 rounded text-sm">
                                        ${(state.config.database === 'mongodb' ? dataTypes.nosql : dataTypes.sql).map(type => `
                                            <option value="${type}" ${field.type === type ? 'selected' : ''}>${type}</option>
                                        `).join('')}
                                    </select>

                                    ${field.type === 'VARCHAR' ? `
                                        <input type="number" placeholder="Länge"
                                            value="${field.length}" data-table="${table.id}" data-field="${field.id}"
                                            class="field-length-input col-span-1 p-1 border border-gray-300 rounded text-sm">
                                    ` : '<div class="col-span-1"></div>'}

                                    <label class="col-span-1 flex items-center text-xs">
                                        <input type="checkbox" ${!field.nullable ? 'checked' : ''} 
                                            data-table="${table.id}" data-field="${field.id}"
                                            class="field-nullable-checkbox mr-1" ${field.primary ? 'disabled' : ''}>
                                        Required
                                    </label>

                                    <label class="col-span-1 flex items-center text-xs">
                                        <input type="checkbox" ${field.unique ? 'checked' : ''} 
                                            data-table="${table.id}" data-field="${field.id}"
                                            class="field-unique-checkbox mr-1" ${field.primary ? 'disabled' : ''}>
                                        Unique
                                    </label>

                                    <input type="text" placeholder="Default"
                                        value="${field.defaultValue}" data-table="${table.id}" data-field="${field.id}"
                                        class="field-default-input col-span-2 p-1 border border-gray-300 rounded text-sm">

                                    ${!field.primary ? `
                                        <button data-table="${table.id}" data-field="${field.id}"
                                            class="delete-field-btn col-span-1 text-red-500 hover:text-red-700">
                                            <i data-lucide="trash-2" width="16" height="16"></i>
                                        </button>
                                    ` : '<div class="col-span-1"></div>'}
                                </div>
                            `).join('')}
                        </div>
                    ` : ''}
                </div>
            `).join('')}
        </div>
    `;
};

// Schritt 3 Rendering
const renderStep3 = (state) => {
    return `
        <div class="space-y-6">
            <h2 class="text-2xl font-bold">Schritt 3: Code generieren</h2>
            
            <div class="bg-blue-50 p-4 rounded-lg">
                <h3 class="font-semibold mb-2">Konfiguration</h3>
                <div class="grid grid-cols-2 gap-4 text-sm">
                    <div>Datenbank: <span class="font-mono">${state.config.database || 'Nicht gewählt'}</span></div>
                    <div>Sprache: <span class="font-mono">${state.config.language || 'Nicht gewählt'}</span></div>
                    <div>Framework: <span class="font-mono">${state.config.framework || 'Nicht gewählt'}</span></div>
                    <div>Tabellen: <span class="font-mono">${state.config.tables.length}</span></div>
                </div>
            </div>

            <div class="flex gap-4">
                <button id="generate-code-btn" class="flex items-center gap-2 px-6 py-3 bg-green-500 text-white rounded-lg hover:bg-green-600">
                    <i data-lucide="code" width="20" height="20"></i>
                    Code generieren
                </button>
                
                <button id="download-code-btn" class="flex items-center gap-2 px-6 py-3 bg-blue-500 text-white rounded-lg hover:bg-blue-600 ${
                    !state.generatedCode ? 'opacity-50 cursor-not-allowed' : ''
                }">
                    <i data-lucide="download" width="20" height="20"></i>
                    Code herunterladen
                </button>
            </div>

            ${state.generatedCode ? `
                <div>
                    <h3 class="font-semibold mb-2">Generierter Code:</h3>
                    <pre class="bg-gray-900 text-gray-100 p-4 rounded-lg overflow-x-auto text-sm custom-scrollbar">
                        <code>${state.generatedCode}</code>
                    </pre>
                </div>
            ` : ''}
        </div>
    `;
};