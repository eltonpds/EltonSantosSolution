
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
        console.log(faqArrowIcon)

        question.classList.toggle('clickedFaq');

        var showedQuestionAnswered = document.getElementsByClassName('collapse show');
        
        for (let i = 0; i < showedQuestionAnswered.length; i++) {

            const element = showedQuestionAnswered[i];

            if (element.classList.value.includes('show')){
              const parent = element.parentElement;
              parent.firstElementChild.firstElementChild.classList.toggle('clickedFaq'); 
              var $faq =  $('.faq').find('.collapse.show');
              $faq.collapse('toggle');
            }
        }
    });
};
