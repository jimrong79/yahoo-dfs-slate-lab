// Make reduced pools visible without changing projection or injury checks.
export function coverageWarnings(slate) {
  if (!slate) return [];
  const warnings = [];
  if (slate.salaryExclusions?.length) {
    warnings.push(`Yahoo excluded ${slate.salaryExclusions.length} ${slate.salaryExclusions.length===1?'player':'players'} with conflicting team/game data: ${slate.salaryExclusions.map(p=>p.name).join(', ')}.`);
  }
  if (slate.sources?.fuel?.access === 'restricted-preview') warnings.push('Fuel is showing a signed-out preview. Renew the Fuel session for full two-source coverage; native ML can still use current injury and starter inputs.');
  if (slate.projectionMethod === 'trained' && !slate.trainedProblem) {
    const matched = new Set(slate.players.filter(p=>p.modelAvailable).map(p=>p.game));
    const missing = [...new Set(slate.players.map(p=>p.game))].filter(g=>!matched.has(g));
    if (missing.length) warnings.push(`Trained mode has no matching forecasts for ${missing.join(', ')}. Builds use the remaining matched games.`);
  }
  return warnings;
}
