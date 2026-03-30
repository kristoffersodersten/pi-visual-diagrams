# 🚀 Publicera på ShittyCodingAgent.ai/packages

## Förberedelser

### 1. Skapa struktur

Redan klart:
- ✅ `package.json` - konfiguration
- ✅ `src/index.js` - kod
- ✅ `README.md` - dokumentation
- ✅ `LICENSE` - MIT

### 2. Skapa SCA package manifest

```bash
cat > sca-package.json << 'EOF'
{
  "name": "pi-visual-diagrams",
  "displayName": "Visual Diagrams",
  "version": "1.0.0",
  "description": "Generate ASCII/Markdown diagrams instantly in pi. No external tools needed!",
  "icon": "📊",
  "author": "Your Name",
  "license": "MIT",
  "tags": ["visualization", "diagrams", "ascii", "charts", "tools"],
  "entry": "src/index.js",
  "compatiblePiVersion": ">=0.60.0",
  "size": "~5KB",
  "commands": [
    {
      "name": "flowchart",
      "description": "Create ASCII flowchart",
      "example": "/flowchart Input,Process,Output"
    },
    {
      "name": "compare", 
      "description": "Before/After comparison",
      "example": "/compare before | after"
    },
    {
      "name": "barchart",
      "description": "ASCII bar chart", 
      "example": "/barchart A:10,B:20"
    }
  ],
  "features": [
    "ASCII flowcharts",
    "Comparison tables",
    "Bar charts", 
    "No dependencies",
    "Instant generation"
  ],
  "homepage": "https://github.com/yourusername/pi-visual-diagrams",
  "repository": "https://github.com/yourusername/pi-visual-diagrams"
}
EOF
```

### 3. Skapa ZIP för uppladdning

```bash
# Gå till projektet
cd /Users/kristoffersodersten/pi-visual-diagrams

# Skapa package ZIP
zip -r pi-visual-diagrams-v1.0.0.zip \
  src/ \
  README.md \
  LICENSE \
  package.json \
  sca-package.json \
  -x "*.DS_Store"

# Kontrollera
ls -lh pi-visual-diagrams-v1.0.0.zip
```

## Publicerings-process

### Steg 1: Gå till SCA Packages

Öppna: **https://shittycodingagent.ai/packages**

### Steg 2: Logga in / Skapa konto  

- Klicka "Sign In" (om det finns)
- Eller "Register"
- Alternativt: Kolla om det behövs invite code

### Steg 3: Nytt paket

Klicka på: **"Publish Package"** eller **"+ New Package"**

### Steg 4: Fyll i formulär

| Fält | Värde att ange |
|------|----------------|
| **Package Name** | `pi-visual-diagrams` |
| **Display Name** | `Visual Diagrams` |
| **Version** | `1.0.0` |
| **Description** | `Generate ASCII/Markdown diagrams directly in pi conversations. No external tools needed!` |
| **Icon** | 📊 |
| **Tags** | `visualization`, `diagrams`, `ascii`, `charts` |
| **Entry Point** | `src/index.js` |

### Steg 5: Ladda upp fil

- Välj fil: `pi-visual-diagrams-v1.0.0.zip`
- Eller dra och släpp

### Steg 6: Review och Publicera

- Klicka "Preview" om det finns
- Klicka "Publish" eller "Submit"
- Vänta på godkännande

## Alternativa sätt

### Om SCA har CLI:

```bash
# Installera SCA CLI (om det finns)
npm install -g @sca/cli

# Logga in
sca login

# Publicera
sca publish --name pi-visual-diagrams \
            --version 1.0.0 \
            --file pi-visual-diagrams-v1.0.0.zip
```

### Om SCA har API:

```bash
# curl exempel (om API finns)
curl -X POST https://api.shittycodingagent.ai/packages \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -F "file=@pi-visual-diagrams-v1.0.0.zip" \
  -F "name=pi-visual-diagrams"
```

## Efter Publicering

### Verifiera

```bash
# Installera från SCA
pi install sca:pi-visual-diagrams

# Eller om de använder npm scope:
pi install @sca/pi-visual-diagrams

# Testa
pi
> /flowchart A,B,C
```

### Uppdatera

```bash
# Ändra version i package.json
# T.ex. 1.0.1

# Bygg ny ZIP
zip -r pi-visual-diagrams-v1.0.1.zip src/ README.md LICENSE package.json sca-package.json

# Ladda upp som ny version
```

## 🔍 Felsökning

| Problem | Lösning |
|---------|---------|
| "Entry point not found" | Se till att `src/index.js` finns i ZIP |
| "Invalid JSON" | Validera `sca-package.json` på jsonlint.com |
| "Name taken" | Använd `@ditt-namn/pi-visual-diagrams` |
| "No login button" | Sidan kanske inte är live ännu, eller kräver invite |
| "Upload fails" | Testa med mindre ZIP (ta bort onödiga filer) |

## 📞 Support

Om det inte fungerar:
1. Kolla om https://shittycodingagent.ai/packages är tillgänglig
2. Fråga i Discord/Forum för SCA
3. Alternativ: Publicera på NPM istället:
   ```bash
   npm publish --access public
   ```

## 🎉 Framgångsvillkor

Efter publicering ska du kunna:
- ✅ Se paketet på https://shittycodingagent.ai/packages
- ✅ Installera med `pi install pi-visual-diagrams`
- ✅ Använda `/flowchart`, `/compare`, `/barchart`

**Lycka till! 🚀**