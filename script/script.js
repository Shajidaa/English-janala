

   const levelContainer=document.getElementById('level-container');



function pronounceWord(word) {
  const utterance = new SpeechSynthesisUtterance(word);
  utterance.lang = "en-EN"; 
  window.speechSynthesis.speak(utterance);
}


const createElements=(arr)=>{
  const htmlElements=arr.map((el)=>`<span>${el}</span>`);
  return htmlElements.join(" ");
}


const loadLesson=()=>{
    const url=`https://openapi.programming-hero.com/api/levels/all`
    fetch(url).then(response=>response.json())
    .then (json=>displayLesson(json.data)
    )
}
removeBtn=()=>{
const lessonBtns=document.querySelectorAll('.lesson-btn');
lessonBtns.forEach((btn)=>btn.classList.remove('active'))
}
const loadWordDEtails=async(id)=>{
  const url=`https://openapi.programming-hero.com/api/word/${id}`
   const res=await fetch(url);
   const details=await res.json();
 displayWordDetails(details);
   
}
const displayWordDetails=(word)=>{
  console.log(word);
  
const detailsBox=document.getElementById('details-container');

detailsBox.innerHTML=`<div class='flex flex-col justify-between'>
              <h3 class="text-lg font-bold">
              ${word.data.word} ( <i class="fa-solid fa-microphone-lines"></i> :${word.data.pronunciation})
              </h3>
          
            <div>
              <p class="py-4">Meaning</p>
              <p class="py-4"> ${word.data.meaning}</p>
            </div>
            <div>
              <p class="">Example</p>
              <p class=""> ${word.data.sentence}</p>
            </div>
               <div class="modal-action">
              <form method="dialog">
                
                <button class="btn">Close</button>
              </form>
            </div>
            <div class="">
           <h2 class =''>Synonym</h2>
           <div class=''> ${createElements(word.data.synonyms)}</div>
          </div>
             </div>
         
            
            `
document.getElementById('word_modal').showModal();
}
const loadLessonWork=(id)=>{
   const url=`https://openapi.programming-hero.com/api/level/${id}`
  fetch(url).then(response=>response.json())
  .then(json=> {
    
    removeBtn();
    const clickBtn=document.getElementById(`lesson-btn-${id}`);
    // console.log(clickBtn);
    clickBtn.classList.add('active');
    displayLessonWork(json.data)
  }
  )
   
    
}

 const displayLessonWork=(lessonWorks)=>{
const levelContainerWork=document.getElementById('level-container-work');
levelContainerWork.innerHTML='';

if (lessonWorks.length== 0) {
  levelContainerWork.innerHTML=`
    
    <div class="text-center col-span-3">
          <h1 class="font-bangla text-xl">
            এই Lesson এ এখনো কোন Vocabulary যুক্ত করা হয়নি।
          </h1>
          <h1 class="text-4xl">নেক্সট Lesson এ যান</h1>
        </div>
    `
}
// create element 
lessonWorks.forEach(  lessonWord =>{
  
  const lessonWorkDiv=document.createElement('div');

  lessonWorkDiv.innerHTML=`
  
  <div class="container border-1 drop-shadow-xl p-4 bg-white rounded-xl  ">
          <div class="text-center">
            <h1 class="text-xl/normal font-bold">${ lessonWord.word ?  lessonWord.word:'shobdo paoa jay ni '}</h1>
            <p class="text-lg/normal">Meaning / Pronounciation</p>
            <p class="font-bangla text-lg/normal font-semibold">
              "${ lessonWord.meaning ? lessonWord.meaning:'meaing paoa jay ni'} / ${ lessonWord.pronunciation? lessonWord.pronunciation:'pronuncitation paoa jay nai'}"
            </p>
          </div>

          <div class="flex justify-between mt-10">
          <button onclick="loadWordDEtails(${lessonWord.id})">
          <i class="fa-solid fa-circle-question text-gray-400"></i>
          </button>  
       <button onclick="pronounceWord('${lessonWord.word}')">
  <i class="fa-solid fa-volume-high text-gray-400"></i>
</button>

          </div>
        </div>
  `
levelContainerWork.append(lessonWorkDiv)
}
)
 }

const displayLesson=(lessons)=>{
 
    levelContainer.innerHTML=" ";
    //create a new element 

 lessons.forEach(lesson => {
    const levelDiv=document.createElement('div');
    levelDiv.innerHTML=`
     <button id='lesson-btn-${lesson.level_no}' onclick='loadLessonWork(${lesson.level_no})' class=" btn btn-primary btn-outline lesson-btn">
          <i class="fa-solid fa-book-open"></i> Lesson -${lesson.level_no}
        </button>
    `
    levelContainer.append(levelDiv);
    
    
 });
    
}
const showLoading=()=>{
  levelContainer.innerHTML=`
  <span class="loading loading-spinner loading-xl"></span>
  
  `
}
loadLesson();