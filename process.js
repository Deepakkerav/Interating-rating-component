let show = document.querySelector('.show');
let num = localStorage.getItem('number');
show.style.display = 'block';
show.innerHTML = `You Selected ${num} out 5`;


