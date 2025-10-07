//Write your Javascript code here
console.log("Shoppinglist")

//Task 1
function createLi(classname, idName, text) {
  const li = document.createElement("li");
  li.className = classname;
  li.id = idName;
  li.textContent = text;
  return li;
}
const testLi = createListItem("healthy", "1", "Cashew nuts");
console.log(testLi);


//Task 2
function appendLiToList (listId, liElement) {
  const list = document.getElementById(listId);
if (list) list.appendChild(liElement);
}
const newLi = createListItem("unhealthy", "7", "Candy");
appendLiToList("listUnhealthy", newLi);

//Task 3
    function updateClass(element, newClass) {
  element.className = newClass;
}
const list = document.getElementById("0");
updateClass(item, "unhealthy");

//Task 4
function deleteLiElement(liElement) {
  if (liElement?.parentNode) {
    liElement.parentNode.removeChild(liElement);
  }
}
const itemToDelete = document.getElementById("2"); // fx Beer
deleteLiElement(itemToDelete);

