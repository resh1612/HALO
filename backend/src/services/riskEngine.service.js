exports.calculate = (data) => {
  const { temperature, heartRate, ambientTemp, activityLevel } = data;

  let score = 0;

  // Body temperature impact
  if (temperature >= 38) score += 3;
  else if (temperature >= 37) score += 2;

  // Heart rate impact
  if (heartRate >= 120) score += 3;
  else if (heartRate >= 100) score += 2;

  // Environmental heat
  if (ambientTemp >= 40) score += 2;
  else if (ambientTemp >= 35) score += 1;

  // Workload
  if (activityLevel === "HIGH") score += 2;

  // Risk classification
  if (score >= 7) return "CRITICAL";
  if (score >= 4) return "WARNING";
  return "SAFE";
};