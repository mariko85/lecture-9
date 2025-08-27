/*სავარჯიშო for, while
დაწერე პროგრამა, რომელიც 1-დან 10-მდე რიცხვებს დაბეჭდავს.
for(let i=1; i<10; i++){
    console.log(i)
}


იპოვე 1-დან 100-მდე ყველა ლუწი რიცხვი.
for(let i=1; i<100; i++){
    if(i%2 ===0){
        console.log(i)
     }    
}


მომხმარებელი წერს სიტყვებს, სანამ არ აკრეფს „stop“.
let word=" ";
while(word !== "Stop"){
    word = prompt("dawere sityva")
}

ბავშვი აგდებს კამათელს, სანამ არ ამოუვა 6.
let k = 0;
while(k !== 6){
   k = Number(prompt ("kidev cade"));
}



გამოიანგარიშე 1-დან 50-მდე ყველა რიცხვის ჯამი.
let sum=0;
for(let i=1; i<50; i++){
    sum +=i;
}
console.log(sum)


დაწერე, რომ დაბეჭდოს შენი სახელის ასოები თითო-თითოდ.
let leter="mari"
for(let i=0; i<leter.length; i++){
    console.log(leter[i])    
}



ჩამოითვალე კვირის დღეები (ორშაბათიდან კვირამდე).

let aray =["ორშა","სამ","ოთხ","ხუთ", "პარ", "შაბ", "კვირა"]
for(let i=0; i< aray.length; i++){
    console.log(aray[i])
} 
    win + სტრინგს აქცევს ნუმბერად

let m= "85"
let k=5
console.log(+m - +k)
 
სტრინგში როგორ დავითვალოთ  ასოები:
let x=0;
let text ="maariakune"
for(let i=0; i<text.length; i++){
    if (text[i]=="a"){
        x ++ ან  x=x+1  an  x+=1
        
    }
    

}

console.log(x)


მოკლედ for
let x=0;
let text ="maariakune"
for(let item of text){
    if (item =="a"){
        x ++  
    } 
}

console.log(x)

// უფრო შემოკლება
let x=0;
let text ="mikaaaaune"
for(let item of text){

    item === "a" ? x++ : console.log("not")
}

console.log(x)



*/



