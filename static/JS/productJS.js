
function auto()
{
if (document.getElementsByClassName("mySSlides").length === 0) return;
const now = new Date();
const seconds = now.getSeconds();
console.log(seconds); // Outputs the current seconds (0-59)
let timeChunk = Math.floor(seconds / 3);
if (timeChunk % 3 === 0) {currentSlide(1)}
else if(timeChunk % 3 === 1) {currentSlide(2)}
else {currentSlide(3)}
}
auto(); 
setInterval(auto, 5000);
//-------------------------------------------------------------------------------------------------------------------
let slideIndex = 1;
showSlides(slideIndex);
function currentSlide(n) {showSlides(slideIndex = n);}
function showSlides(n) {
  let i;
  let slides = document.getElementsByClassName("mySlides");
  let dots = document.getElementsByClassName("dot");
  if (n > slides.length) {slideIndex = 1}    
  if (n < 1) {slideIndex = slides.length}
  for (i = 0; i < slides.length; i++) {
    slides[i].style.display = "none";  
  }
  for (i = 0; i < dots.length; i++) {
    dots[i].className = dots[i].className.replace(" active", "");
  }
  slides[slideIndex-1].style.display = "block";  
  dots[slideIndex-1].className += " active";
}
//-------------------------------------------------------------------------------------------------------------------

