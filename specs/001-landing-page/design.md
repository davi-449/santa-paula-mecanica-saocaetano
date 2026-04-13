# 🎨 Design — Oficina Mecânica Santa Paula

## Design System

### Paleta de Cores (Industrial Moderno)
```
--bg-primary:     #0c0c0e (Asfalto profundo)
--accent:         #ff3e3e (Vermelho Racing)
--secondary:      #ffb800 (Amarelo de sinalização)
--text-main:      #f5f5f7
--text-muted:     #a1a1aa
--border:         #27272a
```

### Tipografia
```
Font display: 'Unbounded', sans-serif (Visual robusto, automobilístico)
Font body:    'Inter', sans-serif (Leitabilidade)
```

### Efeitos
- Glassmorphism em cartões de serviços
- Sombras suaves e brilhos metálicos
- Hover effects com `framer-motion` (velocidade e precisão)

---

## Arquitetura de Componentes

```
src/
├── components/
│   ├── layout/ (Navbar, Footer)
│   ├── sections/ (Hero, Services, Stats, Reviews, Map)
│   └── ui/ (Button, Badge, Card, FloatingWhatsApp)
├── data/ (services.ts, reviews.ts)
└── assets/
```

---

## Acessibilidade (WCAG 2.2)
- [x] `:focus-visible` em todos os interativos
- [x] Contraste ≥ 4.5:1
- [x] Alvos de clique ≥ 44x44px
- [x] `prefers-reduced-motion`
