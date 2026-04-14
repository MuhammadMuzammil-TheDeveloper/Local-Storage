
function saveName(){
    let userName = document.getElementById("userName").value;
    localStorage.setItem("userName",userName);
    alert("Name Save")
}

function showName(){
    // let nameHeading = document.getElementById("nameHeading").innerText;
    const showName = localStorage.getItem("userName")
    nameHeading = showName
   document.getElementById("nameHeading").innerText = nameHeading

    console.log(showName)

}