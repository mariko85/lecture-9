/*

for → როცა იცი რამდენჯერ უნდა გაიმეორო.

while → როცა არ იცი წინასწარ რამდენჯერ უნდა იმუშაოს.

for(let i=0; i<5; i++){
consol.log(i)
} 


let i=0;
while(i<5){
    i++;
    console.log(i)
} 
    
აქ ორივე ერთ შდეგს გვაძლევს

let password="";
let corectPassword="123"
while(password !== corectPassword){
    console.log("arasworia")
}  */




/* do..while
let i=0;
do{
    alert(i);
    i++}
    while(i<5)


/*


/*  break
let sum = 0;

while (true) {

  let value = +prompt("Enter a number", '');

  if (!value) break; // (*)

  sum += value;

}
alert( 'Sum: ' + sum ); 



continue;
for (let i = 0; i < 10; i++) {

  // if true, skip the remaining part of the body
  if (i % 2 == 0) continue;

  alert(i); // 1, then 3, 5, 7, 9
}



/*

დავალება-
 ციკლში ლუწი რიცხვების გამოტანა/*

// for(let i=0; i<10; i++){
//     if(i%2 ==0){
//         console.log(i)
//     }
// }
/*

while-ზე ორივე შემთსვევაში აჩვენება 1-დან 4ჩათვლით რიცხვებს.

let i = 0;
while (++i < 5) alert( i );

let i = 0;
while (i++ < 5) alert( i );



for-ზე-ორივე შემთსვევაში აჩვენება 1-დან 4ჩათვლით რიცხვებს.
for (let i = 0; i < 5; i++) alert( i );

for (let i = 0; i < 5; ++i) alert( i );
/*
შეცვალეთ "for" "while"-ით
for (let i = 0; i < 3; i++) {
  alert( `number ${i}!` );
} 

let i=0
  while(i<3){
   
      alert( `number ${i}!` );
       i++;
  } */
 

    //    for(let i=0; i<10; i++){
    //     console.log(i)
    //    }

  /* 
დაწერეთ ციკლი, რომელიც მოგთხოვთ -ზე მეტი რიცხვის შეყვანას 100. თუ სტუმარი შეიყვანს სხვა რიცხვს, სთხოვეთ მას ხელახლა შეყვანა.

ციკლი უნდა ითხოვდეს რიცხვს მანამ, სანამ სტუმარი არ შეიყვანს რიცხვზე მეტს, 100ან არ გააუქმებს შეყვანილ რიცხვს/შეიყვანს ცარიელ ხაზს.
let num;

do {
  num = prompt("Enter a number greater than 100?", 0);
} while (num <= 100 && num);   */


// "switch"
// let a = 2 + 2;

// switch (a) {
//   case 3:
//     alert( 'Too small' );
//     break;
//   case 4:
//     alert( 'Exactly!' );
//     break;
//   case 5:
//     alert( 'Too big' );
//     break;
//   default:
//     alert( "I don't know such values" );
// }


// function""" 
/*
function showMessage(from, text) { // parameters: from, text
  alert(from + ': ' + text);
}

showMessage('Ann',"hi");  გამოიტანს Ann:hi

თუ ასე რომელიმე არგუმენტი არ არის გადაცემული გამოაქვს undefinde
თუ პარამეტრში ცავწერთ ტექსტ, და ის არგუმენტი არ არის გადამებული ჩაწერილი ტექსი გამოქვს

function showMessage(from, text="გამოტოებული") { // parameters: from, text
  alert(from + ': ' + text);
}   showMessage('Ann');   ამოიტანს გამოტოვებული

პარამეტრი არის ამ შემთხვევაში ცვლადები from  text
არგუმენტი არის Ann  da hi. კონტრეტული მნიშვნელობები რასაც ვაწვდით. 


გადაწერეთ ის იგივეს შესასრულებლად, მაგრამ -ის გარეშე if, ერთ სტრიქონში.  გამოიყენე ? ნიშანი
function checkAge(age) {
  if (age > 18) {
    return true;
  } else {
    return confirm('Did parents allow you?');
  }
}


function checkAge(age) {
  return (age > 18) ? true : confirm('Did parents allow you?');
} 


// დაწერეთ ფუნქცია , min(a,b)რომელიც ორი რიცხვიდან უმცირესს დააბრუნებს a.b

function min(a,b){
    if(a>b){
        return b
    }
 return a
}

console.log(min(2,5))   
function min(a,b){
    return a<b ? a:b
}  
ფუნქცია pow(x,n) დაწერეთ ფუნქცია pow(x,n), რომელიც აბრუნებს xხარისხში n

    function pow(x,n){
        return x**n
    }console.log(pow(3,2)) 

    // function sum(a,b){
    //     return a+b
    // }

    // console.log(sum(1,8))

functio tipy
function greet(name)  { return "helloo"+name}


const greete= function(name)  {return "hello" +name}


const greetee =(name) => "hello" +name   

"if gaoyeneba"
let score =90;
let grade;

if (score => 80){
   grade="A"
}
else if(score => 70){
   grade="B"
}

else if(score => 60){
   grade="C"
}
else (score => 50){
   grade="D"
}

console.log(grade)

"switch gamoyeneba"
let score = 85;
let grade;

switch (true) {
  case (score >= 90):
    grade = "A";
    break;
  case (score >= 80):
    grade = "B";
    break;
  case (score >= 70):
    grade = "C";
    break;
  case (score >= 60):
    grade = "D";
    break;
  default:
    grade = "F";
}

console.log(grade);



for while-შედარება
// for(let i=0; i<10; i++){
//     console.log(i)
// }
let i=0;
while(i<5){

    console.log(i);
    i++;
    
} */