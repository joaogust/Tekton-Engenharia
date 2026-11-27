# Guia de Identidade Visual e Design System — Tekton Engenharia

## 1. Conceito e Posicionamento Visual
- **Personalidade da Marca:** Sóbria, arquitetônica, técnica e de alta confiabilidade.
- **Direção de Arte:** Design limpo (*clean*), com amplo respiro visual (fundos claros), linhas finas de acabamento e contraste marcante entre o azul marinho profundo e o dourado fosco da marca.

---

## 2. Paleta de Cores (Regra 50-30-20)

A distribuição visual do site segue a proporção **50% Base Clara**, **30% Autoridade Institucional** e **20% Destaque Técnico**.

### Cores Oficiais da Marca
- **Branco Puro:** `#FFFFFF`
- **Azul Marinho Institucional:** `#142A3A`
- **Dourado Fosco / Bronze:** `#998452`

### Cores Auxiliares (Derivadas para UI/UX)
- **Cinza Gelo Suave:** `#F7F8FA` *(Alternância de fundo entre seções claras)*
- **Borda Sutil:** `#E2E8F0` *(Divisórias de cards, inputs e acordeão)*
- **Azul Marinho Profundo:** `#0D1C27` *(Rodapé e sombras escuras)*
- **Dourado Escuro (Hover):** `#7E6C41` *(Estado ativo/hover de botões e links)*
- **Dourado Translúcido:** `rgba(153, 132, 82, 0.12)` *(Fundo suave de badges e ícones)*
- **Texto Secundário:** `#475569` *(Parágrafos e descrições sobre fundo claro)*

### Mapa de Aplicação (50-30-20)
| Proporção | Cores | Onde Aplicar |
| :--- | :--- | :--- |
| **50% (Base Clara)** | `#FFFFFF`, `#F7F8FA` | Fundo principal das seções (alternando branco e gelo), interior dos cards e área do formulário. |
| **30% (Autoridade)** | `#142A3A`, `#0D1C27` | Cabeçalho fixo (Header), títulos principais (`H1`/`H2`), bloco final de chamada (CTA) e rodapé. |
| **20% (Destaque)** | `#998452`, `#7E6C41` | Botões de ação (*Solicitar Orçamento*), tags acima dos títulos, ícones, bordas finas e linha do tempo. |

### Variáveis CSS (`:root`)
```css
:root {
    /* 50% - Base Clara */
    --bg-branco: #FFFFFF;
    --bg-gelo: #F7F8FA;
    --borda-sutil: #E2E8F0;

    /* 30% - Autoridade Institucional */
    --azul-primario: #142A3A;
    --azul-escuro: #0D1C27;
    --texto-principal: #142A3A;
    --texto-secundario: #475569;
    --texto-sobre-escuro: #E2E8F0;

    /* 20% - Destaque e Sofisticação */
    --dourado-primario: #998452;
    --dourado-hover: #7E6C41;
    --dourado-suave: rgba(153, 132, 82, 0.12);
}
```

### Regras de Contraste e Acessibilidade
- Botões com fundo `#998452` devem utilizar texto em `#FFFFFF` com peso **Bold (`700`)** para garantir legibilidade.
- Nunca utilizar `#998452` em textos corridos pequenos sobre fundo branco; reservar o dourado para tags em caixa alta, ícones, bordas e títulos maiores.

---

## 3. Tipografia (Google Fonts)

### Combinação Recomendada: Executiva & Moderna
- **Títulos (`H1`, `H2`, `H3` e Logotipo):** `Plus Jakarta Sans` — Pesos `600`, `700`, `800`.
- **Textos Corridos, Menus e Botões:** `Inter` — Pesos `400`, `500`, `600`.

### Importação (HTML `<head>`)
```html
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Plus+Jakarta+Sans:wght@600;700;800&display=swap" rel="stylesheet">
```

### Hierarquia Tipográfica
- **H1 (Hero):** `clamp(2.2rem, 4vw, 3.4rem)` | Line-height: `1.15` | Weight: `800`
- **H2 (Títulos de Seção):** `clamp(1.75rem, 3vw, 2.35rem)` | Line-height: `1.2` | Weight: `700`
- **H3 (Títulos de Cards):** `1.25rem` (`20px`) | Line-height: `1.3` | Weight: `700`
- **Tag de Seção (Eyebrow):** `0.75rem` (`12px`) | Caixa alta | Letter-spacing: `2px` | Weight: `700` | Cor: `#998452`
- **Texto Corrido (Body):** `1rem` (`16px`) | Line-height: `1.65` | Weight: `400`

---

## 4. Logotipo e Elementos Gráficos
- **Versão sobre fundo escuro (`#142A3A`):** `TEKTON` em branco (`#FFFFFF`, peso `800`, letter-spacing `1.5px`) + `ENGENHARIA` logo abaixo em dourado (`#998452`, fonte menor, peso `700`, letter-spacing `3.5px`).
- **Versão sobre fundo claro (`#FFFFFF`):** `TEKTON` em azul marinho (`#142A3A`) + `ENGENHARIA` em dourado (`#998452`).
- **Iconografia:** Ícones lineares minimalistas em SVG (`Lucide Icons` ou `Phosphor Icons`) com espessura de traço fina (`stroke-width: 1.5` ou `1.75`) na cor `#998452`. Evitar ícones preenchidos ou ilustrações genéricas.
- **Bordas e Raios (Border-Radius):** Cantos discretamente arredondados (`6px` em botões e inputs; `8px` em cards e imagens) para manter sobriedade técnica.
- **Sombras (Elevação):** Sombras muito suaves (`0 4px 20px rgba(20, 42, 58, 0.05)`) combinadas com borda fina de `1px solid #E2E8F0`.

---

## 5. Diretrizes de Fotografia
- **Estilo:** Fotografias reais ou de alta definição de obras organizadas, estruturas limpas, projetos técnicos e ambientes corporativos/residenciais bem iluminados.
- **Tratamento no Hero:** Evitar filtros azulados muito opacos que escondam a imagem; aplicar apenas um gradiente escuro sutil (`linear-gradient(to right, rgba(20, 42, 58, 0.82), rgba(20, 42, 58, 0.35))`) para preservar a nitidez da foto e garantir leitura confortável do texto branco à esquerda.