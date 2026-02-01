// get the form , input , and the empty list to add the items
const form=document.getElementById("form");
const input=document.getElementById("item");
const list=document.getElementById("list");





// get the data stored in the local storage that has the key array 
// and convert it from a string into an array to use it later on
// if no data is found then initialize it as an empty array 
const array=JSON.parse(localStorage.getItem("array")) || [];

//display notes when the page loads so that saved notes appear automatically.
display();







// add an event listener to the form that listens to the submit event 
// when the form is submitted the following function will be executed 
form.addEventListener("submit",(e)=>{

    // stops the default reloading of the page
    e.preventDefault();

    // check if the input field is empty alert the user to add something
    if (input.value==""){
        alert("Please enter a valid note!")
        // exit the code directly to not add an empty note to the list
        return;
    }
    
    // create a variable (note) that takes the value of the input= task added 
    const note=input.value;
    
    // add the new note to the end of the array
    array.push(note);
    
    // save the new updated array into the local storage 
    // convert this array into a string since local storage only accepts strings
    localStorage.setItem("array", JSON.stringify(array));

    // call the display function to update the list shown to the user after adding the new note
    display();
})







// this delete-note function is responsible for deleting a note by its index in the array
function delete_note(index){

    // remove exactly 1 note from the array at the specific position passed into the delete_note function as the index parameter
    // so it deletes a single note from the list
    array.splice(index,1);

    // save/set the updated array back to the local storage 
    localStorage.setItem("array", JSON.stringify(array));

    // re-display the notes list so that the item id not shown anymore=deleted
    display();
}








// this display function is responsible for adding the array contents/notes/tasks to the page 
function display(){

    //clear the current content of the list element to prevent duplicate entries
    list.innerHTML="";

    //iterate over each note in the array
    // iterate also over the position of each note in the array
    array.forEach((note,index) => {

        // create a new li for each note
        // these li will be added in the ol inside html
        const new_li=document.createElement("li");

        // set the text inside this new li to the text of the note=task 
        new_li.innerHTML=note;

        // add a delete button next to each note
        const delete_btn=document.createElement("button");

        // set the text inside the button to "delete"
        delete_btn.innerHTML="Delete";

        // add an event listener to the delete button
        // when you click the delete button it calls the delete_note function 
        // passing the specific index of the note in the loop 
        // this links the button to the correct note for deletion

        delete_btn.onclick=function(){

            delete_note(index);
        }
        
        //add the delete button next to each new li=note/task
        new_li.appendChild(delete_btn);


        // add this new li that has the note to the list to make it visisble on the page 
        list.appendChild(new_li);

        // clear the input field after a note has been added and diplayed
        // become ready for the next user input=note/task
        input.value="";
    });
}
