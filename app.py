from flask import Flask, render_template, request, jsonify

app = Flask(__name__)

@app.route('/')
def home():
    return render_template('index.html')

@app.route('/calculate', methods=['POST'])
def calculate():
    data = request.json

    area = float(data['area'])
    hours = float(data['hours'])
    roof = data['roof']
    insulation = data['insulation']
    ac = data['ac']
    city = data.get('city', 'delhi')

    # --- Temperature Reduction ---
    temp_reduction = 0

    if roof == "cool":
        temp_reduction += 3
    elif roof == "shaded":
        temp_reduction += 1.5

    if insulation:
        temp_reduction += 2

    temp_reduction = min(temp_reduction, 8)

    # --- City Factor ---
    city_factor = {
        "delhi": 1.2,
        "jaipur": 1.3,
        "mumbai": 1.0
    }.get(city, 1.1)

    # --- AC Efficiency ---
    factor = 0.7 if ac == "inverter" else 1

    # --- Energy Saved ---
    energy_saved = area * hours * factor * city_factor * 0.1

    # --- Cost Saved ---
    cost_saved = energy_saved * 8

    # --- CO2 Reduction ---
    co2_saved = energy_saved * 0.82

    # --- Payback ---
    retrofit_cost = 20000
    payback = retrofit_cost / cost_saved if cost_saved != 0 else 0

    return jsonify({
        "temp_reduction": round(temp_reduction, 2),
        "energy_saved": round(energy_saved, 2),
        "cost_saved": round(cost_saved, 2),
        "co2_saved": round(co2_saved, 2),
        "payback": round(payback, 2)
    })

if __name__ == '__main__':
    app.run(host='0.0.0.0', port=10000)