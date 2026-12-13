//-------------------------------------------------------------------------------------------------------------------java1:
function autoj1() {
if (document.getElementsByClassName("j1").length === 0) return;
const now = new Date();
const seconds = now.getSeconds();
console.log(seconds); // Outputs the current seconds (0-59)
let slides = document.getElementsByClassName("j1");
if (slides.length === 0) return;
for (let i = 0; i < slides.length; i++) {slides[i].style.display = "none";}
let timeChunk = Math.floor(seconds / 3);
if (timeChunk % 2 === 0) {slides[0].style.display = "block";}
else {slides[1].style.display = "block";}
}
autoj1(); 
setInterval(autoj1, 3000);

//-------------------------------------------------------------------------------------------------------------------java2:
let slideIndexj2 = 1;
if (document.getElementsByClassName("j2").length > 0) {showSlidesj2(slideIndexj2);}
function swipej2(m) {currentSlidej2(slideIndexj2 += m)}
function currentSlidej2(n) {showSlidesj2(slideIndexj2 = n);}
function showSlidesj2(n) {
  let i;
  let slidesj2 = document.getElementsByClassName("j2");
  let dotsj2 = document.getElementsByClassName("dotj2");
  let fillj2 = document.getElementsByClassName("fillj2");
  if (slidesj2.length === 0) return;
  if (n > slidesj2.length) {slideIndexj2 = 1}    
  if (n < 1) {slideIndexj2 = slidesj2.length}

  for (i = 0; i < slidesj2.length; i++) {
    slidesj2[i].style.display = "none";
    fillj2[i].style.display  = "none";
  }
  for (i = 0; i < dotsj2.length; i++) {
    dotsj2[i].className = dotsj2[i].className.replace(" activej2", "");
  }
  slidesj2[slideIndexj2-1].style.display = "block";  
  dotsj2[slideIndexj2-1].className += " activej2";
  fillj2[slideIndexj2-1].style.display = "block";
}
function autoj2()
{
if (document.getElementsByClassName("j2").length === 0) return;
swipej2(1);
}
autoj2(); 
setInterval(autoj2, 3000);

//-------------------------------------------------------------------------------------------------------------------java3:
let slideIndexj3 = 1;
if (document.getElementsByClassName("j3").length > 0) {showSlidesj3(slideIndexj3);}
function swipej3(m) {currentSlidej3(slideIndexj3 += m)}
function currentSlidej3(n) {showSlidesj3(slideIndexj3 = n);}
function showSlidesj3(n) {
  let i;
  let slidesj3 = document.getElementsByClassName("j3");
  if (slidesj3.length === 0) return;
  if (n > slidesj3.length) {slideIndexj3 = 1}    
  if (n < 1) {slideIndexj3 = slidesj3.length}
  for (i = 0; i < slidesj3.length; i++) {slidesj3[i].style.display = "none";}
  slidesj3[slideIndexj3-1].style.display = "block";
}
function autoj3()
{
if (document.getElementsByClassName("j3").length === 0) return;
swipej3(1);
}
autoj3(); 
setInterval(autoj3, 1600);


//-------------------------------------------------------------------------------------------------------------------java4:
function autoj4()
{
let i;
const now = new Date();
const seconds = now.getSeconds();
console.log(seconds); // Outputs the current seconds (0-59)
let slidesj4 = document.getElementsByClassName("j4");
if (document.getElementsByClassName("j4").length === 0) return;
for (i = 0; i < slidesj4.length; i++) {
    slidesj4[i].style.display = "none";  
  }
let timeChunk = Math.floor(seconds / 3);
if (timeChunk % 2 === 0) {slidesj4[0].style.display = "block";}
else {slidesj4[1].style.display = "block";}
}
autoj4(); 
setInterval(autoj4, 3000);


//-------------------------------------------------------------------------------------------------------------------java5:
let slideIndexj5 = 1;
if (document.getElementsByClassName("j5").length > 0) {showSlidesj5(slideIndexj5);}
function swipej5(m) {currentSlidej5(slideIndexj5 += m)}
function currentSlidej5(n) {showSlidesj5(slideIndexj5 = n);}
function showSlidesj5(n) {
let slidesj5 = document.getElementsByClassName("j5");
if (document.getElementsByClassName("j5").length === 0) return;
if (n > slidesj5.length) {slideIndexj5 = 1};
if (n < 1) {slideIndexj5 = slidesj5.length};

let dotj5 = document.getElementsByClassName("dotj5");
let fillj5 = document.getElementsByClassName("fillj5");

  if (slidesj5.length === 0) return;
for (let i = 0; i < slidesj5.length; i++) {
    if (slidesj5[i]) slidesj5[i].style.display = "none";
    if (fillj5[i]) fillj5[i].style.display  = "none";
    if (dotj5[i]) dotj5[i].className = dotj5[i].className.replace(" activej5", "");
  }
let targetIndex = slideIndexj5 - 1;
  if (slidesj5[targetIndex]) slidesj5[targetIndex].style.display = "block";
  if (fillj5[targetIndex]) fillj5[targetIndex].style.display = "block";
  if (dotj5[targetIndex]) dotj5[targetIndex].className += " activej5";
}
function autoj5()
{
if (document.getElementsByClassName("j5").length === 0) return;
swipej5(1);
}
autoj5(); 
setInterval (autoj5, 3000);



//-------------------------------------------------------------------------------------------------------------------java6:
let slideIndexj6 = 1;
if (document.getElementsByClassName("j6").length > 0) {showSlidesj6(slideIndexj6);}
function currentSlidej6(n) {
  showSlidesj6(slideIndexj6 = n);
}
function showSlidesj6(n) {
  if (document.getElementsByClassName("j6").length === 0) return;
  let i;
  let slidesj6 = document.getElementsByClassName("j6");
  let dotsj6 = document.getElementsByClassName("demo");
  if (n > slidesj6.length) {slideIndexj6 = 1}
  if (n < 1) {slideIndexj6 = slidesj6.length}
  for (i = 0; i < slidesj6.length; i++) {
    slidesj6[i].style.display = "none";
  }
  for (i = 0; i < dotsj6.length; i++) {
    dotsj6[i].className = dotsj6[i].className.replace(" activej6", "");
  }
  slidesj6[slideIndexj6-1].style.display = "block";
  dotsj6[slideIndexj6-1].className += " activej6";
}

















//-------------------------------------------------------------------------------------------------------------------java8:
function autoj8() {
if (document.getElementsByClassName("j8").length === 0) return;
const now = new Date();
const seconds = now.getSeconds();
console.log(seconds); // Outputs the current seconds (0-59)
let slides = document.getElementsByClassName("j8");
if (slides.length === 0) return;
for (let i = 0; i < slides.length; i++) {slides[i].style.display = "none";}
let timeChunk = Math.floor(seconds / 3);
if (timeChunk % 2 === 0) {slides[0].style.display = "block";}
else {slides[1].style.display = "block";}
}
autoj8(); 
setInterval(autoj8, 3000);

//-------------------------------------------------------------------------------------------------------------------java9:
function autoj9() {
if (document.getElementsByClassName("j9").length === 0) return;
const now = new Date();
const seconds = now.getSeconds();
console.log(seconds); // Outputs the current seconds (0-59)
let slides = document.getElementsByClassName("j9");
if (slides.length === 0) return;
for (let i = 0; i < slides.length; i++) {slides[i].style.display = "none";}
let timeChunk = Math.floor(seconds / 3);
if (timeChunk % 2 === 0) {slides[0].style.display = "block";}
else {slides[1].style.display = "block";}
}
autoj9(); 
setInterval(autoj9, 3000);



















//-------------------------------------------------------------------------------------------------------------------javatimers
function offerend() {
    const hrElement = document.getElementsByClassName("hrr")[0];
    const minElement = document.getElementsByClassName("minn")[0];
    const secElement = document.getElementsByClassName("secc")[0];
    if (hrElement && minElement && secElement) {
    hrElement.innerHTML = 23 - new Date().getHours();
    minElement.innerHTML = 59 - new Date().getMinutes();
    secElement.innerHTML = 59 - new Date().getSeconds();
    }
}
offerend();
setInterval(offerend, 1000);











//-------------------------------------------------------------------------------------------------------------------java20:
let pointerj20 = 0;
function showSlidesj20() {

  let ar = document.getElementsByClassName("j20");
  if (ar.length === 0) return;
  if (pointerj20 > ar.length - 1) {pointerj20 = 0;}    
  if (pointerj20 < 0) {pointerj20 = ar.length - 1;}
  for (let i = 0 ; i < ar.length; i++) {ar[i].style.display = "none";}

  let tempPointer = pointerj20;
  for (let k = 0 ; k < 6 ; k++ ) {
      if (tempPointer > ar.length - 1) {tempPointer = 0;}  
      
      ar[tempPointer].style.display = "inline-block";
      
      if (k===0) {ar[tempPointer].style.order = "1";}
      if (k===1) {ar[tempPointer].style.order = "2";}
      if (k===2) {ar[tempPointer].style.order = "3";}
      if (k===3) {ar[tempPointer].style.order = "4";}
      if (k===4) {ar[tempPointer].style.order = "5";}
      if (k===5) {ar[tempPointer].style.order = "6";}
      tempPointer++;
  }
}
function swipej20(m) {
  if (document.getElementsByClassName("j20").length === 0) return;
  pointerj20 += m;
  showSlidesj20();
}
function autoj20()
{
if (document.getElementsByClassName("j20").length === 0) return;
swipej20(1);
}
autoj20();
setInterval(autoj20, 8000);

//-------------------------------------------------------------------------------------------------------------------java21:
let pointerj21 = 0;
function showSlidesj21() {

  let ar = document.getElementsByClassName("j21");
  if (ar.length === 0) return;
  if (pointerj21 > ar.length - 1) {pointerj21 = 0;}    
  if (pointerj21 < 0) {pointerj21 = ar.length - 1;}
  for (let i = 0 ; i < ar.length; i++) {ar[i].style.display = "none";}

  let tempPointer = pointerj21;
  for (let k = 0 ; k < 6 ; k++ ) {
      if (tempPointer > ar.length - 1) {tempPointer = 0;}  
      
      ar[tempPointer].style.display = "inline-block";
      
      if (k===0) {ar[tempPointer].style.order = "1";}
      if (k===1) {ar[tempPointer].style.order = "2";}
      if (k===2) {ar[tempPointer].style.order = "3";}
      if (k===3) {ar[tempPointer].style.order = "4";}
      if (k===4) {ar[tempPointer].style.order = "5";}
      if (k===5) {ar[tempPointer].style.order = "6";}
      tempPointer++;
  }
}
function swipej21(m) {
  if (document.getElementsByClassName("j21").length === 0) return;
  pointerj21 += m;
  showSlidesj21();
}
function autoj21()
{
if (document.getElementsByClassName("j21").length === 0) return;
swipej21(1);
}
autoj21();
setInterval(autoj21, 8000);




//-------------------------------------------------------------------------------------------------------------------java22:
let pointerj22 = 0;
function showSlidesj22() {

  let ar = document.getElementsByClassName("j22");
  if (ar.length === 0) return;
  if (pointerj22 > ar.length - 1) {pointerj22 = 0;}    
  if (pointerj22 < 0) {pointerj22 = ar.length - 1;}
  for (let i = 0 ; i < ar.length; i++) {ar[i].style.display = "none";}

  let tempPointer = pointerj22;
  for (let k = 0 ; k < 5 ; k++ ) {
      if (tempPointer > ar.length - 1) {tempPointer = 0;}  
      
      ar[tempPointer].style.display = "inline-block";
      
      if (k===0) {ar[tempPointer].style.order = "1";}
      if (k===1) {ar[tempPointer].style.order = "2";}
      if (k===2) {ar[tempPointer].style.order = "3";}
      if (k===3) {ar[tempPointer].style.order = "4";}
      if (k===4) {ar[tempPointer].style.order = "5";}
      if (k===5) {ar[tempPointer].style.order = "6";}
      tempPointer++;
  }
}
function swipej22(m) {
  if (document.getElementsByClassName("j22").length === 0) return;
  pointerj22 += m;
  showSlidesj22();
}
function autoj22()
{
if (document.getElementsByClassName("j22").length === 0) return;
swipej22(1);
}
autoj22();
setInterval(autoj22, 8000);




//-------------------------------------------------------------------------------------------------------------------java23:
let pointerj23 = 0;
function showSlidesj23() {

  let ar = document.getElementsByClassName("j23");
  if (ar.length === 0) return;
  if (pointerj23 > ar.length - 1) {pointerj23 = 0;}    
  if (pointerj23 < 0) {pointerj23 = ar.length - 1;}
  for (let i = 0 ; i < ar.length; i++) {ar[i].style.display = "none";}

  let tempPointer = pointerj23;
  for (let k = 0 ; k < 6 ; k++ ) {
      if (tempPointer > ar.length - 1) {tempPointer = 0;}  
      
      ar[tempPointer].style.display = "inline-block";
      
      if (k===0) {ar[tempPointer].style.order = "1";}
      if (k===1) {ar[tempPointer].style.order = "2";}
      if (k===2) {ar[tempPointer].style.order = "3";}
      if (k===3) {ar[tempPointer].style.order = "4";}
      if (k===4) {ar[tempPointer].style.order = "5";}
      if (k===5) {ar[tempPointer].style.order = "6";}
      tempPointer++;
  }
}
function swipej23(m) {
  if (document.getElementsByClassName("j23").length === 0) return;
  pointerj23 += m;
  showSlidesj23();
}
function autoj23()
{
if (document.getElementsByClassName("j23").length === 0) return;
swipej23(1);
}
autoj23();
setInterval(autoj23, 8000);




//-------------------------------------------------------------------------------------------------------------------java24:
let pointerj24 = 0;
function showSlidesj24() {

  let ar = document.getElementsByClassName("j24");
  if (ar.length === 0) return;
  if (pointerj24 > ar.length - 1) {pointerj24 = 0;}    
  if (pointerj24 < 0) {pointerj24 = ar.length - 1;}
  for (let i = 0 ; i < ar.length; i++) {ar[i].style.display = "none";}

  let tempPointer = pointerj24;
  for (let k = 0 ; k < 6 ; k++ ) {
      if (tempPointer > ar.length - 1) {tempPointer = 0;}  
      
      ar[tempPointer].style.display = "inline-block";
      
      if (k===0) {ar[tempPointer].style.order = "1";}
      if (k===1) {ar[tempPointer].style.order = "2";}
      if (k===2) {ar[tempPointer].style.order = "3";}
      if (k===3) {ar[tempPointer].style.order = "4";}
      if (k===4) {ar[tempPointer].style.order = "5";}
      if (k===5) {ar[tempPointer].style.order = "6";}
      tempPointer++;
  }
}
function swipej24(m) {
  if (document.getElementsByClassName("j24").length === 0) return;
  pointerj24 += m;
  showSlidesj24();
}
function autoj24()
{
if (document.getElementsByClassName("j24").length === 0) return;
swipej24(1);
}
autoj24();
setInterval(autoj24, 8000);



//-------------------------------------------------------------------------------------------------------------------java25:
let pointerj25 = 0;
function showSlidesj25() {

  let ar = document.getElementsByClassName("j25");
  if (ar.length === 0) return;
  if (pointerj25 > ar.length - 1) {pointerj25 = 0;}    
  if (pointerj25 < 0) {pointerj25 = ar.length - 1;}
  for (let i = 0 ; i < ar.length; i++) {ar[i].style.display = "none";}

  let tempPointer = pointerj25;
  for (let k = 0 ; k < 6 ; k++ ) {
      if (tempPointer > ar.length - 1) {tempPointer = 0;}  
      
      ar[tempPointer].style.display = "inline-block";
      
      if (k===0) {ar[tempPointer].style.order = "1";}
      if (k===1) {ar[tempPointer].style.order = "2";}
      if (k===2) {ar[tempPointer].style.order = "3";}
      if (k===3) {ar[tempPointer].style.order = "4";}
      if (k===4) {ar[tempPointer].style.order = "5";}
      if (k===5) {ar[tempPointer].style.order = "6";}
      tempPointer++;
  }
}
function swipej25(m) {
  if (document.getElementsByClassName("j25").length === 0) return;
  pointerj25 += m;
  showSlidesj25();
}
function autoj25()
{
if (document.getElementsByClassName("j25").length === 0) return;
swipej25(1);
}
autoj25();
setInterval(autoj25, 8000);



//-------------------------------------------------------------------------------------------------------------------java26:
let pointerj26 = 0;
function showSlidesj26() {

  let ar = document.getElementsByClassName("j26");
  if (ar.length === 0) return;
  if (pointerj26 > ar.length - 1) {pointerj26 = 0;}    
  if (pointerj26 < 0) {pointerj26 = ar.length - 1;}
  for (let i = 0 ; i < ar.length; i++) {ar[i].style.display = "none";}

  let tempPointer = pointerj26;
  for (let k = 0 ; k < 6 ; k++ ) {
      if (tempPointer > ar.length - 1) {tempPointer = 0;}  
      
      ar[tempPointer].style.display = "inline-block";
      
      if (k===0) {ar[tempPointer].style.order = "1";}
      if (k===1) {ar[tempPointer].style.order = "2";}
      if (k===2) {ar[tempPointer].style.order = "3";}
      if (k===3) {ar[tempPointer].style.order = "4";}
      if (k===4) {ar[tempPointer].style.order = "5";}
      if (k===5) {ar[tempPointer].style.order = "6";}
      tempPointer++;
  }
}
function swipej26(m) {
  if (document.getElementsByClassName("j26").length === 0) return;
  pointerj26 += m;
  showSlidesj26();
}
function autoj26()
{
if (document.getElementsByClassName("j26").length === 0) return;
swipej26(1);
}
autoj26();
setInterval(autoj26, 8000);





//-------------------------------------------------------------------------------------------------------------------javaCA1:
let pointerjCA1 = 0;
function showSlidesjCA1() {

  let ar = document.getElementsByClassName("jCA1");
  if (ar.length === 0) return;
  if (pointerjCA1 > ar.length - 1) {pointerjCA1 = 0;}    
  if (pointerjCA1 < 0) {pointerjCA1 = ar.length - 1;}
  for (let i = 0 ; i < ar.length; i++) {ar[i].style.display = "none";}

  let tempPointer = pointerjCA1;
  for (let k = 0 ; k < 4 ; k++ ) {
      if (tempPointer > ar.length - 1) {tempPointer = 0;}  
      
      ar[tempPointer].style.display = "inline-block";
      
      if (k===0) {ar[tempPointer].style.order = "1";}
      if (k===1) {ar[tempPointer].style.order = "2";}
      if (k===2) {ar[tempPointer].style.order = "3";}
      if (k===3) {ar[tempPointer].style.order = "4";}
      if (k===4) {ar[tempPointer].style.order = "5";}
      if (k===5) {ar[tempPointer].style.order = "6";}
      tempPointer++;
  }
}
function swipejCA1(m) {
  if (document.getElementsByClassName("jCA1").length === 0) return;
  pointerjCA1 += m;
  showSlidesjCA1();
}
function autojCA1()
{
if (document.getElementsByClassName("jCA1").length === 0) return;
swipejCA1(1);
}
autojCA1();
setInterval(autojCA1, 8000);
//-------------------------------------------------------------------------------------------------------------------javaCA2:
let pointerjCA2 = 0;
function showSlidesjCA2() {

  let ar = document.getElementsByClassName("jCA2");
  if (ar.length === 0) return;
  if (pointerjCA2 > ar.length - 1) {pointerjCA2 = 0;}    
  if (pointerjCA2 < 0) {pointerjCA2 = ar.length - 1;}
  for (let i = 0 ; i < ar.length; i++) {ar[i].style.display = "none";}

  let tempPointer = pointerjCA2;
  for (let k = 0 ; k < 4 ; k++ ) {
      if (tempPointer > ar.length - 1) {tempPointer = 0;}  
      
      ar[tempPointer].style.display = "inline-block";
      
      if (k===0) {ar[tempPointer].style.order = "1";}
      if (k===1) {ar[tempPointer].style.order = "2";}
      if (k===2) {ar[tempPointer].style.order = "3";}
      if (k===3) {ar[tempPointer].style.order = "4";}
      if (k===4) {ar[tempPointer].style.order = "5";}
      if (k===5) {ar[tempPointer].style.order = "6";}
      tempPointer++;
  }
}
function swipejCA2(m) {
  if (document.getElementsByClassName("jCA2").length === 0) return;
  pointerjCA2 += m;
  showSlidesjCA2();
}
function autojCA2()
{
if (document.getElementsByClassName("jCA2").length === 0) return;
swipejCA2(1);
}
autojCA2();
setInterval(autojCA2, 8000);


//-------------------------------------------------------------------------------------------------------------------javaff1:
let pointerjff1 = 0;
function showSlidesjff1() {

  let ar = document.getElementsByClassName("jff1");
  if (ar.length === 0) return;
  if (pointerjff1 > ar.length - 1) {pointerjff1 = 0;}    
  if (pointerjff1 < 0) {pointerff1 = ar.length - 1;}
  for (let i = 0 ; i < ar.length; i++) {ar[i].style.display = "none";}

  let tempPointer = pointerjff1;
  for (let k = 0 ; k < 4 ; k++ ) {
      if (tempPointer > ar.length - 1) {tempPointer = 0;}  
      
      ar[tempPointer].style.display = "inline-block";
      
      if (k===0) {ar[tempPointer].style.order = "1";}
      if (k===1) {ar[tempPointer].style.order = "2";}
      if (k===2) {ar[tempPointer].style.order = "3";}
      if (k===3) {ar[tempPointer].style.order = "4";}
      if (k===4) {ar[tempPointer].style.order = "5";}
      if (k===5) {ar[tempPointer].style.order = "6";}
      tempPointer++;
  }
}
function swipejff1(m) {
  if (document.getElementsByClassName("jff1").length === 0) return;
  pointerjff1 += m;
  showSlidesjff1();
}
function autojff1()
{
if (document.getElementsByClassName("jff1").length === 0) return;
swipejff1(1);
}
autojff1();
setInterval(autojff1, 8000);


//-------------------------------------------------------------------------------------------------------------------javaff2:
let pointerjff2 = 0;
function showSlidesjff2() {

  let ar = document.getElementsByClassName("jff2");
  if (ar.length === 0) return;
  if (pointerjff2 > ar.length - 1) {pointerjff2 = 0;}    
  if (pointerjff2 < 0) {pointerjff2 = ar.length - 1;}
  for (let i = 0 ; i < ar.length; i++) {ar[i].style.display = "none";}

  let tempPointer = pointerjff2;
  for (let k = 0 ; k < 4 ; k++ ) {
      if (tempPointer > ar.length - 1) {tempPointer = 0;}  
      
      ar[tempPointer].style.display = "inline-block";
      
      if (k===0) {ar[tempPointer].style.order = "1";}
      if (k===1) {ar[tempPointer].style.order = "2";}
      if (k===2) {ar[tempPointer].style.order = "3";}
      if (k===3) {ar[tempPointer].style.order = "4";}
      if (k===4) {ar[tempPointer].style.order = "5";}
      if (k===5) {ar[tempPointer].style.order = "6";}
      tempPointer++;
  }
}
function swipejff2(m) {
  if (document.getElementsByClassName("jff2").length === 0) return;
  pointerjff2 += m;
  showSlidesjff2();
}
function autojff2()
{
if (document.getElementsByClassName("jff2").length === 0) return;
swipejff2(1);
}
autojff2();
setInterval(autojff2, 8000);





//-------------------------------------------------------------------------------------------------------------------javaAFF:
function AFF(n)
{
  let aff = document.getElementsByClassName("AFF");
  if (aff.length === 0) return;
  for(let i = 0; i<3 ; i++) if (aff[i]) {aff[i].style.backgroundColor = "white"; aff[i].style.color = "black"; aff[i].style.border = "1px solid green";}
  if (n === 1) {aff[0].style.backgroundColor = "green"; aff[0].style.color = "white"; aff[0].style.border = "2px solid black";}
  if (n === 2) {aff[1].style.backgroundColor = "green"; aff[1].style.color = "white"; aff[1].style.border = "2px solid black";}
  if (n === 3) {aff[2].style.backgroundColor = "green"; aff[2].style.color = "white"; aff[2].style.border = "2px solid black";}
}

//-------------------------------------------------------------------------------------------------------------------javaAFF2:
function AFF2(n)
{
  let aff = document.getElementsByClassName("AFF2");
  if (aff.length === 0) return;
  for(let i = 0; i<3 ; i++) if (aff[i]) {aff[i].style.backgroundColor = "white"; aff[i].style.color = "black"; aff[i].style.border = "1px solid green";}
  if (n === 1) {aff[0].style.backgroundColor = "green"; aff[0].style.color = "white"; aff[0].style.border = "2px solid black";}
  if (n === 2) {aff[1].style.backgroundColor = "green"; aff[1].style.color = "white"; aff[1].style.border = "2px solid black";}
  if (n === 3) {aff[2].style.backgroundColor = "green"; aff[2].style.color = "white"; aff[2].style.border = "2px solid black";}
}



//-------------------------------------------------------------------------------------------------------------------javaC1:
let pointerjC1 = 0;
function showSlidesjC1() {

  let ar = document.getElementsByClassName("jC1");
  if (ar.length === 0) return;
  if (pointerjC1 > ar.length - 1) {pointerjC1 = 0;}    
  if (pointerjC1 < 0) {pointerjC1 = ar.length - 1;}
  for (let i = 0 ; i < ar.length; i++) {ar[i].style.display = "none";}

  let tempPointer = pointerjC1;
  for (let k = 0 ; k < 4 ; k++ ) {
      if (tempPointer > ar.length - 1) {tempPointer = 0;}  
      
      ar[tempPointer].style.display = "inline-block";
      
      if (k===0) {ar[tempPointer].style.order = "1";}
      if (k===1) {ar[tempPointer].style.order = "2";}
      if (k===2) {ar[tempPointer].style.order = "3";}
      if (k===3) {ar[tempPointer].style.order = "4";}
      if (k===4) {ar[tempPointer].style.order = "5";}
      if (k===5) {ar[tempPointer].style.order = "6";}
      tempPointer++;
  }
}
function swipejC1(m) {
  if (document.getElementsByClassName("jC1").length === 0) return;
  pointerjC1 += m;
  showSlidesjC1();
}
function autojC1()
{
if (document.getElementsByClassName("jC1").length === 0) return;
swipejC1(1);
}
autojC1();
setInterval(autojC1, 8000);


//-------------------------------------------------------------------------------------------------------------------javaC2:
let pointerjC2 = 0;
function showSlidesjC2() {

  let ar = document.getElementsByClassName("jC2");
  if (ar.length === 0) return;
  if (pointerjC2 > ar.length - 1) {pointerjC2 = 0;}    
  if (pointerjC2 < 0) {pointerjC2 = ar.length - 1;}
  for (let i = 0 ; i < ar.length; i++) {ar[i].style.display = "none";}

  let tempPointer = pointerjC2;
  for (let k = 0 ; k < 4 ; k++ ) {
      if (tempPointer > ar.length - 1) {tempPointer = 0;}  
      
      ar[tempPointer].style.display = "inline-block";
      
      if (k===0) {ar[tempPointer].style.order = "1";}
      if (k===1) {ar[tempPointer].style.order = "2";}
      if (k===2) {ar[tempPointer].style.order = "3";}
      if (k===3) {ar[tempPointer].style.order = "4";}
      if (k===4) {ar[tempPointer].style.order = "5";}
      if (k===5) {ar[tempPointer].style.order = "6";}
      tempPointer++;
  }
}
function swipejC2(m) {
  if (document.getElementsByClassName("jC2").length === 0) return;
  pointerjC2 += m;
  showSlidesjC2();
}
function autojC2()
{
if (document.getElementsByClassName("jC2").length === 0) return;
swipejC2(1);
}
autojC2();
setInterval(autojC2, 8000);



//-------------------------------------------------------------------------------------------------------------------javaC3:
let pointerjC3 = 0;
function showSlidesjC3() {

  let ar = document.getElementsByClassName("jC3");
  if (ar.length === 0) return;
  if (pointerjC3 > ar.length - 1) {pointerjC3 = 0;}    
  if (pointerjC3 < 0) {pointerjC3 = ar.length - 1;}
  for (let i = 0 ; i < ar.length; i++) {ar[i].style.display = "none";}

  let tempPointer = pointerjC3;
  for (let k = 0 ; k < 4 ; k++ ) {
      if (tempPointer > ar.length - 1) {tempPointer = 0;}  
      
      ar[tempPointer].style.display = "inline-block";
      
      if (k===0) {ar[tempPointer].style.order = "1";}
      if (k===1) {ar[tempPointer].style.order = "2";}
      if (k===2) {ar[tempPointer].style.order = "3";}
      if (k===3) {ar[tempPointer].style.order = "4";}
      if (k===4) {ar[tempPointer].style.order = "5";}
      if (k===5) {ar[tempPointer].style.order = "6";}
      tempPointer++;
  }
}
function swipejC3(m) {
  if (document.getElementsByClassName("jC3").length === 0) return;
  pointerjC3 += m;
  showSlidesjC3();
}
function autojC3()
{
if (document.getElementsByClassName("jC3").length === 0) return;
swipejC3(1);
}
autojC3();
setInterval(autojC3, 8000);