# STARK-Dashboard – Matching-System

## Implementierte Seiten

### Dashboard

Das Dashboard besteht aus drei Hauptbereichen:

1. **Ihre Matches**
   - Anzeige der neuesten Stellenausschreibung
   - Darstellung der bestpassenden Kandidat:innen
   - Paginierung durch weitere Matches
   - Links zu Detailansicht und vollständiger Matchliste

2. **Ausbildungsstellen**
   - Anzeige der neuesten Ausbildungsstellen
   - Möglichkeit, weitere Stellen einzublenden

3. **Berufe (Stellenausschreibungen)**
   - Anzeige der neuesten Stellenausschreibungen
   - Erweiterung auf vollständige Liste

### Matches-Seite

- Übersicht aller Stellen des Unternehmens
- Auswahl einer Stelle zur Anzeige passender Kandidat:innen
- Kandidat:innen werden nach Matching-Score sortiert angezeigt

## Matching-Logik

Für jede Stellenausschreibung wird ein deterministischer Matching-Score für alle Kandidat:innen berechnet.

Die Bewertung basiert auf diesen Kriterien, z. B.:

- Übereinstimmung von Fähigkeiten (Skills)
- Passung zum Stellen-Typ
- Passung zum Standort

Kandidat:innen mit Score > 20 werden berücksichtigt und absteigend nach Passung sortiert dargestellt. (Kandidaten, bei denen nur Standort und Typ übereinstimmen, sind nicht enthalten.)

## Architektur und Struktur

Die Anwendung wurde nach einem komponentenbasierten Ansatz umgesetzt.

Jede Seite ist in wiederverwendbare UI-Komponenten unterteilt, z. B.: Kartenkomponenten für Stellen und Kandidat:innen.

Die folgende Grafik zeigt die Aufteilung der Seite in einzelne Komponenten:

![Komponentenstruktur](./src/assets/stark_1.png)

## Projekt lokal starten

npm install

npm run dev





