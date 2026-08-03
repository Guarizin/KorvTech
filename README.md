<div align="center">

# 🚀 KorvTech

### Soluções digitais para marcas que querem crescer com tecnologia

*Sites, aplicativos e experiências digitais modernas com foco em resultado, performance e identidade visual forte.*

![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)

[🌐 Ver site ao vivo](#) · [🐛 Reportar bug](https://github.com/Guarizin/korvtech/issues) · [✨ Sugerir feature](https://github.com/Guarizin/korvtech/issues)

</div>

---

## 📖 Sobre o projeto

A **KorvTech** é uma empresa de soluções digitais focada em criar produtos que não são apenas bonitos, mas que também fazem sentido para o negócio do cliente. Este repositório contém o **site institucional oficial** da empresa, construído com foco em:

- 🎨 **Design moderno e profissional**
- ⚡ **Performance e velocidade**
- 📱 **Responsividade total** (mobile-first)
- ♿ **Acessibilidade**
- 🔍 **SEO otimizado**

---

## ✨ Features

- 🎯 **Hero animado** com CTA estratégico e mockup visual
- 📊 **Contador animado** de estatísticas ao rolar a página
- 🎢 **Esteira infinita** de tecnologias dominadas
- 🎨 **Cards de serviços** com ícones e efeitos ao hover
- ⚙️ **Timeline do processo** de desenvolvimento
- 🐙 **Portfólio automático** — integração com a API do GitHub
- ❓ **FAQ interativo** com efeito accordion
- 💬 **Botão flutuante do WhatsApp** com animação de pulso
- 🍔 **Menu hamburguer** responsivo pra mobile
- 🌓 **Modo claro/escuro** com preferência salva no navegador
- ✨ **Animações suaves** de reveal ao rolar a página
- 🌈 **Blobs animados** no background pra dar profundidade
- 🎯 **100% responsivo** — funciona liso em qualquer tela

---

## 🛠️ Tecnologias utilizadas

| Tecnologia | Descrição |
|------------|-----------|
| **React 18** | Biblioteca principal para construção da interface |
| **TypeScript** | Tipagem estática pra código mais seguro e escalável |
| **Vite** | Build tool ultra rápida com HMR |
| **CSS3** | Estilização pura, sem frameworks — total controle visual |
| **Lucide React** | Biblioteca de ícones moderna e leve |
| **GitHub API** | Integração pra listar projetos dinamicamente |

---

## 📁 Estrutura do projeto

\`\`\`
korvtech/
├── public/
│   └── favicon.svg              # Ícone da aba
├── src/
│   ├── App.tsx                  # Componente principal
│   ├── main.tsx                 # Entrada da aplicação
│   ├── styles.css               # Todos os estilos
│   ├── Logo.tsx                 # Logo SVG da marca
│   ├── WhatsAppButton.tsx       # Botão flutuante do WhatsApp
│   ├── ThemeToggle.tsx          # Toggle claro/escuro
│   ├── AnimatedNumber.tsx       # Contador animado
│   ├── TechMarquee.tsx          # Esteira de tecnologias
│   ├── FAQ.tsx                  # Seção de perguntas frequentes
│   ├── GithubProjects.tsx       # Cards dos projetos
│   ├── useGithubRepos.ts        # Hook de busca na API do GitHub
│   └── useScrollReveal.ts       # Hook de animação ao rolar
├── index.html
├── package.json
└── README.md
\`\`\`

---

## 🚀 Como rodar o projeto

### Pré-requisitos

- **Node.js** 18 ou superior
- **npm** ou **yarn**

### Passo a passo

\`\`\`bash
# 1. Clone o repositório
git clone https://github.com/Guarizin/korvtech.git

# 2. Entre na pasta do projeto
cd korvtech

# 3. Instale as dependências
npm install

# 4. Rode o servidor de desenvolvimento
npm run dev

# 5. Abra no navegador
# http://localhost:5173
\`\`\`

### Scripts disponíveis

| Comando | Descrição |
|---------|-----------|
| \`npm run dev\` | Inicia o servidor de desenvolvimento |
| \`npm run build\` | Gera a build de produção |
| \`npm run preview\` | Preview da build de produção |

---

## ⚙️ Personalização

### 📱 Trocar número do WhatsApp

No arquivo \`src/WhatsAppButton.tsx\`, altere:

\`\`\`tsx
const phone = "5500000000000"; // ← Coloque seu número aqui (com DDD e DDI)
\`\`\`

### 🐙 Trocar usuário do GitHub

No arquivo \`src/App.tsx\`, procure:

\`\`\`tsx
<GithubProjects username="Guarizin" />
\`\`\`

E troque \`Guarizin\` pelo seu usuário.

### 🎨 Editar tecnologias da esteira

No arquivo \`src/TechMarquee.tsx\`, edite a lista:

\`\`\`tsx
const technologies = [
  "React",
  "TypeScript",
  // adicione ou remova o que quiser
];
\`\`\`

### ❓ Editar perguntas do FAQ

No arquivo \`src/FAQ.tsx\`, edite o array \`faqs\`.

---

## 🎨 Paleta de cores

| Cor | Hex | Uso |
|-----|-----|-----|
| 🟢 Turquesa | \`#5eead4\` | Cor primária |
| 🔵 Azul | \`#60a5fa\` | Cor secundária |
| 🟣 Roxo | \`#8b5cf6\` | Cor de destaque |
| ⚫ Fundo escuro | \`#07111f\` | Background principal |
| ⚪ Texto claro | \`#eaf2ff\` | Texto no tema escuro |

---


## 🌐 Deploy

Este projeto pode ser facilmente publicado em:

- ▲ [Vercel](https://vercel.com)
- 🌐 [Netlify](https://netlify.com)
- ☁️ [GitHub Pages](https://pages.github.com)

---

## 🤝 Contato

Precisa de um site, sistema ou aplicativo? Vamos conversar!

- 💼 **Empresa:** KorvTech
- 🐙 **GitHub:** [@Guarizin](https://github.com/Guarizin)
- 💬 **WhatsApp:** [Chamar agora](5511994754350)
- 📧 **E-mail:** korvtech-services@gmail.com

---

## 📄 Licença

Este projeto está sob a licença **MIT**. Sinta-se à vontade para usar como referência ou base para seus próprios projetos.

---

<div align="center">

### ⭐ Se curtiu o projeto, deixa uma estrelinha!

**Feito com 💙 pela KorvTech**

</div>