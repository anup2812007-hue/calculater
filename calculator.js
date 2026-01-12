let calculation = '';
      
      function updateCalculation(data) {
        if (data === '=') {
          calculation = eval(calculation);
        } else {
          calculation += data;
        }
        document.getElementById('display').innerText = calculation;
      }
      
      function clearCalculation() {
        calculation = '';
        document.getElementById('display').innerText = calculation;
      }