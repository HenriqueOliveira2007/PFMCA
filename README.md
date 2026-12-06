# 🌱 Plataforma Autônoma de Fenotipagem de Precisão para Mudas de Cana-de-Açúcar (MPB)

Henrique de Oliveira & Paulo Vieira

> Sistema ciberfísico de monitoramento microclimático, visão computacional zenital e irrigação diferencial para bancadas de mudas em casa de vegetação, desenvolvido no contexto do **Programa de Melhoramento Genético da Cana-de-Açúcar (PMGCA/RIDESA — CECA/UFAL)**.

## 👁️ Visão Geral

A **Plataforma Autônoma de Fenotipagem em Bancada** avalia com precisão, repetibilidade e escala clones experimentais respondem ao ambiente nas fases iniciais de desenvolvimento.

A operação ocorre com um **Rover de Solo equipado com Mastro Elevado e Braço em "L"**. Essa topologia permite que uma única unidade móvel transite pelos corredores planos da casa de vegetação e inspecione as bancadas elevadas, capturando dados fisiológicos, térmicos e morfológicos sem contato físico com as plântulas.

## 📡 Arquitetura do Sistema

O ecossistema é dividido em três camadas principais integradas via protocolo **MQTT** sobre rede local Wi-Fi:

```text
┌─────────────────────────────────────────────────────────────────────────┐
│ 1. ROVER DE FENOTIPAGEM COM MASTRO ELEVADO (Hardware & Embarcados)      │
│    • Navegação autônoma nos corredores entre bancadas (tração leve)     │
│    • Braço superior em "L" posicionado a 90° sobre as bandejas de MPB   │
│    • Pré-processamento em FPGA (SPI) + ESP32 Dual-Core (FreeRTOS)       │
│    • Buffer local persistente em Cartão SD (tolerância a falhas de rede)│
└────────────────────────────────────┬────────────────────────────────────┘
                                     │ MQTT (Telemetria + Frames Processados)
                                     ▼
┌─────────────────────────────────────────────────────────────────────────┐
│ 2. PLATAFORMA DE INTELIGÊNCIA AGRONÔMICA (Software, Dados & ML)         │
│    • Ingestão assíncrona e modelagem relacional/temporal                │
│    • PostgreSQL (Genealogia de clones, croqui e bandejas)               │
│    • TimescaleDB (Séries temporais de ΔT foliar, PAR e telemetria)      │
│    • Pipeline CV/ML: Segmentação matricial de tubetes, ExG e CWSI       │
│    • Dashboard analítico com mapas de calor por bancada/genótipo        │
└────────────────────────────────────┬────────────────────────────────────┘
                                     │ MQTT (Comandos de Atuação)
                                     ▼
┌─────────────────────────────────────────────────────────────────────────┐
│ 3. ESTAÇÃO DE ATUAÇÃO E CONTROLE (Automação & Irrigação Diferencial)    │
│    • ESP32 conectado a banco de relés optoacoplados                     │
│    • Acionamento de válvulas solenoides / microaspersores por bloco     │
│    • Interface local (Display TFT/OLED) com status e alertas críticos   │
└─────────────────────────────────────────────────────────────────────────┘
```
