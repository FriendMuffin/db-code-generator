# Datenbank Code Generator - README

## Einführung
Der Datenbank Code Generator ist ein webbasiertes Tool, das Entwicklern hilft, Datenbank-Codegerüste für verschiedene Datenbanken und Programmiersprachen zu erstellen. Das Tool führt dich durch einen dreistufigen Prozess, um deine Datenbankkonfiguration zu definieren und generiert dann vollständigen, kommentierten Code für dein Projekt.

## Funktionen
- Unterstützung für 5 Datenbanken: SQLite, PostgreSQL, MySQL, MongoDB, Redis
- Codegenerierung für 5 Sprachen: Python, JavaScript, Java, C#, PHP
- Dynamischer Tabellen-Editor mit Feldmanagement
- Automatische Codegenerierung mit Best-Practice-Kommentaren
- Download-Funktion für generierten Code

## Unterstützte Frameworks
| Sprache       | Frameworks                     |
|---------------|--------------------------------|
| Python        | SQLAlchemy, Django ORM, Peewee|
| JavaScript    | Sequelize, Prisma, Mongoose   |
| Java          | Hibernate, JPA, MyBatis       |
| C#            | Entity Framework, Dapper      |
| PHP           | Eloquent, Doctrine, Propel    |

## Installation
1. Repository klonen:
```bash
git clone https://github.com/friendmuffin/db-code-generator.git
cd db-code-generator
```

2. Abhängigkeiten installieren:
```bash
npm install -g serve
```

3. Anwendung starten:
```bash
npx serve
```

4. Im Browser öffnen:
```
http://localhost:3000
```

## Verwendung
1. **Schritt 1: Grundkonfiguration**
   - Wähle deine Datenbank (SQLite, PostgreSQL, etc.)
   - Wähle deine Programmiersprache (Python, JavaScript, etc.)
   - Wähle ein Framework (SQLAlchemy, Sequelize, etc.)
   - Wähle den Projekttyp (API, Web-App, etc.)

2. **Schritt 2: Tabellen designen**
   - Füge Tabellen hinzu und benenne sie
   - Definiere Felder mit Datentypen und Constraints
   - Setze Primärschlüssel und Auto-Increment Optionen
   - Definiere Beziehungen zwischen Tabellen

3. **Schritt 3: Code generieren**
   - Überprüfe deine Konfiguration
   - Generiere den Code mit einem Klick
   - Lade den generierten Code als Datei herunter

## Projektstruktur
```
db-code-generator/
├── index.html          # Hauptanwendung
├── main.js             # Haupt-JavaScript-Modul
├── modules/
│   ├── state.js        # Zustandsmanagement
│   ├── render.js       # UI-Rendering
│   ├── steps/          # Schritt-Implementierungen
│   └── generators/     # Code-Generatoren
└── styles.css          # Haupt-Stylesheet
```

## Entwicklungs-Workflow
1. Feature-Branch erstellen:
```bash
git checkout -b feature/neues-feature
```

2. Änderungen implementieren und testen:
```bash
npx serve
```

3. Änderungen committen:
```bash
git add .
git commit -m "Beschreibung des Features"
```

4. Branch pushen und Pull Request erstellen:
```bash
git push origin feature/neues-feature
```

## Beitragen
Beiträge sind willkommen! Bitte beachte:
1. Öffne ein Issue, um dein geplantes Feature zu diskutieren
2. Halte dich an den bestehenden Code-Stil
3. Schreibe Tests für neue Funktionen
4. Dokumentiere deine Änderungen im README

## Lizenz
Dieses Projekt steht unter der MIT-Lizenz. Siehe [LICENSE](LICENSE) für Details.

## Bekannte Einschränkungen
- MongoDB-Support ist derzeit nur mit JavaScript/Mongoose voll unterstützt
- Erweiterte Beziehungen (m:n) benötigen manuelle Nachbearbeitung
- Manche Frameworks haben noch eingeschränkte Implementierung

## Roadmap
- [ ] ER-Diagramm-Visualisierung
- [ ] Migration-Skript-Generierung
- [ ] Cloud-Deployment-Skripte (AWS, Azure)
- [ ] API-Endpunkt-Generierung
- [ ] Test-Code-Generierung

## Kontakt
Für Fragen oder Anregungen:
- Issue-Tracker: https://github.com/friendmuffin/db-code-generator/issues