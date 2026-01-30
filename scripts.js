function realizarSuma() {
    const num1 = parseFloat(document.getElementById('num1').value);
    const num2 = parseFloat(document.getElementById('num2').value);
    const resultado = num1 + num2;
    document.getElementById('resultado').innerText = `Resultado: ${resultado}`;
}

function calcularArea() {
    const base = parseFloat(document.getElementById('base').value);
    const altura = parseFloat(document.getElementById('altura').value);
    const area = base * altura;
    document.getElementById('resultado-area').innerText = `Área: ${area}`;
}

function calcular() {
            const figura = document.getElementById('figura').value;
            let resultado = '';

            if (figura === 'circulo') {
                const radio = parseFloat(document.getElementById('radio').value);
                const area = Math.PI * Math.pow(radio, 2);
                resultado = `Área del círculo: ${area.toFixed(2)}`;
            } 
            else if (figura === 'cuadrado') {
                const lado = parseFloat(document.getElementById('lado').value);
                const area = Math.pow(lado, 2);
                resultado = `Área del cuadrado: ${area.toFixed(2)}`;
            } 
            else if (figura === 'triangulo') {
                const base = parseFloat(document.getElementById('base').value);
                const altura = parseFloat(document.getElementById('altura').value);
                const area = (base * altura) / 2;
                resultado = `Área del triángulo: ${area.toFixed(2)}`;
            } 
            else if (figura === 'rectangulo') {
                const base = parseFloat(document.getElementById('base').value);
                const altura = parseFloat(document.getElementById('altura').value);
                const area = base * altura;
                resultado = `Área del rectángulo: ${area.toFixed(2)}`;
            } 

            document.getElementById('resultado').innerText = resultado;
        }