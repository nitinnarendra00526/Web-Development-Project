
<!DOCTYPE html>
<html>
<head>
    <title>Simple Calculator</title>

    <style>
        body {
            font-family: Arial;
            text-align: center;
            background-color: lightblue;
            padding: 40px;
        }

        .calculator {
            background: white;
            padding: 25px;
            width: 300px;
            margin: auto;
            border-radius: 10px;
        }

        input {
            padding: 10px;
            margin: 10px;
            width: 80%;
        }

        button {
            padding: 10px;
            margin: 5px;
            cursor: pointer;
        }

        h2 {
            color: blue;
        }
    </style>
</head>

<body>

    <div class="calculator">

        <h2>Simple Calculator</h2>

        <input type="number" id="num1"
               placeholder="Enter first number">

        <input type="number" id="num2"
               placeholder="Enter second number">

        <br>

        <button id="add">Addition (+)</button>
        <button id="sub">Subtraction (-)</button>

        <button id="mul">Multiplication (*)</button>
        <button id="div">Division (/)</button>

        <h3 id="result">Result: </h3>

    </div>

    <script>

        function getNumbers() {
            let a = parseFloat(
                document.getElementById("num1").value
            );

            let b = parseFloat(
                document.getElementById("num2").value
            );

            if (isNaN(a) || isNaN(b)) {
                document.getElementById("result").innerHTML =
                    "Please enter both numbers.";
                return null;
            }

            return [a, b];
        }

        function addition() {
            let numbers = getNumbers();
            if (numbers === null) return;

            document.getElementById("result").innerHTML =
                "Result: " + (numbers[0] + numbers[1]);
        }

        function subtraction() {
            let numbers = getNumbers();
            if (numbers === null) return;

            document.getElementById("result").innerHTML =
                "Result: " + (numbers[0] - numbers[1]);
        }

        function multiplication() {
            let numbers = getNumbers();
            if (numbers === null) return;

            document.getElementById("result").innerHTML =
                "Result: " + (numbers[0] * numbers[1]);
        }

        function division() {
            let numbers = getNumbers();
            if (numbers === null) return;

            if (numbers[1] === 0) {
                document.getElementById("result").innerHTML =
                    "Cannot divide by zero!";
            } else {
                document.getElementById("result").innerHTML =
                    "Result: " + (numbers[0] / numbers[1]);
            }
        }

        document.getElementById("add")
            .addEventListener("click", addition);

        document.getElementById("sub")
            .addEventListener("click", subtraction);

        document.getElementById("mul")
            .addEventListener("click", multiplication);

        document.getElementById("div")
            .addEventListener("click", division);

    </script>

</body>
</html>
