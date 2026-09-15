project_abouts = {
        "resting": "A Simple HTTP CLI client, much like cURL. Made as an exercise to better understand Rust requests.",
        "json_format": "Command line utility to format ugly JSON in a more pleasing manner. Made due to seeing some truly horrid JSON online.",
        "byte_printer": "A package made to format byte strings nicely, in both decimal (GB) and binary (GiB). This project aimed to fix a problem I was having with existing solutions.",
        "fall_detector": "Embedded application built in C to provide fall detection for the ESP32 family of microcontrollers. Targets the MPU6500 accelerometer/gyroscope. Expanded from university project",
        "words": "Web app word-counter, made to fix the faulty implementation provided by my university, using regex with some quality of life additions such as word limit checking.",
        "webv2": "Previous website to this, created in React and NextJS to aide in learning the frameworks, though I quickly realised for a personal portfolio it was overkill, despite the ease-of-use offered by its modularity.",
        "magpie": "Rudimentary web-server built in C++, more passion project than production software though the aim is to run this website on it in future! Big thanks to Beej's Guide to Network Programming, which helped hugely (Referenced within the source code!).",
        "webv3": "This current page, returning back to basics with a simple HTML, CSS, JS implementation with a focus on design. After learning React, more rudimentary website creation was a much needed breath of fresh air.",
        "mdparse": "Markdown parser, with a goal of building up into a bespoke static-site generator to be used for a personal blog site, though I've been sidetracked lately, the acts of tokenizing, linting, and parsing are very interesting to me.",    
        "links": "A simple linktree alternative, built in React and NextJS for ease of scaling and modification as required. Built due to the apparent inability of a free tier linktree to look nice.",
        "woodpecker": "A barebones command-line based to-do list application. Written in rust as a rewrite of an earlier application, rust-todo. Built to keep track of tasks on the go, in a non-volatile manner.",
    }

gh = "https://github.com/v0idx/"

function reset_styling(el_list) {
    for (let i = 0; i < el_list.length; i++) {
        all_menu[i].classList.remove('current');
        all_menu[i].style['text-decoration-color'] = 'var(--secondary-underline)';
    }
}

function update_link(slug) {
    gh = "https://github.com/v0idx/";
    if (slug == "magpie") {
        slug += "-1"
    }
    new_link = gh + slug;

    document.getElementById("gh-link").href = new_link;
}

window.addEventListener("load", (event) => {
    console.log(gh);
    prev_page = document.referrer.split("/");
    
    all_menu = document.getElementsByClassName("menu-el");

    reset_styling(all_menu);

    if (prev_page[prev_page.length - 1] != "projects.html") {
        about_header = document.getElementById("projects-about-header");
        about_text = document.getElementById("projects-about-text");

        l_header = all_menu[0].innerText;

        about_header.innerText = l_header
        proj_slug = l_header.toLowerCase().replace(" ","_");
        about_text.innerText = project_abouts[proj_slug];

        all_menu[0].classList.add('current');
        all_menu[0].style['text-decoration-color'] = 'var(--main-underline';

        update_link(proj_slug);
    }
});

function populate_about(element) {
    all_menu = document.getElementsByClassName("menu-el");

    reset_styling(all_menu);

    about_header = document.getElementById("projects-about-header");
    about_text = document.getElementById("projects-about-text");

    l_header = element.innerText;
    proj_slug = l_header.toLowerCase().replace(" ","_");
    l_about_text = project_abouts[proj_slug];

    about_header.innerText = l_header;
    about_text.innerText = l_about_text;

    element.classList.add('current');
    element.style['text-decoration-color'] = 'var(--main-underline)';

    update_link(proj_slug);
}

document.addEventListener("click", (event) => {
    cn = event.target.className;
    if (cn.includes("menu-el")) {
        populate_about(event.target)
    }
});