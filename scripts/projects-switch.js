project_abouts = {
        "resting": "A Simple HTTP CLI client, much like cURL. Made as an exercise to better understand Rust requests.",
        "json_format": "Command line utility to format ugly JSON, nicely.",
        "byte_printer": "A package made to format byte strings nicely, in both decimal (GB) and binary (GiB).",
        "code": "Python utility to serve code snippets in an attractive name",
        "words": "Web app word-counter, made to fix the faulty implementation provided by my university.",
        "webv2": "Previous website to this, created in React and NextJS to aide in learning the frameworks.",
        "magpie": "Rudimentary web-server built in C++, more passion project than production software though the aim is to run this website on it in future!",
        "webv3": "This current page, returning back to basics with a simple HTML, CSS, JS implementation with a focus on design.",
        "mdparse": "Markdown parser, with a goal of building up into a bespoke static-site generator to be used for a personal blog site."    
}

function reset_styling(el_list) {
    for (let i = 0; i < el_list.length; i++) {
        all_menu[i].classList.remove('current');
        all_menu[i].style['text-decoration-color'] = 'var(--secondary-underline)';
    }
}

window.addEventListener("load", (event) => {
    prev_page = document.referrer.split("/");
    
    all_menu = document.getElementsByClassName("menu-el");

    reset_styling(all_menu);

    if (prev_page[prev_page.length - 1] != "projects.html") {
        about_header = document.getElementById("projects-about-header");
        about_text = document.getElementById("projects-about-text");

        l_header = all_menu[0].innerText;

        about_header.innerText = l_header
        about_text.innerText = project_abouts[l_header.toLowerCase().replace(" ", "_")];
        
        all_menu[0].classList.add('current');
        all_menu[0].style['text-decoration-color'] = 'var(--main-underline';
    }
});

function populate_about(element) {
    all_menu = document.getElementsByClassName("menu-el");

    reset_styling(all_menu);

    about_header = document.getElementById("projects-about-header");
    about_text = document.getElementById("projects-about-text");

    l_header = element.innerText;
    l_about_text = project_abouts[l_header.toLowerCase().replace(" ","_")];

    about_header.innerText = l_header;
    about_text.innerText = l_about_text;

    element.classList.add('current');
    element.style['text-decoration-color'] = 'var(--main-underline)';
}

document.addEventListener("click", (event) => {
    cn = event.target.className;
    if (cn.includes("menu-el")) {
        populate_about(event.target)
    }
});