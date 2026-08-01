function DeleteMe() {
    document.getElementById("MyResult").value = "";

}



function Calculator(NewValue) {
    document.getElementById("MyResult").value += NewValue;

}






function Answer() {
    var Result = document.getElementById("MyResult").value;
    var Answer = eval(Result);
    document.getElementById("MyResult").value = Answer;
}