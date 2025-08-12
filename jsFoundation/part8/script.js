//-------------  EXAMPLE-1  ------------

document
  .getElementById("changeTextButton")
  .addEventListener("click", function () {
    let paragraph = document.getElementById("myParagraph");
    paragraph.textContent = "The paragraph is changed";
  });

//-------------  EXAMPLE-2  ------------

document
  .getElementById("highlightFirstCity")
  .addEventListener("click", function () {
    let cities = document.getElementById("citiesList");
    cities.firstElementChild.classList.add("highlight");
  });

//-------------  EXAMPLE-3  ------------

document.getElementById("changeOrder").addEventListener("click", function () {
  let coffeeType = document.getElementById("coffeeType");

  coffeeType.textContent = "Espressso";
  // coffeeType.style.padding = "10px";
});
//-------------  EXAMPLE-4  ------------

document.getElementById("addNewItem").addEventListener("click", function () {
  let newItem = document.createElement("li");
  newItem.textContent = "Eggs";

  document.getElementById("shoppingList").appendChild(newItem);
});

//-------------  EXAMPLE-5  ------------

document
  .getElementById("removeLastTask")
  .addEventListener("click", function () {
    let taskList = document.getElementById("taskList");

    taskList.lastElementChild.remove();
  });

//-------------  EXAMPLE-6  ------------

document.getElementById("clickMeButton").addEventListener("click", function () {
  alert("chaicode");
});

//-------------  EXAMPLE-7  ------------

document.getElementById("teaList").addEventListener("click",function(event){
    if (event.target && event.target.matches('.teaItem')) {
      alert("YOU SELECTED: " + event.target.textContent )  
      
    }
    
});

//-------------  EXAMPLE-8  ------------

document.getElementById("feedbackForm").addEventListener("submit",function(event){
  event.preventDefault();
  let feedback = document.getElementById("feedbackInput").value;

  document.getElementById("feedbackDisplay").textContent = `FEEDBACK IS : ${feedback}`

})

//-------------  EXAMPLE-9  ------------
document.addEventListener('DOMContentLoaded',function(){
  document.getElementById('domStatus').textContent="DOCUMENT FULLY LOADED";
});

//-------------  EXAMPLE-10  -----------

document.getElementById("toggleHighlight").addEventListener("click",function(){
  let descriptionText = document.getElementById("descriptionText");

  descriptionText.classList.toggle("highlight");

})