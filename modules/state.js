// Konfigurationen
export const databases = {
    sqlite: { name: 'SQLite', desc: 'Dateienbasiert, serverlos, ideal für Prototyping' },
    postgresql: { name: 'PostgreSQL', desc: 'Objektrelational, JSON-Support, ACID-konform' },
    mysql: { name: 'MySQL', desc: 'Weit verbreitet, schnell, LAMP-Stack' },
    mongodb: { name: 'MongoDB', desc: 'NoSQL, flexible Schemas, JSON-Dokumente' },
    redis: { name: 'Redis', desc: 'In-Memory, Key-Value, extrem schnell' }
};

export const languages = {
    python: { name: 'Python', frameworks: ['SQLAlchemy', 'Django ORM', 'Peewee'] },
    javascript: { name: 'JavaScript/Node.js', frameworks: ['Sequelize', 'Prisma', 'Mongoose'] },
    java: { name: 'Java', frameworks: ['Hibernate', 'JPA', 'MyBatis'] },
    csharp: { name: 'C#', frameworks: ['Entity Framework', 'Dapper'] },
    php: { name: 'PHP', frameworks: ['Eloquent', 'Doctrine', 'Propel'] }
};

export const projectTypes = {
    api: 'REST/GraphQL API - Endpoints, Serialisierung',
    webapp: 'Web-App - Templates, Sessions, Forms',
    desktop: 'Desktop-App - Lokale DB, UI-Binding',
    cli: 'CLI-Tool - Batch-Processing, Scripts'
};

export const dataTypes = {
    sql: ['VARCHAR', 'TEXT', 'INTEGER', 'DECIMAL', 'FLOAT', 'BOOLEAN', 'DATE', 'DATETIME', 'JSON', 'BLOB'],
    nosql: ['String', 'Number', 'Boolean', 'Date', 'Array', 'Object', 'ObjectId', 'Binary']
};

// Initialzustand
export const initState = () => ({
    currentStep: 1,
    config: {
        database: '',
        language: '',
        framework: '',
        projectType: '',
        tables: [],
        connectionParams: {}
    },
    expandedTables: {},
    generatedCode: ''
});

// State-Aktionen
export const setCurrentStep = (state, step) => {
    state.currentStep = step;
    return state;
};

export const updateConfig = (state, updates) => {
    state.config = { ...state.config, ...updates };
    return state;
};

export const addTable = (state) => {
    const newTable = {
        id: Date.now(),
        name: '',
        fields: [
            { id: Date.now(), name: 'id', type: 'INTEGER', primary: true, autoIncrement: true, nullable: false }
        ],
        relationships: []
    };
    state.config.tables.push(newTable);
    return state;
};

export const updateTable = (state, tableId, updates) => {
    state.config.tables = state.config.tables.map(t => 
        t.id === tableId ? { ...t, ...updates } : t
    );
    return state;
};

export const addField = (state, tableId) => {
    const newField = {
        id: Date.now(),
        name: '',
        type: state.config.database === 'mongodb' ? 'String' : 'VARCHAR',
        length: '',
        nullable: true,
        unique: false,
        defaultValue: ''
    };
    
    state.config.tables = state.config.tables.map(t => 
        t.id === tableId 
            ? { ...t, fields: [...t.fields, newField] }
            : t
    );
    return state;
};

export const updateField = (state, tableId, fieldId, updates) => {
    state.config.tables = state.config.tables.map(t => 
        t.id === tableId
            ? {
                ...t,
                fields: t.fields.map(f => f.id === fieldId ? { ...f, ...updates } : f)
            }
            : t
    );
    return state;
};

export const deleteField = (state, tableId, fieldId) => {
    state.config.tables = state.config.tables.map(t => 
        t.id === tableId
            ? { ...t, fields: t.fields.filter(f => f.id !== fieldId) }
            : t
    );
    return state;
};

export const toggleTableExpansion = (state, tableId) => {
    state.expandedTables[tableId] = !state.expandedTables[tableId];
    return state;
};

export const setGeneratedCode = (state, code) => {
    state.generatedCode = code;
    return state;
};