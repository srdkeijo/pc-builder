// ============================================================
// CompatEngine — 9-rule hardware compatibility checker
// ============================================================

const SEVERITY = { BLOCK: 'block', WARN: 'warn', INFO: 'info' };

export class CompatEngine {
  constructor() {
    this.rules = this._buildRules();
  }

  _specOf(selectedParts, category) {
    const part = selectedParts[category];
    if (!part) return null;
    if (typeof part === 'string') {
      return pcComponents[category]?.options.find(o => o.name === part)?.structuredSpecs || null;
    }
    return part.structuredSpecs || null;
  }

  _partName(selectedParts, category) {
    const part = selectedParts[category];
    if (!part) return '';
    if (typeof part === 'string') return part;
    return part.name || '';
  }

  _buildRules() {
    const self = this;
    return [
      // Rule 1: CPU ↔ Motherboard Socket (BLOCK)
      {
        id: 'cpu-socket', name: 'Compatibilidade entre o soquete do processador e da placa-mãe', severity: SEVERITY.BLOCK,
        applies: parts => !!(parts.cpu && parts.motherboard),
        check(parts) {
          const cpu = self._specOf(parts, 'cpu');
          const mb = self._specOf(parts, 'motherboard');
          if (!cpu || !mb) return null;
          if (cpu.socket !== mb.socket) {
            return {
              ruleId: 'cpu-socket', severity: SEVERITY.BLOCK,
              message: `${self._partName(parts, 'cpu')}（${cpu.socket}）não pode ser instalado em ${self._partName(parts, 'motherboard')}（${mb.socket}）`,
              conflictParts: ['cpu', 'motherboard'],
              detail: `Soquete do processador ${cpu.socket} ≠ soquete da placa-mãe ${mb.socket}; os soquetes são fisicamente incompatíveis`,
              fix: `Substitua o processador por um modelo com soquete ${mb.socket} ou a placa-mãe por uma com soquete ${cpu.socket}`,
            };
          }
          return null;
        },
      },
      // Rule 2: Motherboard ↔ Memory Type (BLOCK)
      {
        id: 'memory-type', name: 'Compatibilidade do tipo de memória', severity: SEVERITY.BLOCK,
        applies: parts => !!(parts.ram && parts.motherboard),
        check(parts) {
          const ram = self._specOf(parts, 'ram');
          const mb = self._specOf(parts, 'motherboard');
          if (!ram || !mb) return null;
          if (ram.type !== mb.memoryType) {
            return {
              ruleId: 'memory-type', severity: SEVERITY.BLOCK,
              message: `A memória ${ram.type} não pode ser instalada em uma placa-mãe ${mb.memoryType}`,
              conflictParts: ['ram', 'motherboard'],
              detail: `Tipo de memória ${ram.type} incompatível com o padrão ${mb.memoryType} da placa-mãe. DDR4 e DDR5 têm entalhes em posições diferentes e não são intercambiáveis`,
              fix: `Substitua por memória ${mb.memoryType}`,
            };
          }
          return null;
        },
      },
      // Rule 3: PSU Wattage (BLOCK)
      {
        id: 'psu-wattage', name: 'Verificação da potência da fonte', severity: SEVERITY.BLOCK,
        applies: parts => !!(parts.psu && (parts.cpu || parts.gpu)),
        check(parts) {
          const psu = self._specOf(parts, 'psu');
          const cpu = self._specOf(parts, 'cpu');
          const gpu = self._specOf(parts, 'gpu');
          if (!psu) return null;
          const cpuTdp = cpu?.tdp || 0;
          const gpuTdp = gpu?.tdp || 0;
          const totalTdp = cpuTdp + gpuTdp;
          const required = totalTdp + 150;
          if (psu.wattage < totalTdp + 50) {
            return {
              ruleId: 'psu-wattage', severity: SEVERITY.BLOCK,
              message: `Potência insuficiente da fonte: processador (${cpuTdp} W) + placa de vídeo (${gpuTdp} W) ≈ ${totalTdp} W; são necessários pelo menos ${required} W, mas a fonte atual tem ${psu.wattage} W`,
              conflictParts: ['psu', 'cpu', 'gpu'],
              detail: `Consumo sob carga máxima: ${totalTdp} W + margem recomendada de 150 W = ${required} W, acima da potência nominal de ${psu.wattage} W da fonte`,
              fix: `Substitua por uma fonte de pelo menos ${Math.ceil(required / 50) * 50} W`,
            };
          }
          if (psu.wattage < required) {
            return {
              ruleId: 'psu-wattage', severity: SEVERITY.WARN,
              message: `Margem de potência insuficiente: são necessários ${required} W, mas a fonte atual tem ${psu.wattage} W`,
              conflictParts: ['psu'],
              detail: `Recomenda-se uma fonte de ${required} W ou mais para garantir uma margem adequada`,
              fix: `Recomenda-se atualizar para uma fonte de ${Math.ceil(required / 50) * 50} W`,
            };
          }
          return null;
        },
      },
      // Rule 4: GPU Length ↔ Case
      {
        id: 'gpu-length', name: 'Compatibilidade entre o comprimento da placa de vídeo e o gabinete', severity: SEVERITY.WARN,
        applies: parts => !!(parts.gpu && parts.case),
        check(parts) {
          const gpu = self._specOf(parts, 'gpu');
          const c = self._specOf(parts, 'case');
          if (!gpu?.length || !c?.gpuMaxLength) return null;
          const diff = gpu.length - c.gpuMaxLength;
          if (diff > 3) {
            return {
              ruleId: 'gpu-length', severity: SEVERITY.BLOCK,
              message: `Placa de vídeo muito comprida: ${gpu.length} mm > limite do gabinete de ${c.gpuMaxLength} mm`,
              conflictParts: ['gpu', 'case'],
              detail: `A placa de vídeo mede ${gpu.length} mm e excede o limite de ${c.gpuMaxLength} mm do gabinete; não será possível instalá-la`,
              fix: `Escolha uma placa de vídeo com até ${c.gpuMaxLength} mm de comprimento`,
            };
          }
          if (diff > 0) {
            return {
              ruleId: 'gpu-length', severity: SEVERITY.WARN,
              message: `Placa de vídeo muito próxima do limite: ${gpu.length} mm; limite do gabinete: ${c.gpuMaxLength} mm; restam apenas ${Math.abs(diff)} mm`,
              conflictParts: ['gpu', 'case'],
              detail: `Restam apenas ${Math.abs(diff)} mm de espaço; a instalação pode ser difícil`,
              fix: `Recomenda-se uma placa de vídeo com até ${c.gpuMaxLength - 10} mm`,
            };
          }
          return null;
        },
      },
      // Rule 5: Cooler Height ↔ Case
      {
        id: 'cooler-height', name: 'Compatibilidade da altura do cooler', severity: SEVERITY.WARN,
        applies: parts => !!(parts.cooler && parts.case),
        check(parts) {
          const cooler = self._specOf(parts, 'cooler');
          const c = self._specOf(parts, 'case');
          if (!cooler?.height || !c?.coolerMaxHeight) return null;
          if (cooler.height > c.coolerMaxHeight) {
            return {
              ruleId: 'cooler-height', severity: SEVERITY.BLOCK,
              message: `Cooler muito alto: ${cooler.height} mm > limite do gabinete de ${c.coolerMaxHeight} mm`,
              conflictParts: ['cooler', 'case'],
              detail: `A altura do cooler a ar (${cooler.height} mm) excede o limite de ${c.coolerMaxHeight} mm do gabinete; o painel lateral não fechará`,
              fix: `Escolha um cooler com até ${c.coolerMaxHeight} mm de altura ou opte por refrigeração líquida`,
            };
          }
          return null;
        },
      },
      // Rule 6: Motherboard Form Factor ↔ Case
      {
        id: 'mb-formfactor', name: 'Compatibilidade do formato da placa-mãe', severity: SEVERITY.WARN,
        applies: parts => !!(parts.motherboard && parts.case),
        check(parts) {
          const mb = self._specOf(parts, 'motherboard');
          const c = self._specOf(parts, 'case');
          if (!mb?.formFactor || !c?.supportedMB) return null;
          if (!c.supportedMB?.includes(mb.formFactor)) {
            return {
              ruleId: 'mb-formfactor', severity: SEVERITY.BLOCK,
              message: `A placa-mãe ${mb.formFactor} não cabe em um gabinete compatível apenas com ${c.supportedMB?.join('/')}`,
              conflictParts: ['motherboard', 'case'],
              detail: `O formato ${mb.formFactor} da placa-mãe não está na lista de formatos aceitos pelo gabinete [${c.supportedMB}]`,
              fix: `Escolha uma placa-mãe ${c.supportedMB[0]} ou um gabinete compatível com ${mb.formFactor}`,
            };
          }
          return null;
        },
      },
      // Rule 7: CPU ↔ Chipset (INFO)
      {
        id: 'cpu-chipset', name: 'Compatibilidade entre processador e chipset', severity: SEVERITY.INFO,
        applies: parts => !!(parts.cpu && parts.motherboard),
        check(parts) {
          const cpu = self._specOf(parts, 'cpu');
          const mb = self._specOf(parts, 'motherboard');
          if (!cpu || !mb) return null;
          const cpuName = self._partName(parts, 'cpu');
          if (cpu.platform === 'intel') {
            const isKCpu = cpuName?.includes('K') || cpuName?.includes('KF');
            const isBLow = mb.chipset?.startsWith('B');
            if (isKCpu && isBLow) {
              return {
                ruleId: 'cpu-chipset', severity: SEVERITY.INFO,
                message: `Processadores Intel da série K não permitem overclock da CPU em placas-mãe com chipset ${mb.chipset}, mas funcionam normalmente`,
                conflictParts: ['cpu', 'motherboard'],
                detail: 'Processadores da série K permitem overclock, mas chipsets da série B não oferecem overclock da CPU (o overclock da memória continua disponível)',
                fix: 'Se quiser fazer overclock da CPU, escolha uma placa-mãe com chipset da série Z (como Z790)',
              };
            }
          }
          return null;
        },
      },
      // Rule 8: Radiator ↔ Case
      {
        id: 'radiator-support', name: 'Compatibilidade do radiador do water cooler', severity: SEVERITY.INFO,
        applies: parts => !!(parts.cooler && parts.case),
        check(parts) {
          const cooler = self._specOf(parts, 'cooler');
          const c = self._specOf(parts, 'case');
          if (!cooler?.radiatorSize || !c?.radiatorSupport) return null;
          if (!c.radiatorSupport.includes(cooler.radiatorSize)) {
            return {
              ruleId: 'radiator-support', severity: SEVERITY.BLOCK,
              message: `Um water cooler de ${cooler.radiatorSize} mm exige que o gabinete tenha suporte para esse tamanho de radiador`,
              conflictParts: ['cooler', 'case'],
              detail: `Suporte de radiadores do gabinete: ${c.radiatorSupport.join('/')}. Não há suporte para ${cooler.radiatorSize} mm`,
              fix: `Escolha um water cooler de ${c.radiatorSupport[0]} mm ou um gabinete compatível com radiadores de ${cooler.radiatorSize} mm`,
            };
          }
          return null;
        },
      },
      // Rule 9: M.2 Slots
      {
        id: 'm2-slots', name: 'Quantidade de slots M.2', severity: SEVERITY.INFO,
        applies: parts => !!(parts.storage && parts.motherboard),
        check(parts) {
          const ssd = self._specOf(parts, 'storage');
          const mb = self._specOf(parts, 'motherboard');
          if (!ssd || ssd.type !== 'NVMe' || !mb?.m2Slots) return null;
          if (mb.m2Slots < 1) {
            return {
              ruleId: 'm2-slots', severity: SEVERITY.WARN,
              message: 'A placa-mãe não possui slot M.2; não é possível instalar um SSD NVMe',
              conflictParts: ['storage', 'motherboard'],
              detail: 'É necessária uma placa-mãe com slot M.2 para instalar um SSD NVMe',
              fix: 'Escolha uma placa-mãe com slot M.2 ou use um SSD SATA',
            };
          }
          return null;
        },
      },
    ];
  }

  checkAll(selectedParts) {
    const results = [];
    for (const rule of this.rules) {
      if (!rule.applies(selectedParts)) continue;
      const result = rule.check(selectedParts);
      if (result) results.push(result);
    }
    const blocks = results.filter(r => r.severity === SEVERITY.BLOCK);
    const warns = results.filter(r => r.severity === SEVERITY.WARN);
    const infos = results.filter(r => r.severity === SEVERITY.INFO);
    return {
      results,
      summary: {
        total: results.length,
        blocks: blocks.length,
        warns: warns.length,
        infos: infos.length,
        isReady: blocks.length === 0,
        status: blocks.length > 0 ? 'blocked' : warns.length > 0 ? 'warning' : 'compatible',
      }
    };
  }

  isCompatible(selectedParts) {
    return this.checkAll(selectedParts).summary.isReady;
  }
}

export const compatEngine = new CompatEngine();
