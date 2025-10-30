let b = document.querySelector('#open')

// function clickOpen(ev) {
//     console.log(ev.target)
//     ev.target.style = 'background-color:red;'
//     alert('POPUP')
// }

// b.addEventListener('click', clickOpen)

// function mouseDown(ev) {
//     ev.target.style = 'background-color:red;'
// }

// function mouseUp(ev) {
//     ev.target.style = 'background-color:white;'
// }

// function mouseMove(ev) {
//     let red = Math.floor(Math.random() * 255)
//     let green = Math.floor(Math.random() * 255)
//     let blue = Math.floor(Math.random() * 255)
//     ev.target.style = `background-color:rgb(${red},${green},${blue});`
// }

// function mouseOver(ev) {
//     ev.target.style = 'font-size: 40px;'
// }

// function mouseOut(ev) {
//     ev.target.style = 'font-size: 16px;'
// }


// b.addEventListener('mousedown', mouseDown)
// b.addEventListener('mouseup', mouseUp)
// // b.addEventListener('mousemove', mouseMove)
// b.addEventListener('mouseover', mouseOver)
// b.addEventListener('mouseout', mouseOut)

// document.querySelector('body').addEventListener('mousemove', function (ev) {
//     console.log(ev.offsetX, ev.offsetY)
// })

// b.onclick = function () {
//     alert('fsdfsf')
// }

// let products = ['bread', 'milk', 'butter', 'water']

// function deleteFromList(ev) {
//     ev.target.style = 'text-decoration: line-through;'

//     document.querySelectorAll('#list li').forEach((item) => {
//         item.removeEventListener('click',deleteFromList)
//     })
// }


// products.forEach((item) => {
//     let li = document.createElement('li')
//     li.innerText = item
//     li.addEventListener('click', deleteFromList)
//     document.querySelector('#list').appendChild(li)
// })

// let products = [
//     { productName: 'bread', inStock: false, id: 1 },
//     { productName: 'milk', inStock: false, id: 2 },
//     { productName: 'butter', inStock: false, id: 3 },
//     { productName: 'water', inStock: false, id: 4 }
// ]

// function deleteFromList(ev, item) {
//     products.forEach((item) => item.inStock = false)
//     item.inStock = !item.inStock
//     document.querySelectorAll('#list li').forEach((item) => {
//         item.style = 'text-decoration: none;'
//     })
//     ev.target.style = 'text-decoration: line-through;'
//     console.log(products)
// }

// function drawList() {
//     document.querySelector('#list').innerHTML = ''
//     products.forEach((item) => {
//         let li = document.createElement('li')
//         li.innerText = item.productName
//         item.inStock ? li.style = 'text-decoration: line-through;' : li.style = 'text-decoration: none;'
//         li.addEventListener('click', (ev) => deleteFromList(ev, item))
//         document.querySelector('#list').appendChild(li)
//     })
// }

// drawList()


// document.addEventListener('keypress', function (ev) {
//     console.log(ev.key)
// })

// document.addEventListener('keydown', function (ev) {
//     console.log(ev.key)
//     if(ev.key === 'Enter'){
//         alert('sdfs')
//     }
// })

// document.addEventListener('keyup', function (ev) {
//     console.log(ev.key)
// })

// let myText = document.querySelector('#myText')
// let send = document.querySelector('#send')
// let par = document.querySelector('#par')

// myText.addEventListener('input', function (ev) {
//     par.innerText = ev.target.value
// })

// send.addEventListener('click', function (ev) {
//     alert(myText.value)
// })

// let login = document.querySelector('#login')
// let password = document.querySelector('#password')
// let email = document.querySelector('#email')
// let tel = document.querySelector('#tel')
// let loginValidation = document.querySelector('#loginValidation')
// let passwordValidation = document.querySelector('#passwordValidation')
// let emailValidation = document.querySelector('#emailValidation')
// let telValidation = document.querySelector('#telValidation')

// const strongPasswordRe = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*()_\-+=\[\]{};:'",.<>/?\\|`~]).{8,}$/;
// const emailUnicodeRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/u;
// const azMobileRe = /^(?:(?:\+?994)|0)\s*(?:50|51|55|60|70|77|99)[\s-]?\d{3}[\s-]?\d{2}[\s-]?\d{2}$/;
// const log = /^(?=.{3,30}$)[\p{L}\p{N}](?:[._-]?[\p{L}\p{N}]){1,29}$/u
 
// function compareLogin(ev) {
//     let comp = log.test(ev.target.value)
//     loginValidation.innerText = comp ? 'OKAY' : 'WRONG'
// }

// login.addEventListener('input', compareLogin)

// password.addEventListener('input', function (ev) {
//     let comp = strongPasswordRe.test(ev.target.value)
//     passwordValidation.innerText = comp ? 'OKAY' : 'WRONG'
// })
// email.addEventListener('input', function (ev) {
//     let comp = emailUnicodeRe.test(ev.target.value)
//     emailValidation.innerText = comp ? 'OKAY' : 'WRONG'
// })
// tel.addEventListener('input', function (ev) {
//     let comp = azMobileRe.test(ev.target.value)
//     telValidation.innerText = comp ? 'OKAY' : 'WRONG'
// })

let products = [
    { productName: 'bread', inStock: false, id: 1 },
    { productName: 'milk', inStock: false, id: 2 },
    { productName: 'butter', inStock: false, id: 3 },
    { productName: 'water', inStock: false, id: 4 }
]

function deleteFromList(ev, item) {
    item.inStock = ev.target.checked
}

document.querySelector('#deleteAll').addEventListener('click', () => {
    products = products.filter((item) => !item.inStock)
    console.log(products)
    drawList()
})

function drawList() {
    document.querySelector('#productsList').innerHTML = ''
    products.forEach((item) => {
        let li = document.createElement('li')
        li.innerHTML = `<span>${item.productName}</span> <input type="checkbox" class="select-type">`
        li.querySelector('.select-type').addEventListener('click', (ev) => deleteFromList(ev, item))
        document.querySelector('#productsList').appendChild(li)
    })
}

drawList()



document.querySelectorAll('.radio-select').forEach((item) => {
    console.log(item.checked)

    console.log(item.value)

    item.addEventListener('change', (ev) => {
        console.log(ev.target.checked)

    console.log(ev.target.value)
    })
})


document.querySelector('#ra').addEventListener('input', (ev) => {
    console.log(ev.target.value)
})

document.querySelector('#c').addEventListener('input', (ev) => {
    console.log(ev.target.value)
})

document.querySelector('#d').addEventListener('input', (ev) => {
    console.log(ev.target.value)
})

document.querySelector('#depart').addEventListener('change', (ev) => {
    console.log(ev.target.value)
})

document.querySelector('form').addEventListener('submit', function (ev) {
    ev.preventDefault()
    let myForm = new FormData(ev.target)
    console.log(myForm.get('email'))
    let regInfo = Object.fromEntries([...myForm])
    console.log(regInfo)
})

let o = {
    'myName':'Ramin'
}

console.log(o.myName)