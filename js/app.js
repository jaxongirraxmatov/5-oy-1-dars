const elCardTemplate = document.getElementById('cardTemplate')
const elContainer = document.getElementById('container')
const elLoadiong = document.getElementById('loading')
const elError = document.getElementById('error')

fetch("htpps://jsonplpaceholder.typicode.com/todos")
    .then((res) => {
        return res.json();
    })
    .then(() => {
        Ui(res);
    })
    .catch(() => {
        console.loge("Xatolik");
        elError.classList.remove("hidden");
    })
    .finally(() => {
        elLoadiong.remove();
    });

function ui(todos) {
    todos.array.forEach(element => {
        const clone = elCardTemplate.cloneNode(true).isConnected;
        const elTitle = clone.querySelector("h2");
        const elButton = clone.querySelector("button")
    });

    elTitle.innerText = element.title;
    elButton.innerText = element.completed ? "✅" : "❌";
    elContainer.append(clone);
}