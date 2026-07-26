const texts = {

tr:{
message:"Web sitemiz yapım aşamasındadır.",
description:"Kaynak Verimli Tasarım Çözümleri",
address:"Adres",
phone:"Telefon",
mail:"E-posta",
linkedin:"LinkedIn"
},

en:{
message:"Our new website is coming soon.",
description:"Resource Efficient Design Solutions",
address:"Address",
phone:"Phone",
mail:"E-mail",
linkedin:"LinkedIn"
}

};



function setLanguage(lang){


document.documentElement.lang=lang;


document.getElementById("message").innerText =
texts[lang].message;

document.getElementById("description").innerText =
texts[lang].description;

document.getElementById("addressLabel").innerText =
texts[lang].address;


document.getElementById("phoneLabel").innerText =
texts[lang].phone;


document.getElementById("mailLabel").innerText =
texts[lang].mail;


document.getElementById("linkedinLabel").innerText =
texts[lang].linkedin;



document.getElementById("btnTR")
.classList.toggle("active",lang==="tr");


document.getElementById("btnEN")
.classList.toggle("active",lang==="en");


document.getElementById("btnTR")
.classList.toggle("btn-danger",lang==="tr");


document.getElementById("btnEN")
.classList.toggle("btn-danger",lang==="en");


document.getElementById("btnTR")
.classList.toggle("btn-outline-danger",lang!=="tr");


document.getElementById("btnEN")
.classList.toggle("btn-outline-danger",lang!=="en");


}
