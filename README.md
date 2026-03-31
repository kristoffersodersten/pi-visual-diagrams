# 📊 Pi Visual Diagrams - D2 Edition

Generate beautiful **D2 diagrams** directly in your pi conversations. Copy and paste the output to [d2lang.com](https://d2lang.com) for rendering.

## ✨ Why D2?

D2 (Declarative Diagramming) is a modern diagramming language that produces beautiful, professional diagrams. Instead of being limited to ASCII art, you can now:

1. Generate D2 code instantly in pi
2. Copy the D2 code to [d2lang.com](https://d2lang.com) or use the D2 CLI
3. Get beautifully rendered diagrams

## 🚀 Installation

```bash
pi install pi-visual-diagrams
```

Or from GitHub:

```bash
pi install github:yourusername/pi-visual-diagrams
```

## 🎯 Usage

### `/flowchart` - Create flowcharts

Generate a simple flowchart:

```
pi> /flowchart Start,Validate,Process,Respond,End
```

Output (D2 code):
```d2
Start -> Validate -> Process -> Respond -> End
```

Paste this at [d2lang.com](https://d2lang.com) to see:
```
┌─────────┐     ┌──────────┐     ┌─────────┐     ┌─────────┐     ┌─────┐
│  Start  │ ──> │ Validate │ ──> │ Process │ ──> │ Respond │ ──> │ End │
└─────────┘     └──────────┘     └─────────┘     └─────────┘     └─────┘
```

### `/sequence` - Create sequence diagrams

Show interactions between actors:

```
pi> /sequence Client:Request,Server:Query,Database:Response,Server:Return,Client:Display
```

Output (D2 code):
```d2
Client -> Server: Request
Server -> Database: Query
Database --> Server: Response
Server --> Client: Return
Client -> Client: Display
```

This renders as a professional sequence diagram showing the flow of messages between actors.

### `/class` - Create class diagrams

Define classes with fields:

```
pi> /class User:name:string,email:string|Post:id:string,title:string,content:string
```

Output (D2 code):
```d2
class User {
  +name: string
  +email: string
}

class Post {
  +id: string
  +title: string
  +content: string
}
```

This renders as a UML class diagram showing the structure of your classes.

### `/mindmap` - Create mind maps

Create hierarchical tree structures:

```
pi> /mindmap Project,Planning,Development,Testing,Deployment
```

Output (D2 code):
```d2
Project -> {
  Planning
  Development
  Testing
  Deployment
}
```

This renders as a mind map with "Project" as the root and the other items as children.

## 📊 Command Reference

| Command | Description | Input Format | Example |
|---------|-------------|--------------|---------|
| `/flowchart` | Flowchart diagram | Comma-separated steps | `/flowchart A,B,C` |
| `/sequence` | Sequence diagram | Actor:Message pairs | `/sequence Client:Request,Server:Response` |
| `/class` | Class diagram | Class:field:type pairs | `/class User:name,email\|Post:id,title` |
| `/mindmap` | Mind map/tree | Root,Child1,Child2 | `/mindmap Topic,A,B,C` |

## 🔧 Advanced Usage

### Custom Flowchart Shapes

For advanced flowcharts with custom shapes, you can extend the D2 output:

```d2
# Add shapes
Start.shape: circle
Process.shape: rectangle
Decision.shape: diamond
End.shape: circle

# Then connect
Start -> Process -> Decision -> End
```

### Adding Styles

D2 supports extensive styling:

```d2
# Add colors and styles
Client.style.fill: "#4287f5"
Server.style.fill: "#f5a642"

Client -> Server: Request
```

### Complex Sequences

For complex sequences, build the D2 manually:

```d2
# Loop
loop [3 times]
  Client -> Server: Request
  Server -> Client: Response
end

# Parallel
par
  Client -> Server: Parallel 1
  Client -> Server: Parallel 2
end
```

## 💡 Use Cases

### 1. Architecture Documentation

```
pi> /flowchart Client,Load Balancer,API Server,Database
```

### 2. API Flow

```
pi> /sequence User:Login,API:Validate,Database:Check,API:Token,User:Authenticated
```

### 3. Data Models

```
pi> /class User:id,name,email|Order:id,user_id,total|Product:id,name,price
```

### 4. Project Structure

```
pi> /mindmap My Project,Frontend,Backend,Database,Tests
```

## 🔗 Resources

- **[D2 Language Tour](https://d2lang.com/tour/intro)** - Learn D2 syntax
- **[D2 Playground](https://play.d2lang.com/)** - Online D2 editor
- **[D2 Documentation](https://d2lang.com/docs)** - Full D2 docs

## 🎨 Features

- ✅ **D2 Format** - Modern diagramming language
- ✅ **4 Diagram Types** - Flowchart, Sequence, Class, Mindmap
- ✅ **TypeScript** - Type-safe implementation
- ✅ **Copy-Paste Ready** - Directly usable at d2lang.com
- ✅ **Lightweight** - No external dependencies
- ✅ **Pi Native** - Works seamlessly with pi

## 🤝 Contributing

Contributions welcome! Areas for expansion:
- ER Diagrams
- State Diagrams
- Gantt Charts
- Custom themes/styles

## 📄 License

MIT © Your Name

---

**Made with ❤️ for the pi community**

Generate diagrams at: [d2lang.com](https://d2lang.com)
