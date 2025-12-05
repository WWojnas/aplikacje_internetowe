const pathToStyles: Array<string> = [
    "css/style1.css",
    "css/style2.css",
    "css/style3.css",
];
const styleTitles: Array<string> = [
    "Styl 1",
    "Styl 2",
    "a tutaj 3 styl"
]

function drawButtons(){
    const stylesDiv = document.createElement('div');
    stylesDiv.style.display = "flex";
    stylesDiv.style.flexDirection = "row";
    stylesDiv.style.gap = "1rem";
    stylesDiv.style.position = "fixed"
    stylesDiv.style.bottom = "10px"
    stylesDiv.style.left = "10px"
    stylesDiv.style.zIndex = "1000"
    for (let i = 0; i < pathToStyles.length; i++){
        const styleButton = document.createElement('button')
        styleButton.style.backgroundColor = "#ffffff"
        styleButton.style.color = "#000000"
        styleButton.style.border = "1px solid #ccc"
        styleButton.style.boxShadow = "0 2px 6px rgba(0,0,0,0.2)"
        styleButton.style.padding = "5px"
        styleButton.innerText = styleTitles[i]
        styleButton.addEventListener('click', () => {toggleStyle(i)})
        stylesDiv.appendChild(styleButton)
    }
    document.body.appendChild(stylesDiv)
}

function toggleStyle(index : number){
    const links = document.head.querySelectorAll('link');
    for (let i = 0; i < links.length; i++) {
        (links[i] as HTMLLinkElement).remove();
    }
    let newLink = document.createElement("link");
    newLink.rel = "stylesheet"
    newLink.href = pathToStyles[index]
    document.head.appendChild(newLink);
}

if (pathToStyles.length != styleTitles.length){
    alert("Długość array-a z scieżkami do styli jest nie równa do array-a z tytułami")
}

drawButtons()
toggleStyle(0);
