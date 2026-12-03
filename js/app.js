const navbar = document.getElementById('navbar');

window.addEventListener('scroll', () => {
  if (window.scrollY == 0) {
    navbar.classList.add('navbar-transparent'); // Adiciona uma classe CSS
    navbar.classList.remove('fixed-top');
    navbar.style.transition = "opacity .3s ease-in-out";
    navbar.style.opacity = "1";
  } else if (window.scrollY > 500){
    navbar.style.transition = "opacity .8s ease-in-out";
    navbar.style.opacity = "1";
    navbar.classList.add('fixed-top'); // Adiciona uma classe CSS
    navbar.classList.remove('navbar-transparent'); // Remove a classe CSS
  } else {
    navbar.style.transition = "opacity .5s ease-in-out";
    navbar.style.opacity = "0";
  }
});


$(document).ready(function(){
  $(".btn-secundary").click(function(){
    $(".collapse").collapse('toggle');
  });

  const $firstFaqQuestion =  $('.faq-1');
  const $faqArrowIcon =  $('.faq-1').find('.faq-arrow-icon');
  const $firstFaqAnswer =  $('#faq-1');

  $firstFaqQuestion.find('a')[0].classList.toggle('clickedFaq');
  $firstFaqAnswer.collapse('toggle');
  $faqArrowIcon[0].classList.toggle('spinned');
});

const allQuestionButton = document.getElementsByClassName('btn-question');

for (let index = 0; index < allQuestionButton.length; index++) {
    const allQuestions = allQuestionButton[index];

    allQuestions.addEventListener('click', function(element){
        const question = element.target;
        const faqArrowIcon = question.firstElementChild;

        faqArrowIcon.classList.toggle('spinned');
        question.classList.toggle('clickedFaq');

        var showedQuestionAnswered = document.getElementsByClassName('collapse show');
        
        for (let i = 0; i < showedQuestionAnswered.length; i++) {

            const element = showedQuestionAnswered[i];

            if (element.classList.value.includes('show')){
              const parent = element.parentElement;
              parent.firstElementChild.firstElementChild.classList.toggle('clickedFaq'); 
              parent.firstElementChild.firstElementChild.firstElementChild.classList.toggle('spinned');
              var $faq =  $('.faq').find('.collapse.show');
              $faq.collapse('toggle');
            }
        }
    });
};

const elements = document.querySelectorAll('.reveal');

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('active'); 
      observer.unobserve(entry.target);
    }
  });
}, {
  threshold: 0.15
});

elements.forEach((element) => observer.observe(element));