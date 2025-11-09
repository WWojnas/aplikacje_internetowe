function generate() {
    const puzzleTiles = document.getElementById("puzzle-pieces");
    const mapElement = document.getElementById("map");
    const tilesTarget = document.getElementById("canvas-grid")

    puzzleTiles.addEventListener("dragenter",function(event){
        this.style.border = "thin solid green";
    });
    puzzleTiles.addEventListener("dragleave", function (event) {
        this.style.border = "none"});
    puzzleTiles.addEventListener("dragover",function(event){
        event.preventDefault();
    });
    puzzleTiles.addEventListener("drop", function(event){
        const draggedTile = document.getElementById(event.dataTransfer.getData("text"));
        this.appendChild(draggedTile)
        this.style.border = "thin solid blue";
    },false)


    const targetWidth = mapElement.offsetWidth;
    const targetHeight = mapElement.offsetHeight;
    puzzleTiles.innerHTML = ""
    html2canvas(document.getElementById('map'), { useCORS: true, allowTaint: true, scale: 1, width : targetWidth, height: targetHeight })
        .then(canvas => {
            const imgData = canvas.toDataURL('image/png');
            const img = new Image();

            img.onload = function() {
                const imgTileWidth = img.width / 4;
                const imgTileHeight = img.height / 4;
                const puzzlesArr = [];
                let i = 0;

                for (let r = 0; r < 4; r++) {
                    for (let c = 0; c < 4; c++) {
                        const tileCanvas = document.createElement("canvas");
                        tileCanvas.width = imgTileWidth;
                        tileCanvas.height = imgTileHeight;

                        const ctx = tileCanvas.getContext('2d');
                        ctx.drawImage(
                            img,
                            c * imgTileWidth,
                            r * imgTileHeight,
                            imgTileWidth, imgTileHeight,
                            0, 0,
                            imgTileWidth, imgTileHeight
                        );

                        tileCanvas.setAttribute("id", i);
                        tileCanvas.setAttribute("class","tile")
                        tileCanvas.style.margin = 0;
                        tileCanvas.style.padding = 0;
                        tileCanvas.draggable = true;
                        tileCanvas.addEventListener("dragstart", function(event){
                            this.style.border = "thin purple dashed"
                            event.dataTransfer.setData("text",this.id)
                        })
                        tileCanvas.addEventListener("dragend", function(event) {
                            this.style.borderWidth = "0";
                        });                        
                        i++;
                        puzzlesArr.push(tileCanvas);
                    }
                }
                puzzlesArr.sort(() => Math.random() - 0.5);
                for (let i = 0; i < puzzlesArr.length; i++) {
                    puzzleTiles.appendChild(puzzlesArr[i]);
                }
            };
            img.src = imgData; 
        });
    for(let i = 0; i < 16; i++){
        tileTarget = document.createElement("div");
        tileTarget.setAttribute("class","tile-target drag-target");
        tileTarget.setAttribute("number",i);
        tileTarget.addEventListener("dragenter",function(event){
            this.style.border = "thin solid green";
        });
        tileTarget.addEventListener("dragleave", function (event) {
            this.style.border = "none"});
        tileTarget.addEventListener("dragover",function(event){
            event.preventDefault();
        });
        tileTarget.addEventListener("drop", function(event){
            if(this.children.length == 1){
                return
            }
            const draggedTile = document.getElementById(event.dataTransfer.getData("text"));
            this.appendChild(draggedTile)
            this.style.border = "none";            
            var isCorrect = true
            for(let i = 0; i < 16; i++){
                if(tilesTarget.children[i].length == 0){
                    return
                }
                console.log("sprawdzansko")
                if(!isCorrect){
                    console.log("nie udalo sie przy ")
                    console.log(tilesTarget.children[i])
                    return;
                }
                if(tilesTarget.children[i].getAttribute("number") != tilesTarget.children[i].children[0].id){
                    isCorrect = false;
                }
            }
            const notification = new Notification("Gratuluje udało ci się poprawnie ułożyć puzzle");


        },false)

        tilesTarget.appendChild(tileTarget)

    }
}

function success(pos){
    const crd = pos.coords;
    var marker = L.marker([crd.latitude, crd.longitude]).addTo(map);

    document.getElementById("cords").innerText = `twoje kordynaty to: ${crd.latitude} ${crd.longitude}`

}
function failure(){
    document.getElementById("cords").innerText = "Nie udało sie ustalić twoich kordynatów"
}

function showCurrentPosition(){
    var nav = navigator.geolocation.getCurrentPosition(success,failure);

}
var map = L.map('map').setView([53.432810, 14.548036], 10);
    L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
        maxZoom: 19,
        attribution: '&copy; <a href="http://www.openstreetmap.org/copyright">OpenStreetMap</a>'
    }).addTo(map);

Notification.requestPermission();