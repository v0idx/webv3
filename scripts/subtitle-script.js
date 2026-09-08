// Javascript has no inbuilt sleep, thank you https://www.geeksforgeeks.org/javascript/how-to-wait-n-seconds-in-javascript/
function sleep(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}

async function typewriter_subtitle() {
    var st = document.getElementById("subtitle");
    // Options to iterate through for the subtitle
    var opts = ["Tech Enthusiast", "Graduate", "Software Developer"];
    for (let i = 0; i < opts.length; i++) {
        let currOpt = opts[i];
        var strBuild = "";
        
        // Place the option on to the screen letter by letter
        for (let x = 0; x < currOpt.length; x++) {
            await sleep(100);
            strBuild += currOpt[x];
            st.innerText = strBuild;
        }

        // Let that sink in
        await sleep(500);

        if (st.innerText != opts.at(opts.length - 1)) {
            // Do the typing but backwards
            for (let x = (currOpt.length - 1); x > -1; x--) {
                // Slice makes it easy
                strBuild = strBuild.slice(0, x);
                st.innerText = strBuild;
                await sleep(100);
            }
        }
    }
}

// Load instead of DOMContentLoaded to ensure styling is present
window.addEventListener("load", (event) => {
    typewriter_subtitle();
})