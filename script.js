document.querySelector("#ano").textContent = new Date().getFullYear();

document.querySelectorAll("form").forEach(form=>{
  form.addEventListener("submit",e=>{
    e.preventDefault();
    alert("Formulário enviado com sucesso!");
    form.reset();
  });
});
