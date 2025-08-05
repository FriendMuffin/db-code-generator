export const generatePHPCode = (config) => {
    let code = `<?php\n\n`;
    code += `// ${config.database.toUpperCase()} Database Setup mit Eloquent\n`;
    code += `// Generiert am ${new Date().toLocaleDateString('de-DE')}\n\n`;
    
    code += `use Illuminate\\Database\\Capsule\\Manager as Capsule;\n\n`;
    
    code += `// TODO: [REQUIRED] Konfiguriere Datenbankverbindung\n`;
    code += `$capsule = new Capsule;\n`;
    code += `$capsule->addConnection([\n`;
    code += `    'driver'    => '${config.database === 'mysql' ? 'mysql' : 'sqlite'}';\n`;
    code += `    'database'  => '${config.database === 'sqlite' ? 'database.sqlite' : 'mydatabase'}';\n`;
    code += `    // 'host'      => 'localhost',\n`;
    code += `    // 'username'  => 'root',\n`;
    code += `    // 'password'  => '',\n`;
    code += `    'charset'   => 'utf8',\n`;
    code += `    'collation' => 'utf8_unicode_ci',\n`;
    code += `    'prefix'    => '',\n`;
    code += `]);\n\n`;
    code += `$capsule->setAsGlobal();\n`;
    code += `$capsule->bootEloquent();\n\n`;
    
    // Models/Tabellen generieren
    config.tables.forEach(table => {
        if (!table.name) return;
        
        code += `class ${table.name.charAt(0).toUpperCase() + table.name.slice(1)} extends \\Illuminate\\Database\\Eloquent\\Model\n`;
        code += `{\n`;
        code += `    protected \$table = '${table.name}';\n`;
        
        // Primary Key
        const pk = table.fields.find(f => f.primary);
        if (pk) {
            code += `    protected \$primaryKey = '${pk.name}';\n`;
            if (pk.autoIncrement) {
                code += `    public \$incrementing = true;\n`;
            }
        }
        
        // Timestamps
        code += `    public \$timestamps = false; // OPTIONAL: Auf true setzen für created_at/updated_at\n\n`;
        
        // Fillable Fields
        code += `    protected \$fillable = [\n`;
        table.fields.forEach(field => {
            if (field.name && !field.primary) {
                code += `        '${field.name}',\n`;
            }
        });
        code += `    ];\n`;
        code += `}\n\n`;
    });

    // Footer mit Hinweisen
    code += `// ========== WICHTIGE HINWEISE ==========\n`;
    code += `// TODO: [SECURITY] Mass Assignment Protection beachten\n`;
    code += `// TODO: [MIGRATION] Migrationen mit artisan erstellen\n`;
    code += `// TODO: [RELATIONSHIPS] Beziehungen zwischen Modellen definieren\n`;
    
    return code;
};