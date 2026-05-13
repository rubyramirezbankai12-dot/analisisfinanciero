function BotonMenu() {
    const boton = document.getElementById('div-botones');

    boton.insertAdjacentHTML('beforeend', `
        <p>
            <button onclick = "window.location.href='index.html'">Volver Inicio</button>
        </p>
    `);
}

function CalcularLiquidez() {
    var ac = document.getElementById('in-ac').value;
    var pcp = document.getElementById('in-pcp').value;
    var inv = document.getElementById('in-inv').value;

    var cnt = ac - pcp;
    var rc = ac / pcp;
    var pa = (ac - inv) / pcp;
 
    if (cnt > 50000) {
        if (inv > 2) {
            if (pcp > 1) {
                document.getElementById('res-cnt').value = cnt;
                document.getElementById('res-rc').value = rc;
                document.getElementById('res-pa').value = pa;
            } else {
                alert("No cumple condicion: EL pasivo a corto plazo debe ser mayor a 1");
            }
        } else {
            alert("No cumple condicion: EL inventario debe ser mayor a 2");
        }
    } else {
        alert("No cumple condicion: EL CNT debe ser mayor a 50k");
    }
} 

function CalcularSolvencia() {
    var at = document.getElementById('in-at').value;
    var pt = document.getElementById('in-pt').value;
    var uo = document.getElementById('in-uo').value;
    var int = document.getElementById('in-int').value;

    var apa = pt / at;
    var ci = uo /int;

    console.log ("apa: " + apa);
    console.log ("ci: " + ci);


    if ((apa * 100) < 50) {
        if (ci > 3) {
            document.getElementById('res-ap').value = apa;
            document.getElementById('res-ci').value = ci;
        } else {
            alert("No cumple condicion: La cobertura de interes debe ser mayor que 3");
        }
    } else {
        alert ("No cumple condición: El apalancamiento es menor al 50%");
    }
}

function CalcularRentabilidad() {
    var ub = document.getElementById('in-ub').value;
    var up = document.getElementById('in-up').value;
    var un = document.getElementById('in-un').value;
    var acttotal = document.getElementById('in-acttotal').value;
    var cc = document.getElementById('in-cc').value;
    var ccont = document.getElementById('in-ccont').value;
    var ven = document.getElementById('in-ven').value;

    var mb = ub / ven;
    var mo = up / ven;
    var mn = un / ven;
    var roa = un / acttotal;
    var roce = un / cc;
    var roe = un / ccont;

    if ((mb * 100)> 50){
        if ((mo * 100)> 20){
            if ((mn * 100)>10){
                if ((roa * 100)>15){
                    if ((roce * 100)> 35){
                        if ((roe * 100)>50){
                            document.getElementById ('res-mb').value = mb;
                            document.getElementById ('res-mo').value = mo;
                            document.getElementById ('res-mn').value = mn;
                            document.getElementById ('res-roa').value = roa;
                            document.getElementById ('res-roce').value = roce;
                            document.getElementById ('res-roe').value = roe;
                        }else{
                            alert (" No cumple el ROE debe ser mayor al 50%");
                        }
                    }else{
                        alert ("No cumple el ROCE debe ser mayor al 35%");
                    }
                }else {
                    alert (" No cumple el ROA debe ser mayor al 15%");
                }
            }else{
                alert (" El margen neto debe ser mayor al 10%");
            }
        }else{
            alert ("El Margen operativo debe ser mayor al 20%");
        }
    }else{
        alert ("El margen bruto debe ser mayor al 50%");
    }
}

function CalcularEficiencia() {
    var costven = document.getElementById('in-cv').value;
    var inven = document.getElementById('in-inv').value;
    var vc = document.getElementById('in-vc').value;
    var cpc = document.getElementById('in-cpc').value;
    var ccredic = document.getElementById('in-ccredic').value;
    var cpp = document.getElementById('in-cpp').value;
    var vt = document.getElementById('in-vt').value;
    var at = document.getElementById('in-at').value;

    var rotinven = costven / inven;
    var resppi = 360 / rotinven;
    var rcxc = vc / cpc;
    var resppc = 360 / rcxc;
    var resrcxp = ccredic / cpp;
    var resppp = 360 / resrcxp;
    var resco = resppi + resppc;
    var resce = resco - resppp;
    var resrat = vt / at;

    if (rotinven >= 12){
        if (resppi <= 30){
            if (rcxc >= 6){
                if (resppc <= 60){
                    if (resrcxp <= 12){
                        if (resppp >= 30){
                            if (resco <= 90){
                                if (resce <= 60){
                                    if (resrat >= 2){
                                        document.getElementById('res-ri').value = rotinven;
                                        document.getElementById('res-ppi').value = resppi;
                                        document.getElementById('res-rcxc').value = rcxc;
                                        document.getElementById('res-ppc').value = resppc;
                                        document.getElementById('res-rcxp').value = resrcxp;
                                        document.getElementById('res-ppp').value = resppp;
                                        document.getElementById('res-co').value = resco;
                                        document.getElementById('res-ce').value = resce;
                                        document.getElementById('res-rat').value = resrat;
                                    }else{
                                        alert ("No cumple el RAT deberia ser mayor a dos veces");
                                    }
                                }else{
                                    alert ("No cumple el ciclo efectivo deberia ser menor a 60 dias");
                                }
                            }else{
                                alert ("No cumple el ciclo operativo deberia ser menor a 90 dias");
                            }
                        }else{
                            alert ("No cumple el PPP deberia ser mayor a 30 dias");
                        }
                    }else{
                        alert ("No cumple RCxP deberia ser menor a 12 veces");
                    }
                }else{
                    alert ("No cumple el PPC deberia ser menor a 60 dias")
                }
            }else{
                alert ("No cumple el RCxC deberia ser mayor a 6 veces")
            }
        }else{
            alert ("No cumple el PPI deberia ser menor a 30 dias")
        }
    }else{
        alert ("No cumple la Rotacion de inventarios deberia ser mayor a 12 veces");
    }
}

function Limpiar(){
    var cajas = document.querySelectorAll("input");

    cajas.forEach(function(caja){
        caja.value = "";
    });
}

BotonMenu();