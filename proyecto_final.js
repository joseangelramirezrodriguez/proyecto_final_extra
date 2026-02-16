//Variables utiles 
//Precio base de la cotización, en quetzales, lo puede cambiar
var precio_base = 2000

//Valores de los recargos 
var edad_18 = 0.1 // 10%
var edad_25 = 0.2 // 20%
var edad_50 = 0.3 // 30%

var casado_18 = 0.1 // 10%
var casado_25 = 0.2 // 20%
var casado_50 = 0.3 // 30%

var hijos_recargo = 0.2 // 20%


//Recargo
var recargo = 0
var recargo_total = 0

//Precio final 
var precio_final = 0

// recargos nuevos asignados
var propiedad_recargo = 0.35 // 35%
var salario_recargo = 0.05 // 5%

// empiezo del bucle
var option = ""

while (option.toUpperCase() != "SALIR") {

  // reinicion de las variables antiguas

  var recargo_total = 0

  var precio_final = 0

  var edad_numero = 0

  var edad_conyuge_numero = 0

  var cantidad_hijos_numero = 0

  var recargo_edad = 0

  var recargo_conyuge = 0

  var recargo_hijos = 0

  // reinicion de las variables nuevas

  var recargo_propiedades = 0

  var recargo_salario = 0

  //Mensajes de alerta para ingresar datos 
  var nombre = prompt("Igrese su nombre, por favor")
  var edad = prompt("¿Cuantos años tiene? Ingrese solamente números ")

  var casado = prompt("¿Está casado actualmente si/no")
  //Comprobamos la edad del cónyuge, solamente si se está casado/a
  var edad_conyuge
  if ("SI" == casado.toUpperCase()) {
    edad_conyuge = prompt("¿Que edad tiene su esposo/a?")
  }
  //convirtiendo las edades ingresadas a números 
  var edad_numero = parseInt(edad)
  var edad_conyuge_numero = 0
  //convirtiendo la edad del cónyuge si se esta casado/a
  if ("SI" == casado.toUpperCase()) {
    edad_conyuge_numero = parseInt(edad_conyuge)
  }


  var hijos = prompt("¿Tiene hijos o hijas?")
  //Comprobamos la cantidad de hijos solamente si los tienen
  var cantidad_hijos = 0


  //Aquí debe calcular el recargo total basado en las respuestas ingresadas

  //Aquí es donde debe de calcular los recargos y el valor final
  //Ejemplo (Debe completar los condicionales): Recargo por edad del asegurado 
  if (edad_numero >= 18 && edad_numero < 25) {
    //Calculamos el recargo en base a la edad 
    recargo_edad = precio_base * edad_18
    //Sumamos todos los recargos que hemos obtenido
    recargo_total = recargo_total + recargo_edad
  }
  else if (edad_numero >= 25 && edad_numero < 50) {
    recargo_edad = precio_base * edad_25

    recargo_total = recargo_total + recargo_edad
  }
  else if (edad_numero >= 50) {
    recargo_edad = precio_base * edad_50

    recargo_total = recargo_total + recargo_edad
  }

  //aqui puede colocar un else if() con el siguiente rango

  if ("SI" == casado.toUpperCase()) {
    if (edad_conyuge_numero >= 18 && edad_conyuge_numero < 25) {
      recargo_conyuge = precio_base * casado_18

      recargo_total = recargo_total + recargo_conyuge
    }
    else if (edad_conyuge_numero >= 25 && edad_conyuge_numero < 50) {
      recargo_conyuge = precio_base * casado_25

      recargo_total = recargo_total + recargo_conyuge
    }
    else if (edad_conyuge_numero >= 50) {
      recargo_conyuge = precio_base * casado_50

      recargo_total = recargo_total + recargo_conyuge
    }
  }

  /**
   * 3. Recargo por la cantidad de hijos 
  */
  if ("SI" == hijos.toUpperCase()) {
    var cantidad_hijos = prompt("cuantos hijos tiene?")
    var cantidad_hijos_numero = parseInt(cantidad_hijos)
    recargo_hijos = hijos_recargo * (precio_base * cantidad_hijos_numero)
    recargo_total = recargo_total + recargo_hijos
  }

  /**
   * 4 recargo por propiedades 
   */

  var propiedades_text = prompt("cuantas propiedades tiene? si no tiene escriba 0 ")
  var propiedades_numero = parseInt(propiedades_text)

  // se cobra el 30% por cada propiedad
  recargo_propiedades = (precio_base * propiedad_recargo) * propiedades_numero

  recargo_total = recargo_total + recargo_propiedades

  /**
   * 5 recargo por salario 
   */

  var salario_text = prompt("cuanto es su salario?(sin puntos)")
  var salario_numero = parseFloat(salario_text)

  // se cobra el 5% por el salario
  recargo_salario = salario_numero * salario_recargo

  recargo_total = recargo_total + recargo_salario

  precio_final = precio_base + recargo_total
  //Resultado
  alert("Para el asegurado " + nombre)
  alert("El precio base es de: " + precio_base + " Quetzales")
  alert("El recargo por edad es de: " + recargo_edad + " Quetzales")
  alert("El recargo por conyuge es de: " + recargo_conyuge + " Quetzales")
  alert("El recargo por hijos es de: " + recargo_hijos + " Quetzales")
  alert("El recargo por propiedades es de: " + recargo_propiedades + " Quetzales")
  alert("El recargo por salario es de: " + recargo_salario + " Quetzales")
  alert("El recargo total sera de: " + recargo_total + " Quetzales")
  alert("El precio sera de: " + precio_final + " Quetzales")

  var option = prompt("Desea salir del programa escriba 'SALIR' si no desea salir escriba 'CONTINUAR'")
  if (option.toUpperCase() == "SALIR") {
    break;
  }
}