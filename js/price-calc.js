// ============================================================
// Price Calculator — total, power, value score, alerts
// ============================================================

export const PriceCalc = {
  getTotal(selectedParts) {
    let total = 0;
    const breakdown = {};
    for (const [key, part] of Object.entries(selectedParts)) {
      const price = typeof part === 'object' ? part.price : 0;
      total += price || 0;
      breakdown[key] = price || 0;
    }
    return { total, breakdown };
  },

  getCategoryPercentages(breakdown, total) {
    const pct = {};
    for (const [key, value] of Object.entries(breakdown)) {
      pct[key] = total > 0 ? Math.round((value / total) * 100) : 0;
    }
    return pct;
  },

  getPowerEstimate(selectedParts) {
    const cpuTdp = selectedParts.cpu?.structuredSpecs?.tdp || 0;
    const gpuTdp = selectedParts.gpu?.structuredSpecs?.tdp || 0;
    const mbPower = 50;
    const ramPower = (selectedParts.ram?.structuredSpecs?.sticks || 2) * 5;
    const storagePower = 10;
    const fanPower = 4 * 3;
    const totalWatts = cpuTdp + gpuTdp + mbPower + ramPower + storagePower + fanPower;
    const psuWattage = selectedParts.psu?.structuredSpecs?.wattage || 0;
    const headroom = psuWattage - totalWatts;
    const headroomPercent = psuWattage > 0 ? Math.round((headroom / psuWattage) * 100) : 0;

    return {
      totalWatts,
      cpuTdp,
      gpuTdp,
      headroom,
      headroomPercent,
      psuWattage,
      isOverloaded: headroom < 0,
      status: headroom < 0 ? 'overload' : headroomPercent < 15 ? 'tight' : 'good',
    };
  },

  getValueScore(selectedParts, benchmark) {
    const { total } = this.getTotal(selectedParts);
    if (total === 0) return { score: 0, grade: '—' };

    const scorePerYuan = benchmark.totalWan / (total / 10000);
    let grade;
    if (scorePerYuan >= 1.2) grade = 'Excelente';
    else if (scorePerYuan >= 0.9) grade = 'Bom';
    else if (scorePerYuan >= 0.6) grade = 'Regular';
    else grade = 'Baixo';

    return {
      score: Math.min(Math.round(scorePerYuan * 100 / 1.5), 100),
      scorePerYuan: Math.round(scorePerYuan * 100) / 100,
      grade,
    };
  },

  getPriceAlerts(breakdown, total) {
    const alerts = [];
    const pct = this.getCategoryPercentages(breakdown, total);

    if (pct.gpu > 45) {
      alerts.push({ type: 'gpu-heavy', severity: 'warn', message: `A placa de vídeo representa ${pct.gpu}% do orçamento, uma proporção elevada` });
    }
    if (pct.case < 2 && total > 5000) {
      alerts.push({ type: 'case-cheap', severity: 'info', message: 'A parcela do orçamento destinada ao gabinete está baixa e pode comprometer a refrigeração e a possibilidade de expansão' });
    }
    if (pct.psu < 4) {
      alerts.push({ type: 'psu-cheap', severity: 'warn', message: 'A parcela do orçamento destinada à fonte está baixa. Uma fonte de baixa qualidade pode danificar os componentes' });
    }

    return alerts;
  },
};
