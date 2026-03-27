function analyze() {
    let salary = document.getElementById("salary").value;
    let expenses = document.getElementById("expenses").value;

    let savings = salary - expenses;
    let result = "";

    if (salary < 30000) {
        result = "Low Risk: Focus on savings and FD.";
    } else if (salary < 60000) {
        result = "Medium Risk: Invest in SIP + savings.";
    } else {
        result = "High Risk: Invest in stocks + SIP.";
    }

    document.getElementById("result").innerHTML =
        "Savings: ₹" + savings + "<br>" + result;
}