# 📊 Pi Visual Diagrams

Generate beautiful ASCII and Markdown diagrams directly in your pi conversations. No external tools needed!

## ✨ Why?

Instead of leaving pi to create diagrams in external tools, generate them instantly with simple commands:

```
/flowchart Input,Process,Output
```

And get:

```
╔═══════════════════════╗
│        Input          │
╚═══════════╦═══════════╝
            ║
            ▼
╔═══════════════════════╗
│       Process         │
╚═══════════╦═══════════╝
            ║
            ▼
╔═══════════════════════╗
│       Output          │
╚═══════════════════════╝
```

## 🚀 Installation

```bash
pi install pi-visual-diagrams
```

Or directly:

```bash
pi install github:yourusername/pi-visual-diagrams
```

## 🎯 Usage

### `/flowchart` - Create process flows

```
pi> /flowchart Request,Validate,Process,Respond

┌───────────────────┐
│     Request       │
└─────────┬─────────┘
          │
          ▼
┌───────────────────┐
│    Validate       │
└─────────┬─────────┘
          │
          ▼
┌───────────────────┐
│    Process        │
└─────────┬─────────┘
          │
          ▼
┌───────────────────┐
│    Respond        │
└───────────────────┘
```

### `/compare` - Before/After comparisons

```
pi> /compare "150 tokens" "30 tokens"

╔═════════════════════════╦═════════════════════════╗
║         BEFORE          ║          AFTER          ║
╠═════════════════════════╬═════════════════════════╣
║ 150 tokens              ║ 30 tokens               ║
╚═════════════════════════╩═════════════════════════╝
```

### `/barchart` - ASCII bar charts

```
pi> /barchart English:95,Swedish:92,German:88

English   │███████████████████████████████ 95
Swedish   │█████████████████████████████  92
German    │███████████████████████████    88
```

## 📊 Example: Signal Amplification

Perfect for explaining concepts like your Multilingual GBNF:

```
pi> /flowchart Input,Detect Language,Validate,Filter Noise,Output

Input → [sv] → Validate → Remove "tack" → ✏️ SKAPAD

Result: 5X SIGNAL AMPLIFICATION!
```

## 🔧 Commands

| Command | Description | Example |
|---------|-------------|---------|
| `/flowchart` | Process flow diagram | `/flowchart A,B,C` |
| `/compare` | Before/After table | `/compare "before" | "after"` |
| `/barchart` | Bar chart | `/barchart A:10,B:20` |

## 🎨 Features

- ✅ **No dependencies** - Pure JavaScript
- ✅ **Instant** - Generate diagrams in milliseconds
- ✅ **Copy-paste ready** - Markdown compatible
- ✅ **Works everywhere** - Terminal, Discord, Docs
- ✅ **Lightweight** - <10KB

## 💡 Use Cases

1. **Architecture Discussions**
   ```
   /flowchart API Gateway,Auth Service,Business Logic,Database
   ```

2. **Performance Comparisons**
   ```
   /compare "1000 tokens" "200 tokens"
   ```

3. **Data Visualization**
   ```
   /barchart Q1:50,Q2:75,Q3:90,Q4:100
   ```

4. **Quick Documentation**
   ```
   /flowchart "User Input","Validate","Process","Display"
   ```

## 🔌 Integration with Other Extensions

Works great with:
- **pi-multilingual-gbnf** - Visualize signal amplification
- **pi-task-subagents** - Show task flows
- **Any pi extension** - Document architecture

## 📝 Pro Tips

### Combine with Multilingual GBNF

```
pi> @constrain_response mode=terse
pi> /flowchart Input,Detect [sv],Validate,Filter Noise,Output

Result: ✏️ Klar: diagram.svg (45 bytes)
```

### Create Documentation

```bash
# In your project README.md:

## Architecture

\`\`\`
/flowchart Client,Load Balancer,API Server,Database
\`\`\`

Then screenshot the result!
```

## 🤝 Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md)

## 📄 License

MIT © [Your Name](https://github.com/yourusername)

---

**Made with ❤️ for the pi community**