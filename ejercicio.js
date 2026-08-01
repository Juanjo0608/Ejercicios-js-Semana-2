/* 
Ejericicio 1.
Realiza el cálculo del salario que debe recibir un trabajador que gana x salario con un
descuento del 4% por salud y 7% por pensión.

let sueldo = prompt("Digite sueldo del empleado");
let salud; 
let pension;
let sueldoApagar;

salud = sueldo * 0.04;
pension = sueldo * 0.07;
sueldoApagar = sueldo - (salud + pension);

alert(
    "Sueldo del empleado: " + sueldo + "\n" +
    "Descuento de salud: " + salud.toFixed(2) + "\n" + 
    "Descuento de pensión: " + pension.toFixed(2) + "\n" +
    "Su sueldo a pagar es: " + sueldoApagar.toFixed(2)
);*/

/*Ejercicio 2.
Aplica la fórmula a = (b*h)/2 para calcular el área de un triángulo donde sus dimensiones
base y altura se deben pedir al usuario que las digite.

let base = prompt("Digite la base del triángulo: ")
let altura = prompt("Digite la altura del triángulo: ");
let area;

area = (base * altura)/2;

alert("El área total del triángulo es: " + area);*/

/*Ejercicio 3.
Realiza las operaciones de suma, resta, multiplicación, división, y módulo pidiéndole solo
2 números al usuario.

let numero1 = parseFloat(prompt("Digite su primer número: "));
let numero2 = parseFloat(prompt("Digite su segundo número: "));
let suma;
let resta;
let division;
let multiplicacion;
let modulo;

suma = (numero1 + numero2);
resta = (numero1 - numero2);
multiplicacion = (numero1 * numero2);
division = (numero1 / numero2);
modulo = (numero1 % numero2);

alert("El resultado de la suma es: " + suma + "\n" +
    "El resultado de la resta es: " + resta + "\n" +
    "El resultado de la multiplicación es: " + multiplicacion + "\n" +
    "El resultado de la división es: " + division.toFixed(2) + "\n" +
    "El resultado del módulo es: " + modulo
);*/

/*
Ejercicio 4.
Calcule el sueldo mensual de un trabajador ingresando el número de horas trabajadas en
el mes y el valor tanto como de las horas normales de trabajo y las horas extras.

let horasnormales = parseFloat(prompt("Ingrese el número de horas trabajadas: "));
let valorHnormal = parseFloat(prompt("Ingrese el valor de la hora: "));
let horasextras = parseFloat(prompt("Ingrese el número de horas extras realizadas: "));
let valorHextra = parseFloat(prompt("Ingrese el valor de la hora extra: "));
let sueldoMensual;

sueldoMensual = (valorHextra * horasextras) + (horasnormales * valorHnormal);

alert("Su sueldo mensual es: " + sueldoMensual
);*/

/*
Ejercicio 5.
Digita el ingreso del precio de un producto y se debe calcular el IVA, mostrar cuanto es el
IVA que se agrega, mostrar el precio del producto sin IVA y el total a pagar.


let precioproducto = parseFloat(prompt("Digita el precio del producto: "));
let iva = 0.19;
let ivaproducto;
let totalApagar;

ivaproducto = (precioproducto * iva);
totalApagar = (precioproducto + ivaproducto);

alert( "Precio del producto sin IVA: " + precioproducto + "\n" +
    "Valor del IVA en el producto: " + ivaproducto + "\n" +
    "Total a pagar: " + totalApagar
);*/

/* 
Ejercicio 6.
Calcule el porcentaje de alumnos y alumnas de un salón de clase, digitando el total de
alumnos hombres y mujeres.

let alumhombres = parseFloat(prompt("Digite la cantidad de alumnos hombres: "));
let alummujeres = parseFloat(prompt("Digita la cantidad de alumnas mujeres: "));
let totalalumnos;
let porcentajehombres;
let porcentajemujeres;

totalalumnos = (alumhombres + alummujeres)
porcentajehombres = (alumhombres / totalalumnos) * 100;
porcentajemujeres = (alummujeres / totalalumnos) * 100;

alert("El total de alumnos es: " + totalalumnos + "\n" +
    "El porcentaje de alumnos hombres es: "+ porcentajehombres + "\n" +
    "El porcentaje de alumnas mujeres es: "+ porcentajemujeres + "\n"
);*/


/*
Ejercicio 7.
Calcule el promedio de 3 notas de un alumno, el rango de cada nota es del 1 al 5.


let nota1=parseFloat(prompt("Digite la nota 1: "));

while (nota1 <1 || nota1 >5 || isNaN (nota1)) {
    nota1= parseFloat(prompt("Digite una nota entre 1 y 5"));}

    alert("Nota ingresada")

let nota2=parseFloat(prompt("Digite la nota 2: "));

while (nota2 <1 || nota2 >5 || isNaN (nota2)) {
    nota2= parseFloat(prompt("Digite una nota entre 1 y 5"));}

    alert("Nota ingresada")

let nota3=parseFloat(prompt("Digite la nota 3: "));

while (nota3 <1 || nota3 >5 || isNaN (nota3)) {
    nota3= parseFloat(prompt("Digite una nota entre 1 y 5"));}

    alert("Nota ingresada");

    let promedio;

    promedio = (nota1 + nota2 + nota3) /3 ;

    alert("El promedio de la nota es: " + promedio.toFixed(1));

*/

