---
title: Um processador RISC-V multiciclo em VHDL
date: 2026-12-12
lang: pt
category: Hardware
summary: Projeto final de Organização e Arquitetura de Computadores. Um processador de 32 bits que executa 25 instruções, descrito em VHDL e validado em simulação.
cover: ./capa.jpg
coverAlt: Trecho de uma forma de onda da simulação do processador, com os sinais de clock, registradores e ULA
---

No sexto semestre, no projeto final de Organização e Arquitetura de Computadores, projetei com Clarisse Ribeiro Oliveira e Mariana da Silva Reis um processador RISC-V multiciclo de 32 bits em VHDL. Ele executa 25 instruções e foi validado em simulação.

## Por que multiciclo

Num processador monociclo, cada instrução inteira cabe em um único ciclo de relógio. Por isso, o período do relógio é ditado pela instrução mais lenta, e várias unidades precisam ser duplicadas, como memórias separadas para instruções e dados.

Na versão multiciclo, cada instrução é quebrada em etapas de um ciclo. Assim dá para reaproveitar o mesmo hardware em ciclos diferentes: uma única ULA, que faz as contas e também calcula endereços e o PC + 4, e uma única memória para instruções e dados. Para isso, entram registradores auxiliares que guardam os resultados intermediários entre um ciclo e outro (IR, MDR, A, B, SaidaULA e PCback), e multiplexadores que escolhem a origem de cada dado a cada ciclo.

## O controle é uma máquina de estados

Como os sinais de controle passam a depender da etapa em que a instrução está, a unidade de controle é uma máquina de estados finita com 11 estados. Toda instrução passa pela busca (FETCH) e pela decodificação (DECODE); depois o caminho se ramifica conforme o tipo da instrução.

- Desvios, JAL, JALR, LUI e AUIPC terminam em **3 ciclos**.
- SW e as instruções aritméticas e lógicas, em **4 ciclos**.
- LW, que precisa ler a memória e depois escrever no registrador, em **5 ciclos**.

## As instruções

São 15 instruções obrigatórias (LW, SW, ADD, ADDI, SUB, AND, OR, XOR, SLT, JAL, JALR, AUIPC, LUI, BEQ e BNE) e 10 adicionais, divididas entre nós três:

- **Imm** (Clarisse): ORI, ANDI e XORI.
- **Shift Imm** (eu): SLLI, SRLI e SRAI.
- **Branch** (Mariana): BGE, BGEU, BLT e BLTU.

## Minha parte

Fiz alguns dos componentes do processador e acrescentei o grupo **Shift Imm**: os deslocamentos com imediato SLLI, SRLI e SRAI.

Essas três instruções usam o mesmo estado de execução das outras operações com imediato. O detalhe está no imediato: para deslocamentos, só os 5 bits do campo *shamt* indicam quantas posições deslocar. O gerador de imediatos extrai apenas esse campo, para que os bits de cima (onde fica o *funct7*) não estraguem o valor. Depois, o controle da ULA escolhe a operação pelo *funct3* e, para separar o deslocamento lógico à direita (SRL) do aritmético (SRA), olha o bit 30 da instrução.

## Testes

Cada programa de teste foi escrito em Assembly RISC-V e montado no simulador RARS, que gera o código de máquina carregado na memória do processador. Depois, os valores finais dos registradores, da memória e do PC foram comparados com os do próprio RARS.

O teste do grupo Shift Imm, a minha parte, cobriu deslocamentos lógicos para a esquerda e para a direita e o aritmético, incluindo os casos extremos de deslocar 0 e 31 posições:

![Forma de onda do teste dos deslocamentos com imediato (SLLI, SRLI e SRAI) no EPWave](./teste-shift.png)

Nos quatro programas de teste, um para as obrigatórias e um para cada grupo adicional, os valores comparados bateram 100% com a referência do RARS. Isso valida os cenários testados, não todas as combinações possíveis de entrada.

## Dificuldades que enfrentamos

- **VHDL-93 e VHDL-2008:** o simulador não reconheceu as funções prontas de leitura em hexadecimal usadas para carregar a memória. A solução foi escrever funções auxiliares próprias, que funcionam nas duas versões.
- **Imediatos:** os imediatos de desvio e de salto já saíam do gerador com o bit zero no fim, diferente dos slides de referência. Foi preciso ajustar o caminho de dados para não deslocar duas vezes.
- **Valores indefinidos no início:** como o banco de registradores não tem reset, os programas de teste inicializam os registradores antes de usá-los, e as escritas ficam bloqueadas enquanto o reset está ativo.

## Ferramentas

VHDL · GHDL no EDA Playground · EPWave para as formas de onda · RARS para montar o Assembly

O processador ficou só em simulação; não chegou a rodar numa placa FPGA.
