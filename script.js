function generatePassword() {
  let result = "";

  for(let i = 0; i < 4; i++) {
    let num = Math.floor(Math.random() * 10);
    result += `<div class="box">${num}</div>`;
  }
  
  document.getElementById("result").innerHTML = result;
}