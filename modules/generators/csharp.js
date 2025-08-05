export const generateCSharpCode = (config) => {
    let code = `// ${config.database.toUpperCase()} Database Setup mit Entity Framework\n`;
    code += `// Generiert am ${new Date().toLocaleDateString('de-DE')}\n\n`;
    
    code += `using System;\n`;
    code += `using System.ComponentModel.DataAnnotations;\n`;
    code += `using System.ComponentModel.DataAnnotations.Schema;\n`;
    code += `using Microsoft.EntityFrameworkCore;\n\n`;
    
    code += `public class ApplicationDbContext : DbContext\n`;
    code += `{\n`;
    code += `    // TODO: [REQUIRED] Konfiguriere Datenbankverbindung\n`;
    code += `    protected override void OnConfiguring(DbContextOptionsBuilder options)\n`;
    code += `        => options.UseSqlite("Data Source=database.db");\n\n`;
    
    // DbSet für jede Tabelle
    config.tables.forEach(table => {
        if (!table.name) return;
        code += `    public DbSet<${table.name.charAt(0).toUpperCase() + table.name.slice(1)}> ${table.name} { get; set; }\n`;
    });
    
    code += `}\n\n`;
    
    // Models/Tabellen generieren
    config.tables.forEach(table => {
        if (!table.name) return;
        
        code += `[Table("${table.name}")]\n`;
        code += `public class ${table.name.charAt(0).toUpperCase() + table.name.slice(1)}\n`;
        code += `{\n`;
        
        table.fields.forEach(field => {
            if (!field.name) return;
            
            // Primary Key
            if (field.primary) {
                code += `    [Key]\n`;
                if (field.autoIncrement) {
                    code += `    [DatabaseGenerated(DatabaseGeneratedOption.Identity)]\n`;
                }
            }
            
            // Datentyp mapping
            let csharpType = "string";
            switch (field.type) {
                case 'INTEGER': csharpType = "int"; break;
                case 'DECIMAL': csharpType = "decimal"; break;
                case 'FLOAT': csharpType = "float"; break;
                case 'BOOLEAN': csharpType = "bool"; break;
                case 'DATE': 
                case 'DATETIME': csharpType = "DateTime"; break;
                case 'TEXT': csharpType = "string"; break;
            }
            
            // Constraints
            code += `    [Column("${field.name}"`;
            if (!field.nullable && csharpType !== "string") code += `, Required`;
            if (field.length && (field.type === 'VARCHAR' || field.type === 'TEXT')) {
                code += `, MaxLength(${field.length})`;
            }
            code += `]\n`;
            
            code += `    public ${csharpType} ${field.name.charAt(0).toUpperCase() + field.name.slice(1)} { get; set; }\n\n`;
        });
        
        code += `}\n\n`;
    });

    // Footer mit Hinweisen
    code += `// ========== WICHTIGE HINWEISE ==========\n`;
    code += `// TODO: [SECURITY] Input Validation mit DataAnnotations\n`;
    code += `// TODO: [MIGRATION] EF Core Migrationen einrichten (dotnet ef migrations add)\n`;
    code += `// TODO: [PERFORMANCE] Asynchrone Datenbankoperationen verwenden\n`;
    
    return code;
};