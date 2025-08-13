console.log("hi")

const nameForm = document.getElementById("name")
const email = document.getElementById("password")
const form = document.getElementById("form")
const errorElement = document.getElementById("error")

form.addEventListener("submit", (e) => {
    let messages = []
    if (nameForm.value === ''|| nameForm.value == null) {
        messages.push ("Name is needed.")
    }

    if (email.value.length = 0) {
        messages.push("Please enter valid email.")
    }

    if (messages.length > 0) {
        e.preventDefault()
        errorElement.innerText = messages.join(', ');
    }
})