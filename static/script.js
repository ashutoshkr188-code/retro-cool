let chart;

function calculate() {

    let data = {
        area: document.getElementById("area").value,
        city: document.getElementById("city").value,
        roof: document.getElementById("roof").value,
        insulation: document.getElementById("insulation").checked,
        ac: document.getElementById("ac").value,
        hours: document.getElementById("hours").value
    };

    fetch('/calculate', {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify(data)
    })
    .then(res => res.json())
    .then(result => {

        document.getElementById("temp").innerText = result.temp_reduction;
        document.getElementById("energy").innerText = result.energy_saved;
        document.getElementById("cost").innerText = result.cost_saved;
        document.getElementById("co2").innerText = result.co2_saved;
        document.getElementById("payback").innerText = result.payback;

        // Insight
        let insight = "";
        if (result.cost_saved > 5000) {
            insight = "🔥 High savings potential! Retrofit strongly recommended.";
        } else if (result.cost_saved > 2000) {
            insight = "✅ Moderate savings. Good investment.";
        } else {
            insight = "⚠️ Low savings. Consider selective upgrades.";
        }
        document.getElementById("insight").innerText = insight;

        // Graph
        let before = result.energy_saved * 1.5;
        let after = result.energy_saved;

        if (chart) chart.destroy();

        let ctx = document.getElementById('energyChart').getContext('2d');

        chart = new Chart(ctx, {
            type: 'bar',
            data: {
                labels: ['Before Retrofit', 'After Retrofit'],
                datasets: [{
                    label: 'Energy (kWh)',
                    data: [before, after],
                    backgroundColor: ['red', 'green']
                }]
            }
        });

    });
}