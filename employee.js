    function calculatePayroll() {
      let isActive = document.getElementById("isActive").value === "true";
      let salary = parseFloat(document.getElementById("salary").value);
      let experience = parseInt(document.getElementById("experience").value);
      let department = parseInt(document.getElementById("department").value);
      let isManager = document.getElementById("isManager").value === "true";
      let isPermanent = document.getElementById("isPermanent").value === "true";

      let output = "";

      // 1. if – Check if employee is active
      if (!isActive) {
        document.getElementById("resultBox").innerHTML = "❌ Employee is inactive.";
        return;
      }
      output += "✅ Employee is Active<br>";

      // 2. if...else – Tax calculation
      let taxRate = (salary >= 50000) ? 0.10 : 0.05;
      let taxAmount = salary * taxRate;
      let afterTax = salary - taxAmount;
      output += `💰 Tax Applied: ₹${taxAmount} (${taxRate * 100}%)<br>`;
      output += `📉 Salary after Tax: ₹${afterTax}<br>`;

      // 3. if...else if...else – Bonus calculation
      let bonusRate;
      if (experience >= 10) {
        bonusRate = 0.20;
      } else if (experience >= 5) {
        bonusRate = 0.10;
      } else {
        bonusRate = 0.05;
      }
      let bonus = salary * bonusRate;
      output += `🎉 Bonus: ₹${bonus} (${bonusRate * 100}%)<br>`;

      // 4. switch – Department allowance
      let allowance;
      switch (department) {
        case 1: allowance = 5000; break; // IT
        case 2: allowance = 4000; break; // HR
        case 3: allowance = 3000; break; // Sales
        default: allowance = 0;
      }
      output += `🏢 Department Allowance: ₹${allowance}<br>`;

      // 5. ternary – Manager benefit
      let carAllowance = isManager 
        ? "🚗 Eligible for Car Allowance" 
        : "❌ Not Eligible for Car Allowance";
      output += carAllowance + "<br>";

      // 6. logical operators – Luxury Health Insurance
      if (salary >= 80000 && isPermanent) {
        output += "🏥 Luxury Health Insurance Package<br>";
      }

      // Final Salary Calculation
      let finalSalary = afterTax + bonus + allowance;
      output += `<hr>💵 Final Salary (After Tax + Bonus + Allowance): ₹${finalSalary}<br>`;

      document.getElementById("resultBox").innerHTML = output;
    }