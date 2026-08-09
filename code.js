//  Le DOM Manipulation du DOM

const tilte = document.getElementById('tilte');
tilte.style.color = '#000'
tilte.style.fontWeight = 'bold'
tilte.style.cursor = 'pointer'


//  Je m'occupe d'abord de tous les 'li'
const Items = document.querySelector('li');
Items.style.color = '#000';
Items.style.fontSize = '18px';

//  là j'ai envie de cobler le 'li' N°3
const trois = document.querySelectorAll("li")[2];
trois.style.color = 'red'

const quatre = document.querySelectorAll('li')[3];
quatre.style.fontWeight = 'bold'
quatre.style.color = "blue"

console.log("FSociety")

//  Comment je peux selectionner un élément sur le html qui a un ID
const boutton = document.querySelector('.btn');
boutton.style.fontWeight = 'bold'
boutton.style.cursor = 'pointer'
//  La fonction pour changer le background de la page
boutton.onclick = function(){
    document.body.style.backgroundColor = 'red';
};


//  Alors la partie du défi
const love = document.querySelector('#coeur');
const texte = document.querySelector('#p0');


love.addEventListener("click", () => {
    texte.textContent = '1';
    love.classList.toggle("active");
});

const item = document.querySelector('#bouttonn');
item.onclick = function(){
    item.classList.toggle('dark')
}