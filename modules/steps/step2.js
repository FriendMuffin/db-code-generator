import { 
    addTable, 
    updateTable, 
    addField, 
    updateField, 
    deleteField, 
    toggleTableExpansion 
} from '../state.js';
import { renderApp } from '../render.js';

export const initStep2 = (state) => {
    document.addEventListener('click', (e) => {
        // Tabelle hinzufügen
        if (e.target.matches('#add-table-btn')) {
            addTable(state);
            renderApp(state);
        }
        
        // Tabelle löschen
        if (e.target.closest('.delete-table-btn')) {
            const btn = e.target.closest('.delete-table-btn');
            const tableId = parseInt(btn.dataset.table);
            state.config.tables = state.config.tables.filter(t => t.id !== tableId);
            renderApp(state);
        }
        
        // Tabelle aufklappen/zuklappen
        if (e.target.closest('.toggle-table-btn')) {
            const btn = e.target.closest('.toggle-table-btn');
            const tableId = parseInt(btn.dataset.table);
            toggleTableExpansion(state, tableId);
            renderApp(state);
        }
        
        // Feld hinzufügen
        if (e.target.closest('.add-field-btn')) {
            const btn = e.target.closest('.add-field-btn');
            const tableId = parseInt(btn.dataset.table);
            addField(state, tableId);
            renderApp(state);
        }
        
        // Feld löschen
        if (e.target.closest('.delete-field-btn')) {
            const btn = e.target.closest('.delete-field-btn');
            const tableId = parseInt(btn.dataset.table);
            const fieldId = parseInt(btn.dataset.field);
            deleteField(state, tableId, fieldId);
            renderApp(state);
        }
    });
    
    // Tabellen- und Feldaktualisierungen
    document.addEventListener('input', (e) => {
        // Tabellenname
        if (e.target.matches('.table-name-input')) {
            const tableId = parseInt(e.target.dataset.table);
            updateTable(state, tableId, { name: e.target.value });
        }
        
        // Feldname
        if (e.target.matches('.field-name-input')) {
            const tableId = parseInt(e.target.dataset.table);
            const fieldId = parseInt(e.target.dataset.field);
            updateField(state, tableId, fieldId, { name: e.target.value });
        }
        
        // Feldlänge
        if (e.target.matches('.field-length-input')) {
            const tableId = parseInt(e.target.dataset.table);
            const fieldId = parseInt(e.target.dataset.field);
            updateField(state, tableId, fieldId, { length: e.target.value });
        }
        
        // Default-Wert
        if (e.target.matches('.field-default-input')) {
            const tableId = parseInt(e.target.dataset.table);
            const fieldId = parseInt(e.target.dataset.field);
            updateField(state, tableId, fieldId, { defaultValue: e.target.value });
        }
    });
    
    document.addEventListener('change', (e) => {
        // Feldtyp
        if (e.target.matches('.field-type-select')) {
            const tableId = parseInt(e.target.dataset.table);
            const fieldId = parseInt(e.target.dataset.field);
            updateField(state, tableId, fieldId, { type: e.target.value });
            renderApp(state);
        }
        
        // Nullable
        if (e.target.matches('.field-nullable-checkbox')) {
            const tableId = parseInt(e.target.dataset.table);
            const fieldId = parseInt(e.target.dataset.field);
            updateField(state, tableId, fieldId, { nullable: !e.target.checked });
        }
        
        // Unique
        if (e.target.matches('.field-unique-checkbox')) {
            const tableId = parseInt(e.target.dataset.table);
            const fieldId = parseInt(e.target.dataset.field);
            updateField(state, tableId, fieldId, { unique: e.target.checked });
        }
    });
};