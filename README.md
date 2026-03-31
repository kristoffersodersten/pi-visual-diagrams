# Pi Visual Diagrams

Generate D2 diagrams directly in Pi with four slash commands: `/flowchart`, `/sequence`, `/class`, and `/mindmap`.

## Features

- D2 output that can be pasted into [play.d2lang.com](https://play.d2lang.com/)
- Safer identifier generation for labels with spaces and punctuation
- Sequence parsing for both `A->B:Message` and compact `Actor:Message` flows
- Strict TypeScript, linting, tests, and CI
- Lightweight package with no runtime dependencies beyond Pi itself

## Installation

```bash
pi install npm:pi-visual-diagrams
```

Or from GitHub:

```bash
pi install git:github.com/kristoffersodersten/pi-visual-diagrams
```

## Usage

### `/flowchart`

```d2
start: "Start"
validate: "Validate"
process: "Process"
respond: "Respond"
end: "End"

start -> validate -> process -> respond -> end
```

Command:
```text
/flowchart Start,Validate,Process,Respond,End
```

### `/sequence`

```d2
client: "Client"
server: "Server"
database: "Database"

client -> server: "Request"
server -> database: "Query"
database -> server: "Response"
server -> client: "Return"
client -> client: "Display"
```

Command:
```text
/sequence Client:Request,Server:Query,Database:Response,Server:Return,Client:Display
```

Supported forms:
- `/sequence Client:Request,Server:Response`
- `/sequence Client->Server:Request,Server-->Client:Response`

### `/class`

```d2
user: "User"
user.shape: class
user: |md
  +name: string
  +email: string
|
```

Command:
```text
/class User:name:string,email:string|Post:id:string,title:string,content:string
```

### `/mindmap`

```d2
project: "Project"
project -> {
  1_planning: "Planning"
  2_development: "Development"
  3_testing: "Testing"
  4_deployment: "Deployment"
}
```

Command:
```text
/mindmap Project,Planning,Development,Testing,Deployment
```

## Command Reference

| Command | Description | Input Format | Example |
|---------|-------------|--------------|---------|
| `/flowchart` | Flowchart diagram | Comma-separated steps | `/flowchart A,B,C` |
| `/sequence` | Sequence diagram | `Actor:Message` or `Actor->Actor:Message` | `/sequence Client:Request,Server:Response` |
| `/class` | Class diagram | `Class:field:type` pairs separated by `|` | `/class User:name:string,email:string\|Post:id:string` |
| `/mindmap` | Mind map/tree | Root,Child1,Child2 | `/mindmap Topic,A,B,C` |

## Development

```bash
pnpm install
pnpm lint
pnpm test
pnpm build
```

## Resources

- [D2 Playground](https://play.d2lang.com/)
- [D2 Documentation](https://d2lang.com/docs)
- [Pi Packages Documentation](https://github.com/mariozechner/pi-coding-agent/blob/main/docs/packages.md)

## License

MIT © Kristoffer Södersten
