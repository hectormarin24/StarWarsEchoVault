

function biggerButton(){
    //alert("Hello, world");
    document.getElementById("inputText").style.fontSize = "24pt";
}

function fancyshmancyButton(){
    document.getElementById("inputText").style.fontWeight = "bold";
    document.getElementById("inputText").style.color = "blue";
    document.getElementById("inputText").style.textDecoration = "underline";
}

function boringButton(){
    document.getElementById("inputText").style.fontWeight = "normal";
    document.getElementById("inputText").style.color = "black";
    document.getElementById("inputText").style.textDecoration = "none";
}

function mooButton(){
    document.getElementById("inputText").style.textTransform = "uppercase";
    document.getElementById("inputText").value = document.getElementById("inputText").value.split(".").join("-Moo.");
}

