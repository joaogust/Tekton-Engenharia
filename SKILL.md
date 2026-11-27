---
name: brand-identity-extractor
description: Extracts brand visual identity from URLs or images and generates comprehensive design specifications. Creates usage guides for landing pages, presentations, social media posts, and other contexts. Automatically generates a new skill with the brand name containing all design specifications.
---

# Brand Identity Extractor

Captures visual identity from a source (URL or image) and creates comprehensive design specifications and usage guides. Automatically generates a new skill with the brand name for future reference.

## When to Use This Skill

- User wants to extract visual identity from a website or image
- User needs design specifications for a brand
- User wants consistent design guidelines across different contexts
- User mentions "identidade visual", "brand identity", "design system", "visual guidelines"
- User wants to replicate or document a brand's visual style

## Required Input

1. **Source**: URL or image path
2. **Brand Name** (optional): If not provided, extract from the source

## How to Use

### Step 1: Capture Visual Elements

#### From URL:
1. Use browser to navigate to the URL
2. Take a screenshot of the main page
3. Analyze the page for visual elements

#### From Image:
1. View the image file
2. Extract visual elements from the image

### Step 2: Extract Visual Identity Components

Identify and document the following:

#### Colors
- **Primary Color**: Main brand color (hex, RGB, HSL)
- **Secondary Colors**: Supporting colors
- **Accent Colors**: Highlights and CTAs
- **Neutral Colors**: Text, backgrounds, borders
- **Gradients**: If used, document direction and color stops

#### Typography
- **Primary Font**: Headlines (name, weight, style)
- **Secondary Font**: Body text
- **Font Sizes**: Scale system (headings, body, captions)
- **Line Heights**: Spacing ratios
- **Letter Spacing**: If notable

#### Visual Elements
- **Logo**: Description and usage variations
- **Icons**: Style (outlined, filled, rounded)
- **Images**: Photography style, filters, overlays
- **Illustrations**: Style and characteristics
- **Shadows**: Box-shadow values
- **Border Radius**: Rounded corners values
- **Spacing**: Margin/padding scale

#### Brand Personality
- **Tone**: Modern, classic, playful, serious
- **Energy**: Bold, subtle, dynamic, calm
- **Target Audience**: Inferred from design choices

### Step 3: Generate Design Specifications

Create a comprehensive design system document with:

```markdown
# [Brand Name] Design System

## Color Palette

### Primary Colors
| Name | Hex | RGB | Usage |
|------|-----|-----|-------|
| Primary | #XXXXXX | rgb(X,X,X) | Main brand color, CTAs |

### Secondary Colors
...

## Typography

### Font Family
- Headlines: [Font Name]
- Body: [Font Name]

### Type Scale
| Name | Size | Weight | Line Height |
|------|------|--------|-------------|
| H1   | 48px | 700    | 1.2         |
...

## Spacing System
...

## Components
...
```

### Step 4: Generate Context-Specific Guidelines

Create usage guides for each context:

#### Landing Pages
- Hero section layout
- Section structure
- CTA button styles
- Image placement
- Mobile responsive considerations

#### Presentations
- Slide layouts
- Title slides
- Content slides
- Image slides
- Color usage in slides

#### Social Media Posts
- Post dimensions per platform
- Text overlay placement
- Logo placement
- Color combinations for posts
- Story templates

#### Other Contexts (as needed)
- Email templates
- Print materials
- Business cards
- Pitch decks

### Step 5: Create Brand Skill

Create a new skill in the global skills folder with the brand name:

**Location**: `~/.gemini/antigravity/skills/<brand-name>/`

**Structure**:
```
<brand-name>/
├── SKILL.md              # Main instructions
├── resources/
│   ├── colors.md         # Color specifications
│   ├── typography.md     # Typography guide
│   └── components.md     # Component styles
└── contexts/
    ├── landing-pages.md  # Landing page guidelines
    ├── presentations.md  # Presentation guidelines
    └── social-media.md   # Social media guidelines
```

**SKILL.md Template for Brand**:

```markdown
---
name: <brand-name>
description: Design system and visual identity guidelines for [Brand Name]. Use when creating landing pages, presentations, social media posts, or any visual content for this brand.
---

# [Brand Name] Design System

This skill provides the visual identity guidelines for [Brand Name].

## When to Use

- Creating landing pages for [Brand Name]
- Designing presentations
- Creating social media content
- Building any visual asset for the brand

## Quick Reference

### Colors
- Primary: #XXXXXX
- Secondary: #XXXXXX
- Accent: #XXXXXX

### Typography
- Headlines: [Font] - [Weight]
- Body: [Font] - [Weight]

### Key Elements
- Border Radius: Xpx
- Shadow: [shadow value]
- Spacing Base: Xpx

## Resource Files

See the `resources/` folder for detailed specifications:
- `colors.md` - Full color palette
- `typography.md` - Typography system
- `components.md` - Component styles

## Context Guidelines

See the `contexts/` folder for specific usage:
- `landing-pages.md` - Landing page design
- `presentations.md` - Slide design
- `social-media.md` - Social post design
```

### Step 6: Determine Brand Name

If the user doesn't provide a brand name:

1. **From URL**: Look for:
   - Page title
   - Logo text
   - Meta title/description
   - Domain name (last resort)

2. **From Image**: Look for:
   - Text in the image
   - Logo text
   - File name context

3. **Ask User**: If unclear, ask for confirmation

**Brand Name Formatting**:
- Convert to lowercase
- Replace spaces with hyphens
- Remove special characters
- Example: "My Awesome Brand" → `my-awesome-brand`

## Best Practices

1. **Be Thorough**: Capture all visual elements, even subtle ones
2. **Be Precise**: Use exact values (hex codes, pixel values)
3. **Be Practical**: Include actual CSS/code snippets when helpful
4. **Be Contextual**: Explain when and why to use each element
5. **Include Examples**: Show before/after or good/bad examples

## Output Checklist

Before completing, verify:

- [ ] All colors extracted with hex values
- [ ] Typography identified with fallbacks
- [ ] Spacing system documented
- [ ] Component styles captured
- [ ] Landing page guidelines created
- [ ] Presentation guidelines created
- [ ] Social media guidelines created
- [ ] Brand skill created with proper structure
- [ ] Brand name confirmed or extracted
- [ ] All resource files created

## Example Workflow

**User**: "Capture a identidade visual do site example.com"

1. Navigate to example.com
2. Take screenshot
3. Analyze visual elements
4. Extract colors: Primary #3B82F6, Secondary #10B981...
5. Identify fonts: Inter for headlines, Roboto for body...
6. Document spacing, shadows, borders...
7. Create design system document
8. Generate landing page guidelines
9. Generate presentation guidelines
10. Generate social media guidelines
11. Extract brand name from page: "Example Corp" → `example-corp`
12. Create skill at `~/.gemini/antigravity/skills/example-corp/`
13. Create all resource and context files

---
name: hostinger-deploy
description: Configura deploy automático para Hostinger via FTP. Usa quando o usuário quer fazer deploy, publicar site, enviar arquivos para Hostinger, ou configurar FTP deploy.
---

# Hostinger Deploy via FTP

Esta skill configura o deploy automático de aplicações web para a Hostinger usando FTP.

## Quando Usar Esta Skill

- Usuário quer fazer deploy na Hostinger
- Usuário menciona "deploy", "publicar", "FTP", "Hostinger"
- Usuário quer configurar envio automático de arquivos
- Usuário quer criar comando `npm run deploy`

## Como Usar

### Passo 1: Verificar/Criar Arquivo .env

Primeiro, verifique se existe um arquivo `.env` no projeto:

**Se NÃO existir:** Crie o arquivo `.env` com o seguinte conteúdo:

```env
# ================================
# HOSTINGER FTP DEPLOY
# ================================
FTP_HOST=
FTP_USER=
FTP_PASSWORD=
FTP_REMOTE_PATH=/
```

**Se JÁ existir:** Adicione a seção de deploy ao final do arquivo:

```env

# ================================
# HOSTINGER FTP DEPLOY
# ================================
FTP_HOST=
FTP_USER=
FTP_PASSWORD=
FTP_REMOTE_PATH=/
```

### Passo 2: Solicitar Credenciais FTP ao Usuário

Pergunte ao usuário sobre as credenciais FTP com esta orientação:

---

**📋 Preciso das suas credenciais FTP da Hostinger para configurar o deploy.**

Para encontrar essas informações:

1. Acesse o painel da Hostinger (hpanel.hostinger.com)
2. Vá em **Arquivos** → **Contas FTP**
3. Crie uma conta FTP ou use uma existente

**Preencha as seguintes informações:**

| Campo | Onde encontrar | Exemplo |
|-------|----------------|---------|
| `FTP_HOST` | Aparece como "Hostname" na lista de contas FTP | `ftp.seudominio.com` ou IP do servidor |
| `FTP_USER` | Nome de usuário da conta FTP | `u123456789.ftp1` |
| `FTP_PASSWORD` | Senha definida ao criar a conta FTP | Sua senha |

**📁 Em qual pasta você quer fazer o deploy?**

- **Pasta raiz (`/`)** - Arquivos vão direto para a raiz do servidor (padrão)
- **Subpasta (ex: `/blog`, `/app`)** - Arquivos vão para uma subpasta específica

> Se não especificar, usarei `/` como padrão.

> **⚠️ IMPORTANTE:** Nunca compartilhe essas credenciais. O arquivo `.env` já está no `.gitignore`?

---

### Passo 3: Verificar .gitignore

Certifique-se de que `.env` está no `.gitignore`:

```
# Se não existir no .gitignore, adicione esta linha:
.env
```

### Passo 4: Instalar Dependência FTP

Execute o comando para instalar a biblioteca FTP:

```bash
npm install --save-dev basic-ftp
```

### Passo 5: Criar Script de Deploy

Crie o arquivo `scripts/deploy.js` na raiz do projeto:

```javascript
#!/usr/bin/env node

/**
 * Script de Deploy para Hostinger via FTP
 * Uso: npm run deploy
 */

const ftp = require('basic-ftp');
const path = require('path');
const fs = require('fs');

// Carrega variáveis de ambiente
require('dotenv').config();

const { FTP_HOST, FTP_USER, FTP_PASSWORD, FTP_REMOTE_PATH } = process.env;

// Detecta a pasta de build automaticamente
function detectBuildFolder() {
  const possibleFolders = ['dist', 'build', 'out', '.next', 'public'];
  for (const folder of possibleFolders) {
    if (fs.existsSync(folder)) {
      return folder;
    }
  }
  console.error('❌ Nenhuma pasta de build encontrada (dist, build, out, .next, public)');
  console.error('   Execute o build primeiro: npm run build');
  process.exit(1);
}

async function deploy() {
  // Valida credenciais
  if (!FTP_HOST || !FTP_USER || !FTP_PASSWORD) {
    console.error('❌ Credenciais FTP não configuradas!');
    console.error('   Configure as variáveis no arquivo .env:');
    console.error('   - FTP_HOST');
    console.error('   - FTP_USER');
    console.error('   - FTP_PASSWORD');
    process.exit(1);
  }

  const buildFolder = detectBuildFolder();
  const remotePath = FTP_REMOTE_PATH || '/';

  console.log('🚀 Iniciando deploy para Hostinger...');
  console.log(`   Host: ${FTP_HOST}`);
  console.log(`   Usuário: ${FTP_USER}`);
  console.log(`   Pasta local: ${buildFolder}`);
  console.log(`   Pasta remota: ${remotePath}`);
  console.log('');

  const client = new ftp.Client();
  client.ftp.verbose = false;

  try {
    console.log('🔌 Conectando ao servidor FTP...');
    await client.access({
      host: FTP_HOST,
      user: FTP_USER,
      password: FTP_PASSWORD,
      secure: false
    });
    console.log('✅ Conectado!');

    console.log(`📁 Navegando para ${remotePath}...`);
    await client.ensureDir(remotePath);

    console.log('📤 Enviando arquivos...');
    await client.uploadFromDir(buildFolder);

    console.log('');
    console.log('🎉 Deploy concluído com sucesso!');
    console.log(`   Seu site está disponível em: https://seudominio.com`);

  } catch (err) {
    console.error('');
    console.error('❌ Erro durante o deploy:');
    console.error(`   ${err.message}`);
    
    if (err.message.includes('Login incorrect')) {
      console.error('');
      console.error('💡 Dica: Verifique suas credenciais FTP no painel da Hostinger');
    }
    
    process.exit(1);
  } finally {
    client.close();
  }
}

deploy();
```

### Passo 6: Configurar package.json

Adicione o script de deploy no `package.json`:

```json
{
  "scripts": {
    "deploy": "npm run build && node scripts/deploy.js"
  }
}
```

> **Nota:** Se o projeto não tiver script de build, use apenas:
> ```json
> "deploy": "node scripts/deploy.js"
> ```

### Passo 7: Instalar dotenv (se necessário)

Se o projeto não tiver dotenv instalado:

```bash
npm install dotenv
```

## Árvore de Decisão

1. O projeto já tem `.env`?
   - Sim → Adicione a seção de FTP ao final
   - Não → Crie o arquivo completo

2. O projeto tem `package.json`?
   - Sim → Continue com instalação de dependências
   - Não → Crie um `package.json` primeiro com `npm init -y`

3. O projeto usa TypeScript/Build?
   - Sim → Use `"deploy": "npm run build && node scripts/deploy.js"`
   - Não → Use `"deploy": "node scripts/deploy.js"`

## Uso Final

Após configuração, o usuário pode fazer deploy com:

```bash
npm run deploy
```

O script irá:
1. ✅ Executar o build (se configurado)
2. ✅ Conectar ao servidor FTP da Hostinger
3. ✅ Enviar todos os arquivos da pasta de build
4. ✅ Mostrar mensagem de sucesso

## Troubleshooting

| Erro | Solução |
|------|---------|
| "Login incorrect" | Verifique usuário e senha no painel da Hostinger |
| "Connection refused" | Verifique se o host FTP está correto |
| "Nenhuma pasta de build" | Execute `npm run build` antes ou crie a pasta |
| "ETIMEDOUT" | Verifique sua conexão de internet |

---
name: skill-creator
description: Creates new agent skills following the standard format. Use when the user wants to create a new skill, define agent capabilities, or extend the agent with reusable instructions.
---

# Skill Creator

This skill helps you create new agent skills that follow the standard format and best practices.

## When to Use This Skill

- User wants to create a new skill
- User wants to define reusable agent capabilities
- User wants to package instructions for specific tasks
- User mentions "create a skill", "new skill", "add a skill", or similar

## Skill Location Decision

Ask the user where they want the skill to live:

| Location | Scope | When to Use |
|----------|-------|-------------|
| `<workspace-root>/.agent/skills/<skill-folder>/` | Workspace-specific | Project-specific workflows, team conventions |
| `~/.gemini/antigravity/skills/<skill-folder>/` | Global (all workspaces) | Personal utilities, general-purpose tools |

**Default**: If the user doesn't specify, ask them to choose.

## Required Structure

Every skill needs this minimum structure:

```
<skill-folder>/
└─── SKILL.md       # Main instructions (required)
```

### Optional Additional Resources

For more complex skills, you may include:

```
<skill-folder>/
├─── SKILL.md       # Main instructions (required)
├─── scripts/       # Helper scripts (optional)
├─── examples/      # Reference implementations (optional)
└─── resources/     # Templates and other assets (optional)
```

## SKILL.md Template

Use this template when creating a new skill:

```markdown
---
name: <skill-name>
description: <Clear description of what the skill does and when to use it. Write in third person. Include keywords that help the agent recognize relevance.>
---

# <Skill Title>

Brief introduction explaining what this skill does.

## When to Use This Skill

- Use this when...
- This is helpful for...
- Triggers: keywords or phrases that indicate this skill is needed

## How to Use

Step-by-step guidance, conventions, and patterns the agent should follow.

### Step 1: [First Step]

Details...

### Step 2: [Second Step]

Details...

## Best Practices

- Key conventions to follow
- Common pitfalls to avoid
- Quality standards

## Examples

Include examples if helpful for understanding usage.
```

## Frontmatter Fields

| Field | Required | Description |
|-------|----------|-------------|
| `name` | No | Unique identifier (lowercase, hyphens for spaces). Defaults to folder name if not provided. |
| `description` | **Yes** | Clear description of what the skill does and when to use it. This is what the agent sees when deciding whether to apply the skill. |

## Writing Effective Descriptions

The description is critical—it's how the agent decides whether to use the skill.

**Good descriptions:**
- Are specific about what the skill does
- Explain when it's useful
- Include relevant keywords
- Are written in third person

**Examples:**

✅ Good: `"Generates unit tests for Python code using pytest conventions. Use when creating tests, adding test coverage, or setting up a test suite."`

❌ Bad: `"Helps with testing"`

✅ Good: `"Reviews code changes for bugs, style issues, and best practices. Use when reviewing PRs, checking code quality, or preparing code for merge."`

❌ Bad: `"Code review skill"`

## Best Practices for Skill Creation

### 1. Keep Skills Focused

Each skill should do one thing well. Instead of a "do everything" skill, create separate skills for distinct tasks.

**Don't:**
- Create a "development" skill that handles testing, deployment, and code review

**Do:**
- Create separate skills: `unit-testing`, `deployment`, `code-review`

### 2. Use Scripts as Black Boxes

If your skill includes scripts, encourage the agent to run them with `--help` first rather than reading the entire source code? This keeps the agent's context focused on the task.

```markdown
## Using the Helper Script

Run `./scripts/generate.sh --help` to see available options before using.
```

### 3. Include Decision Trees for Complex Skills

Help the agent choose the right approach based on the situation:

```markdown
## Decision Tree

1. Is this a new project?
   - Yes → Follow "New Project Setup"
   - No → Continue to step 2

2. Does the project have existing tests?
   - Yes → Follow "Adding to Existing Tests"
   - No → Follow "Initial Test Setup"
```

### 4. Provide Clear Triggers

List specific keywords or phrases that indicate the skill is needed:

```markdown
## Triggers

This skill is relevant when the user mentions:
- "create tests", "add tests", "write tests"
- "test coverage", "unit tests", "integration tests"
- "pytest", "testing framework"
```

## Creation Workflow

When creating a new skill:

1. **Gather Requirements**
   - What task does the skill address?
   - What are the key steps or conventions?
   - Are there scripts or resources needed?

2. **Choose Location**
   - Workspace-specific or global?
   - Confirm with user if not specified

3. **Create the Skill Folder**
   - Use lowercase with hyphens for the folder name
   - Create SKILL.md with proper frontmatter

4. **Write Clear Instructions**
   - Focus on actionable guidance
   - Include examples where helpful
   - Add decision trees for complex workflows

5. **Add Optional Resources**
   - Scripts in `scripts/` folder
   - Examples in `examples/` folder
   - Templates in `resources/` folder

6. **Verify**
   - Check frontmatter is valid YAML
   - Ensure description is clear and specific
   - Confirm all referenced files exist

## Example: Creating a Simple Skill

User: "Create a skill for writing commit messages"

```markdown
---
name: commit-message
description: Writes clear, conventional commit messages following best practices. Use when committing code, writing PR descriptions, or standardizing commit history.
---

# Commit Message Skill

Helps write clear, conventional commit messages.

## When to Use

- Writing commit messages
- Reviewing commit history
- Standardizing team conventions

## Format

Follow the Conventional Commits format:

```
<type>(<scope>): <subject>

<body>

<footer>
```

### Types

- `feat`: New feature
- `fix`: Bug fix
- `docs`: Documentation
- `style`: Formatting
- `refactor`: Code restructuring
- `test`: Adding tests
- `chore`: Maintenance

## Examples

✅ `feat(auth): add password reset functionality`
✅ `fix(api): handle null response from external service`
✅ `docs(readme): update installation instructions`
```
