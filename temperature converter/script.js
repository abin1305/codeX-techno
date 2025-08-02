  function convertTemperature() {
      const tempInput = document.getElementById("temperature").value;
      const fromUnit = document.getElementById("unit").value;
      const toUnit = document.getElementById("toUnit").value;
      const result = document.getElementById("result");

      let temp = parseFloat(tempInput);

      if (isNaN(temp)) {
        result.textContent = "❌ Please enter a valid number.";
        return;
      }

    
      let celsius;
      if (fromUnit === "C") celsius = temp;
      else if (fromUnit === "F") celsius = (temp - 32) * (5 / 9);
      else if (fromUnit === "K") celsius = temp - 273.15;

      
      let finalTemp;
      if (toUnit === "C") finalTemp = celsius;
      else if (toUnit === "F") finalTemp = celsius * (9 / 5) + 32;
      else if (toUnit === "K") finalTemp = celsius + 273.15;

      result.textContent = `Converted Temperature: ${finalTemp.toFixed(2)} °${toUnit}`;
    }