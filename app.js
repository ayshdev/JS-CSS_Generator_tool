let output1= document.getElementById('output1')
let hsl = document.getElementById('range1')
let vsl = document.getElementById('range2')
let br = document.getElementById('range3')
let sr = document.getElementById('range4')
let bc = document.getElementById('color2')
let inset = document.getElementById('inset')

let hslVal = document.getElementById('hslval')
let vslVal = document.getElementById('vslval')
let brVal = document.getElementById('brval')
let srVal = document.getElementById('srval')
let rVal = document.getElementById('sc-r')
let gVal = document.getElementById('sc-g')
let bVal = document.getElementById('sc-b')
let result = document.getElementById('result-1')

function change(){
    let hslValue = hsl.value
    let vslValue = vsl.value
    let brValue = br.value
    let srValue = sr.value
    let bcValue = bc.value
    let rValue = rVal.value
    let gValue = gVal.value
    let bValue = bVal.value
    let rgbValue = `rgb(${rValue}, ${gValue}, ${bValue})`

    let insetValue = '';
    if (inset.checked) {
        insetValue = 'inset';
    }

    output1.style.boxShadow = `${insetValue} ${hslValue}px ${vslValue}px ${brValue}px ${srValue}px ${rgbValue}`;
    output1.style.backgroundColor = bcValue;

    hslVal.innerText = `${hslValue}px`
    vslVal.innerText = `${vslValue}px`
    brVal.innerText = `${brValue}px`
    srVal.innerText = `${srValue}px`
result.innerText = `box-shadow: ${insetValue} ${hslValue}px ${vslValue}px ${brValue}px ${srValue}px ${rgbValue}`

}