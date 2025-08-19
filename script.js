setInterval(() => {
  document.getElementById("time").textContent = new Date().toLocaleString();
}, 1000);

//<script language="JavaScript" type="text/javascript">
// function onsubmit() {
//   alert("Your Login successfull");
//}
function submitForm(event){
    event.preventDefault(); // Prevent form submission
    alert("Form Submited Successfully");
}
