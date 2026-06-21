let tabs = document.querySelectorAll('.tablinks');
let contents = document.querySelectorAll('.tabcontent');

tabs.forEach((tab, index) => {
    tab.addEventListener('click', () => {
        contents.forEach((content) => {
            content.classList.remove('active');
        })
        tabs.forEach((tab) => {
            tab.classList.remove('active');
        })

        contents[index].classList.add('active');
        tabs[index].classList.add('active');
    });
});