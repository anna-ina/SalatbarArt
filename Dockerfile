# Build-Umgebung fuer SalatbarArt (Node 20, schlanke Alpine-Basis).
# Dient NUR dem Bauen + Linten des Frontends, NICHT dem Hosting (Hosting = GitHub Pages).
FROM node:20-alpine

WORKDIR /app

# Schritt 1: Abhaengigkeiten zuerst cachen (Layer wird bei Code-Aenderungen nicht neu installiert)
COPY package.json package-lock.json ./
RUN npm ci

# Schritt 2: Projektcode kopieren (via .dockerignore werden node_modules/dist ausgeschlossen)
COPY . .

# Standard-Kommando: Build ausfuehren (kann mit "docker run ..." ueberschrieben werden)
CMD ["npm", "run", "build"]
