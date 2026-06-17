# Contexto do Projeto

## Objetivo

Criar um site institucional claro, acolhedor e profissional para a Comunidade Terapêutica Recuperando Vidas, com foco em gerar contato imediato por WhatsApp e ligação para Fabricio Alves.

Fabricio atua como representante: recebe o primeiro contato das famílias, escuta a situação e faz a ponte com a diretoria da clínica.

## Público

- Familiares de pessoas com alcoolismo ou dependência química
- Pessoas buscando tratamento para si mesmas
- Responsáveis por adolescentes
- Famílias que precisam de orientação urgente sobre internação ou remoção

## Tom de comunicação

- Humano
- Esperançoso
- Seguro
- Respeitoso
- Sem sensacionalismo
- Sem promessas absolutas de cura

## Informações fixas

- Tratamento para alcoólicos e dependentes químicos
- Tratamento humanizado
- Profissionais capacitados
- Atendimento para homens, mulheres e adolescentes
- Internação voluntária e involuntária
- Remoções em todo o Brasil, 24 horas, com ambulância ou veículo descaracterizado
- Ambiente seguro, acolhedor e familiar
- Unidade em Suzano-SP
- Não mostrar endereço exato

## Decisões técnicas

- React + Vite + Tailwind CSS
- Navegação por hash para evitar erro 404 no GitHub Pages
- Workflow oficial do GitHub Pages com Actions
- `qrcode.react` para gerar QR Code de vCard no cliente
- `lucide-react` para ícones
- Conteúdo institucional e dados de contato centralizados em `src/content.js`
- Página de Serviços/Tratamentos estruturada com componentes reutilizáveis em `src/main.jsx`

## Estrutura visual

- Mobile first
- Paleta clara com branco, azul suave e verde suave
- Cards simples com raio pequeno
- CTA de WhatsApp fixo em todo o site
- Galerias preparadas para imagens verticais sem ocupar largura excessiva no desktop

## Imagens

As imagens serão fornecidas posteriormente. Elas devem ser colocadas preferencialmente em:

```text
public/images/
```

Como as fotos são predominantemente verticais, evite usar largura total no desktop. Prefira grids de 2 a 3 colunas com altura máxima e `object-fit: cover`.

## Pontos sensíveis

- Não usar foto de Fabricio Alves.
- Não exibir endereço exato da unidade.
- Evitar linguagem agressiva, julgadora ou alarmista.
- Evitar prometer recuperação garantida.
- Manter sempre contato claro por WhatsApp e telefone.

## Dados pendentes

- Telefone real de Fabricio Alves
- Número real de WhatsApp
- Domínio próprio
- Fotos reais de eventos, aulas, atividades e estrutura
- Textos finais aprovados pela comunidade
