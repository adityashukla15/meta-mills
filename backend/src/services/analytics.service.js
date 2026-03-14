const EMISSION_FACTOR = 0.82

function calculateAnalytics(data){

    const carbon = data.electricity * EMISSION_FACTOR

    const energyIntensity =
        data.electricity / data.productionUnits

    const waterIndex =
        data.water / data.productionUnits

    const wasteRatio =
        data.waste / data.productionUnits

    let score = 100

    if(carbon > 5000) score -= 30
    if(waterIndex > 10) score -= 20
    if(wasteRatio > 1) score -= 20

    let risk = "Low"

    if(score < 50) risk = "High"
    else if(score < 80) risk = "Medium"

    return{
        carbon,
        energyIntensity,
        waterIndex,
        wasteRatio,
        sustainabilityScore:score,
        risk
    }
}

module.exports = calculateAnalytics