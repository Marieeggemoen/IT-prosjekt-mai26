/* FUN-FACTS */
const btnContainerEls = document.querySelectorAll(".btn-container")

for (const btnContainerEl of btnContainerEls) {
    btnContainerEl.addEventListener("click", function () {
        btnContainerEl.parentElement.classList.toggle("active")
        btnContainerEl.classList.toggle("active")
    })
}



/* const visTekstEl = document.querySelectorAll(".visTekst") */


















/* const questionEls = document.querySelectorAll(".question")


for (const questionEl of questionEls) {
    questionEl.addEventListener("click", function () {
        questionEl.parentElement.classList.toggle("active")
    })
}
 */