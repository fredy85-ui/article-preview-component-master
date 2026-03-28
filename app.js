const $button = document.querySelector(".tarjet__button");
const $datos = document.querySelector(".tarjet__datos");
const $perfil = document.querySelector(".tarjet__perfil-img");
const $share = document.querySelector(".tarjet__share");
const $footer = document.querySelector(".tarjet__footer")

$button.addEventListener("click" ,()=>{
    if(window.innerWidth <=960){
        $datos.classList.toggle("desactivate")
        $perfil.classList.toggle("desactivate");
        $footer.classList.toggle("color__footer");
        $share.classList.toggle("desactivate");
    }else{
        $share.classList.toggle("desactivate");

    }
    
})


