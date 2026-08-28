# 🌎 Lista de Estados com Municípios

Projeto React + Vite que consome a API pública do IBGE para exibir a lista de estados brasileiros. Ao clicar em um estado, a aplicação busca e exibe todos os seus municípios.

Este projeto foi desenvolvido como atividade prática para fixar os conceitos de **componentes, props, estado, efeitos colaterais (useEffect) e consumo de API** no React.

---

## 📸 Demonstração

![Tela do projeto](./screenshot.png)

> *Substitua pelo caminho da sua captura de tela.*

---

## 🚀 Tecnologias utilizadas

- **React** (com Vite)
- **JavaScript**
- **TailwindCSS** (para estilização rápida)
- **API IBGE** (dados de estados e municípios)

---

## 🌐 API utilizada

A aplicação consome dois endpoints da API do IBGE:

- **Estados**: `https://servicodados.ibge.gov.br/api/v1/localidades/estados`
- **Municípios de um estado**: `https://servicodados.ibge.gov.br/api/v1/localidades/estados/{UF}/municipios`

---

## ⚙️ Funcionalidades

- Listagem de todos os 27 estados brasileiros com:
  - Nome
  - Sigla
  - Região (Norte, Nordeste, etc.)
- Ao clicar em um estado, a lista de municípios desse estado é carregada e exibida.
- Cada município mostra seu nome.
- Estilização com cartões responsivos e layout limpo.
