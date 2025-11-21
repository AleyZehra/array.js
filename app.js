//Question no.1
var studentNames = [];

//Question no.2
var studentNames2 = new Array();

//Question no.3
var stringsArray = ["Ali", "Sara", "Ayan", "Bilal"];

//Question no.4
var numbersArray = [10, 20, 30, 40, 50];

//Question no.5
var booleanArray = [true, false, true, false];

//Question no.6
var mixedArray = ["Ayan", 19, true, 3.14];

//Question no.7
var educationQualifications = [
    "SSC",
    "HSC",
    "BCS",
    "BS",
    "BCOM",
    "MS",
    "M. Phil.",
    "PhD"
];

//Question no.8
var studentNames = ["Ali", "Sara", "Ayan"]
var studentScores = [450, 380, 420];
var totalMarks = 500;
for (var i = 0; i < studentNames.length; i++) {
    var percentage = (studentScores[i] / totalMarks) * 100;
    console.log(
        studentNames[i] + " scored " +
        studentScores[i] + " out of " + totalMarks +
        " (" + percentage.toFixed(2) + "%)"
    );
}

//Question no.9
var colors = ["Red", "Green", "Blue"];
document.write("<b>Original Colors:</b> " + colors + "<br><br>");
// a. 
var colorStart = prompt("Enter a color to add to the beginning:");
colors.unshift(colorStart);
document.write("<b>After adding color at the beginning:</b> " + colors + "<br><br>");
// b. 
var colorEnd = prompt("Enter a color to add to the end:");
colors.push(colorEnd);
document.write("<b>After adding color at the end:</b> " + colors + "<br><br>");
// c. 
colors.unshift("Pink", "Purple");
document.write("<b>After adding two more colors at the beginning:</b> " + colors + "<br><br>");
// d. 
colors.shift();
document.write("<b>After deleting the first color:</b> " + colors + "<br><br>");
// e.
colors.pop();
document.write("<b>After deleting the last color:</b> " + colors + "<br><br>");
// f. 
var indexAdd = prompt("At which index do you want to add a color?");
var colorName = prompt("Enter the color name:");
colors.splice(indexAdd, 0, colorName);
document.write("<b>After adding color at index " + indexAdd + ":</b> " + colors + "<br><br>");
// g. 
var indexDelete = prompt("From which index do you want to delete color(s)?");
var deleteCount = prompt("How many colors do you want to delete?");
colors.splice(indexDelete, deleteCount);
document.write("<b>After deleting " + deleteCount + " color(s) from index " + indexDelete + ":</b> " + colors + "<br><br>");

//Question no. 10
var studentScores = [450, 320, 480, 390, 410];
document.write("<b>Original Scores:</b> " + studentScores + "<br>");
studentScores.sort(function(a, b){
    return a - b;
})
document.write("<b>Sorted Scores (Ascending):</b> " + studentScores);

//Question no.11
var cities = ["Karachi", "Lahore", "Islamabad", "Quetta", "Peshawar"];
var selectedCities = cities.slice(0, 3);
document.write("<b>All Cities:</b> " + cities + "<br>");
document.write("<b>Selected Cities:</b> " + selectedCities);

//Question no.12
var arr = ["This ", " is ", " my ", " cat"];
var singleString = arr.join("");
document.write("<b>Resulting String:</b> " + singleString);

//Question no.13
var array = [];
arr.push("Keyboard");
arr.push("Mouse");
arr.push("Printer");
arr.push("Monitor");
document.write("<b>FIFO Output:</b><br>");
document.write(arr.shift() + "<br>"); 
document.write(arr.shift() + "<br>"); 
document.write(arr.shift() + "<br>"); 
document.write(arr.shift() + "<br>"); 

//Question no.14
var array = [];
arr.push("Keyboard");
arr.push("Mouse");
arr.push("Printer");
arr.push("Monitor");
document.write("<b>LIFO Output:</b><br>");
document.write(arr.pop() + "<br>");  
document.write(arr.pop() + "<br>");  
document.write(arr.pop() + "<br>");
document.write(arr.pop() + "<br>");  

//Question no.15
var manufacturers = ["Apple", "Samsung", "Motorola", "Nokia", "Sony", "Haier"];
document.write("<select>");
for (var i = 0; i < manufacturers.length; i++) {
    document.write("<option>" + manufacturers[i] + "</option>");
}
document.write("</select>");








