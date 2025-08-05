export const generateJavascriptCode = (config) => {
    let code = '';

    // Header und Imports
    code += `// ${config.database.toUpperCase()} Database Setup mit ${config.framework}\n`;
    code += `// Generiert am ${new Date().toLocaleDateString('de-DE')}\n\n`;
    
    if (config.framework === 'Sequelize') {
        code += `const { Sequelize, DataTypes } = require('sequelize');\n\n`;
        code += `// TODO: [REQUIRED] Konfiguriere Datenbankverbindung\n`;
        code += `const sequelize = new Sequelize({\n`;
        code += `  dialect: '${config.database}',\n`;
        code += `  storage: 'database.${config.database}', // CONFIG: Für SQLite\n`;
        code += `  // host: 'localhost', // TODO: Für andere DBs\n`;
        code += `  // port: 5432,\n`;
        code += `  // username: 'user', // SECURITY: Verwende Umgebungsvariablen\n`;
        code += `  // password: 'pass',\n`;
        code += `  logging: console.log // OPTIONAL: Deaktiviere für Production\n`;
        code += `});\n\n`;
    }

    // Models/Tabellen generieren
    config.tables.forEach(table => {
        if (!table.name) return;

        code += `// ========== ${table.name.toUpperCase()} MODEL ==========\n`;
        
        if (config.framework === 'Sequelize') {
            code += `const ${table.name.charAt(0).toUpperCase() + table.name.slice(1)} = sequelize.define('${table.name}', {\n`;
            
            table.fields.forEach((field, index) => {
                if (!field.name || field.name === 'id') return; // Sequelize macht ID automatisch
                
                code += `  ${field.name}: {\n`;
                code += `    type: DataTypes.${field.type === 'VARCHAR' ? 'STRING' : field.type.toUpperCase()}`;
                
                if (field.length && field.type === 'VARCHAR') {
                    code += `(${field.length})`;
                }
                
                code += ',\n';
                
                if (!field.nullable) code += `    allowNull: false,\n`;
                if (field.unique) code += `    unique: true,\n`;
                if (field.defaultValue) code += `    defaultValue: '${field.defaultValue}',\n`;
                
                code += `    // ${field.nullable ? 'OPTIONAL' : 'REQUIRED'}: ${field.name}\n`;
                code += `  }`;
                
                if (index < table.fields.length - 2) code += ',';
                code += '\n';
            });
            
            code += `}, {\n`;
            code += `  tableName: '${table.name}',\n`;
            code += `  timestamps: true // OPTIONAL: Fügt createdAt/updatedAt hinzu\n`;
            code += `});\n\n`;
        }
    });

    // CRUD Operationen
    code += `\n// ========== CRUD OPERATIONEN ==========\n`;
    code += `// TODO: [REQUIRED] Implementiere spezifische Business Logic\n\n`;

    code += `// Database Connection Test\n`;
    code += `async function testConnection() {\n`;
    code += `  try {\n`;
    code += `    await sequelize.authenticate();\n`;
    code += `    console.log('Database connected successfully.');\n`;
    code += `  } catch (error) {\n`;
    code += `    console.error('Unable to connect:', error);\n`;
    code += `  }\n`;
    code += `}\n\n`;

    code += `// OPTIONAL: Sync Models mit Database\n`;
    code += `async function syncDatabase() {\n`;
    code += `  await sequelize.sync({ force: false }); // WARNING: force=true löscht Daten!\n`;
    code += `}\n\n`;

    // Footer mit wichtigen Hinweisen
    code += `\n// ========== WICHTIGE HINWEISE ==========\n`;
    code += `// TODO: [SECURITY] Implementiere Input-Validation\n`;
    code += `// TODO: [SECURITY] Verwende Umgebungsvariablen für Credentials\n`;
    code += `// TODO: [PERFORMANCE] Füge Indizes für häufige Queries hinzu\n`;
    code += `// TODO: [MIGRATION] Erstelle Migration-Scripts für Schema-Änderungen\n`;
    code += `// OPTIONAL: Implementiere Connection Pooling für bessere Performance\n`;
    code += `// OPTIONAL: Füge Logging und Error Handling hinzu\n`;
    code += `// CONFIG: Teste die Verbindung vor dem Deployment\n`;

    return code;
};