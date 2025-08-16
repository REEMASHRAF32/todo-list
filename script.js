function clicked() {
    // Step 1: Find the input element
    var inputBox = document.getElementById("todoList");

    // Step 2: Get the text that the user typed
    var text = inputBox.value;

    // Step 3: Remove spaces at the start and end
    text = text.trim();

    // Step 4: Check if the user typed something
    if (text === "") {
        alert("Please type something first!");
        return; // stop the function here
    }

    // Step 5: Create a new list item (li)
    var newListItem = document.createElement("li");

    // Step 6: Create text inside the li
    var textNode = document.createTextNode(text);

    // Step 7: Put the text inside the li
    newListItem.appendChild(textNode);

    // Step 8: Add a class name to the li (optional)
    newListItem.className = "listBox";

    // Step 9: Find the <ol> list
    var list = document.getElementById("randoms");

    // Step 10: Add the new li to the list
    list.appendChild(newListItem);

    // Step 11: Clear the input box
    inputBox.value = "";

    // Step 12: Tell the user it was added
    console.log("New item added: " + text);
}
