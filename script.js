function runCode() {
  let code = document.getElementById("code").value;
  document.getElementById("preview").srcdoc = code;
}

function clearCode() {
  document.getElementById("code").value = "";
  document.getElementById("preview").srcdoc = "";
}
