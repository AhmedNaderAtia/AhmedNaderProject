const themeToggle = document.getElementById('themeToggle');
    const body = document.body;
    const icon = themeToggle.querySelector('i');

    
    if (localStorage.getItem('theme') === 'dark') {
        body.classList.add('dark-mode');
        icon.classList.remove('fa-sun', 'fa-regular');
        icon.classList.add('fa-moon', 'fa-solid');
    }

    themeToggle.addEventListener('click', () => {
        body.classList.toggle('dark-mode');

        if (body.classList.contains('dark-mode')) {
            icon.classList.remove('fa-sun', 'fa-regular');
            icon.classList.add('fa-moon', 'fa-solid');
            localStorage.setItem('theme', 'dark');
        } else {
            icon.classList.remove('fa-moon', 'fa-solid');
            icon.classList.add('fa-sun', 'fa-regular');
            localStorage.setItem('theme', 'light');
        }
    });
    const colors = ['primary', 'success', 'warning', 'danger', 'info'];

    colors.forEach(color =>{
    const colorInput = document.getElementById('color-' + color);
    const textInput = document.getElementById(color + '-hex');

colorInput.addEventListener('input', () => {
    const val = colorInput.value;
    textInput.value = val;
    document.documentElement.style.setProperty(`--color-${color}`, val);
});
});

document.getElementById("close").onclick=function(){
document.querySelector(".customizer").style.visibility = "hidden";
};
document.querySelector(".sett").onclick=function(){
document.querySelector(".customizer").style.visibility = "visible";
};

document.addEventListener("keyup", function(event) {
    if (event.key === "Escape") {
        document.querySelector(".customizer").style.visibility = "hidden";
    }
});