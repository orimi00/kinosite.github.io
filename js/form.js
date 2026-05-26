const name = document.querySelector("#name")
const email = document.querySelector("#email")
const btn = document.querySelector(".subscribe__form-btn")

btn.addEventListener('click', function(event){
    event.preventDefault()

    if (!name.value.trim()){
        name.style.border = '1px solid #eb5454'
        return
    }
    name.style.border = '1px solid #0a84c2'

    if (!email.value.trim()){
        email.style.border = '1px solid #eb5454'
        return
    }
    email.style.border = '1px solid #0a84c2'

    alert(`Вы подписались на рассылку! Ваше имя: ${name.value}, ваша почта: ${email.value}`)
    name.value = ""
    email.value = ""
})