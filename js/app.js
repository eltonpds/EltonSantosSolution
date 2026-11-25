
$(document).ready(function(){
  $(".btn-secundary").click(function(){
    $(".collapse").collapse('toggle');
  });
});

const allQuestionButton = document.getElementsByClassName('btn-question');

for (let index = 0; index < allQuestionButton.length; index++) {
    const allQuestions = allQuestionButton[index];

    allQuestions.addEventListener('click', function(element){
        const question = element.target;

        question.classList.toggle('clickedFaq');

        var showedQuestionAnswered = document.getElementsByClassName('collapse show');
        
        for (let i = 0; i < showedQuestionAnswered.length; i++) {

            const element = showedQuestionAnswered[i];

            if (element.classList.value.includes('show')){
              const parent = element.parentElement;
              parent.firstElementChild.firstElementChild.classList.toggle('clickedFaq');  
              var $faq =  $('.faq').find('.collapse.show')
              $faq.collapse('toggle');
            }
        }
    });
};