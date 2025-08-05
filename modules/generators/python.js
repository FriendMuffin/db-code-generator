export const generatePythonCode = (config) => {
    let code = '';

    // Header und Imports
    code += `# ${config.database.toUpperCase()} Database Setup mit ${config.framework}\n`;
    code += `# Generiert am ${new Date().toLocaleDateString('de-DE')}\n\n`;
    
    if (config.framework === 'SQLAlchemy') {
        code += `from sqlalchemy import create_engine, Column, Integer, String, Text, Boolean, DateTime, ForeignKey\n`;
        code += `from sqlalchemy.ext.declarative import declarative_base\n`;
        code += `from sqlalchemy.orm import sessionmaker, relationship\n`;
        code += `from datetime import datetime\n\n`;
        code += `# TODO: [REQUIRED] Konfiguriere Datenbankverbindung\n`;
        code += `DATABASE_URL = "sqlite:///database.db"  # CONFIG: Ändere für Production\n`;
        code += `engine = create_engine(DATABASE_URL)\n`;
        code += `SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)\n`;
        code += `Base = declarative_base()\n\n`;
    }

    // Models/Tabellen generieren
    config.tables.forEach(table => {
        if (!table.name) return;

        code += `# ========== ${table.name.toUpperCase()} MODEL ==========\n`;
        
        if (config.framework === 'SQLAlchemy') {
            code += `class ${table.name.charAt(0).toUpperCase() + table.name.slice(1)}(Base):\n`;
            code += `    __tablename__ = '${table.name}'\n\n`;
            
            table.fields.forEach(field => {
                if (!field.name) return;
                
                let fieldDef = `    ${field.name} = Column(`;
                
                // Datentyp mapping
                switch (field.type) {
                    case 'VARCHAR':
                        fieldDef += field.length ? `String(${field.length})` : 'String(255)';
                        break;
                    case 'TEXT':
                        fieldDef += 'Text';
                        break;
                    case 'INTEGER':
                        fieldDef += 'Integer';
                        break;
                    case 'BOOLEAN':
                        fieldDef += 'Boolean';
                        break;
                    case 'DATE':
                        fieldDef += 'Date';
                        break;
                    case 'DATETIME':
                        fieldDef += 'DateTime';
                        break;
                    default:
                        fieldDef += 'String';
                }
                
                // Constraints
                if (field.primary) fieldDef += ', primary_key=True';
                if (field.autoIncrement) fieldDef += ', autoincrement=True';
                if (!field.nullable) fieldDef += ', nullable=False';
                if (field.unique) fieldDef += ', unique=True';
                if (field.defaultValue) {
                    if (field.type === 'BOOLEAN') {
                        fieldDef += `, default=${field.defaultValue}`;
                    } else {
                        fieldDef += `, default='${field.defaultValue}'`;
                    }
                }
                
                fieldDef += ')';
                
                if (field.name === 'id') {
                    fieldDef += '  # Primary Key - automatisch generiert';
                } else if (!field.nullable) {
                    fieldDef += '  # REQUIRED Feld';
                } else {
                    fieldDef += '  # OPTIONAL Feld';
                }
                
                code += fieldDef + '\n';
            });
            
            code += '\n    def __repr__(self):\n';
            code += `        return f"<${table.name.charAt(0).toUpperCase() + table.name.slice(1)}(id={self.id})>"\n\n`;
        }
    });

    // CRUD Operationen
    code += `\n# ========== CRUD OPERATIONEN ==========\n`;
    code += `# TODO: [REQUIRED] Implementiere spezifische Business Logic\n\n`;

    code += `# Database Session Management\n`;
    code += `def get_db():\n`;
    code += `    db = SessionLocal()\n`;
    code += `    try:\n`;
    code += `        yield db\n`;
    code += `    finally:\n`;
    code += `        db.close()\n\n`;
    
    code += `# OPTIONAL: Erstelle alle Tabellen\n`;
    code += `def create_tables():\n`;
    code += `    Base.metadata.create_all(bind=engine)\n\n`;
    
    code += `# SECURITY: Verwende diese Funktionen mit Input-Validation\n`;
    code += `# PERFORMANCE: Füge Caching für häufige Queries hinzu\n`;

    // Footer mit wichtigen Hinweisen
    code += `\n# ========== WICHTIGE HINWEISE ==========\n`;
    code += `# TODO: [SECURITY] Implementiere Input-Validation\n`;
    code += `# TODO: [SECURITY] Verwende Umgebungsvariablen für Credentials\n`;
    code += `# TODO: [PERFORMANCE] Füge Indizes für häufige Queries hinzu\n`;
    code += `# TODO: [MIGRATION] Erstelle Migration-Scripts für Schema-Änderungen\n`;
    code += `# OPTIONAL: Implementiere Connection Pooling für bessere Performance\n`;
    code += `# OPTIONAL: Füge Logging und Error Handling hinzu\n`;
    code += `# CONFIG: Teste die Verbindung vor dem Deployment\n`;

    return code;
};