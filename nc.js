
const display1 = document.getElementById("display1") ;
const display2 = document.getElementById("display2");

function appendToDisplay(input){
  display2.value += input;
  display1.value = display2.value;
}

function clearDisplay(){
    display2.value ='';
    display1.value ='';
}


function pAndN(){
   display2.value = eval(display2.value*(-1));
}


function ce(){
      let val = display2.value;
       
      let newValue = val.replace(/[\d.]+$/ , '');

      display2.value = newValue;

}
function percentage(){
          let num = parseFloat(display2.value);
        if (!isNaN(num)) {
          display1.value+='%';
            display2.value = num / 100; // convert to fraction
        }

}

function calculate(){
    try{
        display1.value+='=';
        display2.value = eval(display2.value);
    }
    catch(error){
    display1.value = 'error';
    display2.value = '';
    }
    
}

function cut() {
  let val = display2.value;
  if (val.length > 0) {
    display2.value = val.slice(0, -1); // remove last character
    display1.value = display2.value;
  }
}