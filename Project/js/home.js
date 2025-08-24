let a = document.querySelector("fieldset a");

a.addEventListener('click',function(e) {

    let text = document.querySelector("fieldset input");

    if(text.value.trim() != "")
        {
            localStorage.setItem("name",text.value);
            a.href = "index.html";

    }
});