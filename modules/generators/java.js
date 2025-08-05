export const generateJavaCode = (config) => {
    let code = `// ${config.database.toUpperCase()} Database Setup mit Hibernate\n`;
    code += `// Generiert am ${new Date().toLocaleDateString('de-DE')}\n\n`;
    
    code += `import javax.persistence.*;\n`;
    code += `import java.util.Date;\n\n`;
    
    code += `public class HibernateUtil {\n`;
    code += `    // TODO: [REQUIRED] Konfiguriere Hibernate\n`;
    code += `    public static SessionFactory buildSessionFactory() {\n`;
    code += `        Configuration configuration = new Configuration();\n`;
    code += `        configuration.configure("hibernate.cfg.xml");\n`;
    code += `        configuration.addAnnotatedClass(Entity.class); // CONFIG: Füge alle Entities hinzu\n`;
    code += `        ServiceRegistry serviceRegistry = new StandardServiceRegistryBuilder()\n`;
    code += `            .applySettings(configuration.getProperties()).build();\n`;
    code += `        return configuration.buildSessionFactory(serviceRegistry);\n`;
    code += `    }\n`;
    code += `}\n\n`;
    
    // Models/Tabellen generieren
    config.tables.forEach(table => {
        if (!table.name) return;
        
        code += `@Entity\n`;
        code += `@Table(name = "${table.name}")\n`;
        code += `public class ${table.name.charAt(0).toUpperCase() + table.name.slice(1)} {\n`;
        
        table.fields.forEach(field => {
            if (!field.name) return;
            
            // Primary Key
            if (field.primary) {
                code += `    @Id\n`;
                if (field.autoIncrement) {
                    code += `    @GeneratedValue(strategy = GenerationType.IDENTITY)\n`;
                }
            }
            
            // Datentyp mapping
            let javaType = "String";
            switch (field.type) {
                case 'INTEGER': javaType = "Integer"; break;
                case 'DECIMAL': 
                case 'FLOAT': javaType = "Double"; break;
                case 'BOOLEAN': javaType = "Boolean"; break;
                case 'DATE': 
                case 'DATETIME': javaType = "Date"; break;
                case 'TEXT': javaType = "String"; break;
            }
            
            // Column Definition
            code += `    @Column(name = "${field.name}"`;
            if (!field.nullable) code += `, nullable = false`;
            if (field.unique) code += `, unique = true`;
            if (field.length && (field.type === 'VARCHAR' || field.type === 'TEXT')) {
                code += `, length = ${field.length}`;
            }
            code += `)\n`;
            
            code += `    private ${javaType} ${field.name};\n\n`;
        });
        
        // Getter und Setter
        table.fields.forEach(field => {
            if (!field.name) return;
            const capitalized = field.name.charAt(0).toUpperCase() + field.name.slice(1);
            const javaType = field.type === 'INTEGER' ? "Integer" : 
                            field.type === 'BOOLEAN' ? "Boolean" : "String";
            
            code += `    public ${javaType} get${capitalized}() {\n`;
            code += `        return this.${field.name};\n`;
            code += `    }\n\n`;
            
            code += `    public void set${capitalized}(${javaType} ${field.name}) {\n`;
            code += `        this.${field.name} = ${field.name};\n`;
            code += `    }\n\n`;
        });
        
        code += `}\n\n`;
    });

    // Footer mit Hinweisen
    code += `// ========== WICHTIGE HINWEISE ==========\n`;
    code += `// TODO: [SECURITY] Input Validation implementieren\n`;
    code += `// TODO: [PERFORMANCE] Caching für Hibernate-Sessions konfigurieren\n`;
    code += `// TODO: [MIGRATION] Flyway oder Liquibase für Schema-Migrationen einrichten\n`;
    
    return code;
};